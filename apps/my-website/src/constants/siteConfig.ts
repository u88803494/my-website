/**
 * 網站共用資料的唯一來源。
 *
 * 換職稱、年資、連結、大頭照或履歷 PDF 時，只需要放入新檔案並修改這裡。
 * 經歷、專案、技能放在各自的資料檔。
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
    // 舊檔名會自動轉到目前的照片
    retiredPaths: ["/images/my-photo.jpeg"],
    width: 1000,
  },
  // fileName 是訪客下載後看到的檔名；換檔案時把舊路徑移到 retiredPaths，舊連結才不會失效
  resumePdf: {
    en: {
      fileName: "Henry-Lee-Resume-EN-2026.pdf",
      path: "/documents/henry-lee-resume-en-20261223.pdf",
      retiredPaths: ["/documents/henry-lee-resume-en-20260823.pdf"],
    },
    "zh-Hant": {
      fileName: "Henry-Lee-Resume-2026.pdf",
      path: "/documents/henry-lee-resume-20261224.pdf",
      retiredPaths: ["/documents/henry-lee-resume-20260822.pdf", "/documents/henry-lee-resume-20261223.pdf"],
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

/** 把站內路徑轉成完整網址，例如 `/about` → `https://henryleelab.com/about` */
export const absoluteUrl = (path: `/${string}` = "/"): string => `${siteConfig.url}${path}`;

/** 舊檔案轉到目前檔案的規則，供 next.config.ts 使用 */
export const retiredFileRedirects = [
  siteConfig.portrait,
  siteConfig.resumePdf.en,
  siteConfig.resumePdf["zh-Hant"],
].flatMap(({ path, retiredPaths }) => retiredPaths.map((source) => ({ destination: path, permanent: false, source })));
