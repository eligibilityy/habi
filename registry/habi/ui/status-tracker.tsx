import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/registry/habi/lib/utils";
import { StatusIcon } from "@/registry/habi/ui/status-icon";
import {
  statusStepConnectorVariants,
  statusStepContentVariants,
  statusStepCurrentDotVariants,
  statusStepDescriptionVariants,
  statusStepMarkerVariants,
  statusStepProblemIconVariants,
  statusStepRailVariants,
  statusStepStateLabelVariants,
  statusStepTimeVariants,
  statusStepTitleVariants,
  statusStepVariants,
  statusTrackerHeaderVariants,
  statusTrackerListVariants,
  statusTrackerReferenceVariants,
  statusTrackerTitleVariants,
  statusTrackerVariants,
} from "@/registry/habi/ui/status-tracker.variants";
import { CheckBoldIcon } from "@/registry/habi/ui/icons";

type StatusTrackerProps = Omit<
  ComponentProps<"section">,
  "className" | "title"
> & {
  className?: string;
  /** What's being tracked, like "NBI clearance". An h2. */
  title: ReactNode;
  /** The application's reference number, like "NBI-2026-1215-0417". */
  reference?: ReactNode;
  /** StatusStep items, oldest first. */
  children: ReactNode;
};

function StatusTracker({
  className,
  title,
  reference,
  children,
  ...props
}: StatusTrackerProps) {
  return (
    <section
      data-slot="status-tracker"
      className={cn(statusTrackerVariants(), className)}
      {...props}
    >
      <div className={statusTrackerHeaderVariants()}>
        <h2 className={statusTrackerTitleVariants()}>{title}</h2>
        {reference && (
          <p className={statusTrackerReferenceVariants()}>{reference}</p>
        )}
      </div>
      <ol className={statusTrackerListVariants()}>{children}</ol>
    </section>
  );
}

type StatusStepState = "done" | "current" | "upcoming" | "problem";

const stateLabels: Record<StatusStepState, string> = {
  done: "Done",
  current: "In progress",
  upcoming: "Not started",
  problem: "Needs your action",
};

type StatusStepProps = Omit<ComponentProps<"li">, "className" | "title"> & {
  className?: string;
  /** Done, current (the stage it's at now), upcoming, or problem (people must act). */
  state: StatusStepState;
  /** The stage, in plain words, like "Name check in progress". */
  title: ReactNode;
  /** When it happened or started, like "15 Dec 2026, 9:20 AM", or "Not started". */
  time?: ReactNode;
  /** What's happening and how long it usually takes. For a problem, what people must do. */
  children?: ReactNode;
  /** Read before the title, so the state isn't shown by color alone. Defaults to "Done", "In progress", "Not started" or "Needs your action". */
  stateLabel?: string;
};

/** One stage of an application. */
function StatusStep({
  className,
  state,
  title,
  time,
  children,
  stateLabel = stateLabels[state],
  ...props
}: StatusStepProps) {
  return (
    <li
      data-slot="status-step"
      data-state={state}
      aria-current={state === "current" ? "step" : undefined}
      className={cn(statusStepVariants(), className)}
      {...props}
    >
      <div aria-hidden className={statusStepRailVariants()}>
        <span className={statusStepMarkerVariants({ state })}>
          {state === "done" && <CheckBoldIcon />}
          {state === "current" && (
            <span className={statusStepCurrentDotVariants()} />
          )}
          {state === "problem" && (
            <StatusIcon
              kind="error"
              className={statusStepProblemIconVariants()}
            />
          )}
        </span>
        <span className={statusStepConnectorVariants({ state })} />
      </div>
      <div className={statusStepContentVariants()}>
        <p className={statusStepTitleVariants({ state })}>
          <span className={statusStepStateLabelVariants()}>{stateLabel}: </span>
          {title}
        </p>
        {time && <p className={statusStepTimeVariants()}>{time}</p>}
        {children && (
          <p className={statusStepDescriptionVariants({ state })}>{children}</p>
        )}
      </div>
    </li>
  );
}

export {
  StatusStep,
  StatusTracker,
  statusTrackerVariants,
  type StatusStepProps,
  type StatusStepState,
  type StatusTrackerProps,
};
