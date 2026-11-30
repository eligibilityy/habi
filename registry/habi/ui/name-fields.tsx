"use client";

import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/registry/habi/lib/utils";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/registry/habi/ui/field";
import { Input } from "@/registry/habi/ui/input";
import { nameFieldsVariants } from "@/registry/habi/ui/name-fields.variants";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/registry/habi/ui/select";

type NameFieldsProps = Omit<ComponentProps<"div">, "className"> & {
  className?: string;
};

/** Stacks the parts of a name, in order: given name, middle name, surname, suffix. */
function NameFields({ className, ...props }: NameFieldsProps) {
  return (
    <div
      data-slot="name-fields"
      className={cn(nameFieldsVariants(), className)}
      {...props}
    />
  );
}

type NamePartProps = Omit<ComponentProps<typeof Field>, "children"> & {
  /** The field's label. */
  label?: ReactNode;
  /** The hint below the field. Pass null to leave it out. */
  description?: ReactNode;
  /** An example name. Not instructions: put those in the hint. */
  placeholder?: string;
  /** Adds the red asterisk and makes the field required. */
  required?: boolean;
  /** Shown when the field is required and empty. */
  requiredMessage?: ReactNode;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** More errors, like a `<FieldError match="customError">`. */
  children?: ReactNode;
};

type NamePartDefaults = {
  name: string;
  label: string;
  description?: string;
  placeholder: string;
  requiredMessage: string;
  autoComplete: string;
};

function NamePart({
  defaults,
  name = defaults.name,
  label = defaults.label,
  description = defaults.description,
  placeholder = defaults.placeholder,
  required,
  requiredMessage = defaults.requiredMessage,
  value,
  defaultValue,
  onValueChange,
  children,
  ...props
}: NamePartProps & { defaults: NamePartDefaults }) {
  return (
    <Field name={name} {...props}>
      <FieldLabel required={required}>{label}</FieldLabel>
      <Input
        required={required}
        placeholder={placeholder}
        autoComplete={defaults.autoComplete}
        // Spell checkers and autocorrect mark or change Filipino names.
        spellCheck={false}
        autoCorrect="off"
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
      />
      {description != null && (
        <FieldDescription>{description}</FieldDescription>
      )}
      <FieldError match="valueMissing">{requiredMessage}</FieldError>
      {children}
    </Field>
  );
}

/** A Text input for the given name. It can be more than one word. */
function GivenNameField(props: NamePartProps) {
  return (
    <NamePart
      data-slot="given-name-field"
      defaults={{
        name: "givenName",
        label: "Given name",
        description: "Write it as it appears on your birth certificate.",
        placeholder: "For example, Juan",
        requiredMessage: "Enter your given name.",
        autoComplete: "given-name",
      }}
      {...props}
    />
  );
}

/** A Text input for the middle name: the mother's maiden surname. */
function MiddleNameField(props: NamePartProps) {
  return (
    <NamePart
      data-slot="middle-name-field"
      defaults={{
        name: "middleName",
        label: "Middle name",
        description:
          "Your mother's maiden surname. Leave blank if you don't have one.",
        placeholder: "For example, Santos",
        requiredMessage: "Enter your middle name.",
        autoComplete: "additional-name",
      }}
      {...props}
    />
  );
}

/** A Text input for the surname, with particles like dela and de los. */
function SurnameField(props: NamePartProps) {
  return (
    <NamePart
      data-slot="surname-field"
      defaults={{
        name: "surname",
        label: "Surname",
        placeholder: "For example, dela Cruz",
        requiredMessage: "Enter your surname.",
        autoComplete: "family-name",
      }}
      {...props}
    />
  );
}

const suffixes = ["Jr.", "Sr.", "II", "III", "IV"] as const;

type Suffix = (typeof suffixes)[number];

type SuffixFieldProps = Omit<ComponentProps<typeof Field>, "children"> & {
  /** The field's label. */
  label?: ReactNode;
  /** The hint below the field. */
  description?: ReactNode;
  /** The first choice, for people without a suffix. */
  noneLabel?: string;
  /** null means None. */
  value?: Suffix | null;
  defaultValue?: Suffix | null;
  onValueChange?: (value: Suffix | null) => void;
};

/** A Select for the suffix: None, Jr., Sr., II, III or IV. */
function SuffixField({
  name = "suffix",
  label = "Suffix",
  description,
  noneLabel = "None",
  value,
  defaultValue = null,
  onValueChange,
  ...props
}: SuffixFieldProps) {
  const items = [
    { value: null, label: noneLabel },
    ...suffixes.map((suffix) => ({ value: suffix, label: suffix })),
  ];

  return (
    <Field data-slot="suffix-field" name={name} {...props}>
      <SelectLabel>{label}</SelectLabel>
      <Select<Suffix | null>
        items={items}
        value={value}
        defaultValue={defaultValue}
        onValueChange={(next) => onValueChange?.(next)}
        autoComplete="honorific-suffix"
      >
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {items.map((item) => (
            <SelectItem key={item.label} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {description != null && (
        <FieldDescription>{description}</FieldDescription>
      )}
    </Field>
  );
}

export {
  GivenNameField,
  MiddleNameField,
  NameFields,
  SuffixField,
  SurnameField,
  type NameFieldsProps,
  type NamePartProps,
  type Suffix,
  type SuffixFieldProps,
};
