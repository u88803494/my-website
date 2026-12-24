import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/constants/siteConfig";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin/"],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
