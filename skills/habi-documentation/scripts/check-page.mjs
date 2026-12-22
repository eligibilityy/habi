#!/usr/bin/env node
// Checks Habi component pages against the measurable rules in
// references/writing-style.md. It flags things to look at; it doesn't decide.
//
// Usage: node skills/habi-documentation/scripts/check-page.mjs [files…]
//        (no files: every page in content/docs/components)
//        --summary  one line per page instead of every finding

import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const SECTIONS = [
  "When to use",
  "Installation",
  "Usage",
  "Examples",
  "Content guidelines",
  "Props",
  "Accessibility",
  "Related components",
  "Figma",
];
const OPTIONAL = new Set(["Examples", "Content guidelines"]);

// Prose words per section, past which the section is worth a second look.
// Usage, Installation, Props and Figma are mostly code, so they aren't counted.
const BUDGET = {
  "When to use": 120,
  Examples: 260,
  "Content guidelines": 120,
  Accessibility: 320,
  "Related components": 70,
};
const PAGE_BUDGET = 800;
const DESCRIPTION_WORDS = 15;
const SENTENCE_WORDS = 25;
const EXAMPLE_INTRO_SENTENCES = 3;

// Words that add length without meaning, and Habi's terminology rules.
const WORDS = [
  // "not just" (not only) and "just before" (right before) are fine.
  [
    /\b(very|really|simply|easily|basically|actually|obviously|clearly)\b|(?<!(not|n't) )\bjust\b(?! (before|after|went))/i,
    "filler word",
  ],
  [
    /\b(note that|please|in order to|utili[sz]e|leverage|seamless(ly)?|robust)\b/i,
    "filler or jargon",
  ],
  // "Essential cookies" is the legal term.
  [
    /\b(important(ly)?|crucial)\b|\bessential\b(?! cookies)/i,
    "say the consequence instead",
  ],
  [
    /\b(fully|100%) accessible\b|\baccessible to (all|everyone)\b/i,
    "unscoped accessibility claim",
  ],
  // "screen reader users" and "keyboard users" are the usual accessibility terms.
  [/(?<!(reader|keyboard) )\busers?\b/i, 'say "people"'],
  [/\b(colour|behaviour|centre|organis)/i, "American spelling"],
  [/\btick(ed|s)?\b/i, 'say "check"'],
  [/\b(helper|help) text\b/i, 'say "hint"'],
  [/\b(mandatory|compulsory)\b/i, 'say "required"'],
  [/\d\s?x\s?\d/, 'use "×" in sizes'],
  [/!(?!\[)/, "exclamation mark"],
];

const files = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const summary = process.argv.includes("--summary");
const dir = "content/docs/components";
const targets = files.length
  ? files
  : readdirSync(dir)
      .filter((f) => f.endsWith(".mdx") && f !== "index.mdx")
      .map((f) => join(dir, f));

const words = (s) => (s.match(/[\p{L}\p{N}₱'’.-]+/gu) ?? []).length;
const sentences = (s) =>
  s
    .replace(/\b(e\.g|i\.e|etc|vs)\./g, "$1")
    .split(/(?<=[.?:])\s+(?=[A-Z“"*`<\[])/)
    .map((t) => t.trim())
    .filter((t) => words(t) > 0);

let total = 0;
for (const file of targets) {
  const src = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  if (/^status:\s*planned/m.test(src)) continue;
  const findings = [];
  const flag = (line, msg) => findings.push({ line, msg });

  const description = src.match(/^description:\s*(.+)$/m)?.[1] ?? "";
  if (words(description) > DESCRIPTION_WORDS)
    flag(
      3,
      `description is ${words(description)} words (aim for ${DESCRIPTION_WORDS} or fewer)`,
    );

  // Walk the page line by line, skipping frontmatter, code and JSX blocks.
  const lines = src.split("\n");
  const prose = {}; // section -> words
  const order = [];
  let section = null;
  let sub = null;
  let previewed = false;
  let inFence = false;
  let jsxDepth = 0;
  let front = 0;
  let para = { text: "" };
  const subIntro = {}; // "Examples > Kinds" -> sentence count

  const flush = () => {
    const text = para.text.trim();
    const at = para.lineFor;
    para = { text: "" };
    if (!text || !section) return;
    const clean = text
      .replace(/`[^`]*`/g, "code")
      .replace(/<kbd>[^<]*<\/kbd>/g, "Key")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/\*\*/g, "");
    prose[section] = (prose[section] ?? 0) + words(clean);
    // Quoted examples count as words, but not as sentences of their own.
    const said = sentences(clean.replace(/"[^"]*"|“[^”]*”/g, "quote"));
    for (const s of said) {
      if (words(s) > SENTENCE_WORDS)
        flag(at, `${words(s)}-word sentence: "${s.slice(0, 60)}…"`);
    }
    // Only the text above an example's preview is its intro.
    if (section === "Examples" && sub && !previewed) {
      subIntro[sub] = (subIntro[sub] ?? 0) + said.length;
    }
    // A bullet is a bold rule plus up to two sentences: the alternative or
    // detail, and its reason. The bold lead itself isn't counted.
    const isBullet = /^[-*] /.test(text);
    const after = text.replace(/^[-*] \*\*[^*]+\*\*[.:,]?/, "");
    const afterSaid = sentences(
      after
        .replace(/`[^`]*`/g, "code")
        .replace(/<kbd>[^<]*<\/kbd>/g, "Key")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/\*\*/g, "")
        .replace(/"[^"]*"|“[^”]*”/g, "quote"),
    );
    if (isBullet && afterSaid.length > 2)
      flag(
        at,
        `bullet has ${afterSaid.length} sentences after its bold rule (aim for two at most)`,
      );
    for (const [re, msg] of WORDS) {
      const m = clean.replace(/"[^"]*"|“[^”]*”/g, "").match(re);
      if (m) flag(at, `${msg}: "${m[0]}"`);
    }
  };

  lines.forEach((raw, i) => {
    const line = raw.trimEnd();
    const n = i + 1;
    if (front < 2) {
      if (line === "---") front++;
      return;
    }
    if (line.startsWith("```")) {
      flush();
      inFence = !inFence;
      return;
    }
    if (inFence) return;
    if (jsxDepth > 0 || /^<[A-Z]/.test(line)) {
      flush();
      if (/^<ComponentPreview/.test(line)) previewed = true;
      if (/^<[A-Z][^>]*[^/]>?$/.test(line) && !line.endsWith("/>")) jsxDepth++;
      if (/^\s*\/>$|^<\/[A-Z]|^\s*\]\}$/.test(line) || line.endsWith("/>"))
        jsxDepth = Math.max(0, jsxDepth - 1);
      return;
    }
    const h2 = line.match(/^## (.+)/);
    const h3 = line.match(/^### (.+)/);
    if (h2) {
      flush();
      section = h2[1];
      sub = null;
      order.push({ name: section, line: n });
      return;
    }
    if (h3) {
      flush();
      sub = h3[1];
      previewed = false;
      return;
    }
    if (!line.trim()) return flush();
    if (line.startsWith("|")) return flush(); // tables are checked by eye
    if (/^[-*] /.test(line)) flush(); // each bullet is its own paragraph
    if (!para.text) para.lineFor = n;
    para.text += " " + line.trim();
  });
  flush();

  // Sections: all present, in order.
  const names = order.map((o) => o.name);
  for (const s of SECTIONS)
    if (!names.includes(s) && !OPTIONAL.has(s))
      flag(0, `missing section: ${s}`);
  const known = names.filter((s) => SECTIONS.includes(s));
  const expected = SECTIONS.filter((s) => known.includes(s));
  if (known.join() !== expected.join())
    flag(0, `sections out of order: ${known.join(", ")}`);

  for (const [s, budget] of Object.entries(BUDGET)) {
    if ((prose[s] ?? 0) > budget) {
      const at = order.find((o) => o.name === s)?.line ?? 0;
      flag(at, `${s} has ${prose[s]} words of prose (budget ${budget})`);
    }
  }
  for (const [s, count] of Object.entries(subIntro)) {
    if (count > EXAMPLE_INTRO_SENTENCES)
      flag(
        0,
        `example "${s}" has ${count} sentences of intro (aim for ${EXAMPLE_INTRO_SENTENCES} or fewer)`,
      );
  }
  const pageWords = Object.values(prose).reduce((a, b) => a + b, 0);
  if (pageWords > PAGE_BUDGET)
    flag(
      0,
      `${pageWords} words of prose on the page (aim for ${PAGE_BUDGET} or fewer)`,
    );

  total += findings.length;
  const name = file.replace(/\\/g, "/");
  if (summary) {
    console.log(
      `${String(findings.length).padStart(3)}  ${String(pageWords).padStart(4)}w  ${name}`,
    );
  } else if (findings.length) {
    console.log(`\n${name} (${pageWords} words of prose)`);
    for (const f of findings.sort((a, b) => a.line - b.line))
      console.log(`  ${f.line ? `${name}:${f.line}` : name}  ${f.msg}`);
  }
}
console.log(`\n${total} findings in ${targets.length} pages`);
