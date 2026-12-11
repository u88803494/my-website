"use client";

import { cn } from "@packages/shared/utils";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import Link from "next/link";
import React from "react";

import type { ResumeArticle } from "@/lib/content/resume-articles";

import type { MediumArticlesContent } from "../../types/resumeContent.types";

interface ArticleCardProps {
  article: ResumeArticle;
  content: MediumArticlesContent;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, content }) => {
  const formattedDate = new Date(article.publishedDate).toLocaleDateString(content.dateLocale, {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
    year: "numeric",
  });

  return (
    <motion.div
      className={cn(
        "card bg-base-100 h-full w-full max-w-full shadow-xl",
        "border-base-200/50 hover:border-base-200 group border transition-colors duration-200",
      )}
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
      <div className="card-body flex h-full flex-col">
        {/* Header with article type */}
        <div className="mb-3 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-gray-600" />
          <span className="text-sm text-gray-500">{content.articleTypeLabel}</span>
        </div>

        {/* Title and Subtitle */}
        <h3
          className={cn("card-title mb-2 line-clamp-2 text-lg font-bold", "group-hover:text-primary transition-colors")}
        >
          <Link href={article.href}>{article.title}</Link>
        </h3>
        {article.subtitle && <p className="mb-3 line-clamp-1 text-sm text-gray-600 italic">{article.subtitle}</p>}

        {/* Description */}
        <p className="mb-4 line-clamp-3 flex-grow text-sm text-gray-700">{article.description}</p>

        {/* Tags */}
        {article.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {article.tags.slice(0, 3).map((tag: string) => (
              <span className="badge badge-outline badge-sm text-xs" key={tag}>
                {tag}
              </span>
            ))}
            {article.tags.length > 3 && (
              <span className="badge badge-ghost badge-sm text-xs">+{article.tags.length - 3}</span>
            )}
          </div>
        )}

        {/* Date and read time */}
        <div className="mb-4 flex items-center gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{article.readTime}</span>
          </div>
        </div>

        {/* Read Button */}
        <div className="mt-auto">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              aria-label={`${content.readArticleLabel}: ${article.title}`}
              className="btn btn-outline btn-sm flex w-full items-center gap-2"
              href={article.href}
            >
              <ArrowRight className="h-4 w-4" />
              {content.readArticleLabel}
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default ArticleCard;
