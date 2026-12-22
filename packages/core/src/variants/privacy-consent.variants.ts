// Privacy consent's classes. Every framework's Privacy consent uses these, so keep them free of framework code.
import { cva } from "class-variance-authority";

export const privacyConsentVariants = cva(
  "flex w-full max-w-140 flex-col items-start gap-3 text-text-primary",
);

export const privacyConsentTitleVariants = cva("text-heading-xs");

// The short notice. It can hold more than one paragraph.
export const privacyConsentNoticeVariants = cva(
  "flex flex-col gap-2 text-body-sm",
);

export const privacyConsentFieldVariants = cva("w-full");
