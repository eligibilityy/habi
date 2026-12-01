// Digital ID card's classes. Every framework's Digital ID card uses these, so keep them free of framework code.
import { cva } from "class-variance-authority";

// The card is the button's frame: the button stretches over it, and the ring shows on the card.
export const digitalIdCardVariants = cva(
  "relative flex h-54 w-full max-w-86 flex-col gap-3 overflow-hidden rounded-card p-4 shadow-card has-[button:focus-visible]:focus-ring",
  {
    variants: {
      side: {
        front: "bg-background-brand text-text-on-color",
        qr: "border border-border-subtle-01 bg-layer-01 text-text-primary",
      },
    },
    defaultVariants: {
      side: "front",
    },
  },
);

export const digitalIdCardTopVariants = cva("flex items-center gap-2");

export const digitalIdCardTitleVariants = cva("min-w-0 flex-1 text-label");

export const digitalIdCardSampleVariants = cva(
  "shrink-0 rounded-sm bg-accent-sun px-2 py-0.5 text-label text-text-primary",
);

export const digitalIdCardHolderVariants = cva("flex gap-4");

export const digitalIdCardPhotoVariants = cva(
  "flex h-25 w-20 shrink-0 items-center justify-center overflow-hidden rounded-md bg-layer-accent-01 text-icon-secondary [&_img]:size-full [&_img]:object-cover [&>svg]:size-9",
);

export const digitalIdCardDetailsVariants = cva(
  "flex min-w-0 flex-1 flex-col gap-1",
);

export const digitalIdCardSurnameVariants = cva("text-heading-xs break-words");

export const digitalIdCardGivenNamesVariants = cva("text-body-sm break-words");

export const digitalIdCardLabelVariants = cva("text-helper");

// Mono, so characters like 0 and O can't be mixed up.
export const digitalIdCardNumberVariants = cva("text-mono-sm");

export const digitalIdCardBornVariants = cva("text-body-sm");

export const digitalIdCardVerifyVariants = cva(
  "flex min-h-0 flex-1 items-center gap-4 [&_img]:size-35 [&_img]:shrink-0 [&_svg]:size-35 [&_svg]:shrink-0",
);

export const digitalIdCardVerifyTextVariants = cva(
  "flex min-w-0 flex-1 flex-col gap-1.5",
);

export const digitalIdCardVerifyTitleVariants = cva("text-heading-xs");

export const digitalIdCardVerifyDescriptionVariants = cva(
  "text-body-sm text-text-secondary",
);

export const digitalIdCardUpdatedVariants = cva("text-helper text-text-helper");

// Stretched over the whole card, so tapping anywhere turns it over.
export const digitalIdCardButtonVariants = cva(
  "flex cursor-pointer items-center gap-1.5 text-left text-helper outline-none after:absolute after:inset-0 [&_svg]:size-4",
);

export const digitalIdCardButtonTextVariants = cva("", {
  variants: {
    side: {
      front: "",
      // The QR side has no hint, so the button's text is for screen readers only.
      qr: "sr-only",
    },
  },
  defaultVariants: {
    side: "front",
  },
});
