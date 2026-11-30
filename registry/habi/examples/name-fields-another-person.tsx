import { Fieldset, FieldsetLegend } from "@/registry/habi/ui/field";
import {
  GivenNameField,
  MiddleNameField,
  NameFields,
  SurnameField,
} from "@/registry/habi/ui/name-fields";

export default function NameFieldsAnotherPerson() {
  return (
    <Fieldset className="w-full max-w-80 gap-4">
      <FieldsetLegend className="text-heading-xs">
        Mother&apos;s maiden name
      </FieldsetLegend>
      <NameFields>
        <GivenNameField
          name="motherGivenName"
          description="Write it as it appears on your birth certificate."
          placeholder="For example, Maria"
          required
          requiredMessage="Enter your mother's given name."
        />
        <MiddleNameField
          name="motherMiddleName"
          description="Her mother's maiden surname. Leave blank if she doesn't have one."
          placeholder="For example, Reyes"
        />
        <SurnameField
          name="motherMaidenSurname"
          label="Maiden surname"
          description="Her surname before she married."
          placeholder="For example, Santos"
          required
          requiredMessage="Enter your mother's maiden surname."
        />
      </NameFields>
    </Fieldset>
  );
}
