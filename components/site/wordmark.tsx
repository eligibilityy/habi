import type { ComponentProps } from "react";
import Link from "next/link";

import { appName } from "@/lib/shared";

/** The name in the top bar and the phone menu. It links to the home page. */
export function Wordmark(props: Omit<ComponentProps<typeof Link>, "href">) {
  return (
    <Link
      {...props}
      href="/"
      className="shrink-0 rounded-sm text-xl leading-8 font-medium tracking-[-0.02em] whitespace-nowrap text-text-primary outline-none focus-visible:focus-ring"
    >
      <span className="font-semibold">{appName}</span> Design System
    </Link>
  );
}
