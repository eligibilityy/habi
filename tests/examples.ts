import { readdirSync } from "node:fs";
import path from "node:path";

// Every example, by the name the example route uses, and the component page
// it belongs to. Read from the files so the tests never need the React code.

const examplesDir = path.join(process.cwd(), "registry/habi/examples");
const componentsDir = path.join(process.cwd(), "content/docs/components");

const names = (dir: string, ext: string) =>
  readdirSync(dir)
    .filter((file) => file.endsWith(ext) && file !== `index${ext}`)
    .map((file) => file.slice(0, -ext.length));

// Longest first, so "checkbox-group-…" can't be claimed by "checkbox".
const components = names(componentsDir, ".mdx").sort(
  (a, b) => b.length - a.length,
);

export const examples = names(examplesDir, ".tsx").map((name) => ({
  name,
  component:
    components.find((slug) => name === slug || name.startsWith(`${slug}-`)) ??
    name,
}));

export const examplePath = (name: string) => `/examples/${name}`;
