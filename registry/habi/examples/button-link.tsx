import Link from "next/link";

import { buttonVariants } from "@/registry/habi/ui/button";
import { ArrowRightLinearIcon } from "@/registry/habi/ui/icons";

export default function ButtonLink() {
  return (
    <Link href="/docs" className={buttonVariants({ kind: "primary" })}>
      Start now
      <ArrowRightLinearIcon />
    </Link>
  );
}
