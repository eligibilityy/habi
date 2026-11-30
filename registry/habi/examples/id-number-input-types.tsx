import { Field, FieldDescription, FieldLabel } from "@/registry/habi/ui/field";
import { IdNumberInput, type IdType } from "@/registry/habi/ui/id-number-input";

const ids: { idType: IdType; label: string; hint: string; format: string }[] = [
  {
    idType: "philsys",
    label: "PhilSys Card Number (PCN)",
    hint: "The 16-digit number on the front of your PhilID.",
    format: "0000-0000-0000-0000",
  },
  {
    idType: "tin",
    label: "TIN",
    hint: "Your Taxpayer Identification Number from the BIR.",
    format: "000-000-000-000",
  },
  {
    idType: "sss",
    label: "SSS number",
    hint: "Your 10-digit SSS number.",
    format: "00-0000000-0",
  },
  {
    idType: "philhealth",
    label: "PhilHealth number (PIN)",
    hint: "Your 12-digit PhilHealth number.",
    format: "00-000000000-0",
  },
  {
    idType: "pag-ibig",
    label: "Pag-IBIG MID number",
    hint: "Your 12-digit Membership ID.",
    format: "0000-0000-0000",
  },
];

export default function IdNumberInputTypes() {
  return (
    <div className="grid w-full max-w-80 gap-6">
      {ids.map(({ idType, label, hint, format }) => (
        <Field key={idType}>
          <FieldLabel>{label}</FieldLabel>
          <IdNumberInput idType={idType} placeholder={format} />
          <FieldDescription>{hint}</FieldDescription>
        </Field>
      ))}
    </div>
  );
}
