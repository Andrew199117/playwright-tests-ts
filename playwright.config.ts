import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",

  use: {
    baseURL: "https://www.saucedemo.com/v1/",
    trace: "on-first-retry",
  },

  projects: [
    {
      name: "setup-problem",
      testMatch: "global-setup.ts",
      use: {
        ...devices["Desktop Chrome"],
      },
    },
    {
      name: "problem-tests",
      testMatch: "homework21.spec.ts",
      dependencies: ["setup-problem"],
      use: {
        ...devices["Desktop Chrome"],
        storageState: "problem-user-state.json",
      },
    },
    {
      name: "chromium",
      testMatch: "**/homework.spec.js",
      use: {
        ...devices["Desktop Chrome"],
      },
    },
  ],
});
