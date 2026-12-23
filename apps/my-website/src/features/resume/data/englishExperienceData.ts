import type { Experience, TechStackGroup } from "@packages/shared/types";

import { experiences as traditionalChineseExperiences } from "@/data/experienceData";

const [independentExperience, careerBreakExperience, eucareExperience, wishmobileExperience, arisanExperience] =
  traditionalChineseExperiences;

if (
  !independentExperience ||
  !careerBreakExperience ||
  !eucareExperience ||
  !wishmobileExperience ||
  !arisanExperience
) {
  throw new Error("Resume experience facts are incomplete");
}

const englishTechnologyNames: Record<string, string> = {
  "DDD 架構": "Domain-Driven Design (DDD)",
  文件驅動開發: "Documentation-Driven Development",
  "React Hook": "React Hooks",
};

const translateTechStack = (groups: TechStackGroup[], labels: string[]): TechStackGroup[] =>
  groups.map((group, index) => ({
    items: group.items.map((item) => englishTechnologyNames[item] ?? item),
    label: labels[index] ?? group.label,
  }));

export const englishExperiences: Experience[] = [
  {
    ...independentExperience,
    company: "Independent Development / Project Support",
    role: "Senior Software Engineer",
    techStackGroups: translateTechStack(independentExperience.techStackGroups, ["Frontend", "AI", "Workflow"]),
    achievementGroups: [
      {
        title: "Project Support: Nanny-Matching Platform (Sep 2025 - Jan 2026)",
        achievements: [
          {
            title: "Startup Frontend Development",
            description:
              "Joined a two-person frontend team and delivered the platform's main features in under four months.",
          },
          {
            title: "Community & Membership",
            description: "Built user profiles, photo albums, topics, follows, and the member center.",
          },
          {
            title: "Sign-Up & Login",
            description:
              "Integrated four sign-up methods (Google, LINE, Facebook, and phone), with types generated from OpenAPI and data validated with zod.",
          },
          {
            title: "API Layer",
            description:
              "Introduced TanStack Query, rewrote the API request layer, and mocked APIs with MSW so frontend work did not have to wait for the backend.",
          },
          {
            title: "Account Security",
            description:
              "Found a password reset flow that could let someone take over another user's account, and pushed the team to change the design.",
          },
          {
            title: "AI-Assisted Development",
            description: "Used Claude Code to turn requirements into specs before implementation.",
          },
        ],
      },
      {
        title: "Own Products: HenryLeeLab.com (Jun 2025 - Present)",
        achievements: [
          {
            title: "Platform Architecture",
            description:
              "Built a Next.js 16 and Turborepo monorepo platform with AI Chat, AI Dictionary, AI Analyzer, and a self-hosted blog.",
          },
          {
            title: "AI Dictionary",
            description:
              "A Chinese-English etymology dictionary that automatically switches to another Gemini model when one fails.",
          },
          {
            title: "AI Chat",
            description: "Switches between Gemini, Groq, and Mistral models with streaming responses.",
          },
        ],
      },
      {
        title: "Overseas Study & Client Development: Australia (Jan 2026 - Aug 2026)",
        achievements: [
          {
            title: "Client Development",
            description:
              "Spent seven months in Australia for personal development. Discussed a long-term remote project with a client in English and agreed on an hourly rate. Also collected website requirements and prepared a quote for a local renovation business.",
          },
        ],
      },
      {
        title: "Other Projects",
        achievements: [
          {
            title: "Freelance",
            description:
              "Built the responsive home and product listing pages of a Buddhist goods e-commerce site from Figma designs (Jun 2025).",
          },
          {
            title: "Project Support",
            description:
              "Built a staff selector for a hospital information system (HIS), including data tables, search and filters, and API integration (Apr 2025 - May 2025).",
          },
        ],
      },
    ],
  },
  {
    ...careerBreakExperience,
    company: "Career Break – Personal Development",
    summary:
      "Took time off to improve my leadership and communication skills. Joined an overseas leadership program and used English with people from different countries.",
  },
  {
    ...eucareExperience,
    company: "EUCARE Co., Ltd.",
    role: "Frontend Engineer",
    techStackGroups: [
      { items: eucareExperience.techStackGroups?.[0]?.items ?? [], label: "Frontend" },
      { items: eucareExperience.techStackGroups?.[1]?.items ?? [], label: "Tools" },
    ],
    achievements: [
      {
        title: "Telemedicine Platform Design and Development",
        description:
          "Led the planning and development of doctor, patient (LINE Mini App), and administrative interfaces for a telemedicine platform in a monorepo architecture.",
      },
      {
        title: "Video Consultation and Integration",
        description:
          "Integrated the Twilio SDK and simplified its implementation to deliver video consultations and screen sharing for remote care.",
      },
      {
        title: "Cost and Workflow Optimization",
        description:
          "Introduced a development approach that reduced costs by 50% and improved UI, UX, and developer experience, increasing development convenience by 60%.",
      },
      {
        title: "Data Flow and Type Safety",
        description:
          "Improved frontend-backend data flow and strengthened type safety with TypeScript, increasing delivery efficiency and maintainability.",
      },
      {
        title: "Product Upgrade and Refactoring",
        description:
          "Upgraded the company's React product line and refactored 99% of the codebase, improving product stability and developer experience.",
      },
      {
        title: "AI-Assisted Development Adoption",
        description:
          "Pioneered AI-assisted development tools within the team, improving implementation speed and code quality while preparing for later AI product work.",
      },
    ],
  },
  {
    ...wishmobileExperience,
    company: "WishMobile, Inc.",
    role: "Frontend Engineer",
    techStackGroups: [
      { items: wishmobileExperience.techStackGroups?.[0]?.items ?? [], label: "Frontend" },
      { items: wishmobileExperience.techStackGroups?.[1]?.items ?? [], label: "Tools" },
    ],
    achievements: [
      {
        title: "Frontend Mentoring and Collaboration",
        description:
          "Mentored two team members, including an app team lead, helping them become productive with React and develop features independently.",
      },
      {
        title: "Modular Architecture",
        description:
          "Partnered with the app team to design a modular architecture and build reusable packages and libraries for rapid project assembly.",
      },
      {
        title: "Engineering Standards and Tooling",
        description:
          "Established coding standards and introduced ESLint, Prettier, and Husky to improve reviews, consistency, and code quality.",
      },
      {
        title: "Documentation and Cross-Team Alignment",
        description:
          "Documented repository initialization, folder structures, and development conventions to reduce communication overhead across teams.",
      },
    ],
  },
  {
    ...arisanExperience,
    company: "Arisan Intelligence Co., Ltd.",
    role: "Full-Stack Engineer",
    techStackGroups: [
      { items: arisanExperience.techStackGroups?.[0]?.items ?? [], label: "Frontend" },
      {
        items: (arisanExperience.techStackGroups?.[1]?.items ?? []).map((item) =>
          item === "DDD 架構" ? "Domain-Driven Design (DDD)" : item,
        ),
        label: "Backend",
      },
      { items: arisanExperience.techStackGroups?.[2]?.items ?? [], label: "Tools" },
    ],
    achievements: [
      {
        title: "End-to-End Feature Development",
        description:
          "Independently built new features end-to-end within the team's existing DDD architecture — from MongoDB data querying and Express.js backend logic to frontend integration.",
      },
      {
        title: "Critical Performance Improvement",
        description:
          "Collaborated to improve multi-channel video loading from more than five seconds to under one second.",
      },
      {
        title: "Website Technology Migration",
        description:
          "Independently migrated the company website (www.arisan.io) from jQuery to React, improving interactivity and long-term maintainability.",
      },
      {
        title: "Frontend Workflow Optimization",
        description:
          "Created more efficient SCSS practices and a shared component library, improving delivery speed for repeatable layouts by more than 50%.",
      },
      {
        title: "Reusable Components and Form Architecture",
        description:
          "Built reusable components and redesigned the architecture and styling of full-page form components to reduce implementation time.",
      },
    ],
  },
];
