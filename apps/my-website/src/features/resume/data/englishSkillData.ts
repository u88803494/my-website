import { skillData } from "@/data/skillData";

const englishSkillTitles = {
  "ai-applications": "AI Applications",
  backend: "Backend",
  frontend: "Frontend",
  "tools-workflow": "Tools & Workflow",
} as const;

export const englishSkills = skillData.map((category) => ({
  ...category,
  skills: category.skills.map((skill) => ({
    ...skill,
    name: skill.name === "Vercel AI SDK（多模型、串流）" ? "Vercel AI SDK (multi-model, streaming)" : skill.name,
  })),
  title: englishSkillTitles[category.id],
}));
