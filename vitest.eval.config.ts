import { loadEnv } from "vite"
import { defineConfig } from "vitest/config"
import baseConfig from "./vitest.config.ts"

// Evals call the real model, so they run separately from the unit tests
export default defineConfig({
  ...baseConfig,
  test: {
    include: ["src/evals/**/*.eval.ts"],
    env: loadEnv("", process.cwd(), ""),
    testTimeout: 120_000,
  },
})
