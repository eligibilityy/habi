import { Field, FieldDescription, FieldLabel } from "@/registry/habi/ui/field";
import { MobileNumberInput } from "@/registry/habi/ui/mobile-number-input";

export default function MobileNumberInputDemo() {
  return (
    <Field className="w-full max-w-80">
      <FieldLabel>Mobile number</FieldLabel>
      <MobileNumberInput placeholder="917 123 4567" />
      <FieldDescription>
        We&apos;ll send a one-time PIN (OTP) to this number.
      </FieldDescription>
    </Field>
  );
}
