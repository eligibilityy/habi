import {
  GivenNameField,
  MiddleNameField,
  NameFields,
  SuffixField,
  SurnameField,
} from "@/registry/habi/ui/name-fields";

export default function NameFieldsDemo() {
  return (
    <NameFields className="max-w-80">
      <GivenNameField required />
      <MiddleNameField />
      <SurnameField required />
      <SuffixField />
    </NameFields>
  );
}
