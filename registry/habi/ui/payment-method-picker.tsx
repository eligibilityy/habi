"use client";

import { useId, type ComponentProps, type ReactNode } from "react";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";

import { cn } from "@/registry/habi/lib/utils";
import {
  feeSummaryAmountVariants,
  feeSummaryDividerVariants,
  feeSummaryItemVariants,
  feeSummaryLabelVariants,
  feeSummaryListVariants,
  feeSummaryTotalLabelVariants,
  feeSummaryTotalVariants,
  feeSummaryVariants,
  paymentMethodPickerDescriptionVariants,
  paymentMethodPickerOptionsVariants,
  paymentMethodPickerTitleVariants,
  paymentMethodPickerVariants,
  paymentOptionDescriptionVariants,
  paymentOptionFeeVariants,
  paymentOptionIconVariants,
  paymentOptionNameVariants,
  paymentOptionTextVariants,
  paymentOptionVariants,
} from "@/registry/habi/ui/payment-method-picker.variants";
import { Radio } from "@/registry/habi/ui/radio";

type PaymentMethodPickerProps = Omit<
  ComponentProps<typeof RadioGroupPrimitive>,
  "className" | "title"
> & {
  className?: string;
  /** The question, like "How do you want to pay?". An h2. */
  title: ReactNode;
  /** A short hint, like "Each channel sets its own convenience fee." */
  description?: ReactNode;
  /** PaymentOption items. */
  children: ReactNode;
};

function PaymentMethodPicker({
  className,
  title,
  description,
  children,
  ...props
}: PaymentMethodPickerProps) {
  const id = useId();
  return (
    <div
      data-slot="payment-method-picker"
      className={cn(paymentMethodPickerVariants(), className)}
    >
      <h2 id={`${id}-title`} className={paymentMethodPickerTitleVariants()}>
        {title}
      </h2>
      {description && (
        <p
          id={`${id}-description`}
          className={paymentMethodPickerDescriptionVariants()}
        >
          {description}
        </p>
      )}
      <RadioGroupPrimitive
        aria-labelledby={`${id}-title`}
        aria-describedby={description ? `${id}-description` : undefined}
        className={paymentMethodPickerOptionsVariants()}
        {...props}
      >
        {children}
      </RadioGroupPrimitive>
    </div>
  );
}

type PaymentOptionProps = Omit<
  ComponentProps<"label">,
  "className" | "name"
> & {
  className?: string;
  /** Names the channel in the picker's value. */
  value: string;
  /** The channel's name, like "GCash". Use text, not the brand's logo. */
  name: ReactNode;
  /** How it works and how long it takes, like "Pay in the app. Confirmed right away." */
  description?: ReactNode;
  /** The channel's own fee, like "+ ₱15.00", so the total is never a surprise. */
  fee?: ReactNode;
  /** An icon for the kind of channel, like a phone for e-wallets. */
  icon?: ReactNode;
  disabled?: boolean;
};

/** One payment channel, as a radio card. */
function PaymentOption({
  className,
  value,
  name,
  description,
  fee,
  icon,
  disabled,
  ...props
}: PaymentOptionProps) {
  const id = useId();
  const describedBy =
    [description && `${id}-description`, fee && `${id}-fee`]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <label
      data-slot="payment-option"
      className={cn(paymentOptionVariants(), className)}
      {...props}
    >
      <Radio
        value={value}
        disabled={disabled}
        aria-labelledby={`${id}-name`}
        aria-describedby={describedBy}
      />
      {icon && (
        <span aria-hidden className={paymentOptionIconVariants()}>
          {icon}
        </span>
      )}
      <span className={paymentOptionTextVariants()}>
        <span id={`${id}-name`} className={paymentOptionNameVariants()}>
          {name}
        </span>
        {description && (
          <span
            id={`${id}-description`}
            className={paymentOptionDescriptionVariants()}
          >
            {description}
          </span>
        )}
      </span>
      {fee && (
        <span id={`${id}-fee`} className={paymentOptionFeeVariants()}>
          {fee}
        </span>
      )}
    </label>
  );
}

type FeeSummaryProps = Omit<ComponentProps<"div">, "className"> & {
  className?: string;
  /** The total, like "₱145.00". Repeat it on the Pay button. */
  total: ReactNode;
  /** Names the total. */
  totalLabel?: ReactNode;
  /** FeeSummaryItem rows: the government fee, then the channel's fee. */
  children: ReactNode;
};

/** Every fee, then the total. Screen readers read it again when it changes. */
function FeeSummary({
  className,
  total,
  totalLabel = "Total",
  children,
  ...props
}: FeeSummaryProps) {
  return (
    <div
      data-slot="fee-summary"
      aria-live="polite"
      className={cn(feeSummaryVariants(), className)}
      {...props}
    >
      <dl className={feeSummaryListVariants()}>{children}</dl>
      <hr className={feeSummaryDividerVariants()} />
      <dl>
        <div className={feeSummaryTotalVariants()}>
          <dt className={feeSummaryTotalLabelVariants()}>{totalLabel}</dt>
          <dd className={feeSummaryAmountVariants()}>{total}</dd>
        </div>
      </dl>
    </div>
  );
}

type FeeSummaryItemProps = Omit<ComponentProps<"div">, "className"> & {
  className?: string;
  /** What the fee is for, like "NBI clearance fee". */
  label: ReactNode;
  /** The amount, like "₱130.00". */
  children: ReactNode;
};

function FeeSummaryItem({
  className,
  label,
  children,
  ...props
}: FeeSummaryItemProps) {
  return (
    <div
      data-slot="fee-summary-item"
      className={cn(feeSummaryItemVariants(), className)}
      {...props}
    >
      <dt className={feeSummaryLabelVariants()}>{label}</dt>
      <dd className={feeSummaryAmountVariants()}>{children}</dd>
    </div>
  );
}

export {
  FeeSummary,
  FeeSummaryItem,
  PaymentMethodPicker,
  PaymentOption,
  paymentMethodPickerVariants,
  type FeeSummaryItemProps,
  type FeeSummaryProps,
  type PaymentMethodPickerProps,
  type PaymentOptionProps,
};
