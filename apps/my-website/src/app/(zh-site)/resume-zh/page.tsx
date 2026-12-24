import type { Metadata } from "next";

import PersonJsonLd from "@/components/shared/PersonJsonLd";
import ResumeFeature, { traditionalChineseResumeContent } from "@/features/resume";
import { getAllPosts } from "@/lib/content/posts";
import { buildResumeArticles } from "@/lib/content/resume-articles";

const description = "Henry Lee 的繁體中文履歷，展示前端、AI 與全端 Web 開發經驗、專案作品、專業技能與技術文章。";
const title = "Henry Lee - 資深軟體工程師繁中履歷";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://henryleelab.com/resume-zh",
  },
  description,
  openGraph: {
    description,
    images: [
      {
        alt: "Henry Lee 頭像",
        height: 1000,
        url: "https://henryleelab.com/images/henry-lee-portrait-20261224.jpeg",
        width: 1000,
      },
    ],
    title,
    type: "profile",
    url: "https://henryleelab.com/resume-zh",
  },
  title,
  twitter: {
    card: "summary",
    description,
    images: ["https://henryleelab.com/images/henry-lee-portrait-20261224.jpeg"],
    title,
  },
};

const TraditionalChineseResumePage: React.FC = () => {
  return (
    <>
      <PersonJsonLd jobTitle="資深軟體工程師" url="https://henryleelab.com/resume-zh" />
      <ResumeFeature articles={buildResumeArticles(getAllPosts())} content={traditionalChineseResumeContent} />
    </>
  );
};

export default TraditionalChineseResumePage;
