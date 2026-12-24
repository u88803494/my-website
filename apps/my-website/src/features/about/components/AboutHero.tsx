"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";

import ContactLinks from "@/components/shared/ContactLinks";
import { siteConfig } from "@/constants/siteConfig";
import { cn } from "@/utils/cn";

import { aboutContent } from "../data/aboutContent";

const AboutHero = () => {
  return (
    <header className="mb-12 flex flex-col-reverse items-center gap-8 text-center sm:flex-row sm:items-center sm:text-left">
      <div className="flex-1 space-y-6">
        <motion.h1
          animate={{ opacity: 1, y: 0 }}
          className="text-primary mb-2 text-4xl font-bold tracking-tight sm:text-5xl"
          initial={{ opacity: 0, y: 30 }}
          transition={{ delay: 0.05, duration: 0.5 }}
        >
          {siteConfig.name}
        </motion.h1>

        <motion.p
          animate={{ opacity: 1, y: 0 }}
          className="text-base-content/80 mb-4 text-xl font-medium"
          initial={{ opacity: 0, y: 30 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          {siteConfig.jobTitle.en}
        </motion.p>

        <motion.p
          animate={{ opacity: 1, y: 0 }}
          className="text-base-content/90 mb-6 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          transition={{ delay: 0.15, duration: 0.5 }}
        >
          {aboutContent.hero.intro}
        </motion.p>

        <motion.p
          animate={{ opacity: 1, y: 0 }}
          className="text-base-content/80 mb-6 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          lang="en"
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {aboutContent.hero.englishIntro}
        </motion.p>

        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center sm:justify-start"
          initial={{ opacity: 0, y: 30 }}
          transition={{ delay: 0.25, duration: 0.5 }}
        >
          <ContactLinks />
        </motion.div>
      </div>

      <motion.div
        animate={{ opacity: 1, rotateY: 0, scale: 1 }}
        className="relative h-32 w-32 flex-shrink-0 sm:h-40 sm:w-40"
        initial={{ opacity: 0, rotateY: -90, scale: 0.8 }}
        transition={{ delay: 0.1, duration: 0.8 }}
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          className={cn(
            "relative h-full w-full overflow-hidden rounded-full shadow-lg",
            "ring-primary ring-offset-base-100 ring ring-offset-2",
            "transition-transform duration-300",
          )}
          transition={{ duration: 3, repeat: Infinity }}
          whileHover={{
            rotateY: 5,
            scale: 1.05,
            transition: { duration: 0.3 },
          }}
        >
          <Image
            alt="Henry Lee 的照片"
            className="h-full w-full object-cover object-top"
            fill
            priority
            sizes="(max-width: 640px) 128px, 160px"
            src="/images/henry-lee-portrait.jpeg"
          />
        </motion.div>
      </motion.div>
    </header>
  );
};

export default AboutHero;
