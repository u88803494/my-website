import type { NextConfig } from "next";

import { retiredFileRedirects } from "./src/constants/siteConfig";

/**
 * Next.js configuration
 *
 * @see https://nextjs.org/docs/app/api-reference/next-config-js
 */
const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
  },

  /**
   * Transpile workspace packages for proper React Context sharing
   * Required for monorepo packages to work correctly with React Query
   */
  transpilePackages: [
    "@packages/blog",
    "@packages/medium-blog",
    "@packages/shared",
    "@packages/ai-dictionary",
    "@packages/ai-analyzer",
  ],

  /**
   * Prevent bundling server-only packages in client code
   * Required for pino and pino-pretty to work correctly
   */
  serverExternalPackages: ["pino", "pino-pretty"],

  /**
   * Standard browser security headers for every page, file and API response.
   * The site uses no camera, microphone or location, and is not meant to be
   * shown inside other sites' frames.
   */
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
        { key: "Permissions-Policy", value: "camera=(), geolocation=(), microphone=()" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
      ],
    },
  ],

  /**
   * - /projects had no content of its own, so send it to the projects section
   *   on the homepage. statusCode 301 (not `permanent: true`, which is a 308).
   *   Delete this rule when a real /projects page ships (issue #79).
   * - Links to retired resume PDFs and the old portrait go to the current files.
   *   Temporary redirects, because the targets change with every update.
   *   The list comes from retiredPaths in siteConfig.
   */
  redirects: async () => [
    {
      source: "/projects",
      destination: "/#featured-projects",
      statusCode: 301,
    },
    ...retiredFileRedirects,
  ],
};

export default nextConfig;
