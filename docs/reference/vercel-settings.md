---
title: Vercel 專案設定紀錄
type: reference
status: stable
audience: [developer, ai]
tags: [vercel, domains, redirect, deployment]
created: 2026-12-21
updated: 2026-12-21
version: 1.0.0
related:
  - reference/architecture.md
ai_context: |
  Settings that live in the Vercel dashboard and therefore cannot be found in the repo. Check here before assuming a redirect or domain rule exists in code.
---

# Vercel 專案設定紀錄

## 概述

**本文件說明內容**：只存在於 Vercel 控制台、程式碼裡看不到的設定。改動控制台設定後，請在這裡補一筆，避免日後忘記為什麼這樣設。

**專案位置**：Vercel 專案 `henry-lee`（帳號 `u88803494's projects`，Hobby 方案）。網域設定頁：`https://vercel.com/u88803494s-projects/henry-lee/settings/domains`

## 網域

| 網域                   | 設定                         | 設定日                     | 用途                            |
| ---------------------- | ---------------------------- | -------------------------- | ------------------------------- |
| `henryleelab.com`      | Production                   | （早於本文件，日期未記錄） | 正式網站，canonical 網址        |
| `www.henryleelab.com`  | **301 轉到 henryleelab.com** | 2026-12-21                 | 避免 www 顯示一份完整的網站副本 |
| `henry-lee.vercel.app` | Production                   | （早於本文件，日期未記錄） | Vercel 預設網址                 |

### www → apex 的 301 轉址

- **為什麼**：2026-12-16 的網站健檢發現 `www.henryleelab.com` 會完整顯示一份網站副本，搜尋引擎會看到兩個網站。
- **怎麼設**：網域頁 → `www.henryleelab.com` 的 `⋯` → Edit → 選「Redirect to Another Domain」→ 狀態碼選 `301 Moved Permanently` → 目標選 `henryleelab.com` → Save。狀態碼預設是 307，要手動改成 301。
- **為什麼只設在 Vercel、不寫在程式碼**：Vercel 在邊緣直接轉走，請求不會進到應用程式；程式碼裡再放一條規則（`next.config.ts` 的 `redirects()`）設好後永遠不會觸發，只會變成看不出用途的死碼。PR #141 原本有這條規則，已拿掉。
- **驗證方式**：

```bash
curl -sI "https://www.henryleelab.com/blog?x=1"
```

應回 `HTTP/2 301`，且 `location: https://henryleelab.com/blog?x=1`（路徑和 query 都保留）。2026-12-21 設定後實測符合。

- **注意**：預覽部署的網址不是 www 主機名，所以這個轉址只能在正式環境驗證。

## 尚未記錄的設定

以下設定存在於控制台，目前沒有整理進來，之後有人動到時再補：

- 環境變數的名稱與用途（控制台顯示有 5 個；程式碼需要 `GEMINI_API_KEY`，見 `AGENTS.md`）
- 建置與部署設定（Root Directory、Build Command 等）
- Analytics、Speed Insights 的開關

## 相關文件

- [系統架構](./architecture.md) 的「Vercel 部署」一節：部署流程與環境
