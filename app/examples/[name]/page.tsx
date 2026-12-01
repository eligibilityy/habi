import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { examples } from "@/registry/habi/examples";

// One bare page per example, for the accessibility checks in tests/. The docs
// pages stay the place people read examples; this route only renders one on
// its own, so a check can't be thrown off by its neighbours.

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(examples).map((name) => ({ name }));
}

export async function generateMetadata(
  props: PageProps<"/examples/[name]">,
): Promise<Metadata> {
  const { name } = await props.params;
  return {
    title: `Example: ${name}`,
    robots: { index: false, follow: false },
  };
}

export default async function ExamplePage(
  props: PageProps<"/examples/[name]">,
) {
  const { name } = await props.params;
  const Example = examples[name];
  if (!Example) notFound();

  // Same frame as ComponentPreview, so the example looks as it does on its page.
  return (
    <main className="flex min-h-screen flex-wrap items-center justify-center gap-4 bg-layer-01 p-6 sm:p-10">
      <Example />
    </main>
  );
}
