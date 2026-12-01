import { expect, test, type Page } from "@playwright/test";

import { examplePath, examples } from "./examples";

// Keyboard and focus behaviour, written from the "What Habi handles" list in
// each component page's Accessibility section. Test names start with the
// component's page name, so results can be grouped by component.

async function open(page: Page, name: string) {
  await page.goto(examplePath(name), { waitUntil: "networkidle" });
  // Start every test from the top of the page, as a keyboard user would.
  await page.locator("main").click({ position: { x: 1, y: 1 } });
}

const focused = (page: Page) => page.locator(":focus");

// WCAG 2.4.7: everything reached with Tab shows where focus is.
for (const { name, component } of examples) {
  test(`${component} › ${name}: every Tab stop shows a focus indicator`, async ({
    page,
  }) => {
    await open(page, name);
    // The outline and shadow of an element and its 3 nearest wrappers. Framed
    // fields (Mobile number, Password, Search) and the Digital ID card draw
    // the ring on a wrapper. A focus indicator is a change in any of them
    // between "focused" and "focus has moved on".
    const rings = (stop: number) =>
      page.evaluate((stop) => {
        let node: Element | null = document.querySelector(
          `[data-tab-stop="${stop}"]`,
        );
        const out: string[] = [];
        for (let level = 0; node && level < 4; level++) {
          const style = getComputedStyle(node);
          out.push(
            `${style.outlineStyle} ${style.outlineWidth} ${style.outlineColor} | ${style.boxShadow}`,
          );
          node = node.parentElement;
        }
        return out.join(" / ");
      }, stop);

    const seen = new Set<string>();
    let previous: { stop: number; key: string; focusedRings: string } | null =
      null;
    for (let stop = 0; stop < 40; stop++) {
      await page.keyboard.press("Tab");
      if (previous) {
        expect(
          await rings(previous.stop),
          `No focus indicator on ${previous.key}`,
        ).not.toBe(previous.focusedRings);
      }
      const key = await page.evaluate((stop) => {
        const el = document.activeElement;
        if (!el || el === document.body || !el.closest("main")) return null;
        if (el.hasAttribute("data-tab-stop")) return null;
        el.setAttribute("data-tab-stop", String(stop));
        return el.outerHTML.slice(0, 120);
      }, stop);
      if (!key || seen.has(key)) break;
      seen.add(key);
      previous = { stop, key, focusedRings: await rings(stop) };
    }
  });
}

test("accordion › Enter and Space open and close a heading, Tab moves on", async ({
  page,
}) => {
  await open(page, "accordion-demo");
  const first = page.getByRole("button", { name: "What documents do I need?" });
  await page.keyboard.press("Tab");
  await expect(first).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(first).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Space");
  await expect(first).toHaveAttribute("aria-expanded", "false");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "How long does it take?" }),
  ).toBeFocused();
});

test("button › Tab reaches the button", async ({ page }) => {
  await open(page, "button-demo");
  await page.keyboard.press("Tab");
  await expect(focused(page)).toHaveRole("button");
});

test("checkbox › Space checks and unchecks", async ({ page }) => {
  await open(page, "checkbox-demo");
  const checkbox = page.getByRole("checkbox").first();
  await page.keyboard.press("Tab");
  await expect(checkbox).toBeFocused();
  const before = await checkbox.getAttribute("aria-checked");
  await page.keyboard.press("Space");
  await expect(checkbox).not.toHaveAttribute("aria-checked", before ?? "");
  await page.keyboard.press("Space");
  await expect(checkbox).toHaveAttribute("aria-checked", before ?? "");
});

test("radio-group › Tab lands on the selected option, arrows select", async ({
  page,
}) => {
  await open(page, "radio-group-demo");
  const pickup = page.getByRole("radio", { name: "Pick up in person" });
  const delivery = page.getByRole("radio", { name: "Have it delivered" });
  await page.keyboard.press("Tab");
  await expect(pickup).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(delivery).toBeFocused();
  await expect(delivery).toHaveAttribute("aria-checked", "true");
  await page.keyboard.press("Tab");
  await expect(delivery).not.toBeFocused();
  await expect(pickup).not.toBeFocused();
});

test("select › Enter opens, arrows move, Enter chooses, Esc closes", async ({
  page,
}) => {
  await open(page, "select-demo");
  const trigger = page.getByRole("combobox", { name: "Region" });
  await page.keyboard.press("Tab");
  await expect(trigger).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("listbox")).toBeVisible();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("listbox")).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(trigger).not.toContainText("Select a region");
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("listbox")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("listbox")).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("search › arrows move through suggestions, Esc closes then clears", async ({
  page,
}) => {
  await open(page, "search-demo");
  const input = page.getByRole("combobox");
  await page.keyboard.press("Tab");
  await expect(input).toBeFocused();
  await page.keyboard.type("nbi");
  await expect(page.getByRole("listbox")).toBeVisible();
  await page.keyboard.press("ArrowDown");
  await expect(input).toBeFocused();
  await expect(input).toHaveAttribute("aria-activedescendant", /.+/);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("listbox")).toBeHidden();
  await expect(input).toHaveValue("nbi");
  await page.keyboard.press("Escape");
  await expect(input).toHaveValue("");
});

test("modal › focus moves in, stays in, Esc closes and returns focus", async ({
  page,
}) => {
  await open(page, "modal-demo");
  const trigger = page.getByRole("button", { name: "Cancel appointment" });
  await page.keyboard.press("Tab");
  await expect(trigger).toBeFocused();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveAccessibleName("Cancel this appointment?");
  for (let step = 0; step < 6; step++) {
    await page.keyboard.press("Tab");
    // Base UI's focus guards hand focus back a moment later, so wait for it.
    await expect
      .poll(() =>
        page.evaluate(() => !!document.activeElement?.closest("[role=dialog]")),
      )
      .toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("tooltip › opens on focus, Esc closes it without moving focus", async ({
  page,
}) => {
  await open(page, "tooltip-demo");
  const trigger = page.getByRole("button", { name: "Copy reference number" });
  const tooltip = page.locator("[data-slot=tooltip]");
  await page.keyboard.press("Tab");
  await expect(trigger).toBeFocused();
  await expect(tooltip).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(tooltip).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("tag › arrows move between tags, Space turns one on or off", async ({
  page,
}) => {
  await open(page, "tag-demo");
  await page.keyboard.press("Tab");
  await expect(focused(page)).toHaveText("Passport");
  await page.keyboard.press("ArrowRight");
  const ids = page.getByRole("button", { name: "IDs" });
  await expect(ids).toBeFocused();
  await expect(ids).toHaveAttribute("aria-pressed", "false");
  await page.keyboard.press("Space");
  await expect(ids).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Enter");
  await expect(ids).toHaveAttribute("aria-pressed", "false");
});

test("details › Enter and Space open and close it", async ({ page }) => {
  await open(page, "details-demo");
  const details = page.locator("details");
  await page.keyboard.press("Tab");
  await expect(focused(page)).toHaveText("Help with your reference number");
  await page.keyboard.press("Enter");
  await expect(details).toHaveAttribute("open", "");
  await page.keyboard.press("Space");
  await expect(details).not.toHaveAttribute("open");
});

test("official-banner › Enter and Space open and close it", async ({
  page,
}) => {
  await open(page, "official-banner-demo");
  await page.keyboard.press("Tab");
  const trigger = focused(page);
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Space");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
});

test("otp-input › one Tab stop, typing moves on, Backspace moves back", async ({
  page,
}) => {
  await open(page, "otp-input-demo");
  const boxes = page.getByRole("textbox");
  await page.keyboard.press("Tab");
  await expect(boxes.nth(0)).toBeFocused();
  await page.keyboard.type("123");
  await expect(boxes.nth(3)).toBeFocused();
  await page.keyboard.press("Backspace");
  await expect(boxes.nth(2)).toHaveValue("");
  await expect(boxes.nth(2)).toBeFocused();
  await page.keyboard.press("Home");
  await expect(boxes.nth(0)).toBeFocused();
  await page.keyboard.press("Tab");
  expect(
    await boxes.evaluateAll((els) =>
      els.some((el) => el === document.activeElement),
    ),
  ).toBe(false);
});

test("date-input › Tab moves from Day to Month to Year", async ({ page }) => {
  await open(page, "date-input-demo");
  await page.keyboard.press("Tab");
  await expect(focused(page)).toHaveAccessibleName(/Day/);
  await page.keyboard.press("Tab");
  await expect(focused(page)).toHaveAccessibleName(/Month/);
  await page.keyboard.press("Tab");
  await expect(focused(page)).toHaveAccessibleName(/Year/);
});

test("skip-link › appears on Tab and moves focus to the content", async ({
  page,
}) => {
  await open(page, "skip-link-demo");
  await page.getByText("Click this text, then press Tab.").click();
  await page.keyboard.press("Tab");
  const link = focused(page);
  await expect(link).toHaveRole("link");
  await expect(link).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page.locator("#skip-link-demo-content")).toBeFocused();
});

test("cookie-banner › after a choice, focus moves to the confirmation", async ({
  page,
}) => {
  await open(page, "cookie-banner-demo");
  const banner = page.locator("[data-slot=cookie-banner]");
  await banner.getByRole("button").first().focus();
  await page.keyboard.press("Enter");
  await expect(banner.getByRole("alert")).toBeFocused();
});

test("digital-id-card › focus stays on the button when the card turns over", async ({
  page,
}) => {
  await open(page, "digital-id-card-demo");
  const button = page
    .locator("[data-slot=digital-id-card]")
    .getByRole("button");
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(button).toBeFocused();
});

test("error-summary › it takes focus, and each item moves focus to its field", async ({
  page,
}) => {
  await open(page, "error-summary-form");
  await page.getByRole("button", { name: /continue|submit|save/i }).click();
  const summary = page.locator("[data-slot=error-summary]");
  await expect(summary).toBeFocused();
  await summary.getByRole("link").first().press("Enter");
  await expect(page.locator("#apply-given-name")).toBeFocused();
});

test("file-input › after choosing a file, focus moves to its row's button", async ({
  page,
}) => {
  await open(page, "file-input-demo");
  await page.locator("input[type=file]").setInputFiles({
    name: "id.png",
    mimeType: "image/png",
    buffer: Buffer.from("89504e470d0a1a0a", "hex"),
  });
  await expect(focused(page)).toHaveRole("button");
  await expect(focused(page)).toHaveText(/Cancel|Remove/);
  await page.keyboard.press("Enter");
  await expect(page.locator("input[type=file]")).toBeFocused();
});

test("appointment-picker › one date takes Tab, arrows move by day", async ({
  page,
}) => {
  await open(page, "appointment-picker-demo");
  const grid = page.getByRole("grid");
  await expect(grid.locator("[tabindex='0']")).toHaveCount(1);
  await grid.locator("[tabindex='0']").focus();
  const start = await focused(page).getAttribute("aria-label");
  await page.keyboard.press("ArrowRight");
  await expect(focused(page)).not.toHaveAttribute("aria-label", start ?? "");
  await page.keyboard.press("PageDown");
  await expect(page.locator("[data-slot=appointment-calendar]")).toBeVisible();
});

test("payment-method-picker › arrow keys move between options", async ({
  page,
}) => {
  await open(page, "payment-method-picker-demo");
  const radios = page.getByRole("radio");
  await radios.first().focus();
  await page.keyboard.press("ArrowDown");
  await expect(radios.nth(1)).toBeFocused();
});
