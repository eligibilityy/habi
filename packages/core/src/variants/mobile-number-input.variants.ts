// Mobile number input's classes. Every framework's Mobile number input uses these, so keep them free of framework code.
import { cva } from "class-variance-authority";

// The field's frame. Its states come from the input inside it.
export const mobileNumberInputVariants = cva([
  "flex h-12 w-full min-w-0 items-center gap-3 rounded-control border border-border-strong-01 bg-field-01 ps-4 text-body-md text-text-primary",
  "hover:not-has-data-invalid:not-has-data-disabled:border-border-hover",
  "has-[input:focus]:outline-2 has-[input:focus]:-outline-offset-2 has-[input:focus]:outline-focus-default",
  "has-data-invalid:border-support-error has-data-invalid:ring-1 has-data-invalid:ring-support-error has-data-invalid:ring-inset",
  "has-data-disabled:cursor-not-allowed has-data-disabled:border-border-disabled has-data-disabled:bg-layer-accent-01 has-data-disabled:text-text-disabled",
]);

// +63, which people don't type.
export const mobileNumberInputPrefixVariants = cva([
  "shrink-0 text-text-secondary select-none",
  "data-disabled:text-text-disabled",
]);

export const mobileNumberInputDividerVariants = cva([
  "h-6 w-px shrink-0 bg-border-strong-01",
  "data-disabled:bg-border-disabled",
]);

export const mobileNumberInputInputVariants = cva([
  "h-full min-w-0 flex-1 bg-transparent pe-4 outline-none placeholder:text-text-placeholder",
  "data-disabled:cursor-not-allowed data-disabled:placeholder:text-text-disabled",
]);
