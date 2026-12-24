import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { absoluteUrl, retiredFileRedirects, siteConfig } from "../siteConfig";

const APP_ROOT = path.resolve(__dirname, "../../..");
const SOURCE_EXTENSIONS = [".ts", ".tsx"];

// 經歷裡的職稱是當時的職稱，不跟著目前的職稱改
const JOB_TITLE_EXEMPT_FILES = ["src/data/experienceData.tsx", "src/features/resume/data/englishExperienceData.ts"];

const sourceFiles = [
  "next.config.ts",
  ...readdirSync(path.join(APP_ROOT, "src"), { recursive: true, encoding: "utf8" }).map((file) =>
    path.join("src", file),
  ),
].filter(
  (file) =>
    SOURCE_EXTENSIONS.includes(path.extname(file)) &&
    !file.includes("__tests__") &&
    file !== path.join("src", "constants", "siteConfig.ts"),
);

const findFilesContaining = (value: string, exemptFiles: string[] = []): string[] =>
  sourceFiles.filter(
    (file) => !exemptFiles.includes(file) && readFileSync(path.join(APP_ROOT, file), "utf8").includes(value),
  );

const { portrait, resumePdf, social } = siteConfig;
const files = [portrait, resumePdf.en, resumePdf["zh-Hant"]];

describe("siteConfig", () => {
  it("builds absolute URLs", () => {
    expect(absoluteUrl()).toBe(`${siteConfig.url}/`);
    expect(absoluteUrl("/about")).toBe(`${siteConfig.url}/about`);
  });

  it.each(files.map(({ path: file }) => file))("points to an existing file: %s", (file) => {
    expect(existsSync(path.join(APP_ROOT, "public", file))).toBe(true);
  });

  it("redirects every retired file, and never redirects a file that still exists", () => {
    expect(retiredFileRedirects).toHaveLength(files.flatMap(({ retiredPaths }) => retiredPaths).length);

    for (const { destination, source } of retiredFileRedirects) {
      expect(source).not.toBe(destination);
      expect(existsSync(path.join(APP_ROOT, "public", source))).toBe(false);
    }
  });

  it.each([
    siteConfig.url,
    siteConfig.email,
    portrait.path,
    resumePdf.en.path,
    resumePdf["zh-Hant"].path,
    // 結尾引號用來區分個人頁與其底下的文章、repo 網址
    ...Object.values(social).map((url) => `${url}"`),
  ])("is the only place that contains %s", (value) => {
    expect(findFilesContaining(value)).toEqual([]);
  });

  it.each(Object.values(siteConfig.jobTitle))("is the only place that contains the job title %s", (title) => {
    expect(findFilesContaining(title, JOB_TITLE_EXEMPT_FILES)).toEqual([]);
  });
});
