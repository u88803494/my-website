import type { Metadata } from "next";

import { absoluteUrl, siteConfig } from "@/constants/siteConfig";

// A page that defines its own openGraph object completely overrides this default (Next.js
// metadata merging is object replacement, not a deep merge), so pages without a dedicated
// share image (e.g. blog posts, the blog list) must fall back to this image explicitly —
// it is not inherited automatically
export const DEFAULT_OG_IMAGE_URL = absoluteUrl(siteConfig.portrait.path);

const sharedMetadata: Metadata = {
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  robots: "index, follow",
};

export const englishRootMetadata: Metadata = {
  ...sharedMetadata,
  description: `Henry Lee's personal website — ${siteConfig.jobTitle.en} specializing in Frontend, AI, and Full-Stack Web Development.`,
  keywords: [
    "Henry Lee",
    siteConfig.jobTitle.en,
    "Full-Stack Engineer",
    "Next.js",
    "React",
    "TypeScript",
    "AI-native products",
    "portfolio",
  ],
  openGraph: {
    description: `${siteConfig.jobTitle.en} Henry Lee's personal website, featuring frontend architecture, AI-native products, and full-stack web development.`,
    images: [
      {
        alt: "Portrait of Henry Lee",
        height: siteConfig.portrait.height,
        url: DEFAULT_OG_IMAGE_URL,
        width: siteConfig.portrait.width,
      },
    ],
    title: `Henry Lee - ${siteConfig.jobTitle.en}`,
    type: "website",
  },
  title: `Henry Lee - ${siteConfig.jobTitle.en}`,
  twitter: {
    card: "summary",
    description: `${siteConfig.jobTitle.en} Henry Lee's personal website, featuring frontend architecture, AI-native products, and full-stack web development.`,
    images: [DEFAULT_OG_IMAGE_URL],
    title: `Henry Lee - ${siteConfig.jobTitle.en}`,
  },
};

export const traditionalChineseRootMetadata: Metadata = {
  ...sharedMetadata,
  description: `Henry Lee 的個人網站，${siteConfig.jobTitle["zh-Hant"]}，專精 Frontend、AI 與全端 Web 開發。`,
  keywords: [
    "Henry Lee",
    siteConfig.jobTitle["zh-Hant"],
    "前端工程師",
    "全端工程師",
    "Next.js",
    "React",
    "TypeScript",
    "AI",
    "作品集",
    "技術部落格",
  ],
  openGraph: {
    description: `${siteConfig.jobTitle["zh-Hant"]} Henry Lee 的個人網站，專精 Frontend、AI 與全端 Web 開發。${siteConfig.jobTitle.en} portfolio, specializing in frontend, AI, and full-stack web development.`,
    images: [
      {
        alt: "Henry Lee 頭像 Henry Lee Portrait",
        height: siteConfig.portrait.height,
        url: DEFAULT_OG_IMAGE_URL,
        width: siteConfig.portrait.width,
      },
    ],
    title: `Henry Lee - ${siteConfig.jobTitle["zh-Hant"]} | Henry Lee's Personal Website`,
    type: "website",
  },
  title: `Henry Lee - ${siteConfig.jobTitle["zh-Hant"]}`,
  twitter: {
    card: "summary",
    description: `${siteConfig.jobTitle["zh-Hant"]} Henry Lee 的個人網站，專精 Frontend、AI 與全端 Web 開發。${siteConfig.jobTitle.en} portfolio, specializing in frontend, AI, and full-stack web development.`,
    images: [DEFAULT_OG_IMAGE_URL],
    title: `Henry Lee - ${siteConfig.jobTitle["zh-Hant"]} | Henry Lee's Personal Website`,
  },
};
