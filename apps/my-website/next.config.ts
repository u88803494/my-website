import type { NextConfig } from "next";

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
   * - /projects had no content of its own, so send it to the projects section
   *   on the homepage. statusCode 301 (not `permanent: true`, which is a 308).
   *   Delete this rule when a real /projects page ships (issue #79).
   * - Links to retired resume PDFs and the old portrait go to the current files.
   *   Temporary redirects, because the targets change with every update.
   */
  redirects: async () => [
    {
      source: "/projects",
      destination: "/#featured-projects",
      statusCode: 301,
    },
    {
      source: "/images/my-photo.jpeg",
      destination: "/images/henry-lee-portrait-20261224.jpeg",
      permanent: false,
    },
    {
      source: "/documents/henry-lee-resume-20260822.pdf",
      destination: "/documents/henry-lee-resume-20261224.pdf",
      permanent: false,
    },
    {
      source: "/documents/henry-lee-resume-20261223.pdf",
      destination: "/documents/henry-lee-resume-20261224.pdf",
      permanent: false,
    },
    {
      source: "/documents/henry-lee-resume-en-20260823.pdf",
      destination: "/documents/henry-lee-resume-en-20261223.pdf",
      permanent: false,
    },
  ],
};

export default nextConfig;
