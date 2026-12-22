// Appointment picker's classes. Every framework's Appointment picker uses these, so keep them free of framework code.
import { cva } from "class-variance-authority";

export const appointmentPickerVariants = cva(
  "@container w-full rounded-card border border-border-subtle-01 bg-layer-01 p-4 text-text-primary sm:p-6",
);

// Stacked, sized for a phone. From 672px wide, the calendar and times sit side by side under the office.
export const appointmentPickerLayoutVariants = cva(
  "grid gap-6 @2xl:grid-cols-[auto_minmax(0,1fr)] @2xl:gap-x-8 [&>:not([data-slot^=appointment-])]:col-span-full",
);

export const appointmentCalendarVariants = cva("flex w-fit flex-col gap-2");

export const appointmentCalendarHeaderVariants = cva("flex items-center gap-1");

export const appointmentCalendarMonthVariants = cva("flex-1 text-heading-xs");

export const appointmentCalendarNavVariants = cva([
  "flex size-10 items-center justify-center rounded-control text-icon-primary [&_svg]:size-5",
  "hover:not-disabled:bg-background-hover focus-visible:focus-ring",
  "disabled:cursor-not-allowed disabled:text-text-disabled",
]);

export const appointmentCalendarGridVariants = cva("flex flex-col gap-2");

export const appointmentCalendarRowVariants = cva("grid grid-cols-7 gap-1");

export const appointmentCalendarWeekdayVariants = cva(
  "flex h-6 w-11 items-center justify-center text-helper text-text-secondary",
);

// A 44px cell, so each date is easy to tap.
export const appointmentCalendarCellVariants = cva(
  "flex size-11 items-center justify-center",
);

export const appointmentCalendarDayVariants = cva([
  "flex size-10 items-center justify-center rounded-full text-body-sm tabular-nums",
  "hover:not-disabled:not-data-selected:bg-background-hover focus-visible:focus-ring",
  "data-selected:bg-interactive-default data-selected:text-label data-selected:text-text-on-color",
  // Closed dates are struck through, so the gray isn't the only clue.
  "disabled:cursor-not-allowed disabled:text-text-disabled disabled:line-through",
]);

export const appointmentCalendarNoteVariants = cva(
  "max-w-83 text-helper text-text-helper",
);

export const appointmentTimesVariants = cva("flex min-w-0 flex-col gap-3");

export const appointmentTimesLabelVariants = cva("text-label");

export const appointmentTimesSlotsVariants = cva("flex flex-wrap gap-2");

export const appointmentTimeSlotVariants = cva([
  "flex h-13 w-26 flex-col items-center justify-center rounded-control border border-border-strong-01 bg-field-01",
  "hover:not-data-disabled:not-data-checked:border-border-hover focus-visible:focus-ring",
  "data-checked:border-2 data-checked:border-interactive-default data-checked:bg-highlight-default",
  "data-disabled:cursor-not-allowed data-disabled:border-transparent data-disabled:bg-layer-accent-01 data-disabled:text-text-disabled",
]);

export const appointmentTimeSlotTimeVariants = cva(
  "text-label in-data-checked:text-link-primary",
);

export const appointmentTimeSlotPlacesVariants = cva(
  "text-helper text-text-secondary in-data-disabled:text-text-disabled",
);
