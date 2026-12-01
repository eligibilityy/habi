import { StepIndicator } from "@/registry/habi/ui/step-indicator";

export default function StepIndicatorDemo() {
  return (
    <StepIndicator
      current={3}
      steps={[
        { label: "Requirements", href: "#" },
        { label: "Your details", href: "#" },
        { label: "Appointment" },
        { label: "Payment" },
        { label: "Confirmation" },
      ]}
    />
  );
}
