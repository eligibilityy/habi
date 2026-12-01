import { Button } from "@/registry/habi/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/habi/ui/tooltip";
import { CopyBoldIcon } from "@/registry/habi/ui/icons";

export default function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button kind="tertiary" iconOnly aria-label="Copy reference number" />
        }
      >
        <CopyBoldIcon />
      </TooltipTrigger>
      <TooltipContent>Copy reference number</TooltipContent>
    </Tooltip>
  );
}
