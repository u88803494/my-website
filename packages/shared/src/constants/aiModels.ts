export const GEMINI_3_5_FLASH_LITE = "gemini-3.5-flash-lite";
export const GEMINI_3_1_FLASH_LITE = "gemini-3.1-flash-lite";
export const GEMINI_2_5_FLASH_LITE = "gemini-2.5-flash-lite";

export const DICTIONARY_GEMINI_FALLBACK_MODELS = [
  GEMINI_3_5_FLASH_LITE,
  GEMINI_3_1_FLASH_LITE,
  GEMINI_2_5_FLASH_LITE,
] as const;

// AI Chat Model Configuration
// Last updated: 2026-12-25
// References:
// - Groq: https://console.groq.com/docs/models
// - Google: https://ai.google.dev/gemini-api/docs/pricing
export const AI_MODEL_IDS = [
  "gemini-3.5-flash-lite",
  "gemini-4-hydrogen",
  "gpt-oss-120b",
  "gpt-oss-20b",
] as const;

export type AIModelId = (typeof AI_MODEL_IDS)[number];
export type AIModelProvider = "google" | "groq";

export interface AIModelInfo {
  id: AIModelId;
  name: string;
  provider: AIModelProvider;
  description: string;
  apiName: string; // The actual model name used in API calls
}

export const AI_MODELS: AIModelInfo[] = [
  {
    id: "gemini-3.5-flash-lite",
    name: "Gemini 3.5 Flash-Lite",
    provider: "google",
    description: "回應快速穩定，適合日常問答",
    apiName: GEMINI_3_5_FLASH_LITE,
  },
  {
    id: "gemini-4-hydrogen",
    name: "Gemini 4 Hydrogen",
    provider: "google",
    description: "回答較完整，等待較久，每日次數有限",
    apiName: "gemini-4-hydrogen",
  },
  {
    id: "gpt-oss-120b",
    name: "GPT-OSS 120B",
    provider: "groq",
    description: "OpenAI 開權重旗艦模型，具備推理能力",
    apiName: "openai/gpt-oss-120b",
  },
  {
    id: "gpt-oss-20b",
    name: "GPT-OSS 20B",
    provider: "groq",
    description: "OpenAI 開權重輕量模型，速度快",
    apiName: "openai/gpt-oss-20b",
  },
];

// Free quotas are shared by all visitors. On 2026-12-25 the daily limits were:
// Gemini 3.5 Flash-Lite 500, GPT-OSS 100 per model, Gemini 4 Hydrogen 20
export const DEFAULT_MODEL_ID: AIModelId = "gemini-3.5-flash-lite";

// Helper functions
export const getModelById = (id: string): AIModelInfo | undefined => {
  return AI_MODELS.find((model) => model.id === id);
};

export const getModelsByProvider = (
  provider: AIModelProvider,
): AIModelInfo[] => {
  return AI_MODELS.filter((model) => model.provider === provider);
};

export const isValidModelId = (id: string): id is AIModelId => {
  return AI_MODEL_IDS.includes(id as AIModelId);
};
