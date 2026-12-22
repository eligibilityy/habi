"use client";

import type { ComponentProps } from "react";
import type { Root } from "fumadocs-core/page-tree";
import { useTreeContext } from "fumadocs-ui/contexts/tree";

import { NavLinks } from "@/components/site/nav-links";
import { SiteMenu } from "@/components/site/site-menu";
import { SearchButton, SearchField } from "@/components/site/site-search";
import { siteBar } from "@/components/site/styles";
import { Wordmark } from "@/components/site/wordmark";
import { figmaUrl, githubUrl } from "@/lib/shared";
import { cn } from "@/registry/habi/lib/utils";

type SiteHeaderProps = ComponentProps<"header"> & { tree: Root };

const outsideLink =
  "rounded-sm text-body-sm text-text-secondary outline-none hover:text-text-primary focus-visible:focus-ring max-md:hidden";

/**
 * The top bar, the same on every page: the name and sections on the left, then
 * search, Figma and GitHub. On phones, search and the menu replace the links.
 */
function SiteHeader({ tree, className, ...props }: SiteHeaderProps) {
  return (
    <header {...props} className={cn("sticky top-0 z-20", className)}>
      <div className={siteBar}>
        <Wordmark />
        <NavLinks />
        <div className="ms-auto flex items-center md:gap-4 lg:gap-6">
          <SearchField className="w-52 max-lg:hidden xl:w-64" />
          <SearchButton className="lg:hidden" />
          <a href={figmaUrl} className={outsideLink}>
            Figma
          </a>
          <a href={githubUrl} className={outsideLink}>
            GitHub
          </a>
          <SiteMenu tree={tree} />
        </div>
      </div>
    </header>
  );
}

/** The top bar inside Fumadocs' docs layout. */
export function DocsHeader(props: ComponentProps<"header">) {
  const { full: tree } = useTreeContext();

  return (
    <SiteHeader
      id="nd-subnav"
      {...props}
      tree={tree}
      className="[grid-area:header] layout:[--fd-header-height:--spacing(16)]"
    />
  );
}

/** The top bar inside Fumadocs' home layout. */
export function HomeHeader({ tree }: { tree: Root }) {
  return <SiteHeader tree={tree} />;
}
