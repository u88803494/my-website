import { getPostPath } from "./post-path";

/**
 * Slugs of the articles featured on the resume page, in display order.
 *
 * Hand-picked from Medium's own stats (the blog has no view counts), so this
 * list is curated by hand rather than derived from the posts. To change it,
 * edit this array — a slug that no longer matches a post fails the build.
 */
export const FEATURED_ARTICLE_SLUGS: readonly string[] = [
  "ai-溝通老是失敗-我花不到三小時-做了一個-ai-的-ai-當解方",
  "ai-不是取代你-而是強化你-一位工程師的四大-ai-生產力實戰報告",
  "善用-ai-使得結果-從一張圖看-ai-時代的開發心法",
  "ai-不替你思考-它讓你思考得更純粹",
  "人生重構-day39-掌握時間-挑戰自我-鐵人賽總結與心得",
  "人生重構-day28-再戰新產品-規劃-web-架構",
  "人生重構-day25-深入前端-再戰產品優化升級",
  "人生重構-day17-發揮前端能力-完成各種設計",
  "從-react-到-nextjs-typescript-在醫療視訊看診公司的開發之旅",
  "讓-windows-也可以客製化-terminal-基礎設定篇",
  "前端中階-js令人搞不懂的地方-物件導向",
  "後端基礎-資料庫補充-view-stored-procedure-與-trigger",
  "後端基礎-資安細節隨手筆記",
  "後端基礎-php-的內建-session-機制",
  "後端基礎概念",
  "前端基礎-從假資料到真資料-ajax-與-api-串接",
];

/**
 * Slugs of the "latest" articles on the resume page, newest first.
 *
 * Hand-picked too: the resume shows what is worth an employer's time, not
 * simply whatever was published last (recent posts include personal essays).
 * Update this when a new post should take a slot.
 */
export const LATEST_ARTICLE_SLUGS: readonly string[] = [
  "ai-時代-我重新找回了自己想成為的人",
  "zod-的魔法-為什麼它能-定義一次-享受兩次",
];

/** The post fields the resume cards need. */
export interface ResumeSourcePost {
  date: string;
  description: string;
  draft: boolean;
  readTime: string;
  slug: string;
  subtitle?: string;
  tags: string[];
  title: string;
}

/** A resume-page article card, already resolved to an in-site link. */
export interface ResumeArticle {
  description: string;
  href: string;
  publishedDate: string;
  readTime: string;
  subtitle?: string;
  tags: string[];
  title: string;
}

export interface ResumeArticles {
  featured: ResumeArticle[];
  latest: ResumeArticle[];
}

const toResumeArticle = (post: ResumeSourcePost): ResumeArticle => ({
  description: post.description,
  href: getPostPath(post),
  publishedDate: post.date,
  readTime: post.readTime,
  subtitle: post.subtitle,
  tags: post.tags,
  title: post.title,
});

/**
 * Builds the resume page's article cards from blog posts.
 *
 * Both sections are hand-picked slug lists, shown in the given order.
 *
 * Throws when a slug has no published post, so a renamed or unpublished
 * article fails the build instead of silently leaving a hole.
 */
export function buildResumeArticles(
  posts: readonly ResumeSourcePost[],
  featuredSlugs: readonly string[] = FEATURED_ARTICLE_SLUGS,
  latestSlugs: readonly string[] = LATEST_ARTICLE_SLUGS,
): ResumeArticles {
  const bySlug = new Map(posts.filter((post) => !post.draft).map((post) => [post.slug, post]));

  const pick = (slugs: readonly string[], section: string): ResumeArticle[] =>
    slugs.map((slug) => {
      const post = bySlug.get(slug);
      if (!post) {
        throw new Error(`Resume ${section} article "${slug}" has no published post`);
      }
      return toResumeArticle(post);
    });

  return { featured: pick(featuredSlugs, "featured"), latest: pick(latestSlugs, "latest") };
}
