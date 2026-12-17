import { defineConfig } from "@playwright/test"
const baseURL = "http://127.0.0.1:3199"
export default defineConfig({
  testDir: "./tests/e2e", use: { baseURL },
  webServer: { command: "npm run start -- --hostname 127.0.0.1 --port 3199", url: baseURL }
})
