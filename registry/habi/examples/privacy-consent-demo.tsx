import { PrivacyConsent } from "@/registry/habi/ui/privacy-consent";

export default function PrivacyConsentDemo() {
  return (
    <PrivacyConsent
      noticeHref="#"
      consent="I agree to NBI using my personal data for this application"
      errorMessage="Check the box to agree to how NBI uses your personal data."
    >
      <p>
        NBI uses your name, date of birth and ID photo only to process your
        clearance. We keep them for 5 years and do not share them outside the
        government.
      </p>
    </PrivacyConsent>
  );
}
