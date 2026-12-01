import { defineConfig } from "@playwright/test";

// Accessibility checks against the example route (app/examples/[name]).
// Run a server first (pnpm dev, or pnpm build && pnpm start), then:
//   pnpm test:a11y
// BASE_URL points the tests at another server, such as a preview deployment.
// Locally the tests use the installed Microsoft Edge, as pnpm screenshots does;
// CI sets PLAYWRIGHT_CHANNEL="" to use Playwright's own Chromium.

const channel = process.env.PLAYWRIGHT_CHANNEL ?? "msedge";

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI
    ? [["list"], ["json", { outputFile: "test-results/results.json" }]]
    : "list",
  use: {
    baseURL: process.env.BASE_URL ?? "http://localhost:3000",
    // Finish transitions at once, so colours are checked at rest.
    reducedMotion: "reduce",
    ...(channel ? { channel } : {}),
  },
});
