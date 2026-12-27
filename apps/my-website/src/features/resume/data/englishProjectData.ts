import type { Project } from "@packages/shared/types";

import { projects as traditionalChineseProjects } from "@/data/projectData";

const projectTranslations: Array<Pick<Project, "category" | "description" | "title">> = [
  {
    category: "AI Tool · Independent Project",
    description: {
      features: [
        "Switches between multiple AI models, including Gemini, so users are not limited by a single model's quota or capability",
        "Streams responses as they are generated, without waiting for the full reply",
        "Renders full Markdown, including syntax-highlighted code, lists, and headings",
        "Uses the Vercel AI SDK as a unified model interface",
      ],
      intro:
        "A frontend application designed for LLM conversations, addressing two problems: being limited to a single model and slow-feeling responses.",
    },
    title: "AI Chat · Multi-Model Conversation Interface",
  },
  {
    category: "Personal Website · Resume Platform",
    description: {
      features: [
        "Built with Next.js 16, TypeScript, Tailwind CSS, and the App Router",
        "Integrates three self-built AI tools (AI Chat, AI Dictionary, and AI Analyzer), connected to multiple AI models, including Gemini",
        "Self-hosted blog: converted Medium articles to MDX and now publishes them on this site, with syntax highlighting and a table of contents",
        "Responsive design with purposeful motion",
        "Presents skills, projects, and professional experience",
        "Includes SEO and social sharing metadata",
      ],
      intro: "A personal website combining my resume, project portfolio, AI tools, and a self-hosted blog.",
    },
    title: "Henry Lee Personal Website",
  },
  {
    category: "AI Tool · Independent Project",
    description: {
      features: [
        "Presents definitions, etymology, and examples in structured learning cards",
        "Model fallback: automatically switches to the next Gemini model when one fails",
        "Provides a learning mode with completion and undo actions",
        "Uses responsive feedback and animation for search and learning states",
        "Includes strict validation and error handling",
        "Uses Google Gemini to analyze Chinese and English words",
      ],
      intro:
        "A dictionary combining AI and etymology to help users understand what words mean and where they come from.",
    },
    title: "AI Dictionary · Chinese-English Etymology Dictionary",
  },
  {
    category: "AI Tool · Independent Project",
    description: {
      features: [
        "Turns an initial need into a structured analysis template",
        "Generates guiding questions for goals, users, features, and constraints",
        "Lets users copy results into tools such as ChatGPT and Claude",
        "Provides clear loading and error feedback",
        "Uses Google Gemini to produce diverse analyses",
      ],
      intro:
        "An AI tool that converts ambiguous ideas into structured questions, helping users clarify requirements and write better prompts.",
    },
    title: "AI Requirements Analyzer",
  },
  {
    category: "Dictionary · Independent Project",
    description: {
      features: [
        "Uses the Moedict API for real-time definitions and URL-synchronized routes",
        "Features an independently designed responsive interface",
        "Uses Next.js and TypeScript for type safety and developer experience",
        "Manages asynchronous API data with Redux Toolkit and Thunk",
      ],
      intro:
        "An online Traditional Chinese dictionary built from design through deployment to improve word lookup and learning.",
    },
    title: "New Dictionary",
  },
  {
    category: "E-Commerce Frontend · Freelance · AI Collaboration",
    description: {
      features: [
        "Built and deployed in three working days, with AI helping write the UI",
        "Built with Next.js, TypeScript, and Tailwind CSS, with a demo deployed on Vercel",
        "Category switching and product hover interactions (frontend only, with mock data)",
        "Provides a fully responsive experience",
      ],
      intro:
        "A freelance project: built the responsive home and product listing pages from Figma designs. It was also my first project where AI helped write much of the UI.",
    },
    title: "Buddhist Goods E-Commerce Site",
  },
  {
    category: "React Blog · Learning Project",
    description: {
      features: [
        "Integrates Google Firebase Authentication",
        "Provides permission-based article CRUD workflows",
        "Uses React Router and Redux Thunk for SPA state management",
        "Was later refactored to React Hooks for maintainability",
      ],
      intro:
        "An early full-stack learning project covering authentication, article administration, CRUD workflows, and frontend error handling.",
    },
    title: "React Blog System",
  },
  {
    category: "Corporate Website · Lead Developer",
    description: {
      features: [
        "Implemented the Service, Clio, and Faceta pages and all site-wide forms",
        "Built a maintainable BEM-based SCSS architecture with 4K display support",
        "Created global modal forms and smooth section navigation with React Context",
        "Integrated Jest and Puppeteer end-to-end tests with GitLab CI/CD",
      ],
      intro:
        "Led frontend development of the corporate website, translating designs into precise, performant, custom React interfaces.",
    },
    title: "Corporate Website",
  },
];

const englishLinkLabels = {
  article: "Implementation Article",
  live: "Live Site",
  source: "Source Code",
} as const;

export const englishProjects = traditionalChineseProjects.map((project, index) => ({
  ...project,
  ...projectTranslations[index],
  links: project.links.map((link) => ({ ...link, label: englishLinkLabels[link.type] })),
  techStack: project.techStack.map((technology) =>
    technology === "AI 輔助開發" ? "AI-Assisted Development" : technology,
  ),
}));
