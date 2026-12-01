// Turns Playwright's JSON results into a Markdown report, grouped by component,
// for the accessibility workflow's PR comment and job summary.
//   node scripts/a11y-report.mjs [results.json] > report.md

import { readFileSync } from "node:fs";

const file = process.argv[2] ?? "test-results/results.json";
const results = JSON.parse(readFileSync(file, "utf8"));

// Every spec in every suite, however deeply nested.
function* specs(suite) {
  yield* suite.specs ?? [];
  for (const child of suite.suites ?? []) yield* specs(child);
}

const failed = new Map();
let total = 0;
for (const suite of results.suites ?? []) {
  for (const spec of specs(suite)) {
    total++;
    if (spec.ok) continue;
    const [component, ...rest] = spec.title.split(" › ");
    const error = spec.tests
      .flatMap((test) => test.results)
      .find((result) => result.error)?.error?.message;
    // The first line is the test's own message, or Playwright's when it has none.
    const first = (error ?? "")
      .replace(/\u001b\[[0-9;]*m/g, "")
      .split("\n")[0]
      .replace(/^Error: /, "");
    if (!failed.has(component)) failed.set(component, []);
    failed
      .get(component)
      .push({ check: rest.join(" › "), detail: first?.trim() });
  }
}

const count = [...failed.values()].reduce((sum, list) => sum + list.length, 0);
const lines = ["<!-- habi-a11y -->", "## Accessibility checks", ""];

if (count === 0) {
  lines.push(
    `All ${total} checks pass: no automated WCAG 2.0, 2.1 or 2.2 A/AA failures, and keyboard behaviour matches each page's Accessibility section.`,
  );
} else {
  lines.push(
    `${count} of ${total} checks failed, in ${failed.size} ${failed.size === 1 ? "component" : "components"}.`,
    "",
  );
  for (const [component, list] of [...failed].sort()) {
    lines.push(`### ${component}`, "");
    for (const { check, detail } of list) {
      lines.push(`- ${check}${detail ? `: \`${detail.slice(0, 320)}\`` : ""}`);
    }
    lines.push("");
  }
}

lines.push(
  "",
  "Passing means no automated failures, not WCAG 2.2 conformance. Each component page lists what a person still has to check.",
);

console.log(lines.join("\n"));
