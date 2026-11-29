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
  MobileNumberInput,
  parseMobileNumber,
} from "@/registry/habi/ui/mobile-number-input";
import { Notification } from "@/registry/habi/ui/notification";

const invalidMessage = "Enter a mobile number, like 917 123 4567.";

function checkNumber(number: string) {
  // An empty field gets the required message instead.
  if (number === "" || parseMobileNumber(number)) return null;
  return invalidMessage;
}

export default function MobileNumberInputValidation() {
  const [number, setNumber] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);

  return (
    <Form
      className="flex w-full max-w-80 flex-col gap-6"
      onFormSubmit={() => setSentTo(parseMobileNumber(number))}
    >
      <Field
        name="mobileNumber"
        validate={(value) => checkNumber(String(value ?? ""))}
      >
        <FieldLabel required>Mobile number</FieldLabel>
        <MobileNumberInput
          required
          value={number}
          onValueChange={(value) => {
            setNumber(value);
            setSentTo(null);
          }}
        />
        <FieldDescription>
          We&apos;ll send a one-time PIN (OTP) to this number.
        </FieldDescription>
        <FieldError match="valueMissing">Enter your mobile number.</FieldError>
        <FieldError match="customError">{checkNumber(number)}</FieldError>
      </Field>
      <Button type="submit" className="self-start">
        Send code
      </Button>
      {sentTo && (
        <Notification kind="success" title="Code sent">
          Saved as {sentTo}, the format to store it in.
        </Notification>
      )}
    </Form>
  );
}
