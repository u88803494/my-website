import { type ReactNode } from "react";

export interface Achievement {
  description: ReactNode;
  title: string;
}

export interface AchievementGroup {
  achievements: Achievement[];
  /** Sub-heading shown above the group; omit when the experience has a single group */
  title?: string;
}

export interface Experience {
  achievementGroups?: AchievementGroup[];
  achievements?: Achievement[];
  company: string;
  logoUrl: string;
  period: string;
  role?: string;
  /** Plain paragraph for entries without achievements, such as a career break */
  summary?: string;
  techStackGroups: TechStackGroup[];
}

export interface TechStackGroup {
  items: string[];
  label: string;
}
