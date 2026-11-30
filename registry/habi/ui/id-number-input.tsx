"use client";

import {
  useCallback,
  useLayoutEffect,
  useReducer,
  useRef,
  useState,
  type Ref,
} from "react";
import type { Input as BaseInput } from "@base-ui/react/input";

import { Input, type InputProps } from "@/registry/habi/ui/input";

/** The digits in each group, as printed on the card. */
const idNumberGroups = {
  // PhilSys Card Number (PCN): 0000-0000-0000-0000
  philsys: [4, 4, 4, 4],
  // Taxpayer Identification Number: 000-000-000-000
  tin: [3, 3, 3, 3],
  // SSS number: 00-0000000-0
  sss: [2, 7, 1],
  // PhilHealth Identification Number (PIN): 00-000000000-0
  philhealth: [2, 9, 1],
  // Pag-IBIG Membership ID (MID): 0000-0000-0000
  "pag-ibig": [4, 4, 4],
} as const;

type IdType = keyof typeof idNumberGroups;

type IdNumberInputProps = Omit<
  InputProps,
  "type" | "value" | "defaultValue"
> & {
  /** Which ID the number is from. Sets how its digits are grouped. */
  idType: IdType;
  /** The number, with or without dashes and spaces. It's shown grouped. */
  value?: string;
  /** The number to start with, when you don't control `value`. */
  defaultValue?: string;
};

const digitsOf = (text: string) => text.replace(/\D/g, "");

// 1234567890123456 → 1234-5678-9012-3456. A dash follows each full group,
// even before the next digit is typed. Extra digits stay in the last group.
function groupDigits(digits: string, idType: IdType) {
  const groups = idNumberGroups[idType];
  let grouped = "";
  let start = 0;
  for (let index = 0; index < groups.length; index++) {
    const isLast = index === groups.length - 1;
    const part = isLast
      ? digits.slice(start)
      : digits.slice(start, start + groups[index]);
    grouped += part;
    start += part.length;
    if (!isLast && part.length === groups[index]) grouped += "-";
    if (start >= digits.length) break;
  }
  return grouped;
}

/** Groups a number the way the field does, for an ID type. */
function formatIdNumber(text: string, idType: IdType) {
  return groupDigits(digitsOf(text), idType);
}

/**
 * Checks only the number of digits. Returns "too-short", "too-long", or null
 * when it's the right length. Let the agency's records check the rest.
 */
function checkIdNumber(text: string, idType: IdType) {
  const length = idNumberGroups[idType].reduce((sum, size) => sum + size, 0);
  const digits = digitsOf(text).length;
  if (digits < length) return "too-short";
  if (digits > length) return "too-long";
  return null;
}

/** Returns the digits to store, without dashes, or null if the length is wrong. */
function parseIdNumber(text: string, idType: IdType) {
  return checkIdNumber(text, idType) === null ? digitsOf(text) : null;
}

// Where the caret goes after `count` digits, so it stays put while the dashes
// move. While people type, it skips the dash after a full group.
function caretAfterDigits(text: string, count: number, skipDash: boolean) {
  let caret = 0;
  let seen = 0;
  while (caret < text.length && seen < count) {
    if (/\d/.test(text[caret])) seen++;
    caret++;
  }
  if (skipDash && text[caret] === "-") caret++;
  return caret;
}

function IdNumberInput({
  idType,
  value,
  defaultValue = "",
  onValueChange,
  inputMode = "numeric",
  autoComplete = "off",
  ref,
  ...props
}: IdNumberInputProps) {
  const [ownValue, setOwnValue] = useState(() =>
    formatIdNumber(defaultValue, idType),
  );
  const shown = formatIdNumber(value ?? ownValue, idType);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const setRefs = useCallback(
    (node: HTMLInputElement | null) => {
      inputRef.current = node;
      assignRef(ref, node);
    },
    [ref],
  );

  // Put the caret back where people were typing, after the field is
  // regrouped. Rendering again, even when the text doesn't change, undoes a
  // letter people typed and puts the caret back.
  const caret = useRef<number | null>(null);
  const [, rerender] = useReducer((count: number) => count + 1, 0);
  useLayoutEffect(() => {
    const input = inputRef.current;
    if (caret.current === null || !input) return;
    if (document.activeElement === input) {
      input.setSelectionRange(caret.current, caret.current);
    }
    caret.current = null;
  });

  function handleValueChange(
    text: string,
    details: BaseInput.ChangeEventDetails,
  ) {
    const typedCaret = inputRef.current?.selectionStart ?? text.length;
    let before = digitsOf(text.slice(0, typedCaret)).length;
    let digits = digitsOf(text);

    // Deleting a dash deletes the digit next to it, or the key would seem to
    // do nothing.
    const event = details.event;
    const inputType = "inputType" in event ? String(event.inputType) : "";
    const deleting = inputType.startsWith("delete");
    if (digits === digitsOf(shown) && text.length < shown.length) {
      if (inputType === "deleteContentBackward" && before > 0) {
        digits = digits.slice(0, before - 1) + digits.slice(before);
        before -= 1;
      } else if (inputType === "deleteContentForward") {
        digits = digits.slice(0, before) + digits.slice(before + 1);
      }
    }

    const next = groupDigits(digits, idType);
    caret.current = caretAfterDigits(next, before, !deleting);
    if (value === undefined) setOwnValue(next);
    rerender();
    onValueChange?.(next, details);
  }

  return (
    <Input
      ref={setRefs}
      data-slot="id-number-input"
      type="text"
      inputMode={inputMode}
      autoComplete={autoComplete}
      spellCheck={false}
      value={shown}
      onValueChange={handleValueChange}
      {...props}
    />
  );
}

function assignRef<T>(ref: Ref<T> | undefined, value: T) {
  if (typeof ref === "function") ref(value);
  else if (ref) ref.current = value;
}

export {
  IdNumberInput,
  checkIdNumber,
  formatIdNumber,
  idNumberGroups,
  parseIdNumber,
  type IdNumberInputProps,
  type IdType,
};
