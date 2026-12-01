"use client";

import { useState } from "react";

import {
  AppointmentCalendar,
  AppointmentPicker,
  AppointmentTimeSlot,
  AppointmentTimes,
} from "@/registry/habi/ui/appointment-picker";
import { Field } from "@/registry/habi/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/registry/habi/ui/select";

const centers = [
  { value: "quezon-city", label: "Quezon City" },
  { value: "manila", label: "Manila" },
  { value: "cebu-city", label: "Cebu City" },
  { value: "davao-city", label: "Davao City" },
];

const times = [
  { value: "08:00", label: "8:00 AM", places: 0 },
  { value: "09:00", label: "9:00 AM", places: 12 },
  { value: "10:00", label: "10:00 AM", places: 6 },
  { value: "11:00", label: "11:00 AM", places: 15 },
  { value: "13:00", label: "1:00 PM", places: 3 },
  { value: "14:00", label: "2:00 PM", places: 0 },
  { value: "15:00", label: "3:00 PM", places: 20 },
];

const weekdays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const months = [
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

// "2026-12-15" → "Tuesday, 15 December"
function formatDay(date: string) {
  const day = new Date(`${date}T00:00:00Z`);
  return `${weekdays[day.getUTCDay()]}, ${day.getUTCDate()} ${months[day.getUTCMonth()]}`;
}

export default function AppointmentPickerDemo() {
  const [date, setDate] = useState<string | null>("2026-12-15");

  return (
    <AppointmentPicker className="max-w-95">
      <Field>
        <SelectLabel>Clearance center</SelectLabel>
        <Select items={centers} defaultValue="quezon-city">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {centers.map((center) => (
              <SelectItem key={center.value} value={center.value}>
                {center.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <AppointmentCalendar
        value={date}
        onValueChange={setDate}
        minDate="2026-12-01"
        maxDate="2027-02-28"
        closedDays={[0, 6]}
        unavailableDates={[
          "2026-12-08",
          "2026-12-24",
          "2026-12-25",
          "2026-12-30",
          "2026-12-31",
        ]}
        note="Closed on weekends and holidays (8, 24, 25, 30, 31 December)."
      />

      {date && (
        <AppointmentTimes
          key={date}
          label={`Times on ${formatDay(date)}`}
          defaultValue="09:00"
        >
          {times.map((time) => (
            <AppointmentTimeSlot
              key={time.value}
              value={time.value}
              full={time.places === 0}
              places={`${time.places} left`}
            >
              {time.label}
            </AppointmentTimeSlot>
          ))}
        </AppointmentTimes>
      )}
    </AppointmentPicker>
  );
}
