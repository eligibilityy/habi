// Requirements checklist's classes. Every framework's Requirements checklist uses these, so keep them free of framework code.
import { cva } from "class-variance-authority";

export const requirementsChecklistVariants = cva(
  "flex w-full max-w-132 flex-col rounded-card border border-border-subtle-01 bg-layer-01 p-4 text-text-primary sm:p-6",
);

export const requirementsChecklistHeaderVariants = cva(
  "flex items-baseline gap-3 pb-2",
);

export const requirementsChecklistTitleVariants = cva(
  "min-w-0 flex-1 text-heading-sm",
);

export const requirementsChecklistCountVariants = cva(
  "shrink-0 text-body-sm whitespace-nowrap text-text-secondary tabular-nums",
);

// A line between requirements, none after the last.
export const requirementsChecklistListVariants = cva(
  "flex flex-col divide-y divide-border-subtle-01",
);

// The whole row is a label, so pressing anywhere on it checks the box.
export const requirementVariants = cva(
  "flex cursor-pointer items-start gap-4 py-4",
);

export const requirementContentVariants = cva(
  "flex min-w-0 flex-1 flex-col gap-1",
);

export const requirementTitleVariants = cva("text-heading-xs");

export const requirementDescriptionVariants = cva(
  "text-body-sm text-text-secondary",
);

export const requirementNoteVariants = cva(
  "mt-1 flex items-start gap-2 rounded-control bg-layer-accent-01 px-3 py-2 text-body-sm [&_svg]:size-5 [&_svg]:shrink-0",
);

export const requirementLinkVariants = cva("self-start");

// The requirement's name after "Where to get it", for screen readers.
export const requirementLinkLabelVariants = cva("sr-only");
