import { Badge } from "@/registry/habi/ui/badge";
import {
  CheckCircleBoldIcon,
  ClockCircleBoldIcon,
} from "@/registry/habi/ui/icons";

export default function BadgeWithIcon() {
  return (
    <>
      <Badge kind="success">
        <CheckCircleBoldIcon />
        Ready
      </Badge>
      <Badge kind="warning">
        <ClockCircleBoldIcon />
        Closing soon
      </Badge>
    </>
  );
}
