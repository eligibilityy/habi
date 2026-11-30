import { Button } from "@/registry/habi/ui/button";
import {
  SummaryList,
  SummaryListAction,
  SummaryListRow,
} from "@/registry/habi/ui/summary-list";

export default function SummaryListCards() {
  return (
    <div className="flex w-full flex-col gap-6">
      <SummaryList
        kind="card"
        title="Your details"
        action={
          <SummaryListAction href="#" label="your details">
            Change all
          </SummaryListAction>
        }
      >
        <SummaryListRow term="Name">Juan Santos dela Cruz</SummaryListRow>
        <SummaryListRow term="Date of birth">15 March 1990</SummaryListRow>
        <SummaryListRow term="Mobile number">+63 917 123 4567</SummaryListRow>
      </SummaryList>
      <SummaryList kind="card" title="Appointment">
        <SummaryListRow
          term="Date and time"
          action={<SummaryListAction href="#" label="date and time" />}
        >
          Tuesday, 15 December 2026, 9:00 AM
        </SummaryListRow>
        <SummaryListRow
          term="Place"
          action={<SummaryListAction href="#" label="place" />}
        >
          NBI Quezon City clearance center
          <br />
          EDSA corner Kamuning Road, Quezon City
        </SummaryListRow>
      </SummaryList>
      <Button className="self-start">Continue to payment</Button>
    </div>
  );
}
