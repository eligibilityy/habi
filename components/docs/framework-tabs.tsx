"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { Tabs } from "@base-ui/react/tabs";

import { tabClass, tabPanelClass } from "@/components/docs/installation-tabs";

type Framework = "nextjs" | "vite";

// The choice is shared, so picking Vite once switches every set on the page.
let chosen: Framework = "nextjs";
const listeners = new Set<() => void>();

function choose(framework: Framework) {
  chosen = framework;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Next.js and Vite tabs, for setup steps that differ between them. */
export function FrameworkTabs({ children }: { children: ReactNode }) {
  const framework = useSyncExternalStore(
    subscribe,
    () => chosen,
    () => "nextjs" as const,
  );

  return (
    <Tabs.Root value={framework} onValueChange={choose} className="my-6">
      <Tabs.List
        aria-label="Framework"
        className="not-prose flex border-b border-border-subtle-01"
      >
        <Tabs.Tab value="nextjs" className={tabClass}>
          Next.js
        </Tabs.Tab>
        <Tabs.Tab value="vite" className={tabClass}>
          Vite
        </Tabs.Tab>
      </Tabs.List>
      {children}
    </Tabs.Root>
  );
}

export function FrameworkTab({
  value,
  children,
}: {
  value: Framework;
  children: ReactNode;
}) {
  return (
    <Tabs.Panel value={value} className={tabPanelClass}>
      {children}
    </Tabs.Panel>
  );
}
