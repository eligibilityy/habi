import type { SortedResult } from "fumadocs-core/search";
import {
  createFromSource,
  initSimpleSearch,
} from "fumadocs-core/search/server";

import { getPagePlaces } from "./page-groups";
import { source } from "./source";

const maxPages = 6;
const maxHeadings = 6;
/** So that one page can't fill the list. */
const maxHeadingsPerPage = 2;

/** Sections that only point to other pages. Their headings can be found. */
const pointers = new Set(["related-components", "figma"]);

/** Without the marks around code, bold and italic words. */
const plain = (markdown: string) => markdown.replace(/[`*]|\b_|_\b/g, "");

const pages = new Map(source.getPages().map((page) => [page.url, page]));
const places = getPagePlaces();

/** Finds pages by their title, description, summary and group. */
const pageIndex = initSimpleSearch({
  indexes: [...pages.values()].map((page) => ({
    title: page.data.title,
    description: page.data.description,
    keywords: page.data.summary,
    breadcrumbs: places.get(page.url),
    content: "",
    url: page.url,
  })),
});

/**
 * Finds the headings that words on a page are under. Leaves out the parts of a
 * page that are code, like previews.
 */
const textIndex = createFromSource(source, {
  buildIndex(page) {
    const { headings, contents } = page.data.structuredData;
    return {
      id: page.url,
      title: page.data.title,
      url: page.url,
      structuredData: {
        headings,
        contents: contents
          .filter(
            ({ heading, content }) =>
              !content.startsWith("<") && !pointers.has(heading ?? ""),
          )
          .map((item) => ({ ...item, content: plain(item.content) })),
      },
    };
  },
});

function pageResult(url: string): SortedResult {
  const page = pages.get(url)!;
  const about = page.data.summary ?? page.data.description ?? "";
  return {
    id: url,
    type: "page",
    url,
    content: page.data.title,
    breadcrumbs: [...(places.get(url) ?? []), about.replace(/\.$/, "")],
  };
}

/**
 * Search results in the order they're shown: pages, by section, then headings.
 * The first breadcrumb is the label above a set of results. The rest is the
 * line under a result.
 */
export async function searchSite(query: string): Promise<SortedResult[]> {
  const [pageHits, textHits] = await Promise.all([
    pageIndex.search(query, { limit: maxPages }),
    textIndex.search(query),
  ]);

  const urls = new Set(pageHits.map((hit) => hit.url));
  const headings = new Map<string, SortedResult>();
  const perPage = new Map<string, number>();

  for (const hit of textHits) {
    if (hit.type === "page") continue;
    const [url, id] = hit.url.split("#");
    if (!id) {
      // Words above a page's first heading.
      if (urls.size < maxPages) urls.add(url);
      continue;
    }
    const count = perPage.get(url) ?? 0;
    if (
      headings.has(hit.url) ||
      headings.size === maxHeadings ||
      count === maxHeadingsPerPage
    ) {
      continue;
    }
    const page = pages.get(url)!;
    const heading = page.data.structuredData.headings.find(
      (item) => item.id === id,
    );
    if (!heading) continue;
    perPage.set(url, count + 1);
    headings.set(hit.url, {
      id: hit.url,
      type: "heading",
      url: hit.url,
      content: plain(heading.content),
      breadcrumbs: ["On a page", page.data.title],
    });
  }

  const bySection = Map.groupBy(
    [...urls].map(pageResult),
    (result) => result.breadcrumbs![0],
  );
  return [...[...bySection.values()].flat(), ...headings.values()];
}
