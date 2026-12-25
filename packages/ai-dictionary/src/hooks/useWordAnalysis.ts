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
        throw new Error(data.error || `HTTP error! status: ${response.status}`);
      }

      return data;
    },
  });
};
