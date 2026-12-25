import { MockLanguageModelV3 } from "ai/test";
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { POST } from "../route";

const { doStream } = vi.hoisted(() => ({ doStream: vi.fn() }));

vi.mock("@ai-sdk/groq", () => ({ createGroq: () => () => new MockLanguageModelV3({ doStream }) }));
vi.mock("@/env", () => ({ env: { GEMINI_API_KEY: "test-key", GROQ_API_KEY: "test-key" } }));
vi.mock("@packages/shared/utils", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  createLogger: () => ({ error: vi.fn(), info: vi.fn(), warn: vi.fn() }),
  logError: vi.fn(),
}));

const HOST = "preview.example.com";

let visitorCount = 0;

const send = (origin: string | null): Promise<Response> => {
  const headers = new Headers({
    "Content-Type": "application/json",
    host: HOST,
    "x-real-ip": `203.0.113.${++visitorCount}`,
  });
  if (origin) headers.set("origin", origin);

  return POST(
    new NextRequest(`https://${HOST}/api/chat`, {
      body: JSON.stringify({
        messages: [{ id: "1", parts: [{ text: "hi", type: "text" }], role: "user" }],
        model: "gpt-oss-20b",
      }),
      headers,
      method: "POST",
    }),
  );
};

const usage = {
  inputTokens: { cacheRead: undefined, cacheWrite: undefined, noCache: 1, total: 1 },
  outputTokens: { reasoning: undefined, text: 1, total: 1 },
};

/** Sends some text, then either finishes or stays silent until the request is aborted */
const streamAnswer =
  ({ stalls }: { stalls: boolean }) =>
  async ({ abortSignal }: { abortSignal?: AbortSignal }) => ({
    stream: new ReadableStream({
      start(controller) {
        controller.enqueue({ type: "stream-start", warnings: [] });
        controller.enqueue({ id: "t", type: "text-start" });
        controller.enqueue({ delta: "first words", id: "t", type: "text-delta" });

        if (stalls) {
          abortSignal?.addEventListener("abort", () => controller.error(abortSignal.reason));
          return;
        }

        controller.enqueue({ id: "t", type: "text-end" });
        controller.enqueue({ finishReason: { raw: "stop", unified: "stop" }, type: "finish", usage });
        controller.close();
      },
    }),
  });

let timeout: AbortController;
let timeoutSpy: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  timeout = new AbortController();
  timeoutSpy = vi.spyOn(AbortSignal, "timeout").mockReturnValue(timeout.signal);
  doStream.mockReset();
  doStream.mockImplementation(streamAnswer({ stalls: false }));
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("/api/chat request origin", () => {
  it("answers requests from the site's own page", async () => {
    const response = await send(`https://${HOST}`);

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("text/event-stream");
    const body = await response.text();
    expect(body).toContain("first words");
    expect(body).not.toContain('"type":"error"');
  });

  it.each(["https://other.example.com", "null", null])("rejects origin %s without calling the AI", async (origin) => {
    const response = await send(origin);

    expect(response.status).toBe(403);
    expect(doStream).not.toHaveBeenCalled();
  });
});

describe("/api/chat response time limit", () => {
  it("keeps the text received so far and reports the timeout", async () => {
    doStream.mockImplementation(streamAnswer({ stalls: true }));

    const response = await send(`https://${HOST}`);
    const reading = response.text();
    await vi.waitFor(() => expect(doStream).toHaveBeenCalled());
    timeout.abort(new DOMException("The operation timed out", "TimeoutError"));
    const body = await reading;

    expect(timeoutSpy).toHaveBeenCalledWith(60_000);
    expect(body).toContain('{"type":"error","errorText":"ai_response_timeout"}');
    expect(body).not.toContain('"type":"abort"');
  });
});
