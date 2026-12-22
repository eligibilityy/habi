import type { ReactNode } from "react";
import NextLink from "next/link";

import { cn } from "@/registry/habi/lib/utils";
import {
  AltArrowRightLinearIcon,
  ArrowRightLinearIcon,
} from "@/registry/habi/ui/icons";

/**
 * Real components shown as a picture. They can't be focused or pressed, and
 * screen readers skip them, because the text beside them says the same.
 */
export function Picture({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div inert className={cn("overflow-hidden select-none", className)}>
      {children}
    </div>
  );
}

type PictureCardProps = {
  title: string;
  description: string;
  href: string;
  /** What the picture shows. */
  children: ReactNode;
  pictureClassName?: string;
  /** Bigger text with an arrow, for the main sections of the site. */
  large?: boolean;
  /** On narrow screens, a row in a list, without the picture. */
  list?: boolean;
  /** The title's heading level, one below the heading above the cards. */
  heading?: "h2" | "h3";
  className?: string;
};

/** A card that's one link: a picture, a title and a sentence. */
export function PictureCard({
  title,
  description,
  href,
  children,
  pictureClassName,
  large = false,
  list = false,
  heading: Heading = "h3",
  className,
}: PictureCardProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col overflow-hidden rounded-lg border border-border-subtle-01 bg-layer-01 hover:border-border-strong-01 has-focus-visible:focus-ring",
        list &&
          "max-lg:rounded-none max-lg:border-0 max-lg:border-b max-lg:bg-transparent",
        className,
      )}
    >
      <Picture
        className={cn(
          "flex items-center justify-center bg-background-default",
          large ? "h-50" : list ? "h-44" : "h-42",
          pictureClassName,
          list && "max-lg:hidden",
        )}
      >
        {children}
      </Picture>
      <div
        className={cn(
          "flex flex-col gap-1",
          large ? "p-6" : "px-5 py-4",
          list &&
            (large ? "max-lg:px-0 max-lg:py-4.5" : "max-lg:ps-0 max-lg:pe-10"),
        )}
      >
        <Heading
          className={cn(
            "flex items-center justify-between gap-4 text-text-primary",
            large ? "text-heading-sm" : "text-heading-xs",
          )}
        >
          {/* The link covers the whole card. */}
          <NextLink
            href={href}
            className="outline-none after:absolute after:inset-0"
          >
            {title}
          </NextLink>
          {large && (
            <ArrowRightLinearIcon className="size-5 shrink-0 text-icon-interactive" />
          )}
        </Heading>
        <p
          className={cn(
            "text-text-secondary",
            large ? "text-body-md" : "text-body-sm",
          )}
        >
          {description}
        </p>
      </div>
      {list && !large && (
        <AltArrowRightLinearIcon className="absolute end-0 top-1/2 size-5 -translate-y-1/2 text-icon-secondary lg:hidden" />
      )}
    </div>
  );
}
