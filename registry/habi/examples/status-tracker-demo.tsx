import { StatusStep, StatusTracker } from "@/registry/habi/ui/status-tracker";

export default function StatusTrackerDemo() {
  return (
    <StatusTracker title="NBI clearance" reference="NBI-2026-1215-0417">
      <StatusStep
        state="done"
        title="Appointment booked"
        time="23 Nov 2026, 10:42 AM"
      />
      <StatusStep
        state="done"
        title="Photo and fingerprints taken"
        time="15 Dec 2026, 9:20 AM"
      />
      <StatusStep
        state="current"
        title="Name check in progress"
        time="Started 15 Dec 2026"
      >
        Your name matched other records, so we are checking it by hand. This
        takes up to 10 working days.
      </StatusStep>
      <StatusStep state="upcoming" title="Ready for release" time="Not started">
        We’ll text you when you can print it or pick it up.
      </StatusStep>
      <StatusStep state="upcoming" title="Released" time="Not started" />
    </StatusTracker>
  );
}
