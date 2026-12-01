import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { examplePath, examples } from "./examples";

// The WCAG 2.0, 2.1 and 2.2 A and AA rules that axe-core can check by machine.
// Passing means no automated failures, not WCAG 2.2 conformance: the rules a
// person has to judge are on each component page's manual checklist.
const wcagTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

for (const { name, component } of examples) {
  test(`${component} › ${name} has no automated WCAG failures`, async ({
    page,
  }) => {
    await page.goto(examplePath(name), { waitUntil: "networkidle" });

    const { violations } = await new AxeBuilder({ page })
      .withTags(wcagTags)
      .analyze();

    // One line per broken rule, which the PR comment shows as the reason.
    const summary = violations.map(
      (violation) =>
        `${violation.id} (${violation.impact}): ${violation.help}. ${violation.nodes
          .map((node) => node.failureSummary?.split("\n").at(-1)?.trim())
          .join(" ")}`,
    );
    expect(summary, summary.join(" | ")).toEqual([]);
  });
}
