import { existsSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { englishResumeContent, traditionalChineseResumeContent } from "../resumeContent";

const publicDirectory = join(__dirname, "../../../../../public");

describe("resume content contracts", () => {
  it("keeps experience facts aligned between languages", () => {
    const english = englishResumeContent.workExperience.experiences;
    const traditionalChinese = traditionalChineseResumeContent.workExperience.experiences;

    expect(english).toHaveLength(traditionalChinese.length);
    expect(english.map(({ logoUrl, period }) => ({ logoUrl, period }))).toEqual(
      traditionalChinese.map(({ logoUrl, period }) => ({ logoUrl, period: period?.replace(" ~ ", " - ") })),
    );
  });

  it("keeps achievement groups, summaries, and tech stacks aligned between languages", () => {
    const toShape = (content: typeof englishResumeContent) =>
      content.workExperience.experiences.map((experience) => ({
        groups: experience.achievementGroups.map(({ achievements, title }) => ({
          achievementCount: achievements.length,
          hasTitle: Boolean(title),
        })),
        hasRole: Boolean(experience.role),
        hasSummary: Boolean(experience.summary),
        techStackSizes: experience.techStackGroups.map(({ items }) => items.length),
      }));

    expect(toShape(englishResumeContent)).toEqual(toShape(traditionalChineseResumeContent));
  });

  it("keeps project facts aligned between languages", () => {
    const english = englishResumeContent.featuredProjects.projects;
    const traditionalChinese = traditionalChineseResumeContent.featuredProjects.projects;

    expect(english).toHaveLength(traditionalChinese.length);
    expect(english.map(({ imageUrl }) => imageUrl)).toEqual(traditionalChinese.map(({ imageUrl }) => imageUrl));
    expect(english.map(({ techStack }) => techStack.length)).toEqual(
      traditionalChinese.map(({ techStack }) => techStack.length),
    );
    expect(english.map((project) => project.links.map(({ type, url }) => ({ type, url })))).toEqual(
      traditionalChinese.map((project) => project.links.map(({ type, url }) => ({ type, url }))),
    );
  });

  it("provides semantic types and localized labels for every project link", () => {
    for (const content of [englishResumeContent, traditionalChineseResumeContent]) {
      for (const project of content.featuredProjects.projects) {
        for (const link of project.links) {
          expect(["article", "live", "source"]).toContain(link.type);
          expect(link.label.trim()).not.toBe("");
          expect(link.url.trim()).not.toBe("");
        }
      }
    }
  });

  it("points the articles section at the in-site blog, with no Medium wording", () => {
    for (const content of [englishResumeContent, traditionalChineseResumeContent]) {
      expect(JSON.stringify(content.mediumArticles)).not.toMatch(/medium/i);
      expect(content.mediumArticles.blogCta.trim()).not.toBe("");
    }
  });

  it("keeps skill category identities aligned", () => {
    expect(englishResumeContent.skills.categories.map(({ id }) => id)).toEqual(
      traditionalChineseResumeContent.skills.categories.map(({ id }) => id),
    );
  });

  it("uses route-appropriate locales and downloadable resume facts", () => {
    expect(englishResumeContent.locale).toBe("en");
    expect(englishResumeContent.mediumArticles.dateLocale).toBe("en-US");
    expect(traditionalChineseResumeContent.locale).toBe("zh-Hant");
    expect(traditionalChineseResumeContent.mediumArticles.dateLocale).toBe("zh-TW");

    for (const content of [englishResumeContent, traditionalChineseResumeContent]) {
      expect(content.hero.resumeDownload.href).toMatch(/^\/documents\/.*\.pdf$/);
      expect(content.hero.resumeDownload.fileName).toMatch(/\.pdf$/);
      expect(existsSync(join(publicDirectory, content.hero.resumeDownload.href))).toBe(true);
    }
  });
});
