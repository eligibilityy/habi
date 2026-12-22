// Summary list's classes. Every framework's Summary list uses these, so keep them free of framework code.
import { cva } from "class-variance-authority";

// A container, so rows stack whenever the list is narrow, not just on phones.
export const summaryListVariants = cva(
  "@container flex w-full flex-col gap-2 text-text-primary",
  {
    variants: {
      kind: {
        plain: "",
        card: "rounded-card border border-border-subtle-01 bg-layer-01 px-4 pt-4 pb-2 sm:px-6 sm:pt-6",
      },
    },
    defaultVariants: {
      kind: "plain",
    },
  },
);

export const summaryListHeaderVariants = cva("flex items-center gap-4");

export const summaryListTitleVariants = cva("min-w-0 flex-1 text-heading-sm");

export const summaryListListVariants = cva("flex flex-col", {
  variants: {
    kind: {
      plain: "",
      // The card's edge ends the list, so the last row has no divider.
      card: "[&>*:last-child]:border-b-0",
    },
  },
  defaultVariants: {
    kind: "plain",
  },
});

// Key, value and action in a row from 512px wide, stacked below that.
export const summaryListRowVariants = cva(
  "flex flex-col gap-1 border-b border-border-subtle-01 py-4 @lg:flex-row @lg:gap-6",
);

export const summaryListKeyVariants = cva(
  "text-heading-xs @lg:w-54 @lg:shrink-0",
);

export const summaryListValueVariants = cva(
  "min-w-0 text-body-md break-words @lg:flex-1",
);

export const summaryListActionsVariants = cva("pt-1 @lg:shrink-0 @lg:pt-0");

// The rest of the action's name, like " given name", for screen readers.
export const summaryListActionLabelVariants = cva("sr-only");
