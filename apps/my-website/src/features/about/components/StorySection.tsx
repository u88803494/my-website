"use client";

import { motion } from "framer-motion";
import React from "react";

const StorySection = () => {
  const paragraphs = [
    "我的工程師之旅始於對解決問題的純粹熱愛。從早期使用 React 和 Redux 建構全端部落格，到後來在專業領域中主導複雜的系統開發，我始終享受著將抽象概念轉化為具體產品的過程。",
    "在「健康益友」，我主導了新版遠距看診平台的 Web 架構，後續的行政後台、藥局端等專案都沿用這套架構；我也提議把視訊改成浮動小窗，讓醫生在同一頁就能開處方，估計省下該功能約 50% 的開發成本。在「威許移動」，我主導了點數行銷平台 Web 版的架構規劃，制定開發規範，並帶領 2 位工程師，引導 Java 工程師轉換到 React，並讓前端同事能獨立完成功能。",
    "我相信，最優秀的程式碼不僅僅是能運作的程式碼，更是清晰、可擴展且易於協作的。這份信念驅使我持續學習、樂於分享，並將 AI 輔助開發等新興技術融入我的工作流程中，不斷探索軟體開發的更高效率與可能性。",
  ];

  return (
    <section className="mb-12">
      <motion.h3
        animate={{ opacity: 1, y: 0 }}
        className="border-primary/20 mb-6 border-b-2 pb-2 text-2xl font-bold"
        initial={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
      >
        我的故事
      </motion.h3>
      <div className="text-base-content/90 space-y-4">
        {paragraphs.map((paragraph, index) => (
          <motion.p
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            key={index}
            transition={{ delay: 0.2 + index * 0.2, duration: 0.6 }}
            whileHover={{ x: 5 }}
          >
            {paragraph}
          </motion.p>
        ))}
      </div>
    </section>
  );
};

export default StorySection;
