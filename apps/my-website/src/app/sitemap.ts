import type { MetadataRoute } from "next";

import { absoluteUrl, siteConfig } from "@/constants/siteConfig";
import { LEGAL_LAST_UPDATED } from "@/features/legal";
import { getAllPosts, getPostUrl } from "@/lib/content/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const allPosts = getAllPosts();

  const blogEntries: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/blog"),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...allPosts.map((post) => ({
      url: getPostUrl(post),
      lastModified: post.updatedDate ?? post.date,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: absoluteUrl("/about"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/resume-zh"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    // /projects redirects to the homepage projects section, so it stays out of the sitemap.
    {
      url: absoluteUrl("/ai-dictionary"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: absoluteUrl("/ai-analyzer"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: absoluteUrl("/ai-chat"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: absoluteUrl("/privacy"),
      lastModified: LEGAL_LAST_UPDATED.privacy,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: absoluteUrl("/terms"),
      lastModified: LEGAL_LAST_UPDATED.terms,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  return [...staticPages, ...blogEntries];
}
