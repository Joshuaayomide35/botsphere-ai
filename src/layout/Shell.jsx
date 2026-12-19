import { useEffect, useState } from "react";
import CommandMenu from "@/components/CommandMenu";
import { PLAN } from "@/data/sample";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { ArrowRight, BarChart3, Bot, BookOpen, ChevronsUpDown, Check, History, Home, ListChecks, Menu, Phone, PhoneOutgoing, Search, Settings, X } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useStore } from "@/lib/store";
import { WORKSPACES } from "@/data/sample";
import { cn } from "@/lib/utils";

const NAV = [
  { items: [{ to: "/", label: "Home", icon: Home, end: true }] },
  { group: "Leads", items: [{ to: "/leads/find", label: "Lead finder", icon: Search }, { to: "/leads/lists", label: "Lead lists", icon: ListChecks }] },
  { group: "Build", items: [{ to: "/agents", label: "Agents", icon: Bot }, { to: "/knowledge", label: "Knowledge base", icon: BookOpen }] },
  { group: "Deploy", items: [{ to: "/numbers", label: "Phone numbers", icon: Phone }, { to: "/runs", label: "Call runs", icon: PhoneOutgoing }] },
  { group: "Data", items: [{ to: "/calls", label: "Call history", icon: History }, { to: "/analytics", label: "Analytics", icon: BarChart3 }] },
  { group: "System", items: [{ to: "/settings", label: "Settings", icon: Settings }] },
];

export function BrandMark({ className }) {
  return (
    <span className={cn("flex items-center gap-2 text-[15px] font-semibold tracking-tight", className)}>
      <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true"><rect width="32" height="32" rx="7" fill="#18181B" /><circle cx="16" cy="16" r="7.5" fill="none" stroke="#fff" strokeWidth="2.5" /><circle cx="16" cy="16" r="2.5" fill="#5FB3BF" /></svg>
      Botsphere
    </span>
  );
}

function Workspace() {
  const { workspace, setWorkspace } = useStore();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex w-full items-center gap-2.5 rounded-md border border-zinc-200 bg-white px-2.5 py-2 text-left hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-900">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-brand-600 text-xs font-semibold text-white">{workspace.initial}</span>
        <span className="min-w-0 flex-1">
          <span className="block text-xs text-zinc-500">Business</span>
          <span className="block truncate text-sm font-medium">{workspace.name}</span>
        </span>
        <ChevronsUpDown className="h-4 w-4 text-zinc-500" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-[196px]">
        {WORKSPACES.map((w) => (
          <DropdownMenuItem key={w.id} onSelect={() => setWorkspace(w)}>
            <span className="flex h-5 w-5 items-center justify-center rounded bg-zinc-100 text-[11px] font-semibold">{w.initial}</span>
            <span className="flex-1 truncate">{w.name}</span>
            {w.id === workspace.id && <Check className="h-4 w-4 text-zinc-500" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function SearchButton({ onOpen }) {
  return (
    <button onClick={onOpen} className="flex h-9 w-full items-center gap-2 rounded-md border border-zinc-200 bg-white px-2.5 text-sm text-zinc-400 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-900">
      <Search className="h-4 w-4" /><span className="flex-1 text-left">Search</span>
      <kbd className="rounded border border-zinc-200 bg-zinc-50 px-1.5 text-[11px] text-zinc-500">Ctrl K</kbd>
    </button>
  );
}

function Meter({ label, used, total, fmt }) {
  const pct = Math.min(100, Math.round((used / total) * 100));
  return (
    <div>
      <div className="flex items-center justify-between text-xs"><span className="text-zinc-500">{label}</span><span className="num text-zinc-900">{fmt(used)} <span className="text-zinc-400">/ {fmt(total)}</span></span></div>
      <div className="mt-1 h-1 overflow-hidden rounded-full bg-zinc-200"><div className={cn("h-full rounded-full", pct > 85 ? "bg-warning" : "bg-zinc-900")} style={{ width: `${pct}%` }} /></div>
    </div>
  );
}

function Nav({ onNavigate }) {
  return (
    <nav className="flex-1 space-y-3 overflow-y-auto px-3 py-3">
      {NAV.map((section, i) => (
        <div key={i}>
          {section.group && <div className="mb-1 px-2 text-[11px] font-medium uppercase tracking-wide text-zinc-500">{section.group}</div>}
          <ul className="space-y-0.5">
            {section.items.map(({ to, label, icon: Icon, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  onClick={onNavigate}
                  className={({ isActive }) => cn("flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900", isActive && "bg-zinc-200/60 font-medium text-zinc-900")}
                >
                  {({ isActive }) => (<><Icon className={cn("h-4 w-4", isActive ? "text-brand-600" : "text-zinc-500")} />{label}</>)}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function SidebarFooter() {
  const { calls, notify } = useStore();
  const spend = calls.reduce((t, c) => t + c.cost, 0);
  const minutes = calls.reduce((t, c) => t + c.seconds, 0) / 60;
  return (
    <div className="space-y-2.5 border-t border-zinc-200 p-3">
      <div className="space-y-2 px-1">
        <Meter label="Minutes" used={minutes} total={PLAN.minutes} fmt={(v) => Math.round(v)} />
        <Meter label="Spend" used={spend} total={PLAN.budget} fmt={(v) => `$${v.toFixed(2)}`} />
      </div>
      <button onClick={() => notify("Billing opens in Phase 4")} className="flex h-8 w-full items-center justify-between rounded-md bg-zinc-900 px-3 text-sm font-medium text-white hover:bg-zinc-800">
        <span>Add credit <span className="ml-1 rounded bg-white/15 px-1.5 text-xs">{PLAN.name}</span></span><ArrowRight className="h-4 w-4" />
      </button>
      <div className="flex items-center gap-2 px-1">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-200 text-[11px] font-semibold">G</span>
        <span className="min-w-0 flex-1 truncate text-xs text-zinc-600">Graham · Admin</span>
      </div>
    </div>
  );
}

export default function Shell() {
  const [open, setOpen] = useState(false);
  const [cmd, setCmd] = useState(false);
  const { toast } = useStore();
  useEffect(() => {
    const onKey = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setCmd((v) => !v); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const { pathname } = useLocation();
  const editor = /^\/agents\/[^/]+$/.test(pathname);
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-8 shrink-0 items-center justify-center gap-2 border-b border-amber-200 bg-amber-50 px-4 text-xs text-amber-900">
        <span className="h-1.5 w-1.5 rounded-full bg-warning" />
        Demo with sample data. No real calls are made.
      </div>
      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-[220px] shrink-0 flex-col border-r border-zinc-200 bg-zinc-50 lg:flex">
          <div className="space-y-3 px-3 pb-1 pt-4">
            <BrandMark className="px-1" />
            <Workspace />
            <SearchButton onOpen={() => setCmd(true)} />
          </div>
          <Nav />
          <SidebarFooter />
        </aside>
        {open && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <div className="absolute inset-0 bg-black/20" onClick={() => setOpen(false)} />
            <aside className="absolute inset-y-0 left-0 flex w-[260px] flex-col border-r border-zinc-200 bg-zinc-50">
              <div className="space-y-3 px-3 pb-1 pt-4">
                <div className="flex items-center justify-between"><BrandMark className="px-1" /><button aria-label="Close menu" onClick={() => setOpen(false)} className="rounded p-1 text-zinc-500 hover:bg-zinc-100"><X className="h-4 w-4" /></button></div>
                <Workspace />
                <SearchButton onOpen={() => { setOpen(false); setCmd(true); }} />
              </div>
              <Nav onNavigate={() => setOpen(false)} />
              <SidebarFooter />
            </aside>
          </div>
        )}
        <main className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-12 items-center gap-3 border-b border-zinc-200 px-4 lg:hidden">
            <button aria-label="Open menu" onClick={() => setOpen(true)} className="rounded p-1.5 text-zinc-600 hover:bg-zinc-100"><Menu className="h-5 w-5" /></button>
            <BrandMark />
            <button aria-label="Search" onClick={() => setCmd(true)} className="ml-auto rounded p-1.5 text-zinc-600 hover:bg-zinc-100"><Search className="h-5 w-5" /></button>
          </div>
          <div className={cn("min-h-0 flex-1", editor ? "overflow-y-auto xl:overflow-hidden" : "overflow-y-auto")}>
            <Outlet />
          </div>
        </main>
      </div>
      <CommandMenu open={cmd} onOpenChange={setCmd} />
      {toast && (
        <div role="status" className="fixed bottom-4 right-4 z-50 rounded-md border border-zinc-200 bg-zinc-900 px-3 py-2 text-sm text-white shadow-lg">{toast}</div>
      )}
    </div>
  );
}
