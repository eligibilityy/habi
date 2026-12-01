import { Button } from "@/registry/habi/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/registry/habi/ui/tooltip";
import {
  DownloadMinimalisticLinearIcon,
  PrinterMinimalisticBoldIcon,
  ShareBoldIcon,
} from "@/registry/habi/ui/icons";

const actions = [
  { label: "Download receipt", Icon: DownloadMinimalisticLinearIcon },
  { label: "Print receipt", Icon: PrinterMinimalisticBoldIcon },
  { label: "Share receipt", Icon: ShareBoldIcon },
];

export default function TooltipGroup() {
  return (
    <TooltipProvider>
      <div className="flex gap-2">
        {actions.map(({ label, Icon }) => (
          <Tooltip key={label}>
            <TooltipTrigger
              render={<Button kind="subtle" iconOnly aria-label={label} />}
            >
              <Icon />
            </TooltipTrigger>
            <TooltipContent side="bottom">{label}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
