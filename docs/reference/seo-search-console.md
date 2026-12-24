# SEO 與 Google Search Console

> 快照日期：2026-12-14。索引狀態會隨時間改變，引用前請先回 Search Console 確認最新數字。

## 資源與權限

- 資源類型：網域資源 `sc-domain:henryleelab.com`（以 DNS 驗證）
- 擁有者：主 Google 帳號
- 已加入為完整使用者：副 Google 帳號
- 資料收集起始日：2026-12-11

## 索引報表快照（2026-12-14）

22 頁未編入索引、146 頁已編入索引。

| 原因                               | 頁數 | 網址                                                                            | 判斷                                       |
| ---------------------------------- | ---- | ------------------------------------------------------------------------------- | ------------------------------------------ |
| 找不到網頁 (404)                   | 4    | `/blog/serviceWorker`、`/blog/delete_window`、`/blog/editing_window`、`/stores` | 前三個是雜訊（見下方），`/stores` 來源不明 |
| 頁面會重新導向                     | 2    | `http://henryleelab.com/`、`http://www.henryleelab.com/`                        | 正常，`http` 轉 `https`                    |
| 替代頁面（有適當的標準標記）       | 2    | `https://www.henryleelab.com/`、`https://www.henryleelab.com/resume-zh`         | 正常，`www` 指向非 `www` 的 canonical      |
| 這是重複網頁；使用者未選取標準網頁 | 1    | 未檢視                                                                          | 影響小，待查                               |
| 已檢索 - 目前尚未建立索引          | 13   | 全部是 `/blog/...` 文章                                                         | 新上線文章的排隊現象，待追蹤               |

### 404 雜訊的來源

`apps/my-website/content/blog/redux-作業-為了-blog-加上-redux-吧.mdx` 的程式碼區塊含有相對路徑（例如 `import ... from './serviceWorker'`、`'./delete_window'`、`'./editing_window'`）。Google 把它們當成連結並解析成 `/blog/<name>`。這些頁面本來就不存在，不影響網站運作，也不影響 SEO。

## 待追蹤

- [ ] 約 2027-01-11：回頭檢查 13 篇「已檢索 - 尚未建立索引」的部落格文章是否已被收錄。若仍未收錄，評估內容與 Medium 原文重複的可能性。
- [x] repo 有產生 `sitemap.xml` 與 `robots.txt`（`apps/my-website/src/app/sitemap.ts`、`apps/my-website/src/app/robots.ts`）。
- [ ] 確認 Search Console 的 Sitemap 頁面已提交 `sitemap.xml`。註：快照之後，#141 已把 `/projects` 從 sitemap 移除並設為 noindex。
- [ ] 查 `/stores` 的來源，以及「重複網頁」那 1 頁是哪個網址。
