import type { Metadata } from "next";

import PersonJsonLd from "@/components/shared/PersonJsonLd";
import { absoluteUrl, siteConfig } from "@/constants/siteConfig";
import ResumeFeature, { traditionalChineseResumeContent } from "@/features/resume";
import { getAllPosts } from "@/lib/content/posts";
import { buildResumeArticles } from "@/lib/content/resume-articles";

const description = "Henry Lee 的繁體中文履歷，展示前端、AI 與全端 Web 開發經驗、專案作品、專業技能與技術文章。";
const title = `Henry Lee - ${siteConfig.jobTitle["zh-Hant"]}繁中履歷`;

export const metadata: Metadata = {
  alternates: {
    canonical: absoluteUrl("/resume-zh"),
  },
  description,
  openGraph: {
    description,
    images: [
      {
        alt: "Henry Lee 頭像",
        height: siteConfig.portrait.height,
        url: absoluteUrl(siteConfig.portrait.path),
        width: siteConfig.portrait.width,
      },
    ],
    title,
    type: "profile",
    url: absoluteUrl("/resume-zh"),
  },
  title,
  twitter: {
    card: "summary",
    description,
    images: [absoluteUrl(siteConfig.portrait.path)],
    title,
  },
};

const TraditionalChineseResumePage: React.FC = () => {
  return (
    <>
      <PersonJsonLd jobTitle={siteConfig.jobTitle["zh-Hant"]} url={absoluteUrl("/resume-zh")} />
      <ResumeFeature articles={buildResumeArticles(getAllPosts())} content={traditionalChineseResumeContent} />
    </>
  );
};

export default TraditionalChineseResumePage;
