import type { Metadata } from "next";
import { appName, siteUrl } from "@/lib/shared";
import { RootProvider } from "fumadocs-ui/provider/next";
import SiteSearch from "@/components/site/site-search";
import "./global.css";
import "allo-font/allo.css";
import "@fontsource/jetbrains-mono/400.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: `%s | ${appName}`,
    default: appName,
  },
  description:
    "(UNOFFICIAL) An independent design system concept for Philippine government digital services.",
  openGraph: {
    siteName: appName,
    type: "website",
    locale: "en_PH",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <RootProvider
          theme={{ enabled: false }}
          search={{ SearchDialog: SiteSearch }}
        >
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
