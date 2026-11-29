import { Field, FieldDescription, FieldLabel } from "@/registry/habi/ui/field";
import { MobileNumberInput } from "@/registry/habi/ui/mobile-number-input";

export default function MobileNumberInputDisabled() {
  return (
    <Field disabled className="w-full max-w-80">
      <FieldLabel>Mobile number</FieldLabel>
      <MobileNumberInput defaultValue="+639171234567" />
      <FieldDescription>
        The number on your account. To change it, go to Account settings.
      </FieldDescription>
    </Field>
  );
}
