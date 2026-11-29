"use client";

import {
  useCallback,
  useId,
  useLayoutEffect,
  useReducer,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
  type Ref,
} from "react";
import { Input as BaseInput } from "@base-ui/react/input";

import { cn } from "@/registry/habi/lib/utils";
import {
  mobileNumberInputDividerVariants,
  mobileNumberInputInputVariants,
  mobileNumberInputPrefixVariants,
  mobileNumberInputVariants,
} from "@/registry/habi/ui/mobile-number-input.variants";

type MobileNumberInputProps = Omit<
  ComponentProps<typeof BaseInput>,
  "className" | "render" | "type" | "value" | "defaultValue"
> & {
  className?: string;
  /** The number, written any way people write it. It's shown as 917 123 4567. */
  value?: string;
  /** The number to start with, when you don't control `value`. */
  defaultValue?: string;
};

/**
 * Takes the digits from a number however it's written, and removes the +63
 * or 0 at the start, which the field already shows.
 */
function splitNumber(text: string) {
  const digits = text.replace(/\D/g, "");
  // A Philippine mobile number starts with 9, so a 0 or 63 before it can only
  // be the trunk prefix or the country code. Wait for the next digit to know.
  if (digits.length > 1 && digits.startsWith("0")) {
    return { digits: digits.slice(1), removed: 1 };
  }
  if (digits.length > 2 && digits.startsWith("63")) {
    return { digits: digits.slice(2), removed: 2 };
  }
  return { digits, removed: 0 };
}

// 9171234567 → 917 123 4567. Extra digits stay in the last group.
function groupDigits(digits: string) {
  return [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6)]
    .filter(Boolean)
    .join(" ");
}

/** Shows a number the way the field does: 0917-123-4567 → 917 123 4567. */
function formatMobileNumber(text: string) {
  return groupDigits(splitNumber(text).digits);
}

/**
 * Returns the number in E.164 format (+639171234567) to store or send, or
 * null if it isn't a Philippine mobile number.
 */
function parseMobileNumber(text: string) {
  const { digits } = splitNumber(text);
  return /^9\d{9}$/.test(digits) ? `+63${digits}` : null;
}

// Where the caret goes after `count` digits, so it stays put while the spaces
// between groups move.
function caretAfterDigits(text: string, count: number) {
  if (count === 0) return 0;
  let seen = 0;
  for (let index = 0; index < text.length; index++) {
    if (/\d/.test(text[index]) && ++seen === count) return index + 1;
  }
  return text.length;
}

function MobileNumberInput({
  className,
  value,
  defaultValue = "",
  onValueChange,
  autoComplete = "tel-national",
  ref,
  ...props
}: MobileNumberInputProps) {
  const prefixId = useId();
  const [ownValue, setOwnValue] = useState(() =>
    formatMobileNumber(defaultValue),
  );
  const shown = value === undefined ? ownValue : formatMobileNumber(value);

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
    const typedBefore = text.slice(0, typedCaret).replace(/\D/g, "").length;
    let { digits, removed } = splitNumber(text);
    let before = Math.max(0, typedBefore - removed);

    // Deleting the space between two groups deletes the digit next to it,
    // or the key would seem to do nothing.
    const event = details.event;
    const inputType = "inputType" in event ? String(event.inputType) : "";
    if (digits === splitNumber(shown).digits && text.length < shown.length) {
      if (inputType === "deleteContentBackward" && before > 0) {
        digits = digits.slice(0, before - 1) + digits.slice(before);
        before -= 1;
      } else if (inputType === "deleteContentForward") {
        digits = digits.slice(0, before) + digits.slice(before + 1);
      }
    }

    const next = groupDigits(digits);
    caret.current = caretAfterDigits(next, before);
    if (value === undefined) setOwnValue(next);
    rerender();
    onValueChange?.(next, details);
  }

  // Pressing +63 puts the caret in the field, as if it were part of it.
  function focusInput(event: MouseEvent<HTMLDivElement>) {
    const input = inputRef.current;
    if (!input || input.disabled || event.target === input) return;
    event.preventDefault();
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  }

  return (
    <div
      data-slot="mobile-number-input"
      className={cn(mobileNumberInputVariants(), className)}
      onMouseDown={focusInput}
    >
      <BaseInput
        ref={setRefs}
        type="tel"
        autoComplete={autoComplete}
        value={shown}
        onValueChange={handleValueChange}
        className={mobileNumberInputInputVariants()}
        // A render function gets the Field's state, so +63 looks disabled
        // whenever the field is.
        render={(inputProps, state) => {
          const labelledBy = inputProps["aria-labelledby"];
          const disabled = state.disabled ? "" : undefined;
          return (
            <>
              <span
                id={prefixId}
                data-slot="mobile-number-input-prefix"
                data-disabled={disabled}
                className={mobileNumberInputPrefixVariants()}
              >
                +63
              </span>
              <span
                aria-hidden
                data-disabled={disabled}
                className={mobileNumberInputDividerVariants()}
              />
              <input
                {...inputProps}
                // Screen readers hear the label, then +63.
                aria-labelledby={
                  labelledBy ? `${labelledBy} ${prefixId}` : undefined
                }
              />
            </>
          );
        }}
        {...props}
      />
    </div>
  );
}

function assignRef<T>(ref: Ref<T> | undefined, value: T) {
  if (typeof ref === "function") ref(value);
  else if (ref) ref.current = value;
}

export {
  MobileNumberInput,
  formatMobileNumber,
  parseMobileNumber,
  type MobileNumberInputProps,
};
