import { analyzeWord } from "@packages/ai-dictionary/services";
import { RATE_LIMIT_CONFIG } from "@packages/shared/constants";
import { createLogger, logError } from "@packages/shared/utils";
import { type NextRequest, NextResponse } from "next/server";

import { env } from "@/env";
import { checkApiRateLimit } from "@/lib/apiRateLimit";
import { getCachedDefinition, setCachedDefinition } from "@/lib/dictionaryCache";

const logger = createLogger({ context: "api/define" });

const isClientInputError = (message: string): boolean => {
  return message === "請提供有效的中文詞彙" || message.startsWith("查詢詞彙過長");
};

// Handle unsupported HTTP methods
export async function GET() {
  logger.warn({ method: "GET" }, "Unsupported HTTP method");
  return NextResponse.json({ error: "此 API 僅支援 POST 請求" }, { status: 405 });
}

export async function POST(request: NextRequest) {
  const rateLimit = checkApiRateLimit(request, "define", RATE_LIMIT_CONFIG.define);
  if (rateLimit.blockedResponse) {
    logger.warn({ errorType: rateLimit.errorType }, "Usage limit reached");
    return rateLimit.blockedResponse;
  }

  try {
    let body: { refresh?: unknown; word?: unknown };

    try {
      body = (await request.json()) as { refresh?: unknown; word?: unknown };
    } catch {
      return NextResponse.json({ error: "請提供有效的 JSON 請求內容" }, { status: 400 });
    }

    const { word } = body;
    // "Regenerate" asks for a new answer, so it skips the cache and replaces the entry
    const shouldRefresh = body.refresh === true;

    if (typeof word !== "string") {
      throw new Error("請提供有效的中文詞彙");
    }

    const cached = shouldRefresh ? null : getCachedDefinition(word);
    const cacheStatus = shouldRefresh ? "refresh" : cached ? "hit" : "miss";
    logger.info({ cache: cacheStatus, word }, "Word analysis request received");

    if (cached) {
      return NextResponse.json(cached, { headers: rateLimit.headers });
    }

    // Get validated API key from env
    const apiKey = env.GEMINI_API_KEY;

    // Call service
    const result = await analyzeWord(word, apiKey);
    setCachedDefinition(word, result);
    logger.info({ word, success: true }, "Word analysis completed");
    return NextResponse.json(result, { headers: rateLimit.headers });
  } catch (error) {
    logError("Word analysis failed", error, { route: "/api/define" });
    const errorMessage = error instanceof Error ? error.message : "未知錯誤";

    if (isClientInputError(errorMessage)) {
      return NextResponse.json({ error: errorMessage }, { status: 400 });
    }

    return NextResponse.json({ error: errorMessage, errorType: "ai_service" }, { status: 500 });
  }
}
