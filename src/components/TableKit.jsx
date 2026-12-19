import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, ChevronsLeft, Filter } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { TableHead } from "@/components/ui/table";
import { cn } from "@/lib/utils";

// Sorting: click a header to sort, click again to flip.
export function useSort(rows, initial = { key: null, dir: "desc" }, getters = {}) {
  const [sort, setSort] = useState(initial);
  const sorted = useMemo(() => {
    if (!sort.key) return rows;
    const get = getters[sort.key] || ((r) => r[sort.key]);
    return [...rows].sort((a, b) => {
      const x = get(a), y = get(b);
      const c = typeof x === "number" && typeof y === "number" ? x - y : String(x ?? "").localeCompare(String(y ?? ""));
      return sort.dir === "asc" ? c : -c;
    });
  }, [rows, sort]);
  const toggle = (key) => setSort((s) => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" }));
  return { sorted, sort, toggle };
}

export function SortHead({ label, k, sort, toggle, className }) {
  const active = sort.key === k;
  const Icon = !active ? ArrowUpDown : sort.dir === "asc" ? ArrowUp : ArrowDown;
  return (
    <TableHead className={className} aria-sort={active ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}>
      <button onClick={() => toggle(k)} className={cn("-mx-1 inline-flex items-center gap-1 rounded px-1 py-0.5 hover:bg-zinc-100 hover:text-zinc-900", active && "text-zinc-900")}>
        {label}<Icon className={cn("h-3 w-3", active ? "text-brand-600" : "text-zinc-400")} />
      </button>
    </TableHead>
  );
}

// Filter button: a funnel, the filter name, and the chosen value when one is set.
export function FilterButton({ label, value, onChange, options }) {
  const chosen = options.find((o) => o.value === value);
  const on = value !== "all";
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className={cn("h-9 w-auto gap-2 whitespace-nowrap [&>span]:!flex [&>span]:!overflow-visible [&>svg:last-child]:hidden", on && "border-zinc-900")} aria-label={label}>
        <span className="flex items-center gap-2"><Filter className="h-3.5 w-3.5 text-zinc-500" />{label}{on && <span className="rounded bg-zinc-100 px-1.5 text-xs text-zinc-700">{chosen?.label}</span>}</span>
      </SelectTrigger>
      <SelectContent className="min-w-[200px]">
        <SelectItem value="all">Any</SelectItem>
        {options.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
      </SelectContent>
    </Select>
  );
}

export function Checkbox({ checked, indeterminate, onChange, label }) {
  return (
    <input
      type="checkbox"
      aria-label={label}
      checked={checked}
      ref={(el) => el && (el.indeterminate = !!indeterminate)}
      onChange={(e) => onChange(e.target.checked)}
      onClick={(e) => e.stopPropagation()}
      className="h-4 w-4 cursor-pointer rounded border-zinc-300 accent-zinc-900"
    />
  );
}

export function usePager(rows, initialSize = 20) {
  const [size, setSize] = useState(initialSize);
  const [page, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(rows.length / size));
  const p = Math.min(page, pages - 1);
  return { shown: rows.slice(p * size, p * size + size), page: p, pages, size, setSize: (n) => { setSize(n); setPage(0); }, setPage, total: rows.length };
}

export function Pager({ pager, noun = "rows" }) {
  const { page, pages, size, setSize, setPage, total } = pager;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-zinc-500">
      <div className="flex items-center gap-2">
        <span>Items per page</span>
        <Select value={String(size)} onValueChange={(v) => setSize(Number(v))}>
          <SelectTrigger className="h-8 w-[72px]"><span>{size}</span></SelectTrigger>
          <SelectContent>{[10, 20, 50].map((n) => <SelectItem key={n} value={String(n)}>{n}</SelectItem>)}</SelectContent>
        </Select>
        <span className="hidden sm:inline">· Page {page + 1} of {pages} · {total} {noun}</span>
      </div>
      <div className="flex gap-1">
        <Button variant="outline" size="icon" aria-label="First page" disabled={page === 0} onClick={() => setPage(0)}><ChevronsLeft /></Button>
        <Button variant="outline" size="icon" aria-label="Previous page" disabled={page === 0} onClick={() => setPage(page - 1)}><ChevronLeft /></Button>
        <Button variant="outline" size="icon" aria-label="Next page" disabled={page >= pages - 1} onClick={() => setPage(page + 1)}><ChevronRight /></Button>
      </div>
    </div>
  );
}
