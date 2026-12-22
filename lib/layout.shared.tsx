import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

/** Shared by the home page and the docs. The top bar is components/site/site-header. */
export function baseOptions(): BaseLayoutProps {
  return { themeSwitch: { enabled: false } };
}
