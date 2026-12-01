import {
  Requirement,
  RequirementsChecklist,
} from "@/registry/habi/ui/requirements-checklist";

export default function RequirementsChecklistDemo() {
  return (
    <RequirementsChecklist
      title="What to prepare"
      defaultValue={["ids", "account"]}
    >
      <Requirement
        value="ids"
        title="Two valid IDs"
        description="Originals, not photocopies. Your PhilID counts as one."
      />
      <Requirement
        value="account"
        title="Your NBI account"
        description="Sign up with your email and mobile number before booking."
        href="#"
      />
      <Requirement
        value="payment"
        title="Proof of payment"
        description="A screenshot or receipt from the payment channel you used."
      />
      <Requirement
        value="marriage-certificate"
        title="Marriage certificate"
        description="Only if you use your married name. Bring a PSA copy."
        note="Needs: if the certificate has errors, request an annotated copy from the PSA first. That can take a few weeks."
        href="#"
      />
    </RequirementsChecklist>
  );
}
