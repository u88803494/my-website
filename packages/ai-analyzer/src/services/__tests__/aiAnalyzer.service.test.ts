import { GoogleGenerativeAI } from "@google/generative-ai";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ANALYZE_NEED_PROMPT } from "../../prompts";
import { analyzeWithAI } from "../aiAnalyzer.service";

vi.mock("@google/generative-ai", () => ({
  GoogleGenerativeAI: vi.fn(),
}));

const generateContent = vi.fn();

beforeEach(() => {
  generateContent.mockReset();
  generateContent.mockResolvedValue({ response: { text: () => "目標: [想達成什麼？]" } });
  vi.mocked(GoogleGenerativeAI).mockImplementation(function () {
    return { getGenerativeModel: () => ({ generateContent }) } as unknown as GoogleGenerativeAI;
  });
});

describe("analyzeWithAI", () => {
  it("combines the analyzer prompt with the visitor's need", async () => {
    const result = await analyzeWithAI("我想要學習攝影", "test-key");

    expect(generateContent).toHaveBeenCalledWith(`${ANALYZE_NEED_PROMPT}\n\n用戶需求：我想要學習攝影`);
    expect(result).toEqual({ analysisResult: "目標: [想達成什麼？]" });
  });
});
