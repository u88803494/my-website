import { type ComponentType, type ReactNode, type SVGProps } from "react";
import {
  SiClaude,
  SiExpress,
  SiGitlab,
  SiGooglegemini,
  SiMongodb,
  SiNextdotjs,
  SiReact,
  SiReactquery,
  SiRedux,
  SiSupabase,
  SiTailwindcss,
  SiTurborepo,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { TbMessageChatbot } from "react-icons/tb";

// 簡潔的圖標包裝函數，避免重複 className
const icon = (IconComponent: ComponentType<SVGProps<SVGSVGElement>>): ReactNode => (
  <IconComponent className="h-4 w-4" />
);

export interface Skill {
  icon: ReactNode;
  name: string;
}

export interface SkillCategory {
  id: "ai-applications" | "backend" | "frontend" | "tools-workflow";
  level: "expert" | "familiar" | "proficient";
  skills: Skill[];
  title: string;
}

export const skillData: SkillCategory[] = [
  {
    id: "frontend",
    level: "expert",
    skills: [
      { icon: icon(SiReact), name: "React 19" },
      { icon: icon(SiNextdotjs), name: "Next.js 16 (App Router)" },
      { icon: icon(SiTypescript), name: "TypeScript" },
      { icon: icon(SiReactquery), name: "TanStack Query" },
      { icon: icon(SiRedux), name: "Redux Toolkit / Zustand" },
    ],
    title: "前端",
  },
  {
    id: "ai-applications",
    level: "expert",
    skills: [
      { icon: icon(SiVercel), name: "Vercel AI SDK（多模型、串流）" },
      { icon: icon(SiGooglegemini), name: "Google Gemini API" },
      { icon: icon(TbMessageChatbot), name: "Prompt Engineering" },
    ],
    title: "AI 應用",
  },
  {
    id: "backend",
    level: "familiar",
    skills: [
      { icon: icon(SiExpress), name: "Node.js / Express" },
      { icon: icon(SiMongodb), name: "MongoDB" },
      { icon: icon(SiSupabase), name: "Supabase" },
    ],
    title: "後端",
  },
  {
    id: "tools-workflow",
    level: "proficient",
    skills: [
      { icon: icon(SiTurborepo), name: "Nx / Turborepo (Monorepo)" },
      { icon: icon(SiTailwindcss), name: "Tailwind CSS" },
      { icon: icon(SiGitlab), name: "GitLab CI/CD" },
      { icon: icon(SiClaude), name: "Claude Code" },
    ],
    title: "工具與流程",
  },
];
