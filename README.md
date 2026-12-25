# Henry Lee 個人網站

[henryleelab.com](https://henryleelab.com) 的原始碼：中英文履歷、自架部落格，以及三個自己開發的 AI 工具。

![中文履歷頁](./apps/my-website/public/images/screenshots/henry-lee-homepage.png)

## 頁面

| 頁面          | 網址                                                    | 說明                                                       |
| ------------- | ------------------------------------------------------- | ---------------------------------------------------------- |
| 英文履歷      | [/](https://henryleelab.com/)                           | 首頁，包含經歷、專案、技能與精選文章                       |
| 中文履歷      | [/resume-zh](https://henryleelab.com/resume-zh)         | 繁體中文版履歷                                             |
| 部落格        | [/blog](https://henryleelab.com/blog)                   | 以 MDX 撰寫，由本站自行發布                                |
| AI Dictionary | [/ai-dictionary](https://henryleelab.com/ai-dictionary) | 查詢中英文詞彙的常見意思與字源                             |
| AI Analyzer   | [/ai-analyzer](https://henryleelab.com/ai-analyzer)     | 把模糊的想法整理成結構化的提示詞模板                       |
| AI Chat       | [/ai-chat](https://henryleelab.com/ai-chat)             | 可切換 Gemini、Groq、Mistral 的多模型對話                  |
| 關於我        | [/about](https://henryleelab.com/about)                 | 個人介紹                                                   |
| 時間追蹤器    | [/time-tracker](https://henryleelab.com/time-tracker)   | 記錄與統計活動時間，不在導覽列上                           |
| 隱私權政策    | [/privacy](https://henryleelab.com/privacy)             | 網站與自用 Google OAuth 應用程式的資料處理方式，連結在頁尾 |
| 服務條款      | [/terms](https://henryleelab.com/terms)                 | 使用網站與 AI 功能的說明，連結在頁尾                       |

## 技術

- **框架**：Next.js 16（App Router）、React 19、TypeScript
- **樣式**：Tailwind CSS 4、DaisyUI、Framer Motion
- **內容**：Velite、MDX、Shiki
- **AI**：Vercel AI SDK、Google Gemini、Groq、Mistral
- **工程**：Turborepo、pnpm workspace、Vitest、ESLint、Prettier，部署於 Vercel

## 開始開發

需要 Node.js 22（版本見 `.nvmrc`）、pnpm，以及一組 [Gemini API key](https://aistudio.google.com/apikey)。

```bash
pnpm install
cp apps/my-website/.env.example apps/my-website/.env.local
# 編輯 .env.local，填入 GEMINI_API_KEY
pnpm dev
```

接著開啟 <http://localhost:3000>。

| 環境變數          | 必填 | 用途                                                    |
| ----------------- | ---- | ------------------------------------------------------- |
| `GEMINI_API_KEY`  | 是   | AI Dictionary、AI Analyzer，以及 AI Chat 的 Gemini 模型 |
| `GROQ_API_KEY`    | 否   | AI Chat 的 Groq 模型                                    |
| `MISTRAL_API_KEY` | 否   | AI Chat 的 Mistral 模型                                 |

## 常用指令

在 repo 根目錄執行：

| 指令                          | 用途                                               |
| ----------------------------- | -------------------------------------------------- |
| `pnpm dev`                    | 啟動開發環境                                       |
| `pnpm check`                  | 型別檢查、ESLint、格式化與測試，會自動修正部分檔案 |
| `pnpm test:run`               | 執行測試                                           |
| `pnpm build`                  | 正式 build                                         |
| `pnpm test:dictionary-models` | 用真實 API 檢查 AI Dictionary 的模型，換模型前執行 |

## 更新網站內容

職稱、年資、連結、大頭照與履歷 PDF 集中在一個設定檔：[`siteConfig.ts`](./apps/my-website/src/constants/siteConfig.ts)。

經歷、專案、技能與文章的修改位置，以及更換照片和 PDF 的步驟，請看 [網站 README](./apps/my-website/README.md)。

## 專案結構

```
apps/
└── my-website/          # Next.js 網站
packages/
├── ai-analyzer/         # AI Analyzer 功能
├── ai-dictionary/       # AI Dictionary 功能
├── blog/                # 部落格列表
├── medium-blog/         # 舊的 Medium 文章頁，只保留相容
├── shared/              # 共用型別、常數、工具與元件
├── eslint-config/       # 共用設定
├── tailwind-config/
└── tsconfig/
docs/                    # 開發指南、API 參考與架構決策
```

## 文件

- [文件首頁](./docs/)
- [開發環境設定](./docs/guides/development-setup.md)
- [架構說明](./docs/reference/architecture.md)與[架構決策紀錄](./docs/adr/)
- [Git 流程](./docs/guides/git-workflow.md)與 [Issue 管理](./docs/guides/issue-management.md)
- [AGENTS.md](./AGENTS.md)：程式碼規範，AI 與開發者共用

## 授權

MIT License
