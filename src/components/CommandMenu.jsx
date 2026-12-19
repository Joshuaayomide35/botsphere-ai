import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { CornerDownLeft, Search } from "lucide-react";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const PAGES = [
  ["Home", "/"], ["Lead finder", "/leads/find"], ["Lead lists", "/leads/lists"], ["Agents", "/agents"], ["Knowledge base", "/knowledge"],
  ["Phone numbers", "/numbers"], ["Call runs", "/runs"], ["Call history", "/calls"], ["Analytics", "/analytics"], ["Settings", "/settings"],
];

export default function CommandMenu({ open, onOpenChange }) {
  const { agents, lists, runs } = useStore();
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const nav = useNavigate();
  const listRef = useRef(null);
  const items = useMemo(() => {
    const all = [
      ...PAGES.map(([label, to]) => ({ group: "Pages", label, to })),
      ...agents.map((a) => ({ group: "Agents", label: a.name, to: `/agents/${a.id}` })),
      ...lists.map((l) => ({ group: "Lead lists", label: l.name, to: "/leads/lists" })),
      ...runs.map((r) => ({ group: "Call runs", label: r.name, to: "/runs" })),
    ];
    return q ? all.filter((x) => x.label.toLowerCase().includes(q.toLowerCase())) : all;
  }, [q, agents, lists, runs]);
  useEffect(() => { setI(0); }, [q]);
  useEffect(() => { if (!open) setQ(""); }, [open]);
  useEffect(() => { listRef.current?.querySelector(`[data-i="${i}"]`)?.scrollIntoView({ block: "nearest" }); }, [i]);
  const go = (it) => { if (!it) return; onOpenChange(false); nav(it.to); };
  const onKey = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setI((x) => Math.min(x + 1, items.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setI((x) => Math.max(x - 1, 0)); }
    if (e.key === "Enter") { e.preventDefault(); go(items[i]); }
  };
  let last = null;
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/20" />
        <DialogPrimitive.Content className="fixed left-1/2 top-[15%] z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 overflow-hidden rounded-md border border-zinc-200 bg-white shadow-lg">
          <DialogPrimitive.Title className="sr-only">Search Botsphere</DialogPrimitive.Title>
          <div className="flex items-center gap-2 border-b border-zinc-200 px-3">
            <Search className="h-4 w-4 text-zinc-400" />
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} placeholder="Search pages, agents, lists and runs" className="h-11 flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-400" aria-label="Search" />
            <kbd className="rounded border border-zinc-200 px-1.5 text-[11px] text-zinc-500">Esc</kbd>
          </div>
          <ul ref={listRef} className="max-h-80 overflow-y-auto p-1" role="listbox">
            {items.length === 0 && <li className="px-3 py-6 text-center text-sm text-zinc-500">Nothing matches "{q}".</li>}
            {items.map((it, n) => {
              const head = it.group !== last; last = it.group;
              return (
                <li key={`${it.group}-${it.label}-${n}`}>
                  {head && <div className="px-2 pb-1 pt-2 text-[11px] font-medium text-zinc-500">{it.group}</div>}
                  <button data-i={n} role="option" aria-selected={n === i} onMouseEnter={() => setI(n)} onClick={() => go(it)} className={cn("flex w-full items-center justify-between rounded-sm px-2 py-1.5 text-left text-sm", n === i && "bg-zinc-100")}>
                    <span className="truncate">{it.label}</span>
                    {n === i && <CornerDownLeft className="h-3.5 w-3.5 text-zinc-400" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
