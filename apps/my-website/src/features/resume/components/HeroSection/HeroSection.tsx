"use client";

import { cn } from "@packages/shared/utils";
import React from "react";

import type { HeroContentData } from "../../types/resumeContent.types";
import AnimatedBackground from "./AnimatedBackground";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";

interface HeroSectionProps {
  backgroundClass: string;
  contactLinkLocale: "en" | "zh-Hant";
  content: HeroContentData;
  sectionId: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({ backgroundClass, contactLinkLocale, content, sectionId }) => {
  return (
    <section className={cn("hero relative min-h-screen overflow-hidden", backgroundClass)} id={sectionId}>
      <AnimatedBackground />

      <div
        className={cn(
          "hero-content relative z-10 w-full",
          "flex-col gap-4 pt-6 sm:gap-8 sm:pt-12",
          "lg:flex-row-reverse lg:gap-16 lg:pt-0",
        )}
      >
        <HeroImage alt={content.imageAlt} />
        <HeroContent contactLinkLocale={contactLinkLocale} content={content} />
      </div>
    </section>
  );
};

export default HeroSection;
