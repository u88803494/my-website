import { analyzeWithAI } from "@packages/ai-analyzer/services";
import { MAX_NEED_LENGTH } from "@packages/shared/constants";
import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { POST } from "../route";

vi.mock("@packages/ai-analyzer/services", () => ({ analyzeWithAI: vi.fn() }));
vi.mock("@/env", () => ({ env: { GEMINI_API_KEY: "test-key" } }));
vi.mock("@packages/shared/utils", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  createLogger: () => ({ error: vi.fn(), info: vi.fn(), warn: vi.fn() }),
  logError: vi.fn(),
}));

let visitorCount = 0;

const send = (body: unknown): Promise<Response> =>
  POST(
    new NextRequest("http://localhost/api/ai-analyzer", {
      body: JSON.stringify(body),
      headers: { "Content-Type": "application/json", "x-real-ip": `203.0.113.${++visitorCount}` },
      method: "POST",
    }),
  );

beforeEach(() => {
  vi.mocked(analyzeWithAI).mockReset();
  vi.mocked(analyzeWithAI).mockResolvedValue({ analysisResult: "ok" });
});

describe("/api/ai-analyzer input", () => {
  it("passes only the visitor's need to the service", async () => {
    const need = "a".repeat(MAX_NEED_LENGTH);
    const response = await send({ need, prompt: "extra field" });

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ analysisResult: "ok" });
    expect(analyzeWithAI).toHaveBeenCalledWith(need, "test-key");
  });

  it.each([
    ["a missing need", {}],
    ["a blank need", { need: "   " }],
    ["a need that is not text", { need: ["text"] }],
    ["a need over the limit", { need: "a".repeat(MAX_NEED_LENGTH + 1) }],
  ])("rejects %s without calling the AI", async (_name, body) => {
    const response = await send(body);

    expect(response.status).toBe(400);
    expect(analyzeWithAI).not.toHaveBeenCalled();
  });
});
