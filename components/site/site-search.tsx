"use client";

import type { ComponentProps } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { useDocsSearch } from "fumadocs-core/search/client";
import { fetchClient } from "fumadocs-core/search/client/fetch";
import {
  SearchDialog,
  SearchDialogContent,
  SearchDialogHeader,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogListItem,
  SearchDialogOverlay,
  useSearch,
} from "fumadocs-ui/components/dialog/search";
import {
  useSearchContext,
  type SharedProps,
} from "fumadocs-ui/contexts/search";

import { iconButton } from "@/components/site/styles";
import { cn } from "@/registry/habi/lib/utils";
import {
  ArrowRightLinearIcon,
  MagnifierLinearIcon,
} from "@/registry/habi/ui/icons";

const label = "Search Habi";

/** Looks like a search field, and opens the search dialog. */
export function SearchField({ className }: { className?: string }) {
  const { dialogHandle, hotKey } = useSearchContext();

  return (
    <Dialog.Trigger
      handle={dialogHandle}
      className={cn(
        "inline-flex h-10 items-center gap-2.5 rounded-control border border-border-subtle-01 bg-layer-01 ps-3 pe-2 text-body-sm text-text-secondary outline-none hover:border-border-strong-01 hover:text-text-primary focus-visible:focus-ring",
        className,
      )}
    >
      <MagnifierLinearIcon className="size-5 shrink-0" />
      {label}
      <span aria-hidden className="ms-auto inline-flex gap-0.5 text-xs">
        {hotKey.map((key, index) => (
          <kbd
            key={index}
            className="rounded-sm border border-border-subtle-01 px-1.5 py-0.5"
          >
            {key.display}
          </kbd>
        ))}
      </span>
    </Dialog.Trigger>
  );
}

/** The search button on narrow screens. */
export function SearchButton({
  className,
  ...props
}: ComponentProps<"button">) {
  const { dialogHandle } = useSearchContext();

  return (
    <Dialog.Trigger
      handle={dialogHandle}
      aria-label={label}
      {...props}
      className={cn(iconButton, className)}
    >
      <MagnifierLinearIcon />
    </Dialog.Trigger>
  );
}

/** Pointer and touch screen reader users have no Esc key to press. */
function CancelButton() {
  const { onOpenChange } = useSearch();

  return (
    <button
      type="button"
      onClick={() => onOpenChange(false)}
      className="-me-2 rounded-control px-2 py-2 text-body-md font-medium text-link-primary outline-none focus-visible:focus-ring md:not-focus:sr-only"
    >
      Cancel
    </button>
  );
}

function Results() {
  const { data } = useSearch();

  return (
    <SearchDialogList
      className="max-md:h-auto max-md:flex-1 max-md:overflow-y-auto [&>[role=listbox]]:p-2 max-md:[&>[role=listbox]]:max-h-none"
      Empty={() => (
        <p
          role="status"
          className="px-4 py-12 text-center text-body-md text-text-secondary"
        >
          No results for “{data?.query}”
        </p>
      )}
      Item={({ item, onClick }) => {
        if (item.type === "action") return null;
        const [group, ...about] = item.breadcrumbs ?? [];
        const index = data?.items.findIndex(({ id }) => id === item.id) ?? 0;
        const previous = data?.items[index - 1];
        const startsGroup =
          !previous ||
          !("breadcrumbs" in previous) ||
          previous.breadcrumbs?.[0] !== group;

        return (
          <>
            {/* Screen readers get the page's place from the line under it. */}
            {startsGroup && (
              <div
                aria-hidden
                className="px-4 pt-4 pb-1 text-label text-text-secondary first:pt-3"
              >
                {group}
              </div>
            )}
            <SearchDialogListItem
              item={item}
              onClick={onClick}
              className="group flex items-center gap-4 rounded-md px-4 py-3 aria-selected:bg-highlight-default"
            >
              <span className="min-w-0 flex-1">
                <span className="block truncate text-body-md font-semibold text-text-primary group-aria-selected:text-link-primary">
                  {item.content}
                </span>
                <span className="block truncate text-body-sm text-text-secondary">
                  {about.map((part, position) => (
                    <span
                      key={position}
                      // On phones, a page's group is enough.
                      className={cn(
                        item.type === "page" && position > 0 && "max-md:hidden",
                      )}
                    >
                      {position > 0 && "  ·  "}
                      {part}
                    </span>
                  ))}
                </span>
              </span>
              <ArrowRightLinearIcon className="size-5 shrink-0 text-icon-secondary group-aria-selected:text-icon-interactive max-md:hidden" />
            </SearchDialogListItem>
          </>
        );
      }}
    />
  );
}

/** The search dialog. It fills the screen on phones. */
export default function SiteSearch(props: SharedProps) {
  const search = useDocsSearch({ client: fetchClient() });

  return (
    <SearchDialog {...search} {...props}>
      <SearchDialogOverlay className="bg-overlay-backdrop backdrop-blur-none" />
      <SearchDialogContent className="border-0 bg-layer-01 text-text-primary max-md:inset-0 max-md:flex max-md:w-full max-md:translate-none max-md:flex-col max-md:rounded-none md:top-28 md:rounded-lg">
        <SearchDialogHeader className="h-16 shrink-0 gap-3 px-5 md:px-6">
          <MagnifierLinearIcon className="size-6 shrink-0 text-icon-secondary" />
          <SearchDialogInput
            aria-label={label}
            placeholder={label}
            className="text-body-lg placeholder:text-text-placeholder"
          />
          <CancelButton />
        </SearchDialogHeader>
        <Results />
        <div
          aria-hidden
          className="flex gap-6 px-6 py-3.5 text-body-sm text-text-secondary max-md:hidden"
        >
          <span>↑ ↓ to move</span>
          <span>Enter to open</span>
          <span>Esc to close</span>
        </div>
      </SearchDialogContent>
    </SearchDialog>
  );
}
