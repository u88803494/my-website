import type { WordAnalysisResponse } from "@packages/shared/types";

const HAN_CHARACTER_PATTERN = /\p{Script=Han}/u;

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && !!value.trim();

const isValidEtymologyBlock = (block: unknown): boolean => {
  if (typeof block !== "object" || block === null) {
    return false;
  }

  const candidateBlock = block as Record<string, unknown>;

  if (candidateBlock.type === "foreign") {
    return isNonEmptyString(candidateBlock.value);
  }

  if (candidateBlock.type === "character") {
    return (
      isNonEmptyString(candidateBlock.char) &&
      isNonEmptyString(candidateBlock.zhuyin) &&
      isNonEmptyString(candidateBlock.pinyin) &&
      isNonEmptyString(candidateBlock.etymology)
    );
  }

  return false;
};

/**
 * 檢查單字字源是否對應查詢詞，以使用者的查詢為準，不採用 AI 回傳的 queryWord
 */
const findEtymologyMismatch = (blocks: unknown[], query: string): string | null => {
  const typedBlocks = blocks as { type: string; char?: string }[];
  const queryCharacters = [...query.normalize("NFC")];
  const blockCharacters = typedBlocks
    .filter((block) => block.type === "character")
    .map((block) => (block.char ?? "").trim().normalize("NFC"));

  let searchFrom = 0;

  for (const char of blockCharacters) {
    const index = queryCharacters.indexOf(char, searchFrom);

    if (index === -1) {
      return queryCharacters.includes(char)
        ? `單字字源「${char}」的順序或次數與查詢詞不符`
        : `單字字源「${char}」不在查詢詞裡`;
    }

    searchFrom = index + 1;
  }

  // 有外來語區塊時，漢字可能屬於音譯詞，無法要求每個字都有字源
  if (typedBlocks.some((block) => block.type === "foreign")) {
    return null;
  }

  // 疊字（例如「謝謝」）只解釋一次也算完整
  const missingCharacters = queryCharacters.filter(
    (char) => HAN_CHARACTER_PATTERN.test(char) && !blockCharacters.includes(char),
  );

  return missingCharacters.length > 0
    ? `缺少單字字源：${[...new Set(missingCharacters)].join("、")}`
    : null;
};

/**
 * 找出 AI 回應不合格的原因，合格時回傳 null
 */
export function findResponseIssue(
  response: unknown,
  requiresPartOfSpeech: boolean,
  query: string,
): string | null {
  if (typeof response !== "object" || response === null) {
    return "回應不是物件";
  }

  const candidate = response as Record<string, unknown>;

  if (!isNonEmptyString(candidate.queryWord)) {
    return "缺少 queryWord";
  }

  if (!Array.isArray(candidate.definitions) || candidate.definitions.length === 0) {
    return "缺少 definitions";
  }

  for (const definition of candidate.definitions as unknown[]) {
    if (typeof definition !== "object" || definition === null) {
      return "definition 格式錯誤";
    }

    const candidateDefinition = definition as Record<string, unknown>;

    if (!isNonEmptyString(candidateDefinition.meaning)) {
      return "definition 缺少 meaning";
    }

    if (requiresPartOfSpeech && !isNonEmptyString(candidateDefinition.partOfSpeech)) {
      return "definition 缺少 partOfSpeech";
    }
  }

  if (!Array.isArray(candidate.etymologyBlocks) || candidate.etymologyBlocks.length === 0) {
    return "缺少 etymologyBlocks";
  }

  if (!candidate.etymologyBlocks.every(isValidEtymologyBlock)) {
    return "etymologyBlocks 格式錯誤";
  }

  return findEtymologyMismatch(candidate.etymologyBlocks, query);
}

/**
 * 驗證 AI 回應的結構與字源是否符合當次查詢
 */
export function validateResponse(
  response: unknown,
  requiresPartOfSpeech: boolean,
  query: string,
): response is WordAnalysisResponse {
  return findResponseIssue(response, requiresPartOfSpeech, query) === null;
}
