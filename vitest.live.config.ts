import { existsSync } from "node:fs";
import path from "node:path";

import { defineConfig } from "vitest/config";

import baseConfig from "./vitest.config";

const envFile = path.resolve(__dirname, "apps/my-website/.env.local");

// 已經存在的環境變數優先，不會被檔案覆蓋
if (existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

// 呼叫真實 API 的檢查，不包含在 `pnpm test` 與 CI 裡
export default defineConfig({
  ...baseConfig,
  test: {
    ...baseConfig.test,
    include: ["**/*.live.ts"],
    reporters: ["verbose"],
    testTimeout: 120_000,
  },
});
