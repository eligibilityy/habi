"use client";

import {
  useEffect,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";

import { cn } from "@/registry/habi/lib/utils";
import {
  confirmationActionsVariants,
  confirmationCopyButtonVariants,
  confirmationDetailTermVariants,
  confirmationDetailValueVariants,
  confirmationDetailVariants,
  confirmationDetailsVariants,
  confirmationPanelDescriptionVariants,
  confirmationPanelHeaderVariants,
  confirmationPanelIconVariants,
  confirmationPanelTitleVariants,
  confirmationPanelVariants,
  confirmationQrCodeNoteVariants,
  confirmationQrCodeVariants,
  confirmationReferenceLabelVariants,
  confirmationReferenceNumberVariants,
  confirmationReferenceTextVariants,
  confirmationReferenceVariants,
  confirmationStatusVariants,
} from "@/registry/habi/ui/confirmation-panel.variants";
import { StatusIcon } from "@/registry/habi/ui/status-icon";
import {
  CheckCircleLinearIcon,
  CopyLinearIcon,
} from "@/registry/habi/ui/icons";

type ConfirmationPanelProps = Omit<
  ComponentProps<"section">,
  "className" | "title"
> & {
  className?: string;
  /** What happened, like "Your appointment is booked". The page's h1. */
  title: ReactNode;
  /** Where else people can find the details, like "We also sent these details to your email and phone." */
  description?: ReactNode;
};

/** The end of a booking or application, with everything people need on one phone screen. */
function ConfirmationPanel({
  className,
  title,
  description,
  children,
  ...props
}: ConfirmationPanelProps) {
  return (
    <section
      data-slot="confirmation-panel"
      className={cn(confirmationPanelVariants(), className)}
      {...props}
    >
      <div className={confirmationPanelHeaderVariants()}>
        <StatusIcon
          kind="success"
          className={confirmationPanelIconVariants()}
        />
        <h1 className={confirmationPanelTitleVariants()}>{title}</h1>
        {description && (
          <p className={confirmationPanelDescriptionVariants()}>
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}

type ConfirmationReferenceProps = Omit<
  ComponentProps<"div">,
  "className" | "children"
> & {
  className?: string;
  /** The reference number, like "NBI-2026-1215-0417". */
  children: string;
  /** Names the number. */
  label?: ReactNode;
  copyLabel?: ReactNode;
  copiedLabel?: ReactNode;
  /** Read out by screen readers after copying. */
  copiedMessage?: string;
};

/** The reference number, with a button that copies it. */
function ConfirmationReference({
  className,
  children,
  label = "Reference number",
  copyLabel = "Copy",
  copiedLabel = "Copied",
  copiedMessage = "Reference number copied",
  ...props
}: ConfirmationReferenceProps) {
  const [copied, setCopied] = useState(false);

  // Go back to "Copy" after a few seconds, so people can copy again.
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 3000);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <div
      data-slot="confirmation-reference"
      className={cn(confirmationReferenceVariants(), className)}
      {...props}
    >
      <div className={confirmationReferenceTextVariants()}>
        <span className={confirmationReferenceLabelVariants()}>{label}</span>
        <span className={confirmationReferenceNumberVariants()}>
          {children}
        </span>
      </div>
      <button
        type="button"
        className={confirmationCopyButtonVariants()}
        onClick={async () => {
          await navigator.clipboard.writeText(children);
          setCopied(true);
        }}
      >
        {copied ? (
          <CheckCircleLinearIcon aria-hidden />
        ) : (
          <CopyLinearIcon aria-hidden />
        )}
        {copied ? copiedLabel : copyLabel}
      </button>
      <span role="status" className={confirmationStatusVariants()}>
        {copied ? copiedMessage : ""}
      </span>
    </div>
  );
}

type ConfirmationQrCodeProps = Omit<ComponentProps<"div">, "className"> & {
  className?: string;
  /** What to do with it, like "Show this at the clearance center. It works without internet." */
  note?: ReactNode;
  /** Your QR code, as an img or svg with alt text. 176px square. */
  children: ReactNode;
};

function ConfirmationQrCode({
  className,
  note,
  children,
  ...props
}: ConfirmationQrCodeProps) {
  return (
    <div
      data-slot="confirmation-qr-code"
      className={cn(confirmationQrCodeVariants(), className)}
      {...props}
    >
      {children}
      {note && <p className={confirmationQrCodeNoteVariants()}>{note}</p>}
    </div>
  );
}

/** The details people need on the day, as a list of terms and values. */
function ConfirmationDetails({ className, ...props }: ComponentProps<"dl">) {
  return (
    <dl
      data-slot="confirmation-details"
      className={cn(confirmationDetailsVariants(), className)}
      {...props}
    />
  );
}

type ConfirmationDetailProps = Omit<ComponentProps<"div">, "className"> & {
  className?: string;
  /** What it is, in a word or two, like "Date". */
  term: ReactNode;
  /** The detail, like "Tuesday, 15 December 2026". */
  children: ReactNode;
};

function ConfirmationDetail({
  className,
  term,
  children,
  ...props
}: ConfirmationDetailProps) {
  return (
    <div
      data-slot="confirmation-detail"
      className={cn(confirmationDetailVariants(), className)}
      {...props}
    >
      <dt className={confirmationDetailTermVariants()}>{term}</dt>
      <dd className={confirmationDetailValueVariants()}>{children}</dd>
    </div>
  );
}

/** Buttons for what people can do next, like Download PDF. Each fills the width. */
function ConfirmationActions({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="confirmation-actions"
      className={cn(confirmationActionsVariants(), className)}
      {...props}
    />
  );
}

export {
  ConfirmationActions,
  ConfirmationDetail,
  ConfirmationDetails,
  ConfirmationPanel,
  ConfirmationQrCode,
  ConfirmationReference,
  confirmationPanelVariants,
  type ConfirmationDetailProps,
  type ConfirmationPanelProps,
  type ConfirmationQrCodeProps,
  type ConfirmationReferenceProps,
};
