"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/registry/habi/ui/button";
import {
  ErrorSummary,
  ErrorSummaryItem,
} from "@/registry/habi/ui/error-summary";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/registry/habi/ui/field";
import { Input } from "@/registry/habi/ui/input";
import {
  MobileNumberInput,
  parseMobileNumber,
} from "@/registry/habi/ui/mobile-number-input";
import { Notification } from "@/registry/habi/ui/notification";

// In the same order as the fields, so the summary lists them in that order.
const fields = [
  { name: "givenName", id: "apply-given-name" },
  { name: "surname", id: "apply-surname" },
  { name: "mobileNumber", id: "apply-mobile-number" },
] as const;

type FieldName = (typeof fields)[number]["name"];
type Errors = Partial<Record<FieldName, string>>;

function check(data: FormData) {
  const value = (name: FieldName) => String(data.get(name) ?? "").trim();
  const errors: Errors = {};
  if (!value("givenName")) errors.givenName = "Enter your given name.";
  if (!value("surname")) errors.surname = "Enter your surname.";
  if (!value("mobileNumber")) {
    errors.mobileNumber = "Enter your mobile number.";
  } else if (!parseMobileNumber(value("mobileNumber"))) {
    errors.mobileNumber = "Enter a mobile number, like 917 123 4567.";
  }
  return errors;
}

export default function ErrorSummaryForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [attempts, setAttempts] = useState(0);
  const [saved, setSaved] = useState(false);
  const problems = fields.filter((field) => errors[field.name]);

  // A plain form, not Base UI's Form: Form moves focus to the first field
  // with a problem, and the summary needs it.
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = check(new FormData(event.currentTarget));
    setErrors(next);
    setAttempts((count) => count + 1);
    setSaved(Object.keys(next).length === 0);
  }

  return (
    <div className="flex w-full max-w-160 flex-col gap-6">
      {problems.length > 0 && (
        // A new key after each submit shows the summary again, so it takes
        // focus again.
        <ErrorSummary key={attempts}>
          {problems.map((field) => (
            <ErrorSummaryItem key={field.name} href={`#${field.id}`}>
              {errors[field.name]}
            </ErrorSummaryItem>
          ))}
        </ErrorSummary>
      )}
      <form
        noValidate
        className="flex max-w-80 flex-col gap-6"
        onSubmit={submit}
      >
        <p className="text-body-sm text-text-secondary">* means required</p>
        <Field name="givenName" invalid={!!errors.givenName}>
          <FieldLabel required>Given name</FieldLabel>
          <Input id="apply-given-name" autoComplete="given-name" />
          <FieldError match>{errors.givenName}</FieldError>
        </Field>
        <Field name="surname" invalid={!!errors.surname}>
          <FieldLabel required>Surname</FieldLabel>
          <Input id="apply-surname" autoComplete="family-name" />
          <FieldError match>{errors.surname}</FieldError>
        </Field>
        <Field name="mobileNumber" invalid={!!errors.mobileNumber}>
          <FieldLabel required>Mobile number</FieldLabel>
          <MobileNumberInput id="apply-mobile-number" />
          <FieldDescription>
            We&apos;ll text you when your clearance is ready.
          </FieldDescription>
          <FieldError match>{errors.mobileNumber}</FieldError>
        </Field>
        <Button type="submit" className="self-start">
          Continue
        </Button>
        {saved && <Notification kind="success" title="Details saved" />}
      </form>
    </div>
  );
}
