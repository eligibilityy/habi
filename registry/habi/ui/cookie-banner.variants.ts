// Cookie banner's classes. Every framework's Cookie banner uses these, so keep them free of framework code.
import { cva } from "class-variance-authority";

// A full-width band, like the Official and Phase banners.
export const cookieBannerVariants = cva(
  "w-full border-b border-border-subtle-01 bg-layer-accent-01 px-4 py-4 text-body-md text-text-primary sm:px-8 sm:py-6",
);

// The text stays 760px wide at most, so lines are easy to read.
export const cookieBannerContentVariants = cva(
  "flex max-w-190 flex-col gap-4 outline-none",
);

export const cookieBannerTitleVariants = cva("text-heading-sm");

// Phones stack the buttons at full width; wider screens put everything in a row.
export const cookieBannerActionsVariants = cva(
  "flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4",
);

export const cookieBannerButtonVariants = cva("w-full sm:w-auto");
