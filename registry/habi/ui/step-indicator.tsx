import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/registry/habi/lib/utils";
import { Link, type LinkProps } from "@/registry/habi/ui/link";
import {
  stepIndicatorCompactTextVariants,
  stepIndicatorCompactVariants,
  stepIndicatorConnectorVariants,
  stepIndicatorCountVariants,
  stepIndicatorItemVariants,
  stepIndicatorLabelVariants,
  stepIndicatorListVariants,
  stepIndicatorMarkerVariants,
  stepIndicatorNameVariants,
  stepIndicatorProgressVariants,
  stepIndicatorSegmentVariants,
  stepIndicatorStatusVariants,
  stepIndicatorStepVariants,
  stepIndicatorVariants,
} from "@/registry/habi/ui/step-indicator.variants";
import { CheckBoldIcon } from "@/registry/habi/ui/icons";

type StepIndicatorStep = {
  /** The name of the step, like "Your details". */
  label: ReactNode;
  /** Where a completed step links back to, so people can review their answers. */
  href?: string;
  /** A router link for a completed step, like `<NextLink href="/apply/details" />`. */
  render?: LinkProps["render"];
};

type StepIndicatorProps = Omit<
  ComponentProps<"div">,
  "className" | "children"
> & {
  className?: string;
  /** Every step in the application, in order. */
  steps: StepIndicatorStep[];
  /** The step people are on, counting from 1. */
  current: number;
  /** Names the list of steps for screen readers. */
  label?: string;
  /** The count on narrow screens. Defaults to "Step 3 of 5". */
  count?: ReactNode;
  /** Read after each completed step's name. */
  completedLabel?: string;
  /** Read after each step people haven't reached. */
  upcomingLabel?: string;
};

type StepState = "complete" | "current" | "upcoming";

function StepIndicator({
  className,
  steps,
  current,
  label = "Steps",
  count,
  completedLabel = "completed",
  upcomingLabel = "not started",
  ...props
}: StepIndicatorProps) {
  const stateOf = (index: number): StepState =>
    index + 1 < current
      ? "complete"
      : index + 1 === current
        ? "current"
        : "upcoming";

  return (
    <div
      data-slot="step-indicator"
      className={cn(stepIndicatorVariants(), className)}
      {...props}
    >
      <ol aria-label={label} className={stepIndicatorListVariants()}>
        {steps.map((step, index) => {
          const state = stateOf(index);
          const content = (
            <>
              <span
                aria-hidden
                className={stepIndicatorMarkerVariants({ state })}
              >
                {state === "complete" ? <CheckBoldIcon /> : index + 1}
              </span>
              <span className={stepIndicatorLabelVariants({ state })}>
                {step.label}
                {state !== "current" && (
                  <span className={stepIndicatorStatusVariants()}>
                    {` (${state === "complete" ? completedLabel : upcomingLabel})`}
                  </span>
                )}
              </span>
            </>
          );
          const linked =
            state === "complete" && (step.href !== undefined || step.render);

          return (
            <li
              key={index}
              data-slot="step-indicator-step"
              data-state={state}
              aria-current={state === "current" ? "step" : undefined}
              className={stepIndicatorItemVariants()}
            >
              {linked ? (
                <Link
                  href={step.href}
                  render={step.render}
                  standalone
                  className={stepIndicatorStepVariants({ link: true })}
                >
                  {content}
                </Link>
              ) : (
                <span className={stepIndicatorStepVariants()}>{content}</span>
              )}
              {index < steps.length - 1 && (
                <span
                  aria-hidden
                  className={stepIndicatorConnectorVariants({
                    complete: state === "complete",
                  })}
                />
              )}
            </li>
          );
        })}
      </ol>

      <div className={stepIndicatorCompactVariants()}>
        <p className={stepIndicatorCompactTextVariants()}>
          <span className={stepIndicatorCountVariants()}>
            {count ?? `Step ${current} of ${steps.length}`}
          </span>
          <span className={stepIndicatorNameVariants()}>
            {steps[current - 1]?.label}
          </span>
        </p>
        <div aria-hidden className={stepIndicatorProgressVariants()}>
          {steps.map((_, index) => (
            <span
              key={index}
              className={stepIndicatorSegmentVariants({
                reached: index < current,
              })}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export {
  StepIndicator,
  stepIndicatorVariants,
  type StepIndicatorProps,
  type StepIndicatorStep,
};
