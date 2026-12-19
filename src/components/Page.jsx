import { cn } from "@/lib/utils";

export function PageHeader({ title, description, actions, icon: Icon }) {
  return (
    <div className="flex flex-col gap-3 border-b border-zinc-200 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h1 className="flex items-center gap-2 text-xl font-semibold">{Icon && <Icon className="h-5 w-5 text-zinc-500" />}{title}</h1>
        {description && <p className="mt-0.5 text-sm text-zinc-500">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function PageBody({ className, children }) {
  return <div className={cn("px-6 py-5", className)}>{children}</div>;
}

export function Panel({ title, action, className, children }) {
  return (
    <section className={cn("rounded-md border border-zinc-200", className)}>
      {title && (
        <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-2.5">
          <h2 className="text-sm font-medium">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function Stat({ label, value, hint }) {
  return (
    <div className="px-4 py-3">
      <div className="text-xs text-zinc-500">{label}</div>
      <div className="mt-1 text-xl font-semibold tabular-nums">{value}</div>
      {hint && <div className="mt-0.5 text-xs text-zinc-500">{hint}</div>}
    </div>
  );
}

export function Field({ label, hint, children, className }) {
  return (
    <label className={cn("block space-y-1.5", className)}>
      <span className="text-sm font-medium text-zinc-900">{label}</span>
      {children}
      {hint && <span className="block text-xs text-zinc-500">{hint}</span>}
    </label>
  );
}

export function Empty({ children, action }) {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-12 text-center text-sm text-zinc-500">
      <p>{children}</p>
      {action}
    </div>
  );
}
