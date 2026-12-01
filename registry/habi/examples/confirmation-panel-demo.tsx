import Image from "next/image";

import { Button } from "@/registry/habi/ui/button";
import {
  ConfirmationActions,
  ConfirmationDetail,
  ConfirmationDetails,
  ConfirmationPanel,
  ConfirmationQrCode,
  ConfirmationReference,
} from "@/registry/habi/ui/confirmation-panel";

export default function ConfirmationPanelDemo() {
  return (
    <ConfirmationPanel
      title="Your appointment is booked"
      description="We also sent these details to your email and phone."
    >
      <ConfirmationReference>NBI-2026-1215-0417</ConfirmationReference>
      <ConfirmationQrCode note="Show this at the clearance center. It works without internet.">
        <Image
          src="/examples/qr-placeholder.svg"
          alt="QR code for appointment NBI-2026-1215-0417"
          width={176}
          height={176}
        />
      </ConfirmationQrCode>
      <ConfirmationDetails>
        <ConfirmationDetail term="Date">
          Tuesday, 15 December 2026
        </ConfirmationDetail>
        <ConfirmationDetail term="Time">
          9:00 AM (arrive 15 minutes early)
        </ConfirmationDetail>
        <ConfirmationDetail term="Place">
          Quezon City clearance center
        </ConfirmationDetail>
        <ConfirmationDetail term="Paid">₱145.00 via GCash</ConfirmationDetail>
      </ConfirmationDetails>
      <ConfirmationActions>
        <Button kind="secondary">Download PDF</Button>
        <Button kind="tertiary">Add to calendar</Button>
      </ConfirmationActions>
    </ConfirmationPanel>
  );
}
