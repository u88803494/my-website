import { GoogleGenerativeAI } from "@google/generative-ai";
import { DICTIONARY_GEMINI_FALLBACK_MODELS } from "@packages/shared/constants";
import type { EtymologyBlock } from "@packages/shared/types";
import { describe, expect, it } from "vitest";

import { analyzeWordWithModel } from "../dictionary.service";

/**
 * 真實模型檢查：會呼叫 Gemini API 並消耗額度，只用 `pnpm test:dictionary-models` 手動執行。
 * 設定 DICTIONARY_CHECK_MODELS（逗號分隔）可以改測還沒加入正式清單的模型。
 */
// eslint-disable-next-line turbo/no-undeclared-env-vars -- 只在手動執行時使用，不經過 turbo
const requestedModels = (process.env.DICTIONARY_CHECK_MODELS ?? "")
  .split(",")
  .map((model) => model.trim())
  .filter(Boolean);
const models = requestedModels.length > 0 ? requestedModels : [...DICTIONARY_GEMINI_FALLBACK_MODELS];
const apiKey = process.env.GEMINI_API_KEY;

const describeBlock = (block: EtymologyBlock): string =>
  block.type === "character" ? block.char : "foreign";

// 詞性、字源格式與漏字由正式的驗證邏輯檢查，這裡只列各詞額外的預期
const cases: { word: string; expectedBlocks?: string[] }[] = [
  { word: "學習", expectedBlocks: ["學", "習"] },
  { word: "貨幣主義者", expectedBlocks: ["貨", "幣", "主", "義", "者"] },
  { word: "咖啡" },
  { word: "record" },
  { word: "AI工具", expectedBlocks: ["foreign", "工", "具"] },
];

it("has a Gemini API key", () => {
  expect(apiKey, "請先設定 GEMINI_API_KEY").toBeTruthy();
});

describe.runIf(apiKey).each(models)("%s", (model) => {
  it.each(cases)("$word", async ({ word, expectedBlocks }) => {
    const result = await analyzeWordWithModel(new GoogleGenerativeAI(apiKey ?? ""), model, word);

    if (expectedBlocks) {
      expect(result.etymologyBlocks.map(describeBlock)).toEqual(expectedBlocks);
    }
  });
});
