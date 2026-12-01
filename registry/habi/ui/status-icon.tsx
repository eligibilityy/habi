import type { ComponentProps } from "react";

import { cn } from "@/registry/habi/lib/utils";
import {
  statusIconBackingVariants,
  statusIconIconVariants,
  statusIconVariants,
} from "@/registry/habi/ui/status-icon.variants";
import {
  CheckCircleBoldIcon,
  DangerCircleBoldIcon,
  DangerTriangleBoldIcon,
  InfoCircleBoldIcon,
} from "@/registry/habi/ui/icons";

const statusIcons = {
  info: InfoCircleBoldIcon,
  success: CheckCircleBoldIcon,
  warning: DangerTriangleBoldIcon,
  error: DangerCircleBoldIcon,
};

type StatusKind = keyof typeof statusIcons;

type StatusIconProps = ComponentProps<"span"> & { kind: StatusKind };

function StatusIcon({ kind, className, ...props }: StatusIconProps) {
  const Icon = statusIcons[kind];

  return (
    <span
      data-slot="status-icon"
      aria-hidden
      className={cn(statusIconVariants(), className)}
      {...props}
    >
      <span className={statusIconBackingVariants({ kind })} />
      <Icon className={statusIconIconVariants({ kind })} />
    </span>
  );
}

export { StatusIcon, type StatusIconProps, type StatusKind };
