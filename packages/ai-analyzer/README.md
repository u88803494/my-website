# @packages/ai-analyzer

AI 分析工具 package,提供通用 AI 文本分析功能。

## 功能

- AI 文本分析
- React Query 整合

## 使用方式

```typescript
import { AIAnalyzerFeature } from "@packages/ai-analyzer";

export default function AnalyzerPage() {
  return <AIAnalyzerFeature />;
}
```

## API

- `AIAnalyzerFeature` - 主要組件
- `analyzeWithAI(need: string, apiKey: string)` - 分析函數（伺服器端使用，提示詞定義在 `src/prompts/`）
