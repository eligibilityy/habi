"use client";

import { useState } from "react";
import { Form } from "@base-ui/react/form";

import { Button } from "@/registry/habi/ui/button";
import { Notification } from "@/registry/habi/ui/notification";
import { PrivacyConsent } from "@/registry/habi/ui/privacy-consent";

export default function PrivacyConsentValidation() {
  const [sent, setSent] = useState(false);

  return (
    <Form
      className="flex w-full max-w-140 flex-col gap-6"
      onFormSubmit={() => setSent(true)}
    >
      <PrivacyConsent
        noticeHref="#"
        consent="I agree to NBI using my personal data for this application"
        errorMessage="Check the box to agree to how NBI uses your personal data."
        onCheckedChange={() => setSent(false)}
      >
        <p>
          NBI uses your name, date of birth and ID photo only to process your
          clearance. We keep them for 5 years and do not share them outside the
          government.
        </p>
      </PrivacyConsent>
      <Button type="submit" className="self-start">
        Send application
      </Button>
      {sent && <Notification kind="success" title="Application sent" />}
    </Form>
  );
}
