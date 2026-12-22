import type { ReactNode } from "react";

import AccordionDemo from "@/registry/habi/examples/accordion-demo";
import AppointmentPickerDemo from "@/registry/habi/examples/appointment-picker-demo";
import BackLinkDemo from "@/registry/habi/examples/back-link-demo";
import BreadcrumbDemo from "@/registry/habi/examples/breadcrumb-demo";
import CardDemo from "@/registry/habi/examples/card-demo";
import CheckboxDemo from "@/registry/habi/examples/checkbox-demo";
import ConfirmationPanelDemo from "@/registry/habi/examples/confirmation-panel-demo";
import CookieBannerDemo from "@/registry/habi/examples/cookie-banner-demo";
import DateInputDemo from "@/registry/habi/examples/date-input-demo";
import DetailsDemo from "@/registry/habi/examples/details-demo";
import DigitalIdCardDemo from "@/registry/habi/examples/digital-id-card-demo";
import ErrorSummaryDemo from "@/registry/habi/examples/error-summary-demo";
import FieldDemo from "@/registry/habi/examples/field-demo";
import FileInputDemo from "@/registry/habi/examples/file-input-demo";
import IdNumberInputDemo from "@/registry/habi/examples/id-number-input-demo";
import InsetTextDemo from "@/registry/habi/examples/inset-text-demo";
import MobileNumberInputDemo from "@/registry/habi/examples/mobile-number-input-demo";
import NameFieldsDemo from "@/registry/habi/examples/name-fields-demo";
import NotificationDemo from "@/registry/habi/examples/notification-demo";
import OfficialBannerDemo from "@/registry/habi/examples/official-banner-demo";
import OtpInputDemo from "@/registry/habi/examples/otp-input-demo";
import PasswordInputDemo from "@/registry/habi/examples/password-input-demo";
import PaymentMethodPickerDemo from "@/registry/habi/examples/payment-method-picker-demo";
import PhaseBannerDemo from "@/registry/habi/examples/phase-banner-demo";
import PrivacyConsentDemo from "@/registry/habi/examples/privacy-consent-demo";
import RadioGroupDemo from "@/registry/habi/examples/radio-group-demo";
import RequirementsChecklistDemo from "@/registry/habi/examples/requirements-checklist-demo";
import SearchDemo from "@/registry/habi/examples/search-demo";
import SelectDemo from "@/registry/habi/examples/select-demo";
import StatusTrackerDemo from "@/registry/habi/examples/status-tracker-demo";
import StepIndicatorDemo from "@/registry/habi/examples/step-indicator-demo";
import SummaryListDemo from "@/registry/habi/examples/summary-list-demo";
import TextInputDemo from "@/registry/habi/examples/text-input-demo";
import TextareaDemo from "@/registry/habi/examples/textarea-demo";
import WarningTextDemo from "@/registry/habi/examples/warning-text-demo";
import { cn } from "@/registry/habi/lib/utils";
import { Badge } from "@/registry/habi/ui/badge";
import { Button } from "@/registry/habi/ui/button";
import {
  BankBoldIcon,
  ClockCircleBoldIcon,
  CopyLinearIcon,
  DocumentTextLinearIcon,
  MagnifierLinearIcon,
  QrCodeLinearIcon,
  Smartphone2BoldIcon,
  UserRoundedLinearIcon,
} from "@/registry/habi/ui/icons";
import { Link } from "@/registry/habi/ui/link";
import { Spinner } from "@/registry/habi/ui/spinner";
import { StatusIcon } from "@/registry/habi/ui/status-icon";
import { Tag } from "@/registry/habi/ui/tag";

type PagePicture = {
  content: ReactNode;
  /** Classes for the box around it. */
  className?: string;
};

/** A real example, drawn at a set width and then made smaller. */
function Scaled({
  width,
  zoom,
  children,
}: {
  width: number;
  zoom: number;
  children: ReactNode;
}) {
  return (
    <div className="shrink-0" style={{ width, zoom }}>
      {children}
    </div>
  );
}

/** Small enough to show whole, in the middle. */
const whole = (example: ReactNode, width = 340, zoom = 0.75): PagePicture => ({
  content: (
    <Scaled width={width} zoom={zoom}>
      {example}
    </Scaled>
  ),
});

/** Taller than the box, so it shows the top and runs off the bottom. */
const top = (example: ReactNode, width = 380, zoom = 0.62): PagePicture => ({
  ...whole(example, width, zoom),
  className: "items-start pt-7",
});

const swatches = [
  "bg-(--blue-100)",
  "bg-(--blue-80)",
  "bg-(--blue-60)",
  "bg-(--blue-40)",
  "bg-(--blue-20)",
  "bg-(--red-60)",
  "bg-(--gold-30)",
  "bg-(--green-60)",
  "bg-(--violet-60)",
  "bg-(--neutral-60)",
];

/** The picture on each page's card, by the last part of the page's address. */
export const pagePictures: Record<string, PagePicture> = {
  // Foundations
  color: {
    content: (
      <span className="grid grid-cols-5 gap-2.5">
        {swatches.map((color) => (
          <span key={color} className={cn("size-10 rounded-md", color)} />
        ))}
      </span>
    ),
  },
  typography: {
    content: (
      <span className="text-[5.5rem] leading-none font-bold tracking-[-0.03em] text-text-primary">
        Aa
      </span>
    ),
  },
  spacing: {
    className: "gap-6",
    content: [8, 16, 24, 32, 48].map((size) => (
      <span
        key={size}
        className="rounded-[2px] bg-(--blue-40)"
        style={{ width: size, height: size }}
      />
    )),
  },
  radius: {
    className: "gap-2.5",
    content: ["rounded-sm", "rounded-md", "rounded-lg", "rounded-xl"].map(
      (radius) => (
        <span
          key={radius}
          className={cn(
            "size-13 border-2 border-(--blue-80) bg-layer-01",
            radius,
          )}
        />
      ),
    ),
  },
  "elevation-focus": {
    className: "gap-9",
    content: (
      <>
        <span className="h-18 w-26 rounded-md bg-layer-01 shadow-overlay" />
        <Button className="focus-ring">Button</Button>
      </>
    ),
  },
  motion: {
    className: "gap-3",
    content: [0.1, 0.2, 0.4, 0.65, 1].map((opacity) => (
      <span
        key={opacity}
        className="size-10 rounded-full bg-(--blue-80)"
        style={{ opacity }}
      />
    )),
  },
  icons: {
    content: (
      <span className="grid grid-cols-4 gap-x-8 gap-y-6 text-icon-primary [&_svg]:size-7">
        <MagnifierLinearIcon />
        <UserRoundedLinearIcon />
        <DocumentTextLinearIcon />
        <CopyLinearIcon />
        <QrCodeLinearIcon />
        <Smartphone2BoldIcon />
        <BankBoldIcon />
        <ClockCircleBoldIcon />
      </span>
    ),
  },

  // Made for the Philippines
  "appointment-picker": top(<AppointmentPickerDemo />),
  "digital-id-card": whole(<DigitalIdCardDemo />, 344, 0.62),
  "id-number-input": whole(<IdNumberInputDemo />),
  "mobile-number-input": whole(<MobileNumberInputDemo />),
  "name-fields": top(<NameFieldsDemo />, 320, 0.75),
  "official-banner": {
    content: (
      <div className="min-w-0 flex-1 [zoom:0.75]">
        <OfficialBannerDemo />
      </div>
    ),
  },
  "payment-method-picker": top(<PaymentMethodPickerDemo />),
  "privacy-consent": top(<PrivacyConsentDemo />, 400),
  "requirements-checklist": top(<RequirementsChecklistDemo />, 400),

  // Form fields
  checkbox: { content: <CheckboxDemo /> },
  "date-input": whole(<DateInputDemo />),
  field: whole(<FieldDemo />),
  "file-input": top(<FileInputDemo />),
  "otp-input": whole(<OtpInputDemo />),
  "password-input": whole(<PasswordInputDemo />),
  "radio-group": whole(<RadioGroupDemo />, 320),
  search: whole(<SearchDemo />),
  select: whole(<SelectDemo />),
  "text-input": whole(<TextInputDemo />),
  textarea: top(<TextareaDemo />, 360, 0.7),

  // Messages and status
  badge: { content: <Badge>New</Badge> },
  "confirmation-panel": top(<ConfirmationPanelDemo />),
  // Wider than its box, so it runs off the side.
  "cookie-banner": {
    ...whole(<CookieBannerDemo />, 640, 0.7),
    className: "items-start justify-start ps-7 pt-7",
  },
  "error-summary": whole(<ErrorSummaryDemo />),
  notification: whole(<NotificationDemo />, 360, 0.7),
  "phase-banner": whole(<PhaseBannerDemo />, 360, 0.7),
  spinner: { content: <Spinner size="large" /> },
  "status-icon": {
    content: (
      <span className="[zoom:1.8]">
        <StatusIcon kind="success" />
      </span>
    ),
  },
  "status-tracker": top(<StatusTrackerDemo />, 360),
  "warning-text": whole(<WarningTextDemo />),

  // Actions
  button: { content: <Button>Button</Button> },
  link: {
    content: (
      <Link standalone href="#">
        See the requirements
      </Link>
    ),
  },
  // Drawn here, because a real modal opens over the whole page.
  modal: whole(
    <div className="flex flex-col gap-4 rounded-card bg-layer-01 p-5 shadow-modal">
      <p className="text-heading-sm text-text-primary">
        Cancel this appointment?
      </p>
      <p className="text-body-md text-text-secondary">
        You can book a new one anytime.
      </p>
      <div className="flex justify-end gap-3">
        <Button kind="secondary">Keep</Button>
        <Button kind="danger">Cancel appointment</Button>
      </div>
    </div>,
    360,
    0.7,
  ),
  tag: { content: <Tag>Passport</Tag> },

  // Navigation
  "back-link": { content: <BackLinkDemo /> },
  breadcrumb: { content: <BreadcrumbDemo /> },
  // Drawn here, because a real skip link is hidden until it has focus.
  "skip-link": {
    content: (
      <span className="rounded-control bg-layer-01 px-4 py-3 text-body-md text-link-primary underline underline-offset-4 shadow-overlay focus-ring">
        Skip to main content
      </span>
    ),
  },
  "step-indicator": whole(<StepIndicatorDemo />),

  // Content
  accordion: whole(<AccordionDemo />),
  card: top(<CardDemo />, 360, 0.65),
  details: whole(<DetailsDemo />, 300, 0.85),
  "inset-text": whole(<InsetTextDemo />),
  "summary-list": top(<SummaryListDemo />, 420),
  // Drawn here, because a real tooltip opens over the whole page.
  tooltip: {
    content: (
      <span className="relative rounded-overlay bg-background-inverse px-3 py-2 text-body-sm text-text-inverse shadow-overlay">
        Copy reference number
        <span className="absolute -bottom-1 left-1/2 size-2.5 -translate-x-1/2 rotate-45 bg-background-inverse" />
      </span>
    ),
  },
};
