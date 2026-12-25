---
title: "POST /api/ai-analyzer - General AI Analysis API"
type: reference
status: stable
audience: [developer, ai]
tags: [api, gemini, ai, analysis]
created: 2025-11-07
updated: 2025-11-07
related:
  - reference/api/README.md
  - reference/api/define-api.md
ai_context: |
  General-purpose AI analysis endpoint for various analysis needs using
  Google Gemini with flexible prompt structure.
---

# POST /api/ai-analyzer

使用 Google Gemini 3.5 Flash-Lite 進行通用 AI 分析。

## 端點

```
POST /api/ai-analyzer
```

## 說明

接收使用者的初步想法，回傳一份引導式的填空題模板。提示詞由伺服器端決定，定義在 `packages/ai-analyzer/src/prompts/`。

## 請求

### Headers

```
Content-Type: application/json
```

### Body

```typescript
interface AIAnalyzerRequest {
  need: string; // 使用者的想法或需求，最多 100 字
}
```

### 範例

```bash
curl -X POST https://henryleelab.com/api/ai-analyzer \
  -H "Content-Type: application/json" \
  -d '{ "need": "我想要開發一個電商網站" }'
```

## 回應

### 成功 (200)

```typescript
interface AIAnalyzerResponse {
  analysisResult: string; // AI 生成的填空題模板
}
```

### 範例回應

```json
{
  "analysisResult": "目標: [這個電商網站的主要目標是什麼？]\n目標用戶: [主要面向什麼樣的用戶群體？]"
}
```

### 錯誤 (400)

```json
{
  "error": "描述請控制在 100 字以內"
}
```

### 錯誤 (500)

```json
{
  "error": "分析失敗，請稍後再試",
  "errorType": "ai_service"
}
```

## 實作

### 位置

```
apps/my-website/src/app/api/ai-analyzer/route.ts
```

### 依賴項目

- **Gemini API**: Google Generative AI SDK
- **模型**: gemini-3.5-flash-lite
- **環境變數**: 必須設定 `GEMINI_API_KEY`

## 速率限制

每個 IP 每分鐘 10 次、每日 50 次，超過時回傳 429 與 `Retry-After` header。次數與其他 AI API 分開計算。

錯誤回應的 `errorType` 用來區分原因：

| errorType      | 說明                          | 狀態碼 |
| -------------- | ----------------------------- | ------ |
| `minute_limit` | 超過每分鐘次數                | 429    |
| `daily_limit`  | 超過每日次數                  | 429    |
| `ai_service`   | Gemini 的額度、模型或連線異常 | 500    |

## React Query 整合

```typescript
const { mutate, data, isPending } = useMutation({
  mutationFn: ({ need }: AIAnalyzerRequest) =>
    fetch("/api/ai-analyzer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ need }),
    }).then((res) => res.json()),
});
```

## 相關文件

- [API 概覽](./README.md)
- [POST /api/define](./define-api.md)
- [架構參考](../architecture.md)
