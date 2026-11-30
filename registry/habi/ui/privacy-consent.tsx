"use client";

import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/registry/habi/lib/utils";
import { Checkbox } from "@/registry/habi/ui/checkbox";
import { ChoiceLabel, Field, FieldError } from "@/registry/habi/ui/field";
import { Link } from "@/registry/habi/ui/link";
import {
  privacyConsentFieldVariants,
  privacyConsentNoticeVariants,
  privacyConsentTitleVariants,
  privacyConsentVariants,
} from "@/registry/habi/ui/privacy-consent.variants";

type CheckboxProps = ComponentProps<typeof Checkbox>;

type PrivacyConsentProps = Omit<
  ComponentProps<"div">,
  "className" | "title" | "children" | "id"
> & {
  className?: string;
  /** The heading, an h2. */
  title?: ReactNode;
  /** The short notice: what you collect, why, how long you keep it and who sees it. */
  children: ReactNode;
  /** Where the full privacy notice is. It opens in a new tab, so people keep their answers. */
  noticeHref: string;
  /** The link's text. Say that it opens a new tab. */
  noticeLinkText?: ReactNode;
  /**
   * The checkbox's label, like "I agree to NBI using my personal data for
   * this application". Leave it out when the agency uses the data under a
   * law, not consent: the notice then just informs.
   */
  consent?: ReactNode;
  /** The checkbox's name in the form. */
  name?: string;
  /** People have to check the box to send the form. */
  required?: boolean;
  /** Shown when the box is required and isn't checked. */
  errorMessage?: ReactNode;
  /** Shows the error, like after your own or your server's check. */
  invalid?: boolean;
  /** The checkbox's id, for an Error summary link. */
  id?: string;
  checked?: CheckboxProps["checked"];
  defaultChecked?: CheckboxProps["defaultChecked"];
  onCheckedChange?: CheckboxProps["onCheckedChange"];
};

function PrivacyConsent({
  className,
  title = "How we use your personal data",
  children,
  noticeHref,
  noticeLinkText = "Read the privacy notice (opens in new tab)",
  consent,
  name = "privacyConsent",
  required = true,
  errorMessage = "Check the box to agree to how we use your personal data.",
  invalid,
  id,
  checked,
  defaultChecked,
  onCheckedChange,
  ...props
}: PrivacyConsentProps) {
  return (
    <div
      data-slot="privacy-consent"
      className={cn(privacyConsentVariants(), className)}
      {...props}
    >
      <h2 className={privacyConsentTitleVariants()}>{title}</h2>
      <div className={privacyConsentNoticeVariants()}>{children}</div>
      {/* A new tab, so people don't lose what they've entered in the form. */}
      <Link
        href={noticeHref}
        target="_blank"
        rel="noopener"
        standalone
        size="small"
      >
        {noticeLinkText}
      </Link>
      {consent && (
        <Field
          name={name}
          invalid={invalid}
          className={privacyConsentFieldVariants()}
        >
          <ChoiceLabel>
            {/* Starts unchecked: never check it for people. */}
            <Checkbox
              id={id}
              required={required}
              checked={checked}
              defaultChecked={defaultChecked}
              onCheckedChange={onCheckedChange}
            />
            {consent}
          </ChoiceLabel>
          <FieldError match={invalid ? true : "valueMissing"}>
            {errorMessage}
          </FieldError>
        </Field>
      )}
    </div>
  );
}

export { PrivacyConsent, type PrivacyConsentProps };
