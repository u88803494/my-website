import { NextResponse } from "next/server";

import { checkDailyLimit, checkRateLimit, getClientIP, type RateLimitResult } from "./rateLimit";

export interface ApiRateLimitConfig {
  limit: number;
  /** Stricter per-minute limit shared by requests whose IP cannot be identified */
  unknownIpLimit: number;
  windowMs: number;
  dailyLimit: number;
  dailyWindowMs: number;
}

export type ApiRateLimitErrorType = "daily_limit" | "minute_limit";

export interface ApiRateLimitCheck {
  /** 429 response to return as is, or null when the request may continue */
  blockedResponse: NextResponse | null;
  errorType: ApiRateLimitErrorType | null;
  /** Remaining quota, to be set on successful responses */
  headers: Record<string, string>;
}

const secondsUntil = (resetTime: number): number => Math.max(1, Math.ceil((resetTime - Date.now()) / 1000));

const formatWait = (seconds: number): string => {
  if (seconds < 60) return `${seconds} 秒`;
  if (seconds < 60 * 60) return `${Math.ceil(seconds / 60)} 分鐘`;
  return `${Math.ceil(seconds / (60 * 60))} 小時`;
};

const buildHeaders = (prefix: "X-DailyLimit" | "X-RateLimit", result: RateLimitResult): Record<string, string> => ({
  [`${prefix}-Remaining`]: String(result.remaining),
  [`${prefix}-Reset`]: String(Math.floor(result.resetTime / 1000)),
});

/**
 * Apply the per-minute and daily limits of one API to a request.
 *
 * Each scope has its own counters, so using one tool does not use up another tool's quota.
 */
export function checkApiRateLimit(request: Request, scope: string, config: ApiRateLimitConfig): ApiRateLimitCheck {
  const clientIP = getClientIP(request);
  const key = `${scope}:${clientIP}`;
  const minuteLimit = clientIP === "unknown" ? config.unknownIpLimit : config.limit;

  const block = (
    errorType: ApiRateLimitErrorType,
    message: string,
    retryAfter: number,
    headers: Record<string, string>,
  ): ApiRateLimitCheck => ({
    blockedResponse: NextResponse.json(
      { error: message, errorType, retryAfter },
      { headers: { ...headers, "Retry-After": String(retryAfter) }, status: 429 },
    ),
    errorType,
    headers,
  });

  const minuteResult = checkRateLimit(key, minuteLimit, config.windowMs);
  const minuteHeaders = buildHeaders("X-RateLimit", minuteResult);
  if (!minuteResult.success) {
    const retryAfter = secondsUntil(minuteResult.resetTime);
    return block("minute_limit", `請求過於頻繁，請 ${formatWait(retryAfter)}後再試`, retryAfter, minuteHeaders);
  }

  const dailyResult = checkDailyLimit(key, config.dailyLimit, config.dailyWindowMs);
  const headers = { ...minuteHeaders, ...buildHeaders("X-DailyLimit", dailyResult) };
  if (!dailyResult.success) {
    const retryAfter = secondsUntil(dailyResult.resetTime);
    return block(
      "daily_limit",
      `今日使用次數已達上限 (${config.dailyLimit} 次)，請 ${formatWait(retryAfter)}後再試`,
      retryAfter,
      headers,
    );
  }

  return { blockedResponse: null, errorType: null, headers };
}
