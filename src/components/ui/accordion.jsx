import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const Accordion = AccordionPrimitive.Root;
const AccordionItem = React.forwardRef(({ className, ...props }, ref) => <AccordionPrimitive.Item ref={ref} className={cn("border-b border-zinc-200", className)} {...props} />);
const AccordionTrigger = React.forwardRef(({ className, children, icon: Icon, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger ref={ref} className={cn("flex flex-1 items-center gap-2.5 py-3 text-left text-sm font-medium transition-all hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-900 [&[data-state=open]>svg.chev]:rotate-180", className)} {...props}>
      {Icon && <Icon className="h-4 w-4 text-zinc-500" />}
      <span className="flex-1">{children}</span>
      <ChevronDown className="chev h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200" />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
const AccordionContent = React.forwardRef(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content ref={ref} className="overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down" {...props}>
    <div className={cn("pb-4 pt-0", className)}>{children}</div>
  </AccordionPrimitive.Content>
));
export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
