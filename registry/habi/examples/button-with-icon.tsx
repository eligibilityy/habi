import { Button } from "@/registry/habi/ui/button";
import {
  ArrowRightLinearIcon,
  DownloadMinimalisticLinearIcon,
} from "@/registry/habi/ui/icons";

export default function ButtonWithIcon() {
  return (
    <>
      <Button kind="tertiary">
        <DownloadMinimalisticLinearIcon />
        Download receipt
      </Button>
      <Button>
        Continue
        <ArrowRightLinearIcon />
      </Button>
    </>
  );
}
