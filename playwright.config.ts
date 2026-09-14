import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: "html",
  use: {
    baseURL: "http://localhost:3170",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: "yarn dev",
    url: "http://localhost:3170",
    reuseExistingServer: !process.env.CI,
    // No live Firebase project is configured in this environment — the e2e test
    // exercises the full reservation flow against the in-app Firestore stub.
    env: { VITE_USE_RESERVATION_STUB: "true" },
  },
});
