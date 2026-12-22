"use client";

import type { ComponentProps, ComponentType } from "react";
import type { Root } from "fumadocs-core/page-tree";
import { useTreeContext } from "fumadocs-ui/contexts/tree";
import { useHomeLayout } from "fumadocs-ui/layouts/home";
import { useNotebookLayout } from "fumadocs-ui/layouts/notebook";
import Link from "next/link";

import { NavLinks } from "@/components/site/nav-links";
import { SiteMenu } from "@/components/site/site-menu";
import { iconButton, siteBar, wordmark } from "@/components/site/styles";
import { appName, figmaUrl, githubUrl } from "@/lib/shared";
import { cn } from "@/registry/habi/lib/utils";

type SearchTrigger =
  | {
      sm: ComponentType<{ hideIfDisabled?: boolean; className?: string }>;
      full: ComponentType<{ hideIfDisabled?: boolean; className?: string }>;
    }
  | false;

type SiteHeaderProps = ComponentProps<"header"> & {
  tree: Root;
  search: SearchTrigger;
};

const outsideLink =
  "rounded-sm text-body-sm text-text-secondary outline-none hover:text-text-primary focus-visible:focus-ring max-md:hidden";

/**
 * The top bar, the same on every page: the name and sections on the left, then
 * search, Figma and GitHub. On phones, search and the menu replace the links.
 */
function SiteHeader({ tree, search, className, ...props }: SiteHeaderProps) {
  return (
    <header {...props} className={cn("sticky top-0 z-20", className)}>
      <div className={siteBar}>
        <Link href="/" className={wordmark}>
          {appName}
        </Link>
        <NavLinks />
        <div className="ms-auto flex items-center md:gap-6">
          {search && (
            <>
              <search.full
                hideIfDisabled
                className="w-40 max-md:hidden lg:w-64"
              />
              <search.sm
                hideIfDisabled
                className={cn(iconButton, "md:hidden")}
              />
            </>
          )}
          <a href={figmaUrl} className={outsideLink}>
            Figma
          </a>
          <a href={githubUrl} className={outsideLink}>
            GitHub
          </a>
          <SiteMenu tree={tree} search={search ? search.sm : undefined} />
        </div>
      </div>
    </header>
  );
}

/** The top bar inside Fumadocs' docs layout. */
export function DocsHeader(props: ComponentProps<"header">) {
  const { slots } = useNotebookLayout();
  const { full: tree } = useTreeContext();

  return (
    <SiteHeader
      id="nd-subnav"
      {...props}
      tree={tree}
      search={slots.searchTrigger}
      className="[grid-area:header] layout:[--fd-header-height:--spacing(16)]"
    />
  );
}

/** The top bar inside Fumadocs' home layout. */
export function HomeHeader({ tree }: { tree: Root }) {
  const { slots } = useHomeLayout();

  return <SiteHeader tree={tree} search={slots.searchTrigger} />;
}
