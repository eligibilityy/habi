import type { ComponentProps, ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";

import { cn } from "@/registry/habi/lib/utils";
import { Link, type LinkProps } from "@/registry/habi/ui/link";
import {
  summaryListActionLabelVariants,
  summaryListActionsVariants,
  summaryListHeaderVariants,
  summaryListKeyVariants,
  summaryListListVariants,
  summaryListRowVariants,
  summaryListTitleVariants,
  summaryListValueVariants,
  summaryListVariants,
} from "@/registry/habi/ui/summary-list.variants";

type SummaryListProps = Omit<ComponentProps<"div">, "className" | "title"> &
  VariantProps<typeof summaryListVariants> & {
    className?: string;
    /** A short name for the group, like "Your details". An h2. */
    title?: ReactNode;
    /** Changes the whole group, like a "Change all" SummaryListAction. */
    action?: ReactNode;
  };

function SummaryList({
  className,
  kind,
  title,
  action,
  children,
  ...props
}: SummaryListProps) {
  return (
    <div
      data-slot="summary-list"
      className={cn(summaryListVariants({ kind }), className)}
      {...props}
    >
      {(title || action) && (
        <div className={summaryListHeaderVariants()}>
          {title && <h2 className={summaryListTitleVariants()}>{title}</h2>}
          {action}
        </div>
      )}
      <dl className={summaryListListVariants({ kind })}>{children}</dl>
    </div>
  );
}

type SummaryListRowProps = Omit<ComponentProps<"div">, "className"> & {
  className?: string;
  /** The question, kept short: "Given name". */
  term: ReactNode;
  /** A SummaryListAction that goes back to the question. */
  action?: ReactNode;
  /** The answer. It wraps onto more lines when it's long. */
  children: ReactNode;
};

/** One answer: a div with a dt for the question and dd for the answer and action. */
function SummaryListRow({
  className,
  term,
  action,
  children,
  ...props
}: SummaryListRowProps) {
  return (
    <div
      data-slot="summary-list-row"
      className={cn(summaryListRowVariants(), className)}
      {...props}
    >
      <dt className={summaryListKeyVariants()}>{term}</dt>
      <dd className={summaryListValueVariants()}>{children}</dd>
      {action && <dd className={summaryListActionsVariants()}>{action}</dd>}
    </div>
  );
}

type SummaryListActionProps = Omit<LinkProps, "standalone"> & {
  /** What it changes, for screen readers: "given name" makes "Change given name". */
  label: string;
};

/** A "Change" link that names what it changes for screen readers. */
function SummaryListAction({
  label,
  children = "Change",
  size = "medium",
  ...props
}: SummaryListActionProps) {
  return (
    <Link data-slot="summary-list-action" standalone size={size} {...props}>
      <span>
        {children}
        <span className={summaryListActionLabelVariants()}> {label}</span>
      </span>
    </Link>
  );
}

export {
  SummaryList,
  SummaryListAction,
  SummaryListRow,
  summaryListVariants,
  type SummaryListActionProps,
  type SummaryListProps,
  type SummaryListRowProps,
};
