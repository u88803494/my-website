import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import {
  buildResumeArticles,
  FEATURED_ARTICLE_SLUGS,
  LATEST_ARTICLE_SLUGS,
  type ResumeSourcePost,
} from "../resume-articles";

const makePost = (overrides: Partial<ResumeSourcePost> & Pick<ResumeSourcePost, "slug">): ResumeSourcePost => ({
  date: "2025-01-01T00:00:00.000Z",
  description: "desc",
  draft: false,
  readTime: "3 min read",
  tags: ["a"],
  title: `title ${overrides.slug}`,
  ...overrides,
});

describe("buildResumeArticles", () => {
  const posts = [
    makePost({ date: "2025-03-01T00:00:00.000Z", slug: "newest" }),
    makePost({ date: "2025-02-01T00:00:00.000Z", slug: "中文-文章" }),
    makePost({ date: "2025-01-01T00:00:00.000Z", slug: "oldest" }),
    makePost({ date: "2025-04-01T00:00:00.000Z", draft: true, slug: "a-draft" }),
  ];

  it("shows the latest slugs in the given order, not by date", () => {
    const { latest } = buildResumeArticles(posts, [], ["oldest", "newest"]);

    expect(latest.map(({ title }) => title)).toEqual(["title oldest", "title newest"]);
  });

  it("keeps featured posts in the order of the slug list", () => {
    const { featured } = buildResumeArticles(posts, ["oldest", "newest"], []);

    expect(featured.map(({ title }) => title)).toEqual(["title oldest", "title newest"]);
  });

  it("links to the in-site blog with an encoded slug", () => {
    const { featured } = buildResumeArticles(posts, ["中文-文章"], []);

    expect(featured[0]?.href).toBe(`/blog/${encodeURIComponent("中文-文章")}`);
    expect(featured[0]?.href).not.toMatch(/medium\.com/);
  });

  it("throws when a featured or latest slug has no published post", () => {
    expect(() => buildResumeArticles(posts, ["missing"], [])).toThrow(/missing/);
    expect(() => buildResumeArticles(posts, ["a-draft"], [])).toThrow(/a-draft/);
    expect(() => buildResumeArticles(posts, [], ["missing"])).toThrow(/latest.*missing/);
  });
});

describe("resume slug lists", () => {
  const contentDir = path.resolve(__dirname, "../../../../content/blog");
  const publishedSlugs = new Set(
    readdirSync(contentDir)
      .filter((file) => file.endsWith(".mdx"))
      .map((file) => readFileSync(path.join(contentDir, file), "utf8").split("---")[1] ?? "")
      .filter((frontmatter) => !/^draft:\s*true/m.test(frontmatter))
      .map((frontmatter) =>
        frontmatter
          .match(/^slug:\s*(.+)$/m)?.[1]
          ?.trim()
          .replace(/^["']|["']$/g, ""),
      )
      .filter((slug): slug is string => Boolean(slug)),
  );

  it("has no duplicates, within or across the featured and latest lists", () => {
    const all = [...FEATURED_ARTICLE_SLUGS, ...LATEST_ARTICLE_SLUGS];

    expect(new Set(all).size).toBe(all.length);
  });

  it("only lists slugs of published posts", () => {
    for (const slug of [...FEATURED_ARTICLE_SLUGS, ...LATEST_ARTICLE_SLUGS]) {
      expect(publishedSlugs.has(slug), slug).toBe(true);
    }
  });
});
