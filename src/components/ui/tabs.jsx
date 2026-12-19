import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

const Tabs = TabsPrimitive.Root;
const TabsList = React.forwardRef(({ className, ...props }, ref) => (
  <TabsPrimitive.List ref={ref} className={cn("inline-flex h-9 items-center gap-1 border-b border-zinc-200 w-full", className)} {...props} />
));
const TabsTrigger = React.forwardRef(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger ref={ref} className={cn("-mb-px inline-flex h-9 items-center border-b-2 border-transparent px-3 text-sm text-zinc-500 hover:text-zinc-900 focus-visible:outline-none data-[state=active]:border-brand-600 data-[state=active]:text-zinc-900", className)} {...props} />
));
const TabsContent = React.forwardRef(({ className, ...props }, ref) => <TabsPrimitive.Content ref={ref} className={cn("pt-4 focus-visible:outline-none", className)} {...props} />);
export { Tabs, TabsList, TabsTrigger, TabsContent };
