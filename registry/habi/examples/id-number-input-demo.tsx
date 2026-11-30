import { Field, FieldDescription, FieldLabel } from "@/registry/habi/ui/field";
import { IdNumberInput } from "@/registry/habi/ui/id-number-input";

export default function IdNumberInputDemo() {
  return (
    <Field className="w-full max-w-80">
      <FieldLabel>PhilSys Card Number (PCN)</FieldLabel>
      <IdNumberInput idType="philsys" placeholder="0000-0000-0000-0000" />
      <FieldDescription>
        The 16-digit number on the front of your PhilID.
      </FieldDescription>
    </Field>
  );
}
