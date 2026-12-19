import { cn } from "@/lib/utils";

// Status pill: a dot plus a label, never colour alone.
const PILL = {
  green: "bg-green-50 text-green-800 border-green-200",
  red: "bg-red-50 text-red-800 border-red-200",
  amber: "bg-amber-50 text-amber-800 border-amber-200",
  blue: "bg-sky-50 text-sky-800 border-sky-200",
  neutral: "bg-zinc-50 text-zinc-700 border-zinc-200",
};
const DOT = { green: "bg-success", red: "bg-danger", amber: "bg-warning", blue: "bg-sky-500", neutral: "bg-zinc-400" };

export function Status({ tone = "neutral", children, className }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-medium", PILL[tone], className)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", DOT[tone])} />
      {children}
    </span>
  );
}

export function Tag({ children, className }) {
  return <span className={cn("inline-flex items-center gap-1 whitespace-nowrap rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-zinc-700", className)}>{children}</span>;
}

export function Dot({ tone = "neutral", children }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <span className={cn("h-1.5 w-1.5 rounded-full", DOT[tone])} />
      {children}
    </span>
  );
}
