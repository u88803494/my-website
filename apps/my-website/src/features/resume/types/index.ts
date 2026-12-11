import type { ResumeArticle } from "@/lib/content/resume-articles";

/**
 * useCarousel hook 的選項
 */
export interface UseCarouselProps {
  autoplayInterval?: number;
  items: ResumeArticle[];
}

/**
 * useCarousel hook 的回傳值
 */
export interface UseCarouselReturn {
  currentSlide: number;
  getCurrentSlideItems: () => ResumeArticle[];
  goToSlide: (index: number) => void;
  isPlaying: boolean;
  itemsPerSlide: number;
  nextSlide: () => void;
  prevSlide: () => void;
  setIsPlaying: (playing: boolean) => void;
  totalSlides: number;
}
