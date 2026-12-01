"use client";

import {
  Children,
  isValidElement,
  useId,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { ChevronRightIcon } from "@heroicons/react/16/solid";
import { DocumentCheckIcon } from "@heroicons/react/24/outline";

import { cn } from "@/registry/habi/lib/utils";
import { Checkbox, CheckboxGroup } from "@/registry/habi/ui/checkbox";
import { Link, type LinkProps } from "@/registry/habi/ui/link";
import {
  requirementContentVariants,
  requirementDescriptionVariants,
  requirementLinkLabelVariants,
  requirementLinkVariants,
  requirementNoteVariants,
  requirementTitleVariants,
  requirementVariants,
  requirementsChecklistCountVariants,
  requirementsChecklistHeaderVariants,
  requirementsChecklistListVariants,
  requirementsChecklistTitleVariants,
  requirementsChecklistVariants,
} from "@/registry/habi/ui/requirements-checklist.variants";

type RequirementsChecklistProps = Omit<
  ComponentProps<"section">,
  "className" | "title" | "defaultValue" | "onChange"
> & {
  className?: string;
  /** What the list is for, like "What to prepare". An h2. */
  title: ReactNode;
  /** The `value` of each requirement people have ready, when you control it. */
  value?: string[];
  /** The requirements ready at first, when the checklist controls itself. */
  defaultValue?: string[];
  /** Runs when people check or uncheck a requirement. Save the list here to keep it between visits. */
  onValueChange?: (value: string[]) => void;
  /** The count next to the title. `{ready}` and `{total}` are filled in. */
  countLabel?: string;
  /** Requirement items, in the order people will need them. */
  children: ReactNode;
};

function RequirementsChecklist({
  className,
  title,
  value: valueProp,
  defaultValue = [],
  onValueChange,
  countLabel = "{ready} of {total} ready",
  children,
  ...props
}: RequirementsChecklistProps) {
  const titleId = useId();
  const [ownValue, setOwnValue] = useState(defaultValue);
  const value = valueProp ?? ownValue;
  const total = Children.toArray(children).filter(isValidElement).length;

  return (
    <section
      data-slot="requirements-checklist"
      aria-labelledby={titleId}
      className={cn(requirementsChecklistVariants(), className)}
      {...props}
    >
      <div className={requirementsChecklistHeaderVariants()}>
        <h2 id={titleId} className={requirementsChecklistTitleVariants()}>
          {title}
        </h2>
        <p aria-live="polite" className={requirementsChecklistCountVariants()}>
          {countLabel
            .replace("{ready}", String(value.length))
            .replace("{total}", String(total))}
        </p>
      </div>
      <CheckboxGroup
        aria-labelledby={titleId}
        value={value}
        onValueChange={(next) => {
          setOwnValue(next);
          onValueChange?.(next);
        }}
        className={requirementsChecklistListVariants()}
      >
        {children}
      </CheckboxGroup>
    </section>
  );
}

type RequirementProps = Omit<ComponentProps<"label">, "className" | "title"> & {
  className?: string;
  /** Names the requirement in the checklist's value. */
  value: string;
  /** The document or condition, like "Two valid IDs". */
  title: ReactNode;
  /** What counts, in a sentence or two. */
  description?: ReactNode;
  /** When it depends on another document, like a PSA copy that has to be annotated first. */
  note?: ReactNode;
  /** Where people can get it, for documents they may not have yet. */
  href?: string;
  /** Your router's link for "Where to get it", like `<NextLink href="/psa" />`. */
  linkRender?: LinkProps["render"];
  /** The link's text. */
  linkLabel?: ReactNode;
};

/** One document or condition. Pressing anywhere on the row checks it. */
function Requirement({
  className,
  value,
  title,
  description,
  note,
  href,
  linkRender,
  linkLabel = "Where to get it",
  ...props
}: RequirementProps) {
  const id = useId();
  const describedBy =
    [description && `${id}-description`, note && `${id}-note`]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <label
      data-slot="requirement"
      className={cn(requirementVariants(), className)}
      {...props}
    >
      <Checkbox
        value={value}
        aria-labelledby={`${id}-title`}
        aria-describedby={describedBy}
      />
      <span className={requirementContentVariants()}>
        <span id={`${id}-title`} className={requirementTitleVariants()}>
          {title}
        </span>
        {description && (
          <span
            id={`${id}-description`}
            className={requirementDescriptionVariants()}
          >
            {description}
          </span>
        )}
        {note && (
          <span id={`${id}-note`} className={requirementNoteVariants()}>
            <DocumentCheckIcon aria-hidden />
            <span>{note}</span>
          </span>
        )}
        {(href !== undefined || linkRender) && (
          <Link
            standalone
            size="small"
            href={href}
            render={linkRender}
            className={requirementLinkVariants()}
          >
            <span>
              {linkLabel}
              <span className={requirementLinkLabelVariants()}>({title})</span>
            </span>
            <ChevronRightIcon aria-hidden />
          </Link>
        )}
      </span>
    </label>
  );
}

export {
  Requirement,
  RequirementsChecklist,
  requirementsChecklistVariants,
  type RequirementProps,
  type RequirementsChecklistProps,
};
