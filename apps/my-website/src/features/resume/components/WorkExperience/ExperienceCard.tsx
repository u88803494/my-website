"use client";

import { type Experience } from "@packages/shared/types";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

import { getAchievementGridClass } from "../../utils/gridUtils";

interface ExperienceCardProps {
  achievementHeading: string;
  achievementSeparator: string;
  experience: Experience;
}

const ExperienceCard = ({ achievementHeading, achievementSeparator, experience }: ExperienceCardProps) => {
  const achievementGroups =
    experience.achievementGroups ?? (experience.achievements ? [{ achievements: experience.achievements }] : []);

  return (
    <motion.div
      className="card bg-base-100 shadow-xl transition-shadow duration-300 hover:shadow-2xl"
      initial={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <div className="card-body p-6">
        <div className="mb-4 flex items-center">
          {experience.logoUrl && (
            <Image
              alt={`${experience.company} logo`}
              className="mr-4 rounded-full object-cover shadow"
              height={48}
              src={experience.logoUrl}
              width={48}
            />
          )}
          <div>
            <h3 className="card-title text-base-content text-xl font-bold">{experience.company}</h3>
            {experience.role && <p className="text-primary font-semibold">{experience.role}</p>}
            {experience.period && <p className="text-base-content/80 text-sm">{experience.period}</p>}
          </div>
        </div>
        {experience.summary && <p className="text-base-content/80 text-sm leading-relaxed">{experience.summary}</p>}
        {achievementGroups.length > 0 && (
          <div className="mb-6">
            <h4 className="text-base-content mb-3 text-lg font-semibold">{achievementHeading}</h4>
            <div className="space-y-6">
              {achievementGroups.map((group, groupIndex) => (
                <div key={group.title ?? groupIndex}>
                  {group.title && <h5 className="text-base-content mb-3 font-semibold">{group.title}</h5>}
                  <ul className={`grid gap-3 ${getAchievementGridClass(group.achievements.length)}`}>
                    {group.achievements.map((achievement) => (
                      <li
                        className="text-base-content/80 flex items-start gap-2 text-sm leading-relaxed"
                        key={achievement.title}
                      >
                        <CheckCircle2 className="text-secondary mt-0.5 h-5 w-5 shrink-0" />
                        <p>
                          <strong className="text-base-content font-bold">
                            {achievement.title}
                            {achievementSeparator}
                          </strong>
                          {achievement.description}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
        {experience.techStackGroups.length > 0 && (
          <div className="flex flex-wrap gap-8">
            {experience.techStackGroups.map((group, groupIdx) => (
              <div className="min-w-[120px]" key={group.label}>
                <h5 className="text-md text-base-content mb-2 font-semibold">{group.label}</h5>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech, techIndex) => (
                    <div
                      className={`badge ${groupIdx === 0 ? "badge-primary" : groupIdx === 1 ? "badge-accent" : "badge-info"} badge-outline`}
                      key={techIndex}
                    >
                      {tech}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ExperienceCard;
