import { describe, expect, it } from "vitest";

import { findResponseIssue, validateResponse } from "../validateResponse";

const foreignBlock = { type: "foreign", value: "源自外語音譯。" };

const createCharacterBlock = (char: string) => ({
  type: "character",
  char,
  zhuyin: "ㄗˋ",
  pinyin: "zì",
  etymology: `${char}的字源。`,
});

const createResponse = (definitions: unknown, etymologyBlocks: unknown = [foreignBlock]) => ({
  queryWord: "word",
  definitions,
  etymologyBlocks,
});

describe("validateResponse", () => {
  it("accepts Chinese definitions without partOfSpeech", () => {
    expect(validateResponse(createResponse([{ meaning: "一個常見意思。" }]), false, "咖啡")).toBe(true);
  });

  it("accepts Chinese definitions that will be normalized later", () => {
    expect(
      validateResponse(createResponse([{ meaning: "一個常見意思。", partOfSpeech: "名詞" }]), false, "咖啡"),
    ).toBe(true);
  });

  it("requires a non-empty partOfSpeech on every English definition", () => {
    expect(
      validateResponse(
        createResponse([
          { meaning: "第一個意思。", partOfSpeech: "noun" },
          { meaning: "第二個意思。", partOfSpeech: "verb" },
        ]),
        true,
        "word",
      ),
    ).toBe(true);

    expect(
      validateResponse(
        createResponse([
          { meaning: "第一個意思。", partOfSpeech: "noun" },
          { meaning: "第二個意思。" },
        ]),
        true,
        "word",
      ),
    ).toBe(false);

    expect(validateResponse(createResponse([{ meaning: "一個意思。", partOfSpeech: "   " }]), true, "word")).toBe(
      false,
    );
  });

  it("accepts valid foreign, character, and mixed etymology blocks", () => {
    const definition = [{ meaning: "一個常見意思。" }];
    const characterBlock = {
      type: "character",
      char: "工",
      zhuyin: "ㄍㄨㄥ",
      pinyin: "gōng",
      etymology: "本義與工具製作有關。",
    };

    expect(validateResponse(createResponse(definition, [foreignBlock]), false, "咖啡")).toBe(true);
    expect(validateResponse(createResponse(definition, [characterBlock]), false, "工")).toBe(true);
    expect(validateResponse(createResponse(definition, [foreignBlock, characterBlock]), false, "AI工")).toBe(true);
  });

  it.each([
    null,
    "foreign",
    {},
    { type: "unknown", value: "內容" },
    { type: "foreign" },
    { type: "foreign", value: "   " },
    { type: "character", char: "字", zhuyin: "ㄗˋ", pinyin: "zì" },
    { type: "character", char: " ", zhuyin: "ㄗˋ", pinyin: "zì", etymology: "字源" },
    { type: "character", char: "字", zhuyin: " ", pinyin: "zì", etymology: "字源" },
    { type: "character", char: "字", zhuyin: "ㄗˋ", pinyin: " ", etymology: "字源" },
    { type: "character", char: "字", zhuyin: "ㄗˋ", pinyin: "zì", etymology: " " },
  ])("rejects malformed etymology block %#", (block) => {
    expect(validateResponse(createResponse([{ meaning: "一個常見意思。" }], [block]), false, "字")).toBe(false);
  });

  it("rejects malformed responses and empty meanings", () => {
    expect(validateResponse(null, false, "word")).toBe(false);
    expect(validateResponse(createResponse([]), false, "word")).toBe(false);
    expect(validateResponse(createResponse([{ meaning: "" }]), false, "word")).toBe(false);
    expect(validateResponse({ queryWord: "word", definitions: [{}] }, false, "word")).toBe(false);
  });

  it.each([
    { name: "一般中文詞", query: "學習", blocks: ["學", "習"].map(createCharacterBlock) },
    { name: "疊字各解釋一次", query: "謝謝", blocks: ["謝", "謝"].map(createCharacterBlock) },
    { name: "疊字只解釋一次", query: "謝謝", blocks: [createCharacterBlock("謝")] },
    { name: "音譯詞", query: "咖啡", blocks: [foreignBlock] },
    {
      name: "中英混合",
      query: "AI工具",
      blocks: [foreignBlock, createCharacterBlock("工"), createCharacterBlock("具")],
    },
  ])("accepts etymology that matches the query: $name", ({ query, blocks }) => {
    expect(findResponseIssue(createResponse([{ meaning: "意思。" }], blocks), false, query)).toBeNull();
  });

  it.each([
    { name: "沒有字源", query: "學習", blocks: [], issue: "缺少 etymologyBlocks" },
    {
      name: "換成同音字",
      query: "主義",
      blocks: ["之", "義"].map(createCharacterBlock),
      issue: "「之」不在查詢詞裡",
    },
    {
      name: "順序錯誤",
      query: "學習",
      blocks: ["習", "學"].map(createCharacterBlock),
      issue: "「學」的順序或次數",
    },
    {
      name: "多個字合成一個區塊",
      query: "學習",
      blocks: [createCharacterBlock("學習")],
      issue: "「學習」不在查詢詞裡",
    },
    {
      name: "漏字",
      query: "貨幣主義者",
      blocks: ["貨", "幣", "者"].map(createCharacterBlock),
      issue: "缺少單字字源：主、義",
    },
  ])("rejects etymology that does not match the query: $name", ({ query, blocks, issue }) => {
    expect(findResponseIssue(createResponse([{ meaning: "意思。" }], blocks), false, query)).toContain(issue);
  });
});
