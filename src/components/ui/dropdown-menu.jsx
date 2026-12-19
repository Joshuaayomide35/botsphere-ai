import * as React from "react";
import * as D from "@radix-ui/react-dropdown-menu";
import { cn } from "@/lib/utils";

const DropdownMenu = D.Root;
const DropdownMenuTrigger = D.Trigger;
const DropdownMenuContent = React.forwardRef(({ className, sideOffset = 4, ...props }, ref) => (
  <D.Portal><D.Content ref={ref} sideOffset={sideOffset} className={cn("z-50 min-w-[10rem] overflow-hidden rounded-md border border-zinc-200 bg-white p-1 shadow-md", className)} {...props} /></D.Portal>
));
const DropdownMenuItem = React.forwardRef(({ className, destructive, ...props }, ref) => (
  <D.Item ref={ref} className={cn("relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-zinc-100 data-[disabled]:pointer-events-none data-[disabled]:opacity-50", destructive && "text-danger", className)} {...props} />
));
const DropdownMenuSeparator = React.forwardRef(({ className, ...props }, ref) => <D.Separator ref={ref} className={cn("-mx-1 my-1 h-px bg-zinc-200", className)} {...props} />);
export { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator };
