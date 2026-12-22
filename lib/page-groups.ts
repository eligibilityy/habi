import type { Folder, Item, Node } from "fumadocs-core/page-tree";

import { source } from "./source";

const isFolder = (node: Node): node is Folder => node.type === "folder";
const isPage = (node: Node): node is Item => node.type === "page";

/**
 * The pages in a sidebar section, in the sidebar's order. A section is named
 * by its address, like "components", and a group by its label in the sidebar.
 */
export function getPagesIn(section: string, group?: string) {
  const { url } = source.getPage([section]) ?? {};
  let folder = source
    .getPageTree()
    .children.filter(isFolder)
    .find((node) => node.index && node.index.url === url);
  if (group) {
    folder = folder?.children
      .filter(isFolder)
      .find((node) => node.name === group);
  }
  if (!folder) {
    throw new Error(
      `No "${group ?? section}" in the sidebar. Check content/docs/${section}/meta.json.`,
    );
  }

  return folder.children
    .filter(isPage)
    .map((item) => source.getNodePage(item))
    .filter((page) => page !== undefined);
}

/**
 * Where each page is in the sidebar, by its address: the section, then the
 * group if it has one. Pages outside a section are guides.
 */
export function getPagePlaces() {
  const places = new Map<string, string[]>();

  const visit = (nodes: Node[], place: string[]) => {
    for (const node of nodes) {
      if (isPage(node)) {
        places.set(node.url, place.length > 0 ? place : ["Guides"]);
      } else if (isFolder(node)) {
        const inside = [...place, String(node.name)];
        if (node.index) places.set(node.index.url, inside);
        visit(node.children, inside);
      }
    }
  };
  visit(source.getPageTree().children, []);

  return places;
}
