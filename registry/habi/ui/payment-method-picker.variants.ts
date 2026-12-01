// Payment method picker's classes. Every framework's Payment method picker uses these, so keep them free of framework code.
import { cva } from "class-variance-authority";

export const paymentMethodPickerVariants = cva(
  "flex w-full max-w-95 flex-col gap-3 text-text-primary",
);

export const paymentMethodPickerTitleVariants = cva("text-heading-sm");

export const paymentMethodPickerDescriptionVariants = cva(
  "text-body-sm text-text-secondary",
);

export const paymentMethodPickerOptionsVariants = cva("flex flex-col gap-3");

// A radio card. The whole card is the radio's label, so pressing anywhere on it chooses it.
// When chosen, an inset shadow thickens the border to 2px without moving the content.
export const paymentOptionVariants = cva([
  "flex cursor-pointer items-center gap-3 rounded-card border border-border-strong-01 bg-field-01 p-4",
  "hover:border-border-hover",
  "has-data-checked:border-interactive-default has-data-checked:bg-highlight-default has-data-checked:shadow-[inset_0_0_0_1px_var(--color-interactive-default)]",
  "has-data-disabled:cursor-not-allowed has-data-disabled:border-border-disabled has-data-disabled:bg-layer-accent-01 has-data-disabled:text-text-disabled",
]);

export const paymentOptionIconVariants = cva(
  "flex shrink-0 text-icon-primary [&_svg]:size-6",
);

export const paymentOptionTextVariants = cva(
  "flex min-w-0 flex-1 flex-col gap-0.5",
);

export const paymentOptionNameVariants = cva("text-label");

export const paymentOptionDescriptionVariants = cva(
  "text-helper text-text-helper",
);

export const paymentOptionFeeVariants = cva(
  "shrink-0 text-body-sm whitespace-nowrap text-text-secondary tabular-nums",
);

// Every fee, a line, then the total.
export const feeSummaryVariants = cva(
  "mt-1 flex flex-col gap-2 rounded-card bg-background-default p-4",
);

export const feeSummaryListVariants = cva("flex flex-col gap-2 text-body-sm");

export const feeSummaryItemVariants = cva("flex items-baseline gap-3");

export const feeSummaryLabelVariants = cva(
  "min-w-0 flex-1 text-text-secondary",
);

export const feeSummaryAmountVariants = cva(
  "shrink-0 whitespace-nowrap tabular-nums",
);

export const feeSummaryDividerVariants = cva(
  "h-px border-0 bg-border-subtle-01",
);

export const feeSummaryTotalVariants = cva(
  "flex items-baseline gap-3 text-heading-xs",
);

export const feeSummaryTotalLabelVariants = cva("min-w-0 flex-1");
