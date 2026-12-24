import type { Metadata } from "next";

import PersonJsonLd from "@/components/shared/PersonJsonLd";
import { absoluteUrl, siteConfig } from "@/constants/siteConfig";
import ResumeFeature, { englishResumeContent } from "@/features/resume";
import { getAllPosts } from "@/lib/content/posts";
import { buildResumeArticles } from "@/lib/content/resume-articles";

const description = `${siteConfig.jobTitle.en} Henry Lee's resume, featuring frontend architecture, AI-native products, full-stack engineering, and professional experience.`;
const title = `Henry Lee - ${siteConfig.jobTitle.en}`;

export const metadata: Metadata = {
  alternates: {
    canonical: absoluteUrl("/"),
  },
  description,
  openGraph: {
    description,
    images: [
      {
        alt: "Portrait of Henry Lee",
        height: siteConfig.portrait.height,
        url: absoluteUrl(siteConfig.portrait.path),
        width: siteConfig.portrait.width,
      },
    ],
    title,
    type: "profile",
    url: absoluteUrl("/"),
  },
  title,
  twitter: {
    card: "summary",
    description,
    images: [absoluteUrl(siteConfig.portrait.path)],
    title,
  },
};

const HomePage: React.FC = () => {
  return (
    <>
      <PersonJsonLd jobTitle={siteConfig.jobTitle.en} url={absoluteUrl("/")} />
      <ResumeFeature articles={buildResumeArticles(getAllPosts())} content={englishResumeContent} />
    </>
  );
};

export default HomePage;
