import { analyzeWithAI } from "@packages/ai-analyzer/services";
import { analyzeWord } from "@packages/ai-dictionary/services";
import { RATE_LIMIT_CONFIG } from "@packages/shared/constants";
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { DICTIONARY_CACHE_TTL_MS } from "@/lib/dictionaryCache";

import { POST as analyzerPOST } from "../ai-analyzer/route";
import { POST as definePOST } from "../define/route";

vi.mock("@packages/ai-dictionary/services", () => ({ analyzeWord: vi.fn() }));
vi.mock("@packages/ai-analyzer/services", () => ({ analyzeWithAI: vi.fn() }));
vi.mock("@/env", () => ({ env: { GEMINI_API_KEY: "test-key" } }));
vi.mock("@packages/shared/utils", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  createLogger: () => ({ error: vi.fn(), info: vi.fn(), warn: vi.fn() }),
  logError: vi.fn(),
}));

const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;

// Counters live for the whole file, so every test uses its own visitor and word
let visitorCount = 0;
const newVisitor = (): string => `203.0.113.${++visitorCount}`;

const send = (
  handler: (request: NextRequest) => Promise<Response>,
  ip: string | null,
  body: unknown,
): Promise<Response> => {
  const headers = new Headers({ "Content-Type": "application/json" });
  if (ip) headers.set("x-real-ip", ip);

  return handler(new NextRequest("http://localhost/api/test", { body: JSON.stringify(body), headers, method: "POST" }));
};

const define = (ip: string | null, word: string, extra: object = {}) => send(definePOST, ip, { word, ...extra });
const analyze = (ip: string | null) => send(analyzerPOST, ip, { need: "寫一篇文章", prompt: "請分析" });

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-01-01T00:00:00Z"));
  vi.mocked(analyzeWord).mockReset();
  vi.mocked(analyzeWord).mockImplementation(async (word) => ({
    definitions: [{ meaning: `meaning of ${word}` }],
    etymologyBlocks: [{ type: "foreign", value: "origin" }],
    queryWord: word,
  }));
  vi.mocked(analyzeWithAI).mockReset();
  vi.mocked(analyzeWithAI).mockResolvedValue({ analysisResult: "ok" });
});

afterEach(() => {
  vi.useRealTimers();
});

describe.each([
  {
    aiCall: vi.mocked(analyzeWord),
    call: (ip: string | null) => define(ip, "limit", { refresh: true }),
    config: RATE_LIMIT_CONFIG.define,
    route: "/api/define",
  },
  {
    aiCall: vi.mocked(analyzeWithAI),
    call: analyze,
    config: RATE_LIMIT_CONFIG.aiAnalyzer,
    route: "/api/ai-analyzer",
  },
])("$route usage limits", ({ aiCall, call, config }) => {
  it("serves requests up to the per-minute limit, blocks the next one, and recovers after a minute", async () => {
    const ip = newVisitor();

    for (let i = 1; i <= config.limit; i++) {
      const response = await call(ip);
      expect(response.status).toBe(200);
      expect(response.headers.get("X-RateLimit-Remaining")).toBe(String(config.limit - i));
    }

    const blocked = await call(ip);
    expect(blocked.status).toBe(429);
    expect(blocked.headers.get("Retry-After")).toBe("60");
    expect(await blocked.json()).toEqual({
      error: "請求過於頻繁，請 1 分鐘後再試",
      errorType: "minute_limit",
      retryAfter: 60,
    });
    expect(aiCall).toHaveBeenCalledTimes(config.limit);

    vi.advanceTimersByTime(MINUTE + 1);
    expect((await call(ip)).status).toBe(200);
  });

  it("does not let one visitor affect another", async () => {
    const busyVisitor = newVisitor();
    for (let i = 0; i <= config.limit; i++) await call(busyVisitor);

    expect((await call(busyVisitor)).status).toBe(429);
    expect((await call(newVisitor())).status).toBe(200);
  });

  it("blocks after the daily limit and recovers the next day", async () => {
    const ip = newVisitor();

    for (let i = 0; i < config.dailyLimit; i++) {
      // Spread requests out so that only the daily limit applies
      if (i > 0 && i % config.limit === 0) vi.advanceTimersByTime(MINUTE + 1);
      expect((await call(ip)).status).toBe(200);
    }

    vi.advanceTimersByTime(MINUTE + 1);
    const blocked = await call(ip);
    const body = (await blocked.json()) as { error: string; errorType: string };
    expect(blocked.status).toBe(429);
    expect(body.errorType).toBe("daily_limit");
    expect(body.error).toContain(`今日使用次數已達上限 (${config.dailyLimit} 次)`);
    expect(aiCall).toHaveBeenCalledTimes(config.dailyLimit);

    vi.advanceTimersByTime(DAY);
    expect((await call(ip)).status).toBe(200);
  });

  it("uses the stricter limit when the IP is unknown", async () => {
    for (let i = 0; i < config.unknownIpLimit; i++) {
      expect((await call(null)).status).toBe(200);
    }
    expect((await call(null)).status).toBe(429);
  });
});

describe("limits across tools", () => {
  it("counts each tool separately", async () => {
    const ip = newVisitor();
    for (let i = 0; i <= RATE_LIMIT_CONFIG.aiAnalyzer.limit; i++) await analyze(ip);

    expect((await analyze(ip)).status).toBe(429);
    expect((await define(ip, "separate")).status).toBe(200);
  });
});

describe("AI service errors", () => {
  it("are reported separately from usage limits", async () => {
    vi.mocked(analyzeWord).mockRejectedValue(new Error("AI 字典模型暫時不可用，請稍後再試。"));
    vi.mocked(analyzeWithAI).mockRejectedValue(new Error("[429] You exceeded your current quota"));

    const defineResponse = await define(newVisitor(), "failure");
    expect(defineResponse.status).toBe(500);
    expect(await defineResponse.json()).toEqual({
      error: "AI 字典模型暫時不可用，請稍後再試。",
      errorType: "ai_service",
    });

    const analyzerResponse = await analyze(newVisitor());
    expect(analyzerResponse.status).toBe(500);
    expect(await analyzerResponse.json()).toEqual({
      error: "AI 服務目前請求量過高或免費額度已用完，請稍後再試",
      errorType: "ai_service",
    });
  });
});

describe("/api/define cache", () => {
  it("reuses the result for the same word regardless of case and spacing", async () => {
    const first = await define(newVisitor(), "Serendipity");
    const second = await define(newVisitor(), "  serendipity ");

    expect(second.status).toBe(200);
    expect(await second.json()).toEqual(await first.json());
    expect(analyzeWord).toHaveBeenCalledTimes(1);
  });

  it("asks the AI again after the cache expires", async () => {
    await define(newVisitor(), "expire");
    vi.advanceTimersByTime(DICTIONARY_CACHE_TTL_MS - 1);
    await define(newVisitor(), "expire");
    expect(analyzeWord).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(1);
    await define(newVisitor(), "expire");
    expect(analyzeWord).toHaveBeenCalledTimes(2);
  });

  it("gets a new answer on refresh and keeps it for later queries", async () => {
    await define(newVisitor(), "again");
    vi.mocked(analyzeWord).mockResolvedValueOnce({
      definitions: [{ meaning: "new answer" }],
      etymologyBlocks: [{ type: "foreign", value: "origin" }],
      queryWord: "again",
    });

    const refreshed = await define(newVisitor(), "again", { refresh: true });
    const later = await define(newVisitor(), "again");

    expect(analyzeWord).toHaveBeenCalledTimes(2);
    expect((await refreshed.json()).definitions[0].meaning).toBe("new answer");
    expect((await later.json()).definitions[0].meaning).toBe("new answer");
  });

  it("does not cache failures", async () => {
    vi.mocked(analyzeWord).mockRejectedValueOnce(new Error("AI 回應格式暫時異常，請稍後再試。"));

    expect((await define(newVisitor(), "retry")).status).toBe(500);
    expect((await define(newVisitor(), "retry")).status).toBe(200);
  });
});
