import * as React from "react";
import { cn } from "@/lib/utils";

const Table = React.forwardRef(({ className, ...props }, ref) => (
  <div className="relative w-full overflow-auto rounded-md border border-zinc-200">
    <table ref={ref} className={cn("w-full caption-bottom text-sm", className)} {...props} />
  </div>
));
const TableHeader = React.forwardRef(({ className, ...props }, ref) => <thead ref={ref} className={cn("bg-zinc-50 [&_tr]:border-b", className)} {...props} />);
const TableBody = React.forwardRef(({ className, ...props }, ref) => <tbody ref={ref} className={cn("[&_tr:last-child]:border-0", className)} {...props} />);
const TableRow = React.forwardRef(({ className, ...props }, ref) => (
  <tr ref={ref} className={cn("border-b border-zinc-200 transition-colors hover:bg-zinc-50 data-[state=selected]:bg-zinc-100", className)} {...props} />
));
const TableHead = React.forwardRef(({ className, ...props }, ref) => (
  <th ref={ref} className={cn("h-9 px-3 text-left align-middle text-xs font-normal text-zinc-500 whitespace-nowrap", className)} {...props} />
));
const TableCell = React.forwardRef(({ className, ...props }, ref) => <td ref={ref} className={cn("px-3 py-2 align-middle", className)} {...props} />);
export { Table, TableHeader, TableBody, TableRow, TableHead, TableCell };
