import Image from "next/image";

import { DigitalIdCard } from "@/registry/habi/ui/digital-id-card";

export default function DigitalIdCardDemo() {
  return (
    <DigitalIdCard
      title="Habi Digital ID"
      sample
      surname="DELA CRUZ"
      givenNames="Juan Santos"
      idNumber="0000-0000-0000-0000"
      born="Born 15 March 1990"
      updated="Updated 23 Nov 2026"
      qrCode={
        <Image
          src="/examples/qr-placeholder.svg"
          alt="QR code to verify Juan Santos dela Cruz's ID"
          width={140}
          height={140}
        />
      }
    />
  );
}
