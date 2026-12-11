"use client";

import { cn } from "@packages/shared/utils";
import { motion } from "framer-motion";
import Link from "next/link";
import React from "react";

import type { ResumeArticles } from "@/lib/content/resume-articles";

import type { MediumArticlesContent } from "../../types/resumeContent.types";
import CarouselSection from "./CarouselSection";
import FeaturedSection from "./FeaturedSection";
import SectionHeader from "./SectionHeader";
import { useCarousel } from "./useCarousel";

interface MediumArticlesProps {
  articles: ResumeArticles;
  backgroundClass: string;
  content: MediumArticlesContent;
  sectionId: string;
}

const MediumArticles: React.FC<MediumArticlesProps> = ({ articles, backgroundClass, content, sectionId }) => {
  // 使用輪播 hook 處理精選文章
  const carousel = useCarousel({
    autoplayInterval: 4000,
    items: articles.featured,
  });

  return (
    <section className={cn("py-20", backgroundClass)} id={sectionId}>
      <div className="container mx-auto px-4">
        <SectionHeader content={content} />

        {/* 最新文章區塊 */}
        <FeaturedSection articles={articles.latest} content={content} />

        {/* 精選文章區塊 */}
        <CarouselSection articles={articles.featured} content={content} {...carousel} />

        {/* 前往站內部落格 */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1 }}
        >
          <motion.div className="inline-block" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link className={cn("btn btn-primary btn-lg", "shadow-lg transition-all hover:shadow-xl")} href="/blog">
              {content.blogCta}
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default MediumArticles;
