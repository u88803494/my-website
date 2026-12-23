import { type Experience } from "@packages/shared/types";

const experiences: Experience[] = [
  {
    achievementGroups: [
      {
        title: "專案支援：保母媒合平台（Sep 2025 ~ Jan 2026）",
        achievements: [
          {
            description: (
              <>
                加入兩人前端團隊，<strong>不到四個月</strong>完成平台主要功能
              </>
            ),
            title: "新創前端開發",
          },
          { description: <>完成個人主頁、相簿、話題、追蹤與會員管理中心</>, title: "社群與會員功能" },
          {
            description: <>整合 Google、LINE、Facebook 與手機四種註冊方式，以 OpenAPI 自動產生型別、zod 驗證資料</>,
            title: "註冊登入",
          },
          {
            description: <>導入 TanStack Query、重寫 API 請求層，用 MSW 模擬 API，前端不必等後端就能開發</>,
            title: "API 請求層",
          },
          { description: <>發現忘記密碼流程可能讓帳號被冒領，推動團隊修改設計</>, title: "帳號安全" },
          { description: <>用 Claude Code 把需求整理成規格再實作</>, title: "AI 輔助開發" },
        ],
      },
      {
        title: "自有產品：HenryLeeLab.com（Jun 2025 ~ 至今）",
        achievements: [
          {
            description: (
              <>以 Next.js 16 與 Turborepo 建立 Monorepo 平台，整合 AI Chat、AI Dictionary、AI Analyzer 與自架部落格</>
            ),
            title: "平台架構",
          },
          { description: <>中英字源字典，Gemini 模型失敗時自動換備援模型</>, title: "AI Dictionary" },
          { description: <>可切換 Gemini、Groq、Mistral 的模型，支援串流回應</>, title: "AI Chat" },
        ],
      },
      {
        title: "海外進修與客戶開發：澳洲（Jan 2026 ~ Aug 2026）",
        achievements: [
          {
            description: (
              <>旅居七個月進修；以英文洽談長期遠端合作並達成時薪共識，另為當地裝修業者完成網站需求訪談與報價</>
            ),
            title: "客戶開發",
          },
        ],
      },
      {
        title: "其他專案",
        achievements: [
          { description: <>佛教用品電商網站前端，依 Figma 完成響應式首頁與商品列表頁（Jun 2025）</>, title: "接案" },
          {
            description: (
              <>醫院資訊系統（HIS）前端，開發人員選擇器，包含資料表格、搜尋篩選與 API 串接（Apr 2025 ~ May 2025）</>
            ),
            title: "專案支援",
          },
        ],
      },
    ],
    company: "獨立開發 / 專案支援",
    logoUrl: "/images/logos/freelance.svg",
    period: "Nov 2024 ~ Present",
    role: "Senior Software Engineer",
    techStackGroups: [
      {
        items: ["Next.js 16 (App Router)", "React 19", "TypeScript", "TanStack Query", "Tailwind CSS", "Turborepo"],
        label: "前端",
      },
      { items: ["Vercel AI SDK", "Google Gemini API", "Prompt Engineering", "Streaming UI"], label: "AI" },
      { items: ["Claude Code", "文件驅動開發"], label: "開發流程" },
    ],
  },
  {
    achievementGroups: [],
    company: "領導能力與溝通進修",
    logoUrl: "/images/logos/personal-development.svg",
    period: "Apr 2024 ~ Oct 2024",
    summary: "進修個人能力與溝通，並赴加勒比海地區參加領導力課程，與多國學員以英文溝通。",
    techStackGroups: [],
  },
  {
    achievementGroups: [
      {
        achievements: [
          {
            description: (
              <>
                在前後端共用的 Nx Monorepo 中主導新版遠距看診平台的 Web 架構，建立第一個 Web 專案，行政後台、藥局端等
                Web 專案都沿用這套架構
              </>
            ),
            title: "Web 前端架構",
          },
          {
            description: (
              <>
                主責新舊版醫生端並接手舊版行政後台；負責各 Web 端的整體結構，持續修正與重構其他端的程式碼，也協助病人端
                App 除錯
              </>
            ),
            title: "多端開發",
          },
          {
            description: <>完成掛號、選科別與時段、看診與視訊流程，並整合 LINE LIFF 登入</>,
            title: "病人端 LINE Mini App",
          },
          { description: <>研究 Twilio SDK 後重新設計串接方式，完成視訊、螢幕分享與全螢幕切換</>, title: "視訊看診" },
          {
            description: (
              <>
                提議把視訊改成浮動小窗，醫生可在同一頁開處方，不必另做一套視訊頁，估計
                <strong>省下該功能約 50% 的開發成本</strong>
              </>
            ),
            title: "產品設計",
          },
          {
            description: (
              <>
                把登入、權限路由、全域狀態與版面拆成各 Web 端共用的函式庫，任職期間建立
                <strong>約 60 個前端函式庫</strong>，並提議沿用後端 DTO 作為共用型別
              </>
            ),
            title: "共用前端基礎",
          },
          {
            description: (
              <>
                為了解決畫面閃白，把舊版醫生端升級到 <strong>React 18</strong>，改用 Airbnb ESLint 並導入
                Prettier、Husky；<strong>三天內修正約 300～500 個錯誤</strong>並重構多個核心元件，改動幾乎遍及整個專案
              </>
            ),
            title: "技術升級",
          },
          {
            description: <>2023 年初開始用 ChatGPT 查技術問題、排除 TypeScript 型別錯誤與重構程式碼</>,
            title: "AI 輔助開發",
          },
        ],
      },
    ],
    company: "健康益友股份有限公司",
    logoUrl: "/images/logos/eucare.png",
    period: "Mar 2022 ~ Apr 2024",
    role: "前端工程師",
    techStackGroups: [
      {
        items: [
          "Next.js",
          "TypeScript",
          "styled-components",
          "MUI",
          "Nx (Monorepo)",
          "React Query",
          "Zustand",
          "LINE LIFF",
        ],
        label: "前端",
      },
      { items: ["GitHub", "ClickUp", "Figma", "Twilio"], label: "其他" },
    ],
  },
  {
    achievementGroups: [
      {
        achievements: [
          {
            description: (
              <>
                主導點數行銷平台 Web 版的架構規劃，服務麥當勞、王品等企業客戶，評估 monorepo 與 multi-repo 後採用
                multi-repo，並建立可重複使用的共用套件
              </>
            ),
            title: "架構規劃",
          },
          {
            description: <>制定 Coding Style，導入 ESLint、Prettier、Husky，提升 Code Review 品質與一致性</>,
            title: "開發規範",
          },
          { description: <>撰寫新 Repo 初始化、資料夾結構與命名規範，減少溝通成本</>, title: "文件與跨團隊溝通" },
          { description: <>在既有後台製作連動欄位、快速選取等表單互動，並整理共用驗證工具</>, title: "使用體驗優化" },
          {
            description: (
              <>
                帶領 2 位工程師，引導 App 團隊的 Java 工程師從 class 與繼承轉換到 React 函式元件與
                Hooks，並讓前端同事能獨立完成功能
              </>
            ),
            title: "技術引導",
          },
          {
            description: (
              <>
                推動先定 API 規格再開發，建議並導入 Postman 作為前後端共用的 API
                測試工具，也提出改善錯誤回應格式與資料庫錯誤外洩的問題
              </>
            ),
            title: "前後端協作",
          },
        ],
      },
    ],
    company: "威許移動股份有限公司",
    logoUrl: "/images/logos/wishmobile.png",
    period: "Sep 2021 ~ Mar 2022",
    role: "前端工程師",
    techStackGroups: [
      { items: ["React", "React Hook", "Redux Toolkit", "Redux Saga", "styled-components", "Tailwind"], label: "前端" },
      { items: ["GitHub", "Jira", "ClickUp", "Figma", "Zeplin"], label: "其他" },
    ],
  },
  {
    achievementGroups: [
      {
        achievements: [
          { description: <>以分層架構開發使用者與專案 API，包含分頁、權限控管、測試與文件</>, title: "後端 API" },
          { description: <>獨立把公司官網（www.arisan.io）從 jQuery 改寫成 React</>, title: "官網改寫" },
          {
            description: (
              <>
                設計一套 SCSS 響應式寫法，不必為不同解析度重寫樣式，估計<strong>省下約一半的樣式開發時間</strong>
                ，後來成為團隊共用的寫法
              </>
            ),
            title: "樣式開發效率",
          },
          {
            description: (
              <>
                與同事找出多頻道影像載入慢的根本原因，修正後<strong>讀取時間從 5 秒以上降到 1 秒內</strong>
              </>
            ),
            title: "監視器系統",
          },
          { description: <>重構表單等核心元件，方便新增與更換欄位</>, title: "共用元件" },
        ],
      },
    ],
    company: "安銳智慧股份有限公司",
    logoUrl: "/images/logos/arisan.png",
    period: "Jun 2020 ~ May 2021",
    role: "全端工程師",
    techStackGroups: [
      { items: ["React", "React Router", "React Hook", "Redux", "SCSS", "Jest"], label: "前端" },
      { items: ["Express.js", "TypeScript", "MongoDB", "DDD 架構", "Mocha"], label: "後端" },
      { items: ["GitLab", "GitLab CI/CD", "Adobe XD", "Zeplin"], label: "工具" },
    ],
  },
];

export { experiences };
