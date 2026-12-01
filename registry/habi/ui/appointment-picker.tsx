"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";

import { cn } from "@/registry/habi/lib/utils";
import {
  appointmentCalendarCellVariants,
  appointmentCalendarDayVariants,
  appointmentCalendarGridVariants,
  appointmentCalendarHeaderVariants,
  appointmentCalendarMonthVariants,
  appointmentCalendarNavVariants,
  appointmentCalendarNoteVariants,
  appointmentCalendarRowVariants,
  appointmentCalendarVariants,
  appointmentCalendarWeekdayVariants,
  appointmentPickerLayoutVariants,
  appointmentPickerVariants,
  appointmentTimeSlotPlacesVariants,
  appointmentTimeSlotTimeVariants,
  appointmentTimeSlotVariants,
  appointmentTimesLabelVariants,
  appointmentTimesSlotsVariants,
  appointmentTimesVariants,
} from "@/registry/habi/ui/appointment-picker.variants";
import {
  AltArrowLeftLinearIcon,
  AltArrowRightLinearIcon,
} from "@/registry/habi/ui/icons";

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const weekdayNames = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

// Dates are "YYYY-MM-DD" strings, worked out in UTC so time zones never shift a day.
const pad = (n: number) => String(n).padStart(2, "0");
const toDate = (key: string) => new Date(`${key}T00:00:00Z`);
const toKey = (date: Date) =>
  `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;
const addDays = (key: string, days: number) => {
  const date = toDate(key);
  date.setUTCDate(date.getUTCDate() + days);
  return toKey(date);
};
const addMonths = (key: string, months: number) => {
  const date = toDate(key);
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + months);
  const last = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0),
  ).getUTCDate();
  date.setUTCDate(Math.min(day, last));
  return toKey(date);
};
const monthOf = (key: string) => key.slice(0, 7);

/** The office, date and time, in a card. Put a Select for the office first, then the calendar and the times. */
function AppointmentPicker({
  className,
  children,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      data-slot="appointment-picker"
      className={cn(appointmentPickerVariants(), className)}
      {...props}
    >
      <div className={appointmentPickerLayoutVariants()}>{children}</div>
    </div>
  );
}

type AppointmentCalendarProps = Omit<
  ComponentProps<"div">,
  "className" | "defaultValue" | "onChange"
> & {
  className?: string;
  /** The chosen date, "YYYY-MM-DD", when you control it. */
  value?: string | null;
  /** The date chosen at first, when the calendar controls itself. */
  defaultValue?: string | null;
  /** Runs when people choose a date. */
  onValueChange?: (date: string) => void;
  /** The month shown at first, "YYYY-MM". Defaults to the chosen date's month, or the first bookable month. */
  defaultMonth?: string;
  /** The first date people can book, "YYYY-MM-DD". Earlier dates are closed, and people can't go to earlier months. */
  minDate?: string;
  /** The last date people can book. */
  maxDate?: string;
  /** Days of the week the office is closed, 0 for Sunday to 6 for Saturday. */
  closedDays?: number[];
  /** Other dates people can't book, like holidays and fully booked days. */
  unavailableDates?: string[];
  /** Sends the chosen date with a form. */
  name?: string;
  /** Says why dates are closed, like "Closed on weekends and holidays." */
  note?: ReactNode;
  previousMonthLabel?: string;
  nextMonthLabel?: string;
};

function AppointmentCalendar({
  className,
  value: valueProp,
  defaultValue = null,
  onValueChange,
  defaultMonth,
  minDate,
  maxDate,
  closedDays = [],
  unavailableDates = [],
  name,
  note,
  previousMonthLabel = "Previous month",
  nextMonthLabel = "Next month",
  ...props
}: AppointmentCalendarProps) {
  const id = useId();
  const [ownValue, setOwnValue] = useState(defaultValue);
  const value = valueProp === undefined ? ownValue : valueProp;
  const [month, setMonth] = useState(
    () => defaultMonth ?? monthOf(value ?? minDate ?? toKey(new Date())),
  );
  const [focusDate, setFocusDate] = useState<string | null>(null);
  const moved = useRef(false);
  const gridRef = useRef<HTMLDivElement>(null);

  const isClosed = (key: string) =>
    closedDays.includes(toDate(key).getUTCDay()) ||
    unavailableDates.includes(key) ||
    (minDate !== undefined && key < minDate) ||
    (maxDate !== undefined && key > maxDate);

  const first = `${month}-01`;
  const daysInMonth = new Date(
    Date.UTC(Number(month.slice(0, 4)), Number(month.slice(5, 7)), 0),
  ).getUTCDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => addDays(first, i));
  const open = days.filter((key) => !isClosed(key));

  // One date takes Tab: the focused one, else the chosen one, else the first open one.
  const tabbable =
    (focusDate && monthOf(focusDate) === month && focusDate) ||
    (value && monthOf(value) === month && !isClosed(value) && value) ||
    open[0];

  // After an arrow key moves to another date, move focus there too.
  useEffect(() => {
    if (!moved.current || !focusDate) return;
    moved.current = false;
    gridRef.current
      ?.querySelector<HTMLButtonElement>(`[data-date="${focusDate}"]`)
      ?.focus();
  }, [focusDate, month]);

  const canGoBack = !minDate || month > monthOf(minDate);
  const canGoForward = !maxDate || month < monthOf(maxDate);

  const choose = (key: string) => {
    setOwnValue(key);
    setFocusDate(key);
    onValueChange?.(key);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, key: string) => {
    const weekday = toDate(key).getUTCDay();
    const steps: Record<string, [number, "day" | "month"]> = {
      ArrowLeft: [-1, "day"],
      ArrowRight: [1, "day"],
      ArrowUp: [-7, "day"],
      ArrowDown: [7, "day"],
      Home: [-weekday, "day"],
      End: [6 - weekday, "day"],
      PageUp: [-1, "month"],
      PageDown: [1, "month"],
    };
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();

    const [amount, unit] = step;
    let next = unit === "month" ? addMonths(key, amount) : addDays(key, amount);
    // Skip closed dates for up to a year: on the same way for arrows and
    // pages, and back toward the start for Home and End, to stay in the week.
    const edge = event.key === "Home" || event.key === "End";
    const direction = (edge ? -1 : 1) * (Math.sign(amount) || 1);
    const skip = Math.abs(amount) === 7 ? 7 : 1;
    for (let tries = 0; isClosed(next) && tries < 366; tries++) {
      next = addDays(next, direction * skip);
    }
    if (isClosed(next)) return;

    moved.current = true;
    setFocusDate(next);
    setMonth(monthOf(next));
  };

  const weeks: (string | null)[][] = [];
  let week: (string | null)[] = Array(toDate(first).getUTCDay()).fill(null);
  for (const key of days) {
    week.push(key);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length) weeks.push([...week, ...Array(7 - week.length).fill(null)]);

  const [year, monthNumber] = month.split("-").map(Number);
  const monthLabel = `${monthNames[monthNumber - 1]} ${year}`;

  return (
    <div
      data-slot="appointment-calendar"
      className={cn(appointmentCalendarVariants(), className)}
      {...props}
    >
      <div className={appointmentCalendarHeaderVariants()}>
        <p
          id={`${id}-month`}
          aria-live="polite"
          className={appointmentCalendarMonthVariants()}
        >
          {monthLabel}
        </p>
        <button
          type="button"
          aria-label={previousMonthLabel}
          disabled={!canGoBack}
          onClick={() => setMonth(monthOf(addMonths(first, -1)))}
          className={appointmentCalendarNavVariants()}
        >
          <AltArrowLeftLinearIcon aria-hidden />
        </button>
        <button
          type="button"
          aria-label={nextMonthLabel}
          disabled={!canGoForward}
          onClick={() => setMonth(monthOf(addMonths(first, 1)))}
          className={appointmentCalendarNavVariants()}
        >
          <AltArrowRightLinearIcon aria-hidden />
        </button>
      </div>

      <div
        ref={gridRef}
        role="grid"
        aria-labelledby={`${id}-month`}
        aria-describedby={note ? `${id}-note` : undefined}
        className={appointmentCalendarGridVariants()}
      >
        <div role="row" className={appointmentCalendarRowVariants()}>
          {weekdayNames.map((weekday) => (
            <div
              key={weekday}
              role="columnheader"
              aria-label={weekday}
              className={appointmentCalendarWeekdayVariants()}
            >
              <span aria-hidden>{weekday[0]}</span>
            </div>
          ))}
        </div>
        {weeks.map((dates, index) => (
          <div
            key={index}
            role="row"
            className={appointmentCalendarRowVariants()}
          >
            {dates.map((key, column) => {
              if (!key) {
                return (
                  <div
                    key={column}
                    role="gridcell"
                    className={appointmentCalendarCellVariants()}
                  />
                );
              }
              const date = toDate(key);
              const selected = key === value;
              return (
                <div
                  key={key}
                  role="gridcell"
                  aria-selected={selected}
                  className={appointmentCalendarCellVariants()}
                >
                  <button
                    type="button"
                    data-date={key}
                    data-selected={selected || undefined}
                    disabled={isClosed(key)}
                    tabIndex={key === tabbable ? 0 : -1}
                    aria-label={`${weekdayNames[date.getUTCDay()]}, ${date.getUTCDate()} ${monthNames[date.getUTCMonth()]} ${date.getUTCFullYear()}`}
                    onClick={() => choose(key)}
                    onKeyDown={(event) => onKeyDown(event, key)}
                    onFocus={() => setFocusDate(key)}
                    className={appointmentCalendarDayVariants()}
                  >
                    {date.getUTCDate()}
                  </button>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {note && (
        <p id={`${id}-note`} className={appointmentCalendarNoteVariants()}>
          {note}
        </p>
      )}
      {name && <input type="hidden" name={name} value={value ?? ""} />}
    </div>
  );
}

type AppointmentTimesProps = Omit<
  ComponentProps<typeof RadioGroupPrimitive>,
  "className"
> & {
  className?: string;
  /** Says which day the times are for, like "Times on Tuesday, 15 December". */
  label: ReactNode;
};

function AppointmentTimes({
  className,
  label,
  children,
  ...props
}: AppointmentTimesProps) {
  const id = useId();
  return (
    <div
      data-slot="appointment-times"
      className={cn(appointmentTimesVariants(), className)}
    >
      <p id={id} className={appointmentTimesLabelVariants()}>
        {label}
      </p>
      <RadioGroupPrimitive
        aria-labelledby={id}
        className={appointmentTimesSlotsVariants()}
        {...props}
      >
        {children}
      </RadioGroupPrimitive>
    </div>
  );
}

type AppointmentTimeSlotProps = Omit<
  ComponentProps<typeof RadioPrimitive.Root>,
  "className" | "children"
> & {
  className?: string;
  /** The time, like "9:00 AM". */
  children: ReactNode;
  /** How many places are left, like "12 left", so people can choose a quieter time. */
  places?: ReactNode;
  /** Fully booked. People can see the time but can't choose it. */
  full?: boolean;
  /** Shown instead of places when the time is full. */
  fullLabel?: ReactNode;
};

function AppointmentTimeSlot({
  className,
  children,
  places,
  full = false,
  fullLabel = "Full",
  disabled,
  ...props
}: AppointmentTimeSlotProps) {
  return (
    <RadioPrimitive.Root
      data-slot="appointment-time-slot"
      disabled={full || disabled}
      className={cn(appointmentTimeSlotVariants(), className)}
      {...props}
    >
      <span className={appointmentTimeSlotTimeVariants()}>{children}</span>
      {(full || places) && (
        <span className={appointmentTimeSlotPlacesVariants()}>
          {full ? fullLabel : places}
        </span>
      )}
    </RadioPrimitive.Root>
  );
}

export {
  AppointmentCalendar,
  AppointmentPicker,
  AppointmentTimeSlot,
  AppointmentTimes,
  appointmentPickerVariants,
  type AppointmentCalendarProps,
  type AppointmentTimeSlotProps,
  type AppointmentTimesProps,
};
