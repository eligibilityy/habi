"use client";

import { useState } from "react";
import { Form } from "@base-ui/react/form";

import { Button } from "@/registry/habi/ui/button";
import {
  GivenNameField,
  MiddleNameField,
  NameFields,
  SuffixField,
  SurnameField,
} from "@/registry/habi/ui/name-fields";
import { Notification } from "@/registry/habi/ui/notification";

export default function NameFieldsValidation() {
  const [saved, setSaved] = useState(false);

  return (
    <Form
      className="flex w-full max-w-80 flex-col gap-6"
      onFormSubmit={() => setSaved(true)}
      onChange={() => setSaved(false)}
    >
      <p className="text-body-sm text-text-secondary">* means required</p>
      <NameFields>
        <GivenNameField required />
        <MiddleNameField />
        <SurnameField required />
        <SuffixField />
      </NameFields>
      <Button type="submit" className="self-start">
        Continue
      </Button>
      {saved && <Notification kind="success" title="Name saved" />}
    </Form>
  );
}
