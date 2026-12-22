"use client";

import { useState, type CSSProperties } from "react";
import { Collapsible } from "@base-ui/react/collapsible";
import type { Folder, Item, Node, Root } from "fumadocs-core/page-tree";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/registry/habi/lib/utils";
import {
  AltArrowDownLinearIcon,
  AltArrowRightLinearIcon,
} from "@/registry/habi/ui/icons";

const row =
  "flex min-h-9 w-full items-center gap-2 rounded-control py-1.5 pe-3 text-start text-body-sm text-text-secondary outline-none hover:bg-background-hover hover:text-text-primary focus-visible:focus-ring max-md:min-h-12 max-md:text-body-md max-md:text-text-primary";

/**
 * Each level is 16px further in. In the sidebar, pages also line up with the
 * names of the sections beside them, after the arrow. The phone menu has its arrows on the right instead.
 */
const indent = (depth: number) => ({ "--depth": depth }) as CSSProperties;
const indented = "ps-[calc(0.75rem+var(--depth)*1rem)]";
const indentedPage = "md:ps-[calc(2.25rem+var(--depth)*1rem)]";

const topLevel = "text-text-primary max-md:font-semibold";

const samePage = (url: string, pathname: string) =>
  url.replace(/\/$/, "") === pathname.replace(/\/$/, "");

function hasPage(node: Node, pathname: string): boolean {
  if (node.type === "page") return samePage(node.url, pathname);
  if (node.type === "separator") return false;
  return (
    (!!node.index && samePage(node.index.url, pathname)) ||
    node.children.some((child) => hasPage(child, pathname))
  );
}

function PageLink({ item, depth }: { item: Item; depth: number }) {
  const current = samePage(item.url, usePathname());

  return (
    <Link
      href={item.url}
      aria-current={current ? "page" : undefined}
      style={indent(depth)}
      className={cn(
        row,
        indented,
        depth === 0 ? topLevel : indentedPage,
        current &&
          "bg-highlight-default font-semibold text-link-primary hover:text-link-primary max-md:text-link-primary",
      )}
    >
      {item.name}
    </Link>
  );
}

function Section({ folder, depth }: { folder: Folder; depth: number }) {
  const pathname = usePathname();
  const containsPage = hasPage(folder, pathname);
  const [open, setOpen] = useState(containsPage);

  // Going to a page opens its section. People can still fold it afterwards.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    if (containsPage) setOpen(true);
  }

  const Arrow = open ? AltArrowDownLinearIcon : AltArrowRightLinearIcon;

  return (
    <Collapsible.Root open={open} onOpenChange={setOpen}>
      <Collapsible.Trigger
        style={indent(depth)}
        className={cn(
          row,
          indented,
          "max-md:flex-row-reverse max-md:justify-between",
          depth === 0 && topLevel,
        )}
      >
        <Arrow className="size-4 shrink-0 text-icon-secondary" />
        {folder.name}
      </Collapsible.Trigger>
      {/* Folded pages stay findable with the browser's own search. */}
      <Collapsible.Panel hiddenUntilFound>
        <NodeList
          nodes={
            folder.index
              ? [{ ...folder.index, name: "Overview" }, ...folder.children]
              : folder.children
          }
          depth={depth + 1}
        />
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

function NodeList({ nodes, depth }: { nodes: Node[]; depth: number }) {
  return (
    <ul className="flex flex-col gap-0.5 pt-0.5">
      {nodes.map((node, index) => {
        if (node.type === "separator") return null;
        return (
          <li key={node.$id ?? index}>
            {node.type === "folder" ? (
              <Section folder={node} depth={depth} />
            ) : (
              <PageLink item={node} depth={depth} />
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** The docs pages, in sections that fold. The current page's section is open. */
export function DocsNav({ tree }: { tree: Root }) {
  return (
    <nav aria-label="Pages">
      <NodeList nodes={tree.children} depth={0} />
    </nav>
  );
}
