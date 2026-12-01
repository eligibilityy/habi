import { Button } from "@/registry/habi/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/registry/habi/ui/tooltip";
import {
  MagnifierLinearIcon,
  TrashBinMinimalisticBoldIcon,
} from "@/registry/habi/ui/icons";

export default function ButtonIconOnly() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button iconOnly aria-label="Search" />}>
          <MagnifierLinearIcon />
        </TooltipTrigger>
        <TooltipContent>Search</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger
          render={
            <Button iconOnly kind="danger" aria-label="Delete document" />
          }
        >
          <TrashBinMinimalisticBoldIcon />
        </TooltipTrigger>
        <TooltipContent>Delete document</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
