import type { WordAnalysisResponse } from "@packages/shared/types";

/**
 * In-memory cache for successful dictionary results.
 *
 * Like the rate limiter, it lives inside one server instance: it is lost on redeploy
 * and not shared between instances. That is enough to skip repeated AI calls for
 * the same word without adding a paid store.
 */

/** How long a result is reused before the word is analyzed again */
export const DICTIONARY_CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

/** Oldest results are dropped above this size */
export const DICTIONARY_CACHE_MAX_ENTRIES = 500;

interface CacheEntry {
  expiresAt: number;
  value: WordAnalysisResponse;
}

const cache = new Map<string, CacheEntry>();

/** " Hello  World " and "hello world" share one entry */
export const getDictionaryCacheKey = (word: string): string =>
  word.normalize("NFC").trim().replace(/\s+/g, " ").toLowerCase();

export function getCachedDefinition(word: string): WordAnalysisResponse | null {
  const key = getDictionaryCacheKey(word);
  const entry = cache.get(key);
  if (!entry) return null;

  if (Date.now() >= entry.expiresAt) {
    cache.delete(key);
    return null;
  }

  return entry.value;
}

export function setCachedDefinition(word: string, value: WordAnalysisResponse): void {
  const key = getDictionaryCacheKey(word);

  // Re-insert so that Map order stays oldest-first
  cache.delete(key);
  cache.set(key, { expiresAt: Date.now() + DICTIONARY_CACHE_TTL_MS, value });

  if (cache.size > DICTIONARY_CACHE_MAX_ENTRIES) {
    const oldestKey = cache.keys().next().value;
    if (oldestKey !== undefined) cache.delete(oldestKey);
  }
}
