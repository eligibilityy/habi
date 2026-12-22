import { DocsLayout } from "fumadocs-ui/layouts/notebook";

import { docsSidebar } from "@/components/site/docs-sidebar";
import { DocsHeader } from "@/components/site/site-header";
import { baseOptions } from "@/lib/layout.shared";
import { source } from "@/lib/source";

export default function Layout({ children }: LayoutProps<"/docs">) {
  return (
    <DocsLayout
      {...baseOptions()}
      nav={{ mode: "top" }}
      slots={{ header: DocsHeader, sidebar: docsSidebar }}
      sidebar={{ collapsible: false }}
      tree={source.getPageTree()}
    >
      {children}
    </DocsLayout>
  );
}
