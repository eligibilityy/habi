"use client";

import { useState, type ComponentProps, type ReactNode } from "react";

import { cn } from "@/registry/habi/lib/utils";
import {
  digitalIdCardBornVariants,
  digitalIdCardButtonTextVariants,
  digitalIdCardButtonVariants,
  digitalIdCardDetailsVariants,
  digitalIdCardGivenNamesVariants,
  digitalIdCardHolderVariants,
  digitalIdCardLabelVariants,
  digitalIdCardNumberVariants,
  digitalIdCardPhotoVariants,
  digitalIdCardSampleVariants,
  digitalIdCardSurnameVariants,
  digitalIdCardTitleVariants,
  digitalIdCardTopVariants,
  digitalIdCardUpdatedVariants,
  digitalIdCardVariants,
  digitalIdCardVerifyDescriptionVariants,
  digitalIdCardVerifyTextVariants,
  digitalIdCardVerifyTitleVariants,
  digitalIdCardVerifyVariants,
} from "@/registry/habi/ui/digital-id-card.variants";
import {
  QrCodeLinearIcon,
  UserRoundedLinearIcon,
} from "@/registry/habi/ui/icons";

type DigitalIdCardSide = "front" | "qr";

type DigitalIdCardProps = Omit<
  ComponentProps<"section">,
  "className" | "title"
> & {
  className?: string;
  /** The ID's name, like "Habi Digital ID". Names the card for screen readers. */
  title: string;
  /** Shows a SAMPLE badge. Use it in designs, mockups and docs. */
  sample?: boolean;
  /** The holder's surname, like "DELA CRUZ". */
  surname: ReactNode;
  /** The holder's given names, like "Juan Santos". */
  givenNames: ReactNode;
  /** The ID number, like "0000-0000-0000-0000". */
  idNumber: ReactNode;
  /** The date of birth, like "Born 15 March 1990". */
  born?: ReactNode;
  /** The holder's photo, as an img with alt text. Defaults to an outline of a person. */
  photo?: ReactNode;
  /** The QR code, as an img or svg with alt text. It must work without a connection. */
  qrCode: ReactNode;
  /** When the QR code was made, like "Updated 23 Nov 2026". */
  updated?: ReactNode;
  /** The side shown, when you control it. */
  side?: DigitalIdCardSide;
  /** The side shown at first. */
  defaultSide?: DigitalIdCardSide;
  /** Runs when people turn the card over. */
  onSideChange?: (side: DigitalIdCardSide) => void;
  idNumberLabel?: ReactNode;
  sampleLabel?: ReactNode;
  showQrCodeLabel?: ReactNode;
  showDetailsLabel?: ReactNode;
  verifyTitle?: ReactNode;
  verifyDescription?: ReactNode;
};

/** A digital ID with two sides: the holder's details, and a QR code to verify it. */
function DigitalIdCard({
  className,
  title,
  sample = false,
  surname,
  givenNames,
  idNumber,
  born,
  photo = <UserRoundedLinearIcon aria-hidden />,
  qrCode,
  updated,
  side: sideProp,
  defaultSide = "front",
  onSideChange,
  idNumberLabel = "ID number",
  sampleLabel = "SAMPLE",
  showQrCodeLabel = "Tap to show the QR code",
  showDetailsLabel = "Show the details",
  verifyTitle = "Scan to verify",
  verifyDescription = "Works offline. Shows the name and ID number when scanned.",
  ...props
}: DigitalIdCardProps) {
  const [ownSide, setOwnSide] = useState(defaultSide);
  const side = sideProp ?? ownSide;

  const turn = () => {
    const next = side === "front" ? "qr" : "front";
    setOwnSide(next);
    onSideChange?.(next);
  };

  return (
    <section
      data-slot="digital-id-card"
      data-side={side}
      aria-label={title}
      className={cn(digitalIdCardVariants({ side }), className)}
      {...props}
    >
      <div className={digitalIdCardTopVariants()}>
        <p className={digitalIdCardTitleVariants()}>{title}</p>
        {sample && (
          <p className={digitalIdCardSampleVariants()}>{sampleLabel}</p>
        )}
      </div>

      {side === "front" ? (
        <div className={digitalIdCardHolderVariants()}>
          <div className={digitalIdCardPhotoVariants()}>{photo}</div>
          <div className={digitalIdCardDetailsVariants()}>
            <div>
              <p className={digitalIdCardSurnameVariants()}>{surname}</p>
              <p className={digitalIdCardGivenNamesVariants()}>{givenNames}</p>
            </div>
            <div>
              <p className={digitalIdCardLabelVariants()}>{idNumberLabel}</p>
              <p className={digitalIdCardNumberVariants()}>{idNumber}</p>
            </div>
            {born && <p className={digitalIdCardBornVariants()}>{born}</p>}
          </div>
        </div>
      ) : (
        <div className={digitalIdCardVerifyVariants()}>
          {qrCode}
          <div className={digitalIdCardVerifyTextVariants()}>
            <p className={digitalIdCardVerifyTitleVariants()}>{verifyTitle}</p>
            <p className={digitalIdCardVerifyDescriptionVariants()}>
              {verifyDescription}
            </p>
            {updated && (
              <p className={digitalIdCardUpdatedVariants()}>{updated}</p>
            )}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={turn}
        className={digitalIdCardButtonVariants()}
      >
        {side === "front" && <QrCodeLinearIcon aria-hidden />}
        <span className={digitalIdCardButtonTextVariants({ side })}>
          {side === "front" ? showQrCodeLabel : showDetailsLabel}
        </span>
      </button>
    </section>
  );
}

export {
  DigitalIdCard,
  digitalIdCardVariants,
  type DigitalIdCardProps,
  type DigitalIdCardSide,
};
