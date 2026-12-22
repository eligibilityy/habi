"use client";

import { useEffect, useRef } from "react";
import { useTreeContext } from "fumadocs-ui/contexts/tree";
import {
  SidebarCollapseTrigger,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "fumadocs-ui/layouts/notebook/slots/sidebar";
import { usePathname } from "next/navigation";

import { DocsNav } from "@/components/site/docs-nav";

/** The docs sidebar. Phones get the same pages from the top bar's menu. */
function DocsSidebar() {
  const { full: tree } = useTreeContext();
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);

  // Bring the current page into view in the sidebar, without moving the page.
  useEffect(() => {
    const sidebar = ref.current;
    const link = sidebar?.querySelector("[aria-current=page]");
    if (!sidebar || !link) return;
    const box = sidebar.getBoundingClientRect();
    const { top, bottom } = link.getBoundingClientRect();
    if (top < box.top || bottom > box.bottom) {
      sidebar.scrollTop += top - box.top - box.height / 3;
    }
  }, [pathname]);

  return (
    <aside
      ref={ref}
      id="nd-sidebar"
      className="sticky top-(--fd-docs-row-2) h-[calc(var(--fd-docs-height)-var(--fd-docs-row-2))] w-(--fd-sidebar-width) justify-self-end overflow-y-auto overscroll-contain border-e border-border-subtle-01 px-4 py-8 [grid-area:sidebar] max-md:hidden md:layout:[--fd-sidebar-width:272px]"
    >
      <DocsNav tree={tree} />
    </aside>
  );
}

export const docsSidebar = {
  provider: SidebarProvider,
  root: DocsSidebar,
  trigger: SidebarTrigger,
  collapseTrigger: SidebarCollapseTrigger,
  useSidebar,
};
