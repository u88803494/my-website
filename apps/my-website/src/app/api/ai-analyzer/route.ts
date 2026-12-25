import { analyzeWithAI } from "@packages/ai-analyzer/services";
import { MAX_NEED_LENGTH, RATE_LIMIT_CONFIG } from "@packages/shared/constants";
import { type AIErrorType, createLogger, logError, parseAIErrorMessage } from "@packages/shared/utils";
import { type NextRequest, NextResponse } from "next/server";

import { env } from "@/env";
import { checkApiRateLimit } from "@/lib/apiRateLimit";

const logger = createLogger({ context: "api/ai-analyzer" });

const DEFAULT_FAILURE_MESSAGE = "分析失敗，請稍後再試";

// The shared parser's messages suggest switching models, which this tool does not offer
const AI_FAILURE_MESSAGES: Partial<Record<AIErrorType, string>> = {
  model_unavailable: "AI 模型暫時無法使用，請稍後再試",
  network_error: "AI 服務連線暫時異常，請稍後再試",
  quota_exceeded: "AI 服務目前請求量過高或免費額度已用完，請稍後再試",
  rate_limited: "AI 服務目前請求量過高或免費額度已用完，請稍後再試",
};

export async function POST(request: NextRequest) {
  const rateLimit = checkApiRateLimit(request, "ai-analyzer", RATE_LIMIT_CONFIG.aiAnalyzer);
  if (rateLimit.blockedResponse) {
    logger.warn({ errorType: rateLimit.errorType }, "Usage limit reached");
    return rateLimit.blockedResponse;
  }

  let body: { need?: unknown } | null;
  try {
    body = (await request.json()) as { need?: unknown } | null;
  } catch {
    return NextResponse.json({ error: "請提供有效的 JSON 請求內容" }, { status: 400 });
  }

  const need = body?.need;

  if (typeof need !== "string" || !need.trim()) {
    logger.warn("Missing required parameters");
    return NextResponse.json({ error: "請輸入您的想法或需求" }, { status: 400 });
  }

  if (need.length > MAX_NEED_LENGTH) {
    logger.warn({ length: need.length }, "Need is too long");
    return NextResponse.json({ error: `描述請控制在 ${MAX_NEED_LENGTH} 字以內` }, { status: 400 });
  }

  try {
    logger.info({ need }, "AI analysis request received");

    // Get validated API key from env
    const apiKey = env.GEMINI_API_KEY;

    const result = await analyzeWithAI(need, apiKey);
    logger.info({ need, success: true }, "AI analysis completed");
    return NextResponse.json(result, { headers: rateLimit.headers });
  } catch (error) {
    logError("AI analysis failed", error, { route: "/api/ai-analyzer" });
    const { type } = parseAIErrorMessage(error instanceof Error ? error.message : String(error));

    return NextResponse.json(
      { error: AI_FAILURE_MESSAGES[type] ?? DEFAULT_FAILURE_MESSAGE, errorType: "ai_service" },
      { status: 500 },
    );
  }
}
