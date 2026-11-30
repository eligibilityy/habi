import { PrivacyConsent } from "@/registry/habi/ui/privacy-consent";

export default function PrivacyConsentNoticeOnly() {
  return (
    <PrivacyConsent noticeHref="#">
      <p>
        PSA uses your name, date of birth, address, photo and fingerprints to
        register you in PhilSys, as the Philippine Identification System Act (RA
        11055) requires. Only the agencies the law allows can see them.
      </p>
    </PrivacyConsent>
  );
}
