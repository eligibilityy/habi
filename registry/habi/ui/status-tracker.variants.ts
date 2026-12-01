// Status tracker's classes. Every framework's Status tracker uses these, so keep them free of framework code.
import { cva } from "class-variance-authority";

export const statusTrackerVariants = cva(
  "flex w-full max-w-95 flex-col gap-5 rounded-card border border-border-subtle-01 bg-layer-01 px-6 pt-6 pb-2 text-text-primary",
);

export const statusTrackerHeaderVariants = cva("flex flex-col gap-1");

export const statusTrackerTitleVariants = cva("text-heading-sm");

// Mono, so characters like 0 and O can't be mixed up.
export const statusTrackerReferenceVariants = cva(
  "text-mono-sm break-all text-text-secondary",
);

export const statusTrackerListVariants = cva("flex flex-col");

export const statusStepVariants = cva("group/step flex gap-4");

// The marker, then a line down to the next stage. The last stage has no line.
export const statusStepRailVariants = cva(
  "flex shrink-0 flex-col items-center gap-1",
);

export const statusStepMarkerVariants = cva(
  "flex size-6 shrink-0 items-center justify-center rounded-full",
  {
    variants: {
      state: {
        done: "bg-interactive-default text-icon-on-color [&_svg]:size-4",
        current: "border-2 border-interactive-default bg-layer-01",
        upcoming: "border border-border-strong-01 bg-layer-01",
        problem: "[&_svg]:size-6",
      },
    },
  },
);

export const statusStepCurrentDotVariants = cva(
  "size-2.5 rounded-full bg-interactive-default",
);

export const statusStepProblemIconVariants = cva("size-6 [&_svg]:size-6");

export const statusStepConnectorVariants = cva(
  "min-h-px w-0.5 flex-1 group-last/step:hidden",
  {
    variants: {
      state: {
        done: "bg-interactive-default",
        current: "bg-border-subtle-01",
        upcoming: "bg-border-subtle-01",
        problem: "bg-border-subtle-01",
      },
    },
  },
);

export const statusStepContentVariants = cva(
  "flex min-w-0 flex-1 flex-col gap-0.5 pb-6",
);

export const statusStepTitleVariants = cva("text-heading-xs", {
  variants: {
    state: {
      done: "",
      current: "",
      upcoming: "text-text-secondary",
      problem: "",
    },
  },
});

export const statusStepTimeVariants = cva("text-helper text-text-helper");

export const statusStepDescriptionVariants = cva("pt-1 text-body-sm", {
  variants: {
    state: {
      done: "text-text-secondary",
      current: "text-text-secondary",
      upcoming: "text-text-secondary",
      problem: "text-text-error",
    },
  },
});

export const statusStepStateLabelVariants = cva("sr-only");
