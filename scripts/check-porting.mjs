// Checks that the Porting Habi page lists every state attribute and CSS
// variable the shared classes react to, and the components that use each one.
// Ports are built from those tables, so a missing row is a missing style.
//   pnpm check:porting

import { readFile, readdir } from "node:fs/promises";

const PAGE = "content/docs/porting.mdx";
const VARIANTS_DIR = "packages/core/src/variants";
const COMPONENT_DOCS_DIR = "content/docs/components";
const STYLES = [
  "packages/core/styles/habi.css",
  "packages/core/styles/habi-tokens.css",
];

const read = (file) => readFile(file, "utf8");
const list = (set) => [...set].sort().join(", ");

// A classes file's component is the docs page that shows it: input.variants.ts
// is "Text input".
const componentPages = await Promise.all(
  (await readdir(COMPONENT_DOCS_DIR))
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => read(`${COMPONENT_DOCS_DIR}/${file}`)),
);
function componentName(file) {
  const page = componentPages.find((source) => source.includes(`/ui/${file}"`));
  if (!page) throw new Error(`No component page shows ${file}.`);
  return page.match(/^title: (.*)$/m)[1];
}

// What the classes react to: "data-checked" → the components that use it.
const themeCss = (await Promise.all(STYLES.map(read))).join("\n");
const used = new Map();
for (const file of await readdir(VARIANTS_DIR)) {
  const classes = (await read(`${VARIANTS_DIR}/${file}`)).replace(
    /^\s*\/\/.*$/gm,
    "",
  );
  const names = [
    // data-checked:, in-data-checked:, data-[side=top]:, [data-slot=card]
    ...[...classes.matchAll(/data-\[?([a-z]+(?:-[a-z]+)*)/g)].map(
      (match) => `data-${match[1]}`,
    ),
    // Variables Habi's own theme doesn't set.
    ...[...classes.matchAll(/--[a-z][\w-]*/g)]
      .map((match) => match[0])
      .filter((name) => !themeCss.includes(`${name}:`)),
  ];
  for (const name of names) {
    if (!used.has(name)) used.set(name, new Set());
    used.get(name).add(componentName(file));
  }
}

// What the page lists: rows that start with the name and end with components.
const listed = new Map(
  [...(await read(PAGE)).matchAll(/^\| `((?:data-|--)[\w-]+)`.*$/gm)].map(
    ([row, name]) => [name, new Set(row.split("|").at(-2).trim().split(", "))],
  ),
);

const problems = [];
for (const [name, components] of used) {
  if (!listed.has(name)) {
    problems.push(`${name} is missing. Used by: ${list(components)}.`);
  } else if (list(listed.get(name)) !== list(components)) {
    problems.push(
      `${name} lists ${list(listed.get(name))}, but it's used by: ${list(components)}.`,
    );
  }
}
for (const name of listed.keys()) {
  if (!used.has(name))
    problems.push(`${name} is listed, but no class uses it.`);
}

if (problems.length) {
  console.error(
    `${PAGE} doesn't match the classes in ${VARIANTS_DIR}/:\n${problems.map((problem) => `- ${problem}`).join("\n")}`,
  );
  process.exit(1);
}
console.log(`${PAGE} lists all ${used.size} attributes and variables.`);
