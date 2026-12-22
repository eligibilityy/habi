// Name fields' classes. Every framework's Name fields use these, so keep them free of framework code.
import { cva } from "class-variance-authority";

// Stacks the parts 24px apart, on every screen size.
export const nameFieldsVariants = cva("flex w-full flex-col gap-6");
