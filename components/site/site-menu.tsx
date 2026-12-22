"use client";

import { useRef, useState, type ComponentType } from "react";
import { Dialog } from "@base-ui/react/dialog";
import type { Root } from "fumadocs-core/page-tree";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { DocsNav } from "@/components/site/docs-nav";
import { HamburgerMenuLinearIcon } from "@/components/site/icons";
import { iconButton, siteBar, wordmark } from "@/components/site/styles";
import { appName, figmaUrl, githubUrl } from "@/lib/shared";
import { cn } from "@/registry/habi/lib/utils";
import { CloseBoldIcon } from "@/registry/habi/ui/icons";

/** The phone menu: every docs page, over the whole screen. */
export function SiteMenu({
  tree,
  search: Search,
}: {
  tree: Root;
  /** The search button. Pressing it swaps the menu for the search dialog. */
  search?: ComponentType<{ hideIfDisabled?: boolean; className?: string }>;
}) {
  const [open, setOpen] = useState(false);
  const searching = useRef(false);

  // Close after going to a page. The menu lives in the layout, so it would
  // otherwise stay open on top of the new page.
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label="Menu"
        className={cn(iconButton, "-me-3 md:hidden")}
      >
        <HamburgerMenuLinearIcon />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Popup
          // Focus goes back to the Menu button, unless search took over.
          finalFocus={() => {
            const toSearch = searching.current;
            searching.current = false;
            return !toSearch;
          }}
          className="fixed inset-0 z-50 flex flex-col bg-layer-01 outline-none md:hidden"
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <div className={siteBar}>
            <Link href="/" className={wordmark} onClick={() => setOpen(false)}>
              {appName}
            </Link>
            <div className="ms-auto -me-3 flex">
              {Search && (
                <Dialog.Close
                  render={<Search hideIfDisabled className={iconButton} />}
                  onClick={() => {
                    searching.current = true;
                  }}
                />
              )}
              <Dialog.Close aria-label="Close menu" className={iconButton}>
                <CloseBoldIcon />
              </Dialog.Close>
            </div>
          </div>
          <div
            className="flex-1 overflow-y-auto overscroll-contain p-3"
            // Choosing the page people are already on doesn't change the path.
            onClick={(event) => {
              if ((event.target as Element).closest("a")) setOpen(false);
            }}
          >
            <DocsNav tree={tree} />
          </div>
          <div className="flex gap-6 border-t border-border-subtle-01 px-5 py-4 text-body-md text-text-secondary">
            <a
              href={figmaUrl}
              className="rounded-sm outline-none hover:text-text-primary focus-visible:focus-ring"
            >
              Figma
            </a>
            <a
              href={githubUrl}
              className="rounded-sm outline-none hover:text-text-primary focus-visible:focus-ring"
            >
              GitHub
            </a>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
