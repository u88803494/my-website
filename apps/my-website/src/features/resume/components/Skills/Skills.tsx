"use client";

import { motion } from "framer-motion";
import React from "react";

import { cn } from "@/utils/cn";

import type { SkillsContent } from "../../types/resumeContent.types";
import SkillCategory from "./SkillCategory";

interface SkillsProps {
  backgroundClass: string;
  content: SkillsContent;
  sectionId: string;
}

const Skills: React.FC<SkillsProps> = ({ backgroundClass, content, sectionId }) => {
  return (
    <section className={cn("py-20", backgroundClass)} id={sectionId}>
      <div className="prose prose-neutral container mx-auto max-w-6xl px-2 md:px-4">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-base-content mb-4 text-4xl font-bold">{content.heading}</h2>
          <div className="bg-primary mx-auto mb-6 h-1 w-20" />
          <p className="text-base-content/80 text-lg">{content.description}</p>
        </motion.div>

        <div className="not-prose grid grid-cols-1 gap-8 md:grid-cols-2">
          {content.categories.map((category, index) => (
            <SkillCategory
              index={index}
              key={category.id}
              level={category.level}
              skills={category.skills}
              title={category.title}
            />
          ))}
        </div>

        <div className="not-prose mt-12 text-center">
          <h3 className="text-base-content mb-4 text-xl font-bold">{content.languages.heading}</h3>
          <ul className="flex flex-wrap justify-center gap-3">
            {content.languages.items.map((language) => (
              <li className="badge badge-outline badge-lg" key={language}>
                {language}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills;
