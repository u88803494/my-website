import type { Experience, TechStackGroup } from "@packages/shared/types";

import { experiences as traditionalChineseExperiences } from "@/data/experienceData";

import { emphasize } from "../utils/emphasize";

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

// The English resume writes date ranges with a hyphen; the Chinese source uses a tilde.
const toEnglishPeriod = (period: Experience["period"]) => period?.replace(" ~ ", " - ");

export const englishExperiences: Experience[] = [
  {
    ...independentExperience,
    period: toEnglishPeriod(independentExperience.period),
    company: "Independent Development / Project Support",
    role: "Senior Software Engineer",
    techStackGroups: translateTechStack(independentExperience.techStackGroups, ["Frontend", "AI", "Workflow"]),
    achievementGroups: [
      {
        title: "Project Support: Nanny-Matching Platform (Sep 2025 - Jan 2026)",
        achievements: [
          {
            title: "Startup Frontend Development",
            description: emphasize(
              "Joined a two-person frontend team and delivered the platform's main features in **under four months**.",
            ),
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
            description: "Switches between multiple AI models, including Gemini, with streaming responses.",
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
    period: toEnglishPeriod(careerBreakExperience.period),
    company: "Career Break – Personal Development",
    summary:
      "Took time off to improve my leadership and communication skills. Joined an overseas leadership program and used English with people from different countries.",
  },
  {
    ...eucareExperience,
    period: toEnglishPeriod(eucareExperience.period),
    company: "EUCARE Co., Ltd.",
    role: "Frontend Engineer",
    techStackGroups: translateTechStack(eucareExperience.techStackGroups, ["Frontend", "Tools"]),
    achievementGroups: [
      {
        achievements: [
          {
            title: "Web Frontend Architecture",
            description:
              "Led the web architecture of the new telemedicine platform within a full-stack Nx monorepo and built its first web app; the admin, pharmacy, and other web apps all followed this architecture.",
          },
          {
            title: "Multi-App Development",
            description:
              "Owned both the legacy and new doctor-facing apps and took over the legacy admin portal. Was responsible for the overall structure of the web apps, fixed and refactored code across them, and helped debug the patient mobile app.",
          },
          {
            title: "Patient LINE Mini App",
            description:
              "Built the booking, department and time slot selection, consultation, and video flows, with LINE LIFF login.",
          },
          {
            title: "Video Consultations",
            description:
              "Studied the Twilio SDK and redesigned the integration to deliver video calls, screen sharing, and full-screen switching.",
          },
          {
            title: "Product Design",
            description: emphasize(
              "Proposed a floating video window so doctors could write prescriptions on the same page, removing the need for a separate video page and **saving an estimated 50% of that feature's development cost**.",
            ),
          },
          {
            title: "Shared Frontend Foundation",
            description: emphasize(
              "Split login, private routes, global state, and layouts into libraries shared across web apps, creating **about 60 frontend libraries** during my time there, and proposed reusing backend DTOs as shared types.",
            ),
          },
          {
            title: "Technology Upgrade",
            description: emphasize(
              "Upgraded the legacy doctor app to **React 18** to deal with white-screen flashes, and added Airbnb ESLint rules, Prettier, and Husky. **Fixed about 300-500 errors in three days** and refactored several core components. The changes covered almost the whole project.",
            ),
          },
          {
            title: "AI-Assisted Development",
            description:
              "Started using ChatGPT in early 2023 to research technical problems, fix TypeScript type errors, and refactor code.",
          },
        ],
      },
    ],
  },
  {
    ...wishmobileExperience,
    period: toEnglishPeriod(wishmobileExperience.period),
    company: "WishMobile, Inc.",
    role: "Frontend Engineer",
    techStackGroups: translateTechStack(wishmobileExperience.techStackGroups, ["Frontend", "Tools"]),
    achievementGroups: [
      {
        achievements: [
          {
            title: "Architecture Planning",
            description:
              "Led architecture planning for the web version of a loyalty marketing platform serving enterprise clients such as McDonald's and Wowprime. Compared monorepo and multi-repo, chose multi-repo, and built reusable shared packages.",
          },
          {
            title: "Engineering Standards",
            description:
              "Set up coding standards and added ESLint, Prettier, and Husky to improve code review quality and consistency.",
          },
          {
            title: "Documentation & Cross-Team Communication",
            description:
              "Documented repository setup, folder structure, and naming rules, so teams spent less time asking each other questions.",
          },
          {
            title: "Usability Improvements",
            description:
              "Built form interactions such as linked fields and quick selection in the existing admin system, and organized shared validation tools.",
          },
          {
            title: "Technical Mentoring",
            description:
              "Mentored two engineers. Helped a Java engineer on the app team move from classes and inheritance to React function components and Hooks, and helped a frontend teammate build features independently.",
          },
          {
            title: "Frontend-Backend Collaboration",
            description:
              "Encouraged the team to agree on API specs before development, introduced Postman as a shared API testing tool, and suggested better error responses that do not expose database errors.",
          },
        ],
      },
    ],
  },
  {
    ...arisanExperience,
    period: toEnglishPeriod(arisanExperience.period),
    company: "Arisan Intelligence Co., Ltd.",
    role: "Full-Stack Engineer",
    techStackGroups: translateTechStack(arisanExperience.techStackGroups, ["Frontend", "Backend", "Tools"]),
    achievementGroups: [
      {
        achievements: [
          {
            title: "Backend APIs",
            description:
              "Built user and project APIs in a layered architecture, including pagination, access control, tests, and documentation.",
          },
          {
            title: "Website Rewrite",
            description: "Independently rewrote the company website (www.arisan.io) from jQuery to React.",
          },
          {
            title: "Styling Efficiency",
            description: emphasize(
              "Designed a responsive SCSS approach that removed the need to rewrite styles for each resolution, **saving an estimated half of styling time**; it later became the team's shared approach.",
            ),
          },
          {
            title: "Surveillance System",
            description: emphasize(
              "Worked with a teammate to find the root cause of slow multi-channel video loading; the fix **cut loading time from over 5 seconds to under 1 second**.",
            ),
          },
          {
            title: "Shared Components",
            description: "Refactored core components such as forms so fields were easier to add and replace.",
          },
        ],
      },
    ],
  },
];
