// Step indicator's classes. Every framework's Step indicator uses these, so keep them free of framework code.
import { cva } from "class-variance-authority";

// A container, so it switches to the compact layout whenever it's narrow, not just on phones.
export const stepIndicatorVariants = cva("@container w-full text-text-primary");

// Every step, named, from 768px wide.
export const stepIndicatorListVariants = cva(
  "hidden items-center gap-3 @3xl:flex",
);

// Each step grows to hold the connector after it. The last one has no connector.
export const stepIndicatorItemVariants = cva(
  "flex flex-1 items-center gap-3 last:flex-none",
);

// Marker and name. A completed step that links back is a group, so its marker darkens on hover.
export const stepIndicatorStepVariants = cva(
  "group/step flex shrink-0 items-center gap-3",
  {
    variants: {
      link: {
        true: "rounded-sm",
        false: "",
      },
    },
    defaultVariants: {
      link: false,
    },
  },
);

export const stepIndicatorMarkerVariants = cva(
  "flex size-8 shrink-0 items-center justify-center rounded-full text-label [&_svg]:size-4",
  {
    variants: {
      state: {
        complete:
          "bg-interactive-default text-icon-on-color group-hover/step:bg-interactive-hover",
        current:
          "border-2 border-interactive-default bg-layer-01 text-link-primary",
        upcoming:
          "border border-border-strong-01 bg-layer-01 text-text-secondary",
      },
    },
  },
);

export const stepIndicatorLabelVariants = cva("text-label whitespace-nowrap", {
  variants: {
    state: {
      complete: "text-text-primary group-hover/step:text-link-primary-hover",
      current: "text-text-primary",
      upcoming: "text-text-secondary",
    },
  },
});

// The line to the next step: blue once the step before it is complete.
export const stepIndicatorConnectorVariants = cva("h-0.5 min-w-4 flex-1", {
  variants: {
    complete: {
      true: "bg-interactive-default",
      false: "bg-border-subtle-01",
    },
  },
});

// "Step 3 of 5" and the current step's name, below 768px wide.
export const stepIndicatorCompactVariants = cva(
  "flex flex-col gap-2 @3xl:hidden",
);

export const stepIndicatorCompactTextVariants = cva(
  "flex flex-wrap items-baseline gap-x-2",
);

export const stepIndicatorCountVariants = cva(
  "text-body-sm text-text-secondary tabular-nums",
);

export const stepIndicatorNameVariants = cva("text-heading-xs");

export const stepIndicatorProgressVariants = cva("flex gap-1");

export const stepIndicatorSegmentVariants = cva("h-1 flex-1 rounded-full", {
  variants: {
    reached: {
      true: "bg-interactive-default",
      false: "bg-border-subtle-01",
    },
  },
});

// "(completed)" and "(not started)", for screen readers.
export const stepIndicatorStatusVariants = cva("sr-only");
