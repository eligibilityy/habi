"use client";

import type { ReactNode } from "react";

import { SkipLink } from "@/registry/habi/ui/skip-link";

// Fumadocs' own container is a <main> that also holds the top bar. This one
// leaves <main> to the page, so the skip link has somewhere to go.
export function HomeContainer({ children }: { children?: ReactNode }) {
  return (
    <div id="nd-home-layout" className="flex flex-1 flex-col bg-layer-01">
      <SkipLink href="#main-content" />
      {children}
    </div>
  );
}
