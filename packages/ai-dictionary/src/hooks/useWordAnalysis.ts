import { API_PATHS } from "@packages/shared";
import type { WordAnalysisResponse } from "@packages/shared/types";
import { useMutation } from "@tanstack/react-query";

interface WordAnalysisVariables {
  word: string;
  /** Ask for a new answer instead of a recently cached one */
  refresh?: boolean;
}

export const useWordAnalysis = () => {
  return useMutation<WordAnalysisResponse, Error, WordAnalysisVariables>({
    mutationFn: async ({ refresh = false, word }) => {
      const response = await fetch(API_PATHS.DICTIONARY_DEFINE, {
        body: JSON.stringify({ refresh, word }),
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
      });

      const data = await response.json();

      if (!response.ok) {
        // The hosting platform can also answer with an error object instead of our text
        throw new Error(typeof data.error === "string" ? data.error : "查詢失敗，請稍後再試");
      }

      return data;
    },
  });
};
