"use client";

import { useState } from "react";
import { Form } from "@base-ui/react/form";

import { Button } from "@/registry/habi/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/registry/habi/ui/field";
import {
  IdNumberInput,
  checkIdNumber,
} from "@/registry/habi/ui/id-number-input";
import { Notification } from "@/registry/habi/ui/notification";

const messages = {
  "too-short": "This number is too short. Check your ID again.",
  "too-long": "This number is too long. Check your ID again.",
};

function checkNumber(number: string) {
  // An empty field gets the required message instead.
  if (number === "") return null;
  const problem = checkIdNumber(number, "philsys");
  return problem && messages[problem];
}

export default function IdNumberInputValidation() {
  const [number, setNumber] = useState("");
  const [saved, setSaved] = useState(false);

  return (
    <Form
      className="flex w-full max-w-80 flex-col gap-6"
      onFormSubmit={() => setSaved(true)}
    >
      <Field name="pcn" validate={(value) => checkNumber(String(value ?? ""))}>
        <FieldLabel required>PhilSys Card Number (PCN)</FieldLabel>
        <IdNumberInput
          idType="philsys"
          required
          value={number}
          onValueChange={(value) => {
            setNumber(value);
            setSaved(false);
          }}
        />
        <FieldDescription>
          The 16-digit number on the front of your PhilID.
        </FieldDescription>
        <FieldError match="valueMissing">
          Enter your PhilSys Card Number (PCN).
        </FieldError>
        <FieldError match="customError">{checkNumber(number)}</FieldError>
      </Field>
      <Button type="submit" className="self-start">
        Continue
      </Button>
      {saved && <Notification kind="success" title="Number saved" />}
    </Form>
  );
}
