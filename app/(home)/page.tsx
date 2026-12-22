import type { ReactNode } from "react";
import NextLink from "next/link";

import { Picture, PictureCard } from "@/components/site/picture-card";
import { SiteFooter } from "@/components/site/site-footer";
import { figmaUrl } from "@/lib/shared";
import DigitalIdCardDemo from "@/registry/habi/examples/digital-id-card-demo";
import IdNumberInputDemo from "@/registry/habi/examples/id-number-input-demo";
import MobileNumberInputDemo from "@/registry/habi/examples/mobile-number-input-demo";
import NameFieldsDemo from "@/registry/habi/examples/name-fields-demo";
import PaymentMethodPickerDemo from "@/registry/habi/examples/payment-method-picker-demo";
import StatusTrackerDemo from "@/registry/habi/examples/status-tracker-demo";
import { cn } from "@/registry/habi/lib/utils";
import { Badge } from "@/registry/habi/ui/badge";
import { Button, buttonVariants } from "@/registry/habi/ui/button";
import { Checkbox } from "@/registry/habi/ui/checkbox";
import { ChoiceLabel, Field } from "@/registry/habi/ui/field";
import { ArrowRightLinearIcon } from "@/registry/habi/ui/icons";
import { Link } from "@/registry/habi/ui/link";
import { Tag } from "@/registry/habi/ui/tag";

const swatches = [
  "bg-(--blue-100)",
  "bg-(--blue-80)",
  "bg-(--blue-60)",
  "bg-(--gold-30)",
  "bg-(--red-60)",
  "bg-(--neutral-100)",
];

function Section({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-6 sm:gap-7">
      <div className="flex flex-col gap-1">
        <h2
          id={id}
          className="text-2xl leading-8 font-bold tracking-[-0.015em] text-text-primary sm:text-[2rem] sm:leading-10"
        >
          {title}
        </h2>
        <p className="text-body-lg text-text-secondary">{description}</p>
      </div>
      {children}
    </section>
  );
}

/** Where one kind of reader starts. */
function StartCard({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-w-0 flex-col items-start gap-5 rounded-lg border border-border-subtle-01 p-6 sm:p-8">
      <div className="flex flex-col gap-1">
        <h3 className="text-heading-sm text-text-primary">{title}</h3>
        <p className="text-body-md text-text-secondary">{description}</p>
      </div>
      {children}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <div className="mx-auto flex w-full max-w-310 flex-col gap-14 px-5 pt-8 pb-16 sm:gap-24 sm:px-8 sm:pt-18 sm:pb-28 xl:px-5">
        <section className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6 sm:gap-8">
            <div className="flex flex-col gap-3 sm:gap-4">
              <h1 className="text-[2.375rem] leading-[1.12] font-bold tracking-[-0.02em] text-balance text-text-primary sm:text-[4rem] sm:leading-[1.08]">
                Habi Design System
              </h1>
              <p className="max-w-130 text-body-lg text-text-secondary sm:text-xl/8">
                Components, styles and guidance for building Philippine
                government services that everyone can use.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <NextLink href="/docs" className={buttonVariants()}>
                Get started
              </NextLink>
              <NextLink
                href="/docs/components"
                className={buttonVariants({ kind: "tertiary" })}
              >
                Browse components
              </NextLink>
            </div>
            <p className="text-body-sm text-text-secondary">
              Habi is unofficial and in early preview.
            </p>
          </div>

          <Picture className="rounded-lg bg-highlight-default p-6 sm:p-7">
            <div className="mx-auto flex max-w-md justify-center gap-5 sm:max-w-none">
              <div className="flex w-86 shrink-0 [zoom:0.8] flex-col gap-6 sm:[zoom:0.72] lg:[zoom:0.7]">
                <DigitalIdCardDemo />
                <div className="flex flex-col items-start gap-5 rounded-card border border-border-subtle-01 bg-layer-01 p-6">
                  <MobileNumberInputDemo />
                  <Button className="max-sm:hidden">Send code</Button>
                </div>
              </div>
              <div className="w-90 shrink-0 [zoom:0.72] max-sm:hidden lg:[zoom:0.7]">
                <StatusTrackerDemo />
              </div>
            </div>
          </Picture>
        </section>

        <Section
          id="explore"
          title="Explore Habi"
          description="Start with the part you need."
        >
          <div className="grid gap-6 max-lg:gap-0 max-lg:border-t max-lg:border-border-subtle-01 lg:grid-cols-3">
            <PictureCard
              large
              list
              title="Foundations"
              description="Color, type, spacing, icons and motion."
              href="/docs/foundations"
              pictureClassName="gap-10"
            >
              <span className="text-[5.5rem] leading-none font-bold tracking-[-0.03em] text-text-primary">
                Aa
              </span>
              <span className="grid grid-cols-3 gap-2">
                {swatches.map((color) => (
                  <span
                    key={color}
                    className={cn("size-10 rounded-md xl:size-12", color)}
                  />
                ))}
              </span>
            </PictureCard>
            <PictureCard
              large
              list
              title="Components"
              description="44 ready-made parts, each with guidance and code."
              href="/docs/components"
            >
              <span className="grid grid-cols-[auto_auto] items-center justify-items-start gap-x-5 gap-y-5">
                <Button>Continue</Button>
                <Tag>Passport</Tag>
                <Field>
                  <ChoiceLabel>
                    <Checkbox />I have a PhilID
                  </ChoiceLabel>
                </Field>
                <Badge>New</Badge>
              </span>
            </PictureCard>
            <PictureCard
              large
              list
              title="Accessibility"
              description="What Habi handles, and what’s left for you to do."
              href="/docs/accessibility"
            >
              <span className="rounded-control bg-layer-01 px-4 py-3 text-body-md text-link-primary underline underline-offset-4 shadow-overlay focus-ring">
                Skip to main content
              </span>
            </PictureCard>
          </div>
        </Section>

        <Section
          id="philippines"
          title="Made for the Philippines"
          description="Components for details that are particular to services here."
        >
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            <PictureCard
              title="Mobile number input"
              description="Has +63 already filled in."
              href="/docs/components/mobile-number-input"
            >
              <div className="w-80 [zoom:0.75]">
                <MobileNumberInputDemo />
              </div>
            </PictureCard>
            <PictureCard
              title="ID number input"
              description="Groups numbers as they’re printed on the card."
              href="/docs/components/id-number-input"
            >
              <div className="w-80 [zoom:0.75]">
                <IdNumberInputDemo />
              </div>
            </PictureCard>
            <PictureCard
              title="Name fields"
              description="Asks for middle name and suffix."
              href="/docs/components/name-fields"
              pictureClassName="items-start pt-6"
            >
              <div className="w-80 [zoom:0.75]">
                <NameFieldsDemo />
              </div>
            </PictureCard>
            <PictureCard
              title="Payment method picker"
              description="Shows every fee before people pay."
              href="/docs/components/payment-method-picker"
              pictureClassName="items-start pt-6"
            >
              <div className="w-95 [zoom:0.62]">
                <PaymentMethodPickerDemo />
              </div>
            </PictureCard>
          </div>
        </Section>

        <Section
          id="start"
          title="Start building"
          description="Pick up the same parts in code or in Figma."
        >
          <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
            <StartCard
              title="For developers"
              description="Copy components into a React project with one command. The code is yours to change."
            >
              <code className="w-full rounded-md bg-background-default p-4 text-mono-sm wrap-anywhere text-text-primary">
                npx shadcn@latest add https://habi.yiliya.studio/r/button.json
              </code>
              <Link
                standalone
                render={<NextLink href="/docs/installation" />}
                className="inline-flex items-center gap-1.5"
              >
                Read the installation guide
                <ArrowRightLinearIcon className="size-4.5" />
              </Link>
            </StartCard>
            <StartCard
              title="For designers"
              description="Design with the same components, colors and text styles in Figma."
            >
              <Link
                standalone
                href={figmaUrl}
                className="inline-flex items-center gap-1.5"
              >
                Open the Figma library
                <ArrowRightLinearIcon className="size-4.5" />
              </Link>
            </StartCard>
          </div>
        </Section>
      </div>
      <SiteFooter />
    </>
  );
}
