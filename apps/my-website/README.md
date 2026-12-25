# my-website

[henryleelab.com](https://henryleelab.com) 的 Next.js 網站。安裝、環境變數與常用指令請看[根目錄 README](../../README.md)。

## 更新網站內容

| 要改什麼                                      | 檔案                                                                                         |
| --------------------------------------------- | -------------------------------------------------------------------------------------------- |
| 職稱、年資、Email、社群連結、大頭照、履歷 PDF | `src/constants/siteConfig.ts`                                                                |
| 履歷的介紹、學歷與聯絡文字                    | `src/features/resume/data/englishResumeContent.ts`、`traditionalChineseResumeContent.ts`     |
| 工作經歷                                      | 中文 `src/data/experienceData.tsx`，英文 `src/features/resume/data/englishExperienceData.ts` |
| 專案                                          | 中文 `src/data/projectData.ts`，英文 `src/features/resume/data/englishProjectData.ts`        |
| 技能                                          | 中文 `src/data/skillData.tsx`，英文 `src/features/resume/data/englishSkillData.ts`           |
| 履歷頁顯示的文章                              | `src/lib/content/resume-articles.ts`                                                         |
| 部落格文章                                    | `content/blog/*.mdx`                                                                         |
| 導覽列與頁尾                                  | `src/components/shared/siteChromeContent.ts`                                                 |
| 關於我                                        | `src/features/about/data/aboutContent.ts`，網站由來在 `components/WebsiteStorySection.tsx`   |
| 隱私權政策與服務條款                          | `src/features/legal/`，內容改動時一起更新 `constants/lastUpdated.ts` 的日期                  |

中英文履歷的內容分開存放，修改時兩邊都要更新。

### 網站設定檔

`siteConfig.ts` 是網站共用資料的唯一來源，頁面、搜尋引擎資料、社群分享圖與 PDF 下載都從這裡讀取。不要在其他檔案寫死這些值。`siteConfig.test.ts` 會檢查網址、Email、社群連結、大頭照、PDF 與職稱，但不會檢查姓名和年資。

### 更換大頭照或履歷 PDF

1. 用新檔名放入檔案，建議加上日期。大頭照放 `public/images/`，PDF 放 `public/documents/`。
2. 在 `siteConfig.ts` 把 `path` 改成新路徑，並把舊路徑加進 `retiredPaths`。大頭照的尺寸不同時，也要更新 `width` 和 `height`。PDF 的下載檔名在 `fileName`，裡面有年份，跨年時記得改。
3. 刪除舊檔案。舊連結會自動轉到新檔案。
4. 在 repo 根目錄執行 `pnpm test:run`。測試會確認新檔案存在、舊檔案已刪除，但**不會發現忘記填 `retiredPaths`**，請自行確認。

使用新檔名是為了避免瀏覽器和 CDN 繼續顯示舊檔案。關於我頁面用另一張照片，在 `src/features/about/data/aboutContent.ts` 的 `portraitPath` 設定。

網站截圖 `public/images/screenshots/henry-lee-homepage.png` 裡也有大頭照、職稱與年資，更換後要重拍。

### 新增部落格文章

在 `content/blog/` 建立 `.mdx` 檔案：

```mdx
---
title: "文章標題"
slug: "文章標題"
description: "文章摘要"
date: 2026-12-24
tags: ["AI", "職涯"]
draft: false
---

正文從這裡開始。
```

`slug` 可以使用中文，但不能和其他文章重複。`draft: true` 的文章不會發布。

## 程式結構

```
content/blog/            # 部落格文章
public/                  # 圖片與履歷 PDF
scripts/                 # 文章轉換與舊的 Medium 同步腳本
src/
├── app/
│   ├── (en-resume)/     # 英文履歷，也就是首頁
│   ├── (zh-site)/       # 其他頁面
│   └── api/             # AI 工具的 API
├── components/          # 跨頁面共用的元件
├── constants/           # siteConfig 與其他常數
├── data/                # 中文履歷的經歷、專案與技能
├── features/            # about、ai-chat、legal、resume 等頁面功能
└── lib/                 # 文章處理、日期與限流等工具
```

AI Dictionary、AI Analyzer 與部落格列表放在根目錄的 `packages/`。

## 舊的 Medium 頁面

部落格文章已改由本站發布，`/medium-blog` 和 `pnpm sync:*` 腳本（在 `apps/my-website` 執行）只為相容而保留。遷移方式請看 [Medium 文章遷移至 MDX](../../docs/guides/medium-article-sync.md)。
