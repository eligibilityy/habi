"use client";

import { useState, useSyncExternalStore } from "react";

import {
  Requirement,
  RequirementsChecklist,
} from "@/registry/habi/ui/requirements-checklist";

const storageKey = "passport-requirements";

// What people checked on an earlier visit, on this device only.
function useSavedValue() {
  return useSyncExternalStore(
    (onChange) => {
      window.addEventListener("storage", onChange);
      return () => window.removeEventListener("storage", onChange);
    },
    () => localStorage.getItem(storageKey),
    () => null,
  );
}

export default function RequirementsChecklistSaved() {
  const saved = useSavedValue();
  const [checked, setChecked] = useState<string[] | null>(null);
  const ready: string[] = checked ?? (saved ? JSON.parse(saved) : []);

  return (
    <RequirementsChecklist
      title="What to bring to your passport appointment"
      value={ready}
      onValueChange={(next) => {
        setChecked(next);
        localStorage.setItem(storageKey, JSON.stringify(next));
      }}
    >
      <Requirement
        value="confirmation"
        title="Appointment confirmation"
        description="The email we sent when you booked."
      />
      <Requirement
        value="birth-certificate"
        title="PSA birth certificate"
        description="An original copy on PSA security paper."
        href="#"
      />
      <Requirement
        value="id"
        title="One valid ID"
        description="Your PhilID or another government ID."
      />
    </RequirementsChecklist>
  );
}
