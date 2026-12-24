import { siteConfig } from "@/constants/siteConfig";

import type { ResumeContent } from "../types/resumeContent.types";
import { englishExperiences } from "./englishExperienceData";
import { englishProjects } from "./englishProjectData";
import { englishSkills } from "./englishSkillData";

export const englishResumeContent: ResumeContent = {
  contact: {
    availability: {
      responseLabel: "Response time:",
      responseValue: "I usually reply within 24 hours",
      rolesLabel: "Open to:",
      rolesValue: "Frontend and full-stack roles in Taiwan, Singapore, or remote",
      skillsLabel: "Core strengths:",
      skillsValue: "React, Next.js, TypeScript, and frontend architecture",
    },
    copiedLabel: "Copied",
    copyLabel: "Copy",
    description:
      "Interested in my experience or working together? I am based in Taiwan, open to relocating to Singapore, and also open to remote roles. I would be glad to connect.",
    emailDescription: "The best way to reach me. I usually reply within 24 hours.",
    emailHeading: "Email",
    heading: "Let's Work Together",
    platformDescriptions: ["GitHub · Code", "LinkedIn · Profile", "Blog · Articles", "Email · Direct contact"],
    platformsDescription: "You can also learn more about my work through these platforms.",
    platformsHeading: "Other Platforms",
  },
  contactLinkLocale: "en",
  education: {
    description: "My academic background and continuing education",
    heading: "Education and Training",
    items: [
      { description: "Participant", highlight: true, period: "Apr 2019 - Dec 2019", title: "Mentor Program, Cohort 3" },
      {
        description: "Bachelor's degree, Chemical and Materials Engineering",
        highlight: false,
        period: "2009 - 2011",
        title: "Minghsin University of Science and Technology",
      },
      {
        description: "Associate degree, Chemical Engineering",
        highlight: false,
        period: "2007 - 2009",
        title: "I-Shou University",
      },
    ],
  },
  featuredProjects: {
    collapseLabel: "Show Less",
    description: "Selected work spanning AI-native products, frontend architecture, and full product delivery.",
    developmentOnlyLabel: "[Development only]",
    heading: "Featured Projects",
    projects: englishProjects,
    showMoreLabel: "View More Projects",
    techStackLabel: "Technology Stack",
  },
  hero: {
    greeting: "Hi, I'm ",
    imageAlt: "Portrait of Henry Lee",
    name: siteConfig.name,
    paragraphs: [
      `${siteConfig.jobTitle.en} with ${siteConfig.yearsOfExperience}+ years of web development experience, specializing in React, Next.js, TypeScript, and generative AI products.`,
      "I have worked on telemedicine video consultations, a loyalty marketing platform, a surveillance integration system, and a matching platform. I have also independently built and deployed AI products on my personal website, including AI Chat, AI Dictionary, and AI Analyzer.",
      "I have used AI in my daily development since 2023, and now follow a spec-first workflow built around Claude Code.",
    ],
    resumeDownload: {
      fileName: siteConfig.resumePdf.en.fileName,
      href: siteConfig.resumePdf.en.path,
      label: "Download Resume",
      tooltip: "Download my resume as a PDF",
    },
    subtitle: "Frontend · AI · Full-Stack Web Development",
    title: siteConfig.jobTitle.en,
    workCta: { label: "View My Work", tooltip: "Explore my featured projects" },
  },
  locale: "en",
  mediumArticles: {
    articleTypeLabel: "Blog Article",
    blogCta: "Visit My Blog",
    dateLocale: "en-US",
    description: "Notes on code, learning and life. Articles are written in Traditional Chinese.",
    featuredHeading: "⭐ Featured Articles",
    heading: "Articles",
    latestHeading: "📰 Recent Articles",
    mobileHeadingLines: ["Blog", "Articles"],
    nextLabel: "Next slide",
    pauseLabel: "Pause carousel",
    playLabel: "Play carousel",
    previousLabel: "Previous slide",
    readArticleLabel: "Read Article",
    slideLabelTemplate: "Go to slide {number}",
  },
  skills: {
    categories: englishSkills,
    description: "My software development strengths, from core expertise to supporting technologies.",
    heading: "Skills",
    languages: { heading: "Languages", items: ["Chinese (Mandarin) – Native", "English – Intermediate"] },
  },
  workExperience: {
    achievementHeading: "Key Achievements",
    achievementSeparator: ": ",
    description: "My professional journey and engineering impact",
    experiences: englishExperiences,
    heading: "Work Experience",
  },
};
