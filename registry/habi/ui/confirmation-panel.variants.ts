// Confirmation panel's classes. Every framework's Confirmation panel uses these, so keep them free of framework code.
import { cva } from "class-variance-authority";

// Sized for a phone, so a screenshot of it works as proof.
export const confirmationPanelVariants = cva(
  "flex w-full max-w-95 flex-col gap-6 rounded-card border border-border-subtle-01 bg-layer-01 px-6 pt-8 pb-6 text-text-primary",
);

export const confirmationPanelHeaderVariants = cva(
  "flex flex-col items-center gap-2 text-center",
);

export const confirmationPanelIconVariants = cva("size-10 [&_svg]:size-10");

export const confirmationPanelTitleVariants = cva("text-heading-md");

export const confirmationPanelDescriptionVariants = cva(
  "text-body-sm text-text-secondary",
);

export const confirmationReferenceVariants = cva(
  "flex items-center gap-3 rounded-control bg-background-default py-3 pr-3 pl-4",
);

export const confirmationReferenceTextVariants = cva(
  "flex min-w-0 flex-1 flex-col gap-0.5",
);

export const confirmationReferenceLabelVariants = cva(
  "text-helper text-text-helper",
);

// Mono, so characters like 0 and O can't be mixed up. Selects in one go.
export const confirmationReferenceNumberVariants = cva(
  "text-mono-lg break-all select-all",
);

export const confirmationCopyButtonVariants = cva([
  "flex shrink-0 items-center gap-1.5 rounded-control border border-button-tertiary py-2 pr-3 pl-2.5 text-label text-link-primary [&_svg]:size-5",
  "hover:bg-button-tertiary-hover-bg focus-visible:focus-ring",
]);

export const confirmationStatusVariants = cva("sr-only");

export const confirmationQrCodeVariants = cva(
  "flex flex-col items-center gap-2 text-center [&_img]:size-44 [&_svg]:size-44",
);

export const confirmationQrCodeNoteVariants = cva(
  "text-helper text-text-helper",
);

export const confirmationDetailsVariants = cva(
  "flex flex-col text-body-sm [&>*:last-child]:border-b-0",
);

export const confirmationDetailVariants = cva(
  "flex gap-4 border-b border-border-subtle-01 py-2.5",
);

export const confirmationDetailTermVariants = cva(
  "w-18 shrink-0 text-text-secondary",
);

export const confirmationDetailValueVariants = cva("min-w-0 flex-1");

export const confirmationActionsVariants = cva(
  "flex flex-col gap-3 [&>*]:w-full",
);
