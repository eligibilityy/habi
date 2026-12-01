import { StatusStep, StatusTracker } from "@/registry/habi/ui/status-tracker";

export default function StatusTrackerProblem() {
  return (
    <StatusTracker title="Passport renewal" reference="DFA-2026-0388-1172">
      <StatusStep
        state="done"
        title="Application received"
        time="2 Nov 2026, 2:15 PM"
      />
      <StatusStep
        state="problem"
        title="Photo needs to be retaken"
        time="5 Nov 2026, 11:03 AM"
      >
        Your photo is too dark. Book a new photo appointment by 19 November to
        keep your place.
      </StatusStep>
      <StatusStep
        state="upcoming"
        title="Passport printed"
        time="Not started"
      />
      <StatusStep
        state="upcoming"
        title="Ready for pickup"
        time="Not started"
      />
    </StatusTracker>
  );
}
