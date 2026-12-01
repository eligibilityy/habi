import { Link } from "@/registry/habi/ui/link";
import { AltArrowRightLinearIcon } from "@/registry/habi/ui/icons";

export default function LinkStandalone() {
  return (
    <div className="flex flex-col items-start gap-4">
      <Link standalone size="medium" href="/docs/components/link">
        Check what to bring
        <AltArrowRightLinearIcon />
      </Link>
      <Link standalone size="small" href="/docs/components/link">
        See all requirements
        <AltArrowRightLinearIcon />
      </Link>
    </div>
  );
}
