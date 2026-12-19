import * as React from "react";
import * as P from "@radix-ui/react-popover";
import { cn } from "@/lib/utils";

const Popover = P.Root;
const PopoverTrigger = P.Trigger;
// 1px border, no shadow beyond the overlay default used by menus (DESIGN.md).
const PopoverContent = React.forwardRef(({ className, align = "start", sideOffset = 6, ...props }, ref) => (
  <P.Portal>
    <P.Content ref={ref} align={align} sideOffset={sideOffset}
      className={cn("z-50 w-72 rounded-md border border-zinc-200 bg-white p-3 shadow-md outline-none", className)} {...props} />
  </P.Portal>
));
export { Popover, PopoverTrigger, PopoverContent };
