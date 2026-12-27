/**
 * Single source of truth for site-wide facts.
 *
 * To change the job title, links, portrait or resume PDFs, add any new file and edit
 * only this config. Experience, projects and skills live in their own data files.
 */
export const siteConfig = {
  email: "yhlscallop@gmail.com",
  jobTitle: {
    en: "Senior Software Engineer",
    "zh-Hant": "資深軟體工程師",
  },
  name: "Henry Lee",
  organization: "Henry Lee Lab",
  portrait: {
    height: 1000,
    path: "/images/henry-lee-portrait-20261224.jpeg",
    // Old paths redirect to the current portrait
    retiredPaths: ["/images/my-photo.jpeg", "/images/henry-lee-portrait.jpeg"],
    width: 1000,
  },
  // fileName is what visitors get when downloading. Move the old path to retiredPaths when
  // replacing a PDF, or links to it will break.
  resumePdf: {
    en: {
      fileName: "Henry-Lee-Resume-EN-2026.pdf",
      path: "/documents/henry-lee-resume-en-20261227.pdf",
      retiredPaths: [
        "/documents/henry-lee-resume-en-20260823.pdf",
        "/documents/henry-lee-resume-en-20261223.pdf",
        "/documents/henry-lee-resume-en-20261225.pdf",
      ],
    },
    "zh-Hant": {
      fileName: "Henry-Lee-Resume-2026.pdf",
      path: "/documents/henry-lee-resume-20261227.pdf",
      retiredPaths: [
        "/documents/henry-lee-resume-20260822.pdf",
        "/documents/henry-lee-resume-20261223.pdf",
        "/documents/henry-lee-resume-20261224.pdf",
        "/documents/henry-lee-resume-20261225.pdf",
      ],
    },
  },
  social: {
    cake: "https://www.cake.me/yuhao-lee",
    github: "https://github.com/u88803494",
    linkedin: "https://www.linkedin.com/in/henryleelab/",
    medium: "https://medium.com/@hugh-program-learning-diary-js",
  },
  url: "https://henryleelab.com",
  yearsOfExperience: 5,
} as const;

/** Turns a site path into a full URL, e.g. `/about` → `https://henryleelab.com/about` */
export const absoluteUrl = (path: `/${string}`): string => `${siteConfig.url}${path}`;

/** Redirects from retired files to the current ones, used by next.config.ts */
export const retiredFileRedirects = [
  siteConfig.portrait,
  siteConfig.resumePdf.en,
  siteConfig.resumePdf["zh-Hant"],
].flatMap(({ path, retiredPaths }) => retiredPaths.map((source) => ({ destination: path, permanent: false, source })));
