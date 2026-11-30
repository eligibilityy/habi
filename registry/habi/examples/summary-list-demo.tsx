import {
  SummaryList,
  SummaryListAction,
  SummaryListRow,
} from "@/registry/habi/ui/summary-list";

export default function SummaryListDemo() {
  return (
    <SummaryList title="Your details">
      <SummaryListRow
        term="Given name"
        action={<SummaryListAction href="#" label="given name" />}
      >
        Juan
      </SummaryListRow>
      <SummaryListRow
        term="Surname"
        action={<SummaryListAction href="#" label="surname" />}
      >
        dela Cruz
      </SummaryListRow>
      <SummaryListRow
        term="Date of birth"
        action={<SummaryListAction href="#" label="date of birth" />}
      >
        15 March 1990
      </SummaryListRow>
      <SummaryListRow
        term="Mobile number"
        action={<SummaryListAction href="#" label="mobile number" />}
      >
        +63 917 123 4567
      </SummaryListRow>
      <SummaryListRow
        term="Appointment"
        action={<SummaryListAction href="#" label="appointment" />}
      >
        Tuesday, 15 December 2026, 9:00 AM
        <br />
        NBI Quezon City clearance center
      </SummaryListRow>
    </SummaryList>
  );
}
