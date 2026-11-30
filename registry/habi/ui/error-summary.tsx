"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
  type Ref,
} from "react";

import { cn } from "@/registry/habi/lib/utils";
import {
  errorSummaryBodyVariants,
  errorSummaryDescriptionVariants,
  errorSummaryHeaderVariants,
  errorSummaryItemVariants,
  errorSummaryListVariants,
  errorSummaryTitleVariants,
  errorSummaryVariants,
} from "@/registry/habi/ui/error-summary.variants";
import { StatusIcon } from "@/registry/habi/ui/status-icon";

type ErrorSummaryProps = Omit<ComponentProps<"div">, "className" | "title"> & {
  className?: string;
  /** The heading. */
  title?: ReactNode;
  /** One line of help below the title, like "Fix these to continue." */
  description?: ReactNode;
  /** Moves focus to the summary when it appears, so it's read out. */
  focusOnMount?: boolean;
  /** Added to the start of the page title while the summary shows. Pass null to leave the title alone. */
  pageTitlePrefix?: string | null;
};

function ErrorSummary({
  className,
  title = "There is a problem",
  description,
  focusOnMount = true,
  pageTitlePrefix = "Error: ",
  children,
  ref,
  ...props
}: ErrorSummaryProps) {
  const titleId = useId();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const setRefs = useCallback(
    (node: HTMLDivElement | null) => {
      rootRef.current = node;
      assignRef(ref, node);
    },
    [ref],
  );

  useEffect(() => {
    if (focusOnMount) rootRef.current?.focus();
  }, [focusOnMount]);

  // "Error: " tells screen reader users there's a problem as soon as the page
  // loads, and shows in the browser tab.
  useEffect(() => {
    if (!pageTitlePrefix) return;
    if (!document.title.startsWith(pageTitlePrefix)) {
      document.title = pageTitlePrefix + document.title;
    }
    return () => {
      if (document.title.startsWith(pageTitlePrefix)) {
        document.title = document.title.slice(pageTitlePrefix.length);
      }
    };
  }, [pageTitlePrefix]);

  return (
    <div
      ref={setRefs}
      data-slot="error-summary"
      role="alert"
      tabIndex={-1}
      aria-labelledby={titleId}
      className={cn(errorSummaryVariants(), className)}
      {...props}
    >
      <div className={errorSummaryHeaderVariants()}>
        <StatusIcon kind="error" />
        <h2 id={titleId} className={errorSummaryTitleVariants()}>
          {title}
        </h2>
      </div>
      <div className={errorSummaryBodyVariants()}>
        {description && (
          <p className={errorSummaryDescriptionVariants()}>{description}</p>
        )}
        <ul className={errorSummaryListVariants()}>{children}</ul>
      </div>
    </div>
  );
}

type ErrorSummaryItemProps = Omit<ComponentProps<"a">, "className"> & {
  className?: string;
  /** "#" and the id of the field's control, like "#given-name". */
  href: string;
};

/** A link to the field with a problem, in the same words as its error. */
function ErrorSummaryItem({
  className,
  href,
  onClick,
  ...props
}: ErrorSummaryItemProps) {
  function moveToField(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented || !href.startsWith("#")) return;
    const id = decodeURIComponent(href.slice(1));
    const control =
      document.getElementById(id) ?? document.getElementsByName(id)[0];
    if (!control) return;

    // Scroll the field's label into view as well as the field, so people
    // see what the field is for.
    event.preventDefault();
    const label =
      "labels" in control
        ? (control as HTMLInputElement).labels?.[0]
        : undefined;
    (label || control).scrollIntoView({ block: "center" });
    control.focus({ preventScroll: true });
  }

  return (
    <li data-slot="error-summary-item">
      <a
        href={href}
        onClick={moveToField}
        className={cn(errorSummaryItemVariants(), className)}
        {...props}
      />
    </li>
  );
}

function assignRef<T>(ref: Ref<T> | undefined, value: T) {
  if (typeof ref === "function") ref(value);
  else if (ref) ref.current = value;
}

export {
  ErrorSummary,
  ErrorSummaryItem,
  type ErrorSummaryItemProps,
  type ErrorSummaryProps,
};
