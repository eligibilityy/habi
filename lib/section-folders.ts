import type { Folder, Node } from "fumadocs-core/page-tree";
import type { LoaderPlugin } from "fumadocs-core/source";

/**
 * Turns the `---Label---` lines in a folder's meta.json into folders, so the
 * sidebar can fold each group. The pages stay in one folder on disk, where the
 * registry, tests and porting checks look for them, and keep their URLs.
 */
export function sectionFolders(): LoaderPlugin {
  return {
    name: "habi:section-folders",
    transformPageTree: {
      folder(node, folderPath) {
        const children: Node[] = [];
        let section: Folder | undefined;

        for (const child of node.children) {
          if (child.type === "separator") {
            section = {
              type: "folder",
              $id: `${folderPath}#${child.name}`,
              name: child.name,
              children: [],
            };
            children.push(section);
          } else {
            (section?.children ?? children).push(child);
          }
        }

        return { ...node, children };
      },
    },
  };
}
