"use client";

import { type Project } from "@packages/shared/types";
import { motion } from "framer-motion";
import { Calendar, ExternalLink, FileText } from "lucide-react";
import Image from "next/image";
import React from "react";
import { SiGithub } from "react-icons/si";

import { TechStack } from "@/components/shared";

interface ProjectCardProps {
  project: Project;
  techStackLabel: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, techStackLabel }) => {
  return (
    <motion.div
      className="card bg-base-100 border-base-200/50 hover:border-base-200 group h-full border shadow-xl transition-colors duration-200"
      transition={{
        duration: 0.3,
        ease: "easeOut",
      }}
      whileHover={{
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        scale: 1.02,
        y: -8,
      }}
      whileTap={{ scale: 0.98 }}
    >
      <figure className="bg-base-100 border-base-200/30 relative flex aspect-video items-center justify-center overflow-hidden border-b">
        <Image
          alt={project.title}
          className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          src={project.imageUrl}
        />
      </figure>
      <div className="card-body flex flex-col">
        <h3 className="card-title mb-1">{project.title}</h3>
        <span className="mb-3 flex items-center gap-1 text-sm text-gray-500">
          <Calendar className="h-4 w-4" />
          {project.category}
        </span>
        <p className="mb-3 grow-0">{project.description.intro}</p>
        <ul className="mb-3 list-inside list-disc space-y-1">
          {project.description.features.map((feature: string, idx: number) => (
            <li className="text-sm leading-relaxed" key={idx}>
              {feature}
            </li>
          ))}
        </ul>
        <TechStack className="mt-4" label={techStackLabel} techStack={project.techStack} />
        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          {project.links.map((link, idx) => (
            <motion.a
              className="btn btn-outline flex items-center gap-2 px-4 py-2"
              href={link.url}
              key={idx}
              rel="noopener noreferrer"
              target="_blank"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {link.type === "live" && <ExternalLink className="h-4 w-4" />}
              {link.type === "source" && <SiGithub className="h-4 w-4" />}
              {link.type === "article" && <FileText className="h-4 w-4" />}
              {link.label}
            </motion.a>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
