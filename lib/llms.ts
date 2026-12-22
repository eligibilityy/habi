import { llms } from "fumadocs-core/source";

import { getPagesIn } from "./page-groups";
import { source } from "./source";

/** The cards on the opening pages, as a list of links. */
const withLinks = (markdown: string) =>
  markdown.replace(
    /<PageCards section="([^"]+)"(?: group="([^"]+)")? \/>/g,
    (_, section: string, group?: string) =>
      getPagesIn(section, group)
        .map(
          ({ url, data }) => `- [${data.title}](${url}): ${data.description}`,
        )
        .join("\n"),
  );

/** The docs as Markdown, for AI tools: llms.txt, and `.md` for each page. */
export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${withLinks(await page.data.getText("processed"))}`,
});
