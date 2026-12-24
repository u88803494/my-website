import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { absoluteUrl, retiredFileRedirects, siteConfig } from "../siteConfig";

const APP_ROOT = path.resolve(__dirname, "../../..");
const SOURCE_EXTENSIONS = [".ts", ".tsx"];

// Job titles that do not mean the current title, e.g. past roles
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

const findFilesMatching = (pattern: RegExp, exemptFiles: string[] = []): string[] =>
  sourceFiles.filter(
    (file) => !exemptFiles.includes(file) && pattern.test(readFileSync(path.join(APP_ROOT, file), "utf8")),
  );

const escapeRegExp = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Matches the profile URL itself, but not longer URLs below it such as an article or a repo. */
const profilePattern = (url: string): RegExp => new RegExp(`${escapeRegExp(url.replace(/\/$/, ""))}/?(?![\\w/-])`);

const { portrait, resumePdf, social } = siteConfig;
const files = [portrait, resumePdf.en, resumePdf["zh-Hant"]];

const HARDCODED_HINT = "These files hardcode a shared value. Read it from siteConfig instead.";

describe("siteConfig", () => {
  it("builds absolute URLs", () => {
    expect(absoluteUrl("/")).toBe(`${siteConfig.url}/`);
    expect(absoluteUrl("/about")).toBe(`${siteConfig.url}/about`);
  });

  it.each(files.map(({ path: file }) => file))("points to an existing file: %s", (file) => {
    expect(existsSync(path.join(APP_ROOT, "public", file)), `public${file} does not exist`).toBe(true);
  });

  it("has deleted every retired file", () => {
    const remaining = retiredFileRedirects
      .map(({ source }) => source)
      .filter((source) => existsSync(path.join(APP_ROOT, "public", source)));

    expect(remaining, "Delete these retired files from public/").toEqual([]);
  });

  it("has no resume PDF that siteConfig does not use", () => {
    const current = [resumePdf.en.path, resumePdf["zh-Hant"].path].map((file) => path.basename(file));
    const unused = readdirSync(path.join(APP_ROOT, "public/documents")).filter(
      (file) => file.endsWith(".pdf") && !current.includes(file),
    );

    expect(unused, "Delete these PDFs and add their paths to retiredPaths").toEqual([]);
  });

  it.each([siteConfig.url, siteConfig.email, portrait.path, resumePdf.en.path, resumePdf["zh-Hant"].path])(
    "is the only place that contains %s",
    (value) => {
      expect(findFilesMatching(new RegExp(escapeRegExp(value))), HARDCODED_HINT).toEqual([]);
    },
  );

  it.each(Object.values(social))("is the only place that contains the profile link %s", (url) => {
    expect(findFilesMatching(profilePattern(url)), HARDCODED_HINT).toEqual([]);
  });

  it.each(["", "/", '"', "`", "'"])("detects a hardcoded profile link followed by %j", (ending) => {
    expect(profilePattern(social.github).test(`${social.github}${ending}`)).toBe(true);
    expect(profilePattern(social.github).test(`${social.github}/react_blog`)).toBe(false);
  });

  it.each(Object.values(siteConfig.jobTitle))("is the only place that contains the job title %s", (title) => {
    expect(
      findFilesMatching(new RegExp(escapeRegExp(title)), JOB_TITLE_EXEMPT_FILES),
      `${HARDCODED_HINT} If the text does not mean the current job title, add the file to JOB_TITLE_EXEMPT_FILES.`,
    ).toEqual([]);
  });
});
