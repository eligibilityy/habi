import type { ReactNode } from "react";
import { HomeLayout } from "fumadocs-ui/layouts/home";

import { HomeContainer } from "@/components/site/home-container";
import { HomeHeader } from "@/components/site/site-header";
import { baseOptions } from "@/lib/layout.shared";
import { source } from "@/lib/source";

/** Pages without a sidebar: the home page and "Page not found". */
export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <HomeLayout
      {...baseOptions()}
      nav={{ component: <HomeHeader tree={source.getPageTree()} /> }}
      slots={{ container: HomeContainer }}
    >
      <main
        id="main-content"
        tabIndex={-1}
        className="flex flex-1 flex-col outline-none"
      >
        {children}
      </main>
    </HomeLayout>
  );
}
