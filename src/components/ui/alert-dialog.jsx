import * as React from "react";
import * as A from "@radix-ui/react-alert-dialog";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./button";

const AlertDialog = A.Root;
const AlertDialogContent = React.forwardRef(({ className, ...props }, ref) => (
  <A.Portal>
    <A.Overlay className="fixed inset-0 z-50 bg-black/20" />
    <A.Content ref={ref} className={cn("fixed left-1/2 top-1/2 z-50 grid w-full max-w-md -translate-x-1/2 -translate-y-1/2 gap-3 rounded-md border border-zinc-200 bg-white p-5 shadow-lg", className)} {...props} />
  </A.Portal>
));
const AlertDialogTitle = React.forwardRef(({ className, ...props }, ref) => <A.Title ref={ref} className={cn("text-base font-semibold", className)} {...props} />);
const AlertDialogDescription = React.forwardRef(({ className, ...props }, ref) => <A.Description ref={ref} className={cn("text-sm text-zinc-600", className)} {...props} />);
const AlertDialogFooter = ({ className, ...props }) => <div className={cn("mt-2 flex justify-end gap-2", className)} {...props} />;
const AlertDialogAction = React.forwardRef(({ className, destructive, ...props }, ref) => <A.Action ref={ref} className={cn(buttonVariants({ variant: destructive ? "destructive" : "default" }), className)} {...props} />);
const AlertDialogCancel = React.forwardRef(({ className, ...props }, ref) => <A.Cancel ref={ref} className={cn(buttonVariants({ variant: "outline" }), className)} {...props} />);
export { AlertDialog, AlertDialogContent, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogAction, AlertDialogCancel };
