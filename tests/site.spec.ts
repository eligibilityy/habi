import { readdirSync, readFileSync } from "node:fs";

import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

// The website around the components: the home page, top bar, sidebar and phone
// menu. The components have their own tests, on their example pages.

const wcagTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const phone = { width: 390, height: 844 };

const docs = "content/docs/components";
const componentTitles = readdirSync(docs)
  .filter((file) => file.endsWith(".mdx") && file !== "index.mdx")
  .map((file) => readFileSync(`${docs}/${file}`, "utf8"))
  .map((source) => source.match(/^title: (.*?)\r?$/m)![1])
  .sort();

async function expectNoViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(wcagTags)
    .analyze();
  const summary = violations.map(
    ({ id, help, nodes }) =>
      `${id}: ${help}. ${nodes.map((node) => node.target.join(" ")).join(", ")}`,
  );
  expect(summary, summary.join(" | ")).toEqual([]);
}

const open = (page: Page, path: string) =>
  page.goto(path, { waitUntil: "networkidle" });

for (const path of [
  "/",
  "/docs",
  "/docs/installation",
  "/docs/foundations",
  "/docs/components",
  "/docs/components/button",
]) {
  test(`Site › ${path} has no automated WCAG failures`, async ({ page }) => {
    await open(page, path);
    await expectNoViolations(page);
  });

  test(`Site › ${path} fits a phone and has no automated WCAG failures`, async ({
    page,
  }) => {
    await page.setViewportSize(phone);
    await open(page, path);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    await expectNoViolations(page);
  });
}

test("Site › choosing Vite switches every set of framework tabs, with no automated WCAG failures", async ({
  page,
}) => {
  await open(page, "/docs/installation");
  await page.getByRole("tab", { name: "Vite" }).first().click();
  await expect(
    page.getByRole("tab", { name: "Next.js", selected: true }),
  ).toHaveCount(0);
  await expect(page.getByText("src/main.tsx")).toBeVisible();
  await expectNoViolations(page);
});

test("Site › the first Tab stop on the home page skips to the content", async ({
  page,
}) => {
  await open(page, "/");
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toHaveText("Skip to main content");
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});

test("Site › the home page's pictures can't be reached with Tab", async ({
  page,
}) => {
  await open(page, "/");
  await expect(page.locator("[inert] input").first()).toBeAttached();
  for (let stop = 0; stop < 40; stop++) {
    await page.keyboard.press("Tab");
    expect(
      await page.evaluate(() => !!document.activeElement?.closest("[inert]")),
    ).toBe(false);
  }
});

test("Site › the sidebar opens the current page's sections and folds with Enter", async ({
  page,
}) => {
  await open(page, "/docs/components/button");
  const sidebar = page.getByRole("complementary").getByRole("navigation");
  await expect(sidebar.getByRole("link", { name: "Button" })).toHaveAttribute(
    "aria-current",
    "page",
  );

  const formFields = sidebar.getByRole("button", { name: "Form fields" });
  await expect(formFields).toHaveAttribute("aria-expanded", "false");
  await expect(sidebar.getByRole("link", { name: "Checkbox" })).toBeHidden();
  await formFields.press("Enter");
  await expect(formFields).toHaveAttribute("aria-expanded", "true");
  await expect(sidebar.getByRole("link", { name: "Checkbox" })).toBeVisible();
});

test("Site › the Components page has a card for every component, and says how many there are", async ({
  page,
}) => {
  await open(page, "/docs/components");
  // Not the headings inside the pictures.
  const cards = page.getByRole("main").locator("h3:not([inert] *)");
  expect((await cards.allTextContents()).sort()).toEqual(componentTitles);
  await expect(page.getByRole("main")).toContainText(
    `${componentTitles.length} ready-made parts`,
  );

  await open(page, "/");
  await expect(page.getByRole("main")).toContainText(
    `${componentTitles.length} ready-made parts`,
  );
});

test("Site › the sidebar's Overview goes to a section's opening page", async ({
  page,
}) => {
  await open(page, "/docs/foundations/color");
  const sidebar = page.getByRole("complementary").getByRole("navigation");
  const overview = sidebar.getByRole("link", { name: "Overview" });
  await overview.click();
  await expect(page).toHaveURL(/\/docs\/foundations$/);
  await expect(overview).toHaveAttribute("aria-current", "page");
});

test("Site › search says which group a page is in, and opens it with Enter", async ({
  page,
}) => {
  await open(page, "/docs");
  await page.keyboard.press("Control+k");
  const search = page.getByRole("dialog", { name: "Search" });
  await search.getByRole("combobox", { name: "Search Habi" }).fill("mobile");

  const first = search.getByRole("option").first();
  await expect(first).toContainText("Mobile number input");
  await expect(first).toContainText("Made for the Philippines");
  await expect(first).toHaveAttribute("aria-selected", "true");
  await expectNoViolations(page);

  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/docs\/components\/mobile-number-input$/);
  await expect(search).toHaveCount(0);
});

test("Site › search finds words inside a page, and says so when there are none", async ({
  page,
}) => {
  await open(page, "/docs");
  await page.getByRole("button", { name: "Search Habi" }).click();
  const search = page.getByRole("dialog", { name: "Search" });
  const field = search.getByRole("combobox", { name: "Search Habi" });

  await field.fill("props");
  await expect(
    search.getByRole("option", { name: "Props Accordion" }),
  ).toBeVisible();

  await field.fill("zzzz");
  await expect(search.getByRole("status")).toContainText(["No results for"]);

  await page.keyboard.press("Escape");
  await expect(search).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Search Habi" })).toBeFocused();
});

test.describe("on a phone", () => {
  test.use({ viewport: phone });

  test("Site › the menu has no automated WCAG failures", async ({ page }) => {
    await open(page, "/docs/components/button");
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    await expect(page.getByRole("dialog", { name: "Menu" })).toBeVisible();
    await expectNoViolations(page);
  });

  test("Site › Escape closes the menu and returns focus to its button", async ({
    page,
  }) => {
    await open(page, "/");
    const menu = page.getByRole("button", { name: "Menu", exact: true });
    await menu.press("Enter");
    await expect(page.getByRole("dialog", { name: "Menu" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(menu).toBeFocused();
  });

  test("Site › choosing a page closes the menu", async ({ page }) => {
    await open(page, "/docs/components/button");
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await menu.getByRole("link", { name: "Modal" }).click();
    await expect(page).toHaveURL(/\/docs\/components\/modal$/);
    await expect(menu).toHaveCount(0);
  });

  test("Site › search opens from the menu with its field focused", async ({
    page,
  }) => {
    await open(page, "/docs/components/button");
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await menu.getByRole("button", { name: "Search Habi" }).click();
    await expect(menu).toHaveCount(0);
    await expect(page.getByRole("dialog").getByRole("combobox")).toBeFocused();
  });

  test("Site › search fills the screen and closes with Cancel", async ({
    page,
  }) => {
    await open(page, "/docs/components");
    await page.getByRole("button", { name: "Search Habi" }).click();
    const search = page.getByRole("dialog", { name: "Search" });
    await search.getByRole("combobox").fill("mobile");
    await expect(search.getByRole("option").first()).toBeVisible();
    const box = await search.boundingBox();
    expect(Math.round(box!.height)).toBe(phone.height);
    // Desktop browsers keep room for the page's scrollbar.
    expect(box!.width).toBeGreaterThan(phone.width - 20);
    await expectNoViolations(page);

    await search.getByRole("button", { name: "Cancel" }).click();
    await expect(search).toHaveCount(0);
    await expect(
      page.getByRole("button", { name: "Search Habi" }),
    ).toBeFocused();
  });
});
