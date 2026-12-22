// Error summary's classes. Every framework's Error summary uses these, so keep them free of framework code.
import { cva } from "class-variance-authority";

// Takes focus when it appears, so its focus ring shows without a keyboard.
export const errorSummaryVariants = cva([
  "flex w-full max-w-160 flex-col gap-3 rounded-card border-2 border-support-error bg-layer-01 p-6 text-text-primary",
  "focus:outline-2 focus:outline-focus-default",
]);

export const errorSummaryHeaderVariants = cva("flex items-center gap-3");

export const errorSummaryTitleVariants = cva("min-w-0 flex-1 text-heading-sm");

// Lines up with the title, past the 20px icon and its 12px gap.
export const errorSummaryBodyVariants = cva("flex flex-col gap-3 ps-8");

export const errorSummaryDescriptionVariants = cva("text-body-md");

export const errorSummaryListVariants = cva("flex flex-col gap-2");

export const errorSummaryItemVariants = cva([
  "rounded-sm text-body-md text-text-error underline decoration-from-font [text-underline-position:from-font]",
  "hover:text-text-primary focus-visible:focus-ring",
]);
