import { siteConfig } from "@/constants/siteConfig";
import { experiences as traditionalChineseExperiences } from "@/data/experienceData";
import { projects as traditionalChineseProjects } from "@/data/projectData";
import { skillData } from "@/data/skillData";

import type { ResumeContent } from "../types/resumeContent.types";

export const traditionalChineseResumeContent: ResumeContent = {
  contact: {
    availability: {
      responseLabel: "回覆時間：",
      responseValue: "通常在24小時內回覆郵件",
      rolesLabel: "尋找職位：",
      rolesValue: "前端工程師、全端工程師（台灣、新加坡或遠端皆可）",
      skillsLabel: "技能專長：",
      skillsValue: "React、Next.js、TypeScript、前端開發",
    },
    copiedLabel: "已複製",
    copyLabel: "複製",
    description:
      "如果您對我的經歷感興趣，或者有任何工作機會，歡迎與我聊聊！我人在台灣，台灣與新加坡職缺皆可，也接受遠端。",
    emailDescription: "最佳的聯絡方式，我通常會在24小時內回覆",
    emailHeading: "Email",
    heading: "讓我們一起工作",
    platformDescriptions: ["GitHub - 程式碼", "LinkedIn - 履歷", "部落格 - 文章", "Email - 直接聯絡"],
    platformsDescription: "也可以透過以下平台了解更多關於我的資訊",
    platformsHeading: "其他平台",
  },
  contactLinkLocale: "zh-Hant",
  education: {
    description: "我的學習歷程與背景",
    heading: "學歷與進修",
    items: [
      { description: "學員", highlight: true, period: "Apr 2019 ~ Dec 2019", title: "程式導師實驗計畫第三期" },
      { description: "學士學位，化學與材料工程學系", highlight: false, period: "2009 ~ 2011", title: "明新科技大學" },
      { description: "副學士學位，化學工程", highlight: false, period: "2007 ~ 2009", title: "義守大學" },
    ],
  },
  featuredProjects: {
    collapseLabel: "收合",
    description: "探索我的技術旅程，從學習階段到專業開發的完整作品集",
    developmentOnlyLabel: "[僅開發模式]",
    heading: "精選專案 Featured Projects",
    projects: traditionalChineseProjects,
    showMoreLabel: "看更多專案",
    techStackLabel: "技術棧",
  },
  hero: {
    greeting: "Hi, I'm ",
    imageAlt: "Henry Lee's photo",
    name: siteConfig.name,
    paragraphs: [
      `${siteConfig.yearsOfExperience} 年以上 Web 開發經驗的 ${siteConfig.jobTitle.en}，專長是 React、Next.js、TypeScript 與生成式 AI 應用。`,
      "做過遠距醫療視訊看診、點數行銷後台、監視器整合系統與媒合平台，也獨立開發 AI Chat、AI Dictionary、AI Analyzer 等 AI 產品，並部署上線於個人網站。",
      "2023 年起把 AI 導入日常開發，目前以 Claude Code 建立先寫規格再實作的開發流程。",
    ],
    resumeDownload: {
      fileName: siteConfig.resumePdf["zh-Hant"].fileName,
      href: siteConfig.resumePdf["zh-Hant"].path,
      label: "Download Resume",
      tooltip: "下載我的履歷 PDF 檔案",
    },
    subtitle: "Frontend · AI · Full-Stack Web Development",
    title: siteConfig.jobTitle.en,
    workCta: { label: "View My Work", tooltip: "瀏覽我的精選專案作品" },
  },
  locale: "zh-Hant",
  mediumArticles: {
    articleTypeLabel: "Blog 文章",
    blogCta: "前往我的部落格",
    dateLocale: "zh-TW",
    description: "寫程式、學習與生活的筆記，記錄成長的每一步。",
    featuredHeading: "⭐ 精選文章",
    heading: "文章 Articles",
    latestHeading: "📰 近期文章",
    mobileHeadingLines: ["文章", "Articles"],
    nextLabel: "下一頁",
    pauseLabel: "暫停",
    playLabel: "播放",
    previousLabel: "上一頁",
    readArticleLabel: "閱讀文章",
    slideLabelTemplate: "前往第 {number} 張",
  },
  skills: {
    categories: skillData,
    description: "我在軟體開發領域的技能分佈，從核心專長到各種涉獵的技術棧",
    heading: "Skills",
    languages: { heading: "語言能力", items: ["中文（母語）", "英文（中級 Intermediate）"] },
  },
  workExperience: {
    achievementHeading: "主要成就",
    achievementSeparator: "：",
    description: "我的職涯發展歷程",
    experiences: traditionalChineseExperiences,
    heading: "Work Experience",
  },
};
