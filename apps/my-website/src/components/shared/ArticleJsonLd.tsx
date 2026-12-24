import { absoluteUrl, siteConfig } from "@/constants/siteConfig";
import { getPostUrl } from "@/lib/content/posts";
import { formatDateISO8601 } from "@/lib/date-formatting";
import type { Post } from "#site/content";

import { DEFAULT_OG_IMAGE_URL } from "./rootMetadata";

interface ArticleJsonLdProps {
  post: Post;
}

export function ArticleJsonLd({ post }: ArticleJsonLdProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: post.thumbnail ?? DEFAULT_OG_IMAGE_URL,
    datePublished: formatDateISO8601(post.date),
    dateModified: formatDateISO8601(post.updatedDate ?? post.date),
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
      image: absoluteUrl(siteConfig.portrait.path),
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.organization,
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(siteConfig.portrait.path),
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      // Must match the canonical URL from generateMetadata exactly, or Google
      // sees two different URLs for the same page — getPostUrl() is the single
      // source both go through.
      "@id": getPostUrl(post),
    },
  };

  // JSON.stringify never escapes "<", so a title/description containing the
  // literal substring "</script>" would close this tag early at the HTML
  // parser level and let whatever follows execute as live markup.
  const json = JSON.stringify(schema).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} suppressHydrationWarning />;
}
