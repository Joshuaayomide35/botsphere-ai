import { useMemo, useState } from "react";
import { Ban, Download, History, Search, X } from "lucide-react";
import { PageBody, PageHeader, Empty } from "@/components/Page";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dot, Status } from "@/components/ui/status";
import { Checkbox, FilterButton, Pager, SortHead, usePager, useSort } from "@/components/TableKit";
import CallDetail from "@/components/CallDetail";
import { useStore } from "@/lib/store";
import { OUTCOME } from "@/data/sample";
import { fmtDateTime, fmtDuration, fmtMoney, fmtPhone } from "@/lib/format";

export default function Calls() {
  const { calls, agents, addDnc, notify } = useStore();
  const [q, setQ] = useState("");
  const [agent, setAgent] = useState("all");
  const [outcome, setOutcome] = useState("all");
  const [direction, setDirection] = useState("all");
  const [picked, setPicked] = useState(new Set());
  const [open, setOpen] = useState(null);
  const agentName = (id) => agents.find((a) => a.id === id)?.name;

  const rows = useMemo(() => calls.filter((c) =>
    (agent === "all" || c.agent === agent) &&
    (outcome === "all" || c.outcome === outcome) &&
    (direction === "all" || c.direction === direction) &&
    (!q || `${c.business} ${c.phone} ${c.id}`.toLowerCase().includes(q.toLowerCase()))
  ), [calls, q, agent, outcome, direction]);
  const { sorted, sort, toggle } = useSort(rows, { key: "time", dir: "desc" }, { agent: (c) => agentName(c.agent), outcome: (c) => OUTCOME[c.outcome].label });
  const pager = usePager(sorted, 20);
  const allOnPage = pager.shown.length > 0 && pager.shown.every((c) => picked.has(c.id));
  const someOnPage = pager.shown.some((c) => picked.has(c.id));
  const pick = (id, on) => setPicked((s) => { const n = new Set(s); on ? n.add(id) : n.delete(id); return n; });
  const pickPage = (on) => setPicked((s) => { const n = new Set(s); pager.shown.forEach((c) => (on ? n.add(c.id) : n.delete(c.id))); return n; });
  const filtered = agent !== "all" || outcome !== "all" || direction !== "all" || q;

  return (
    <>
      <PageHeader title="Call history" icon={History} actions={<Button variant="outline" size="sm" onClick={() => notify(`Exported ${rows.length} calls to CSV`)}><Download /> Export CSV</Button>} />
      <PageBody className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-400" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search business, phone or call ID" className="pl-8" />
          </div>
          <FilterButton label="Agent" value={agent} onChange={setAgent} options={agents.map((a) => ({ value: a.id, label: a.name }))} />
          <FilterButton label="Outcome" value={outcome} onChange={setOutcome} options={Object.values(OUTCOME).map((o) => ({ value: o.key, label: o.label }))} />
          <FilterButton label="Direction" value={direction} onChange={setDirection} options={[{ value: "Inbound", label: "Inbound" }, { value: "Outbound", label: "Outbound" }]} />
          {filtered && <Button variant="ghost" size="sm" onClick={() => { setQ(""); setAgent("all"); setOutcome("all"); setDirection("all"); }}><X /> Clear</Button>}
          <span className="ml-auto text-sm text-zinc-500">{rows.length} {rows.length === 1 ? "call" : "calls"}</span>
        </div>

        {picked.size > 0 && (
          <div className="flex flex-wrap items-center gap-2 rounded-md border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm">
            <span className="font-medium">{picked.size} selected</span>
            <Button variant="outline" size="sm" onClick={() => notify(`Exported ${picked.size} calls to CSV`)}><Download /> Export</Button>
            <Button variant="outline" size="sm" onClick={() => { calls.filter((c) => picked.has(c.id)).forEach((c) => addDnc(c.phone, "Added from call history")); setPicked(new Set()); }}><Ban /> Add to do-not-call</Button>
            <Button variant="ghost" size="sm" className="ml-auto" onClick={() => setPicked(new Set())}>Clear selection</Button>
          </div>
        )}

        {rows.length === 0 ? <Empty>No calls match these filters.</Empty> : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10"><Checkbox label="Select all on this page" checked={allOnPage} indeterminate={!allOnPage && someOnPage} onChange={pickPage} /></TableHead>
                <SortHead label="Time" k="time" sort={sort} toggle={toggle} />
                <SortHead label="Business or caller" k="business" sort={sort} toggle={toggle} />
                <TableHead>Phone</TableHead>
                <SortHead label="Duration" k="seconds" sort={sort} toggle={toggle} />
                <SortHead label="Cost" k="cost" sort={sort} toggle={toggle} />
                <SortHead label="Outcome" k="outcome" sort={sort} toggle={toggle} />
                <TableHead>End reason</TableHead>
                <SortHead label="Agent" k="agent" sort={sort} toggle={toggle} />
              </TableRow>
            </TableHeader>
            <TableBody>
              {pager.shown.map((c) => (
                <TableRow key={c.id} data-state={picked.has(c.id) ? "selected" : undefined} className="cursor-pointer" onClick={() => setOpen(c)}>
                  <TableCell onClick={(e) => e.stopPropagation()}><Checkbox label={`Select call with ${c.business}`} checked={picked.has(c.id)} onChange={(on) => pick(c.id, on)} /></TableCell>
                  <TableCell className="num whitespace-nowrap text-zinc-600">{fmtDateTime(c.time)}</TableCell>
                  <TableCell className="whitespace-nowrap"><div className="font-medium">{c.business}</div><div className="text-xs text-zinc-500">{c.direction}</div></TableCell>
                  <TableCell className="num whitespace-nowrap">{fmtPhone(c.phone)}</TableCell>
                  <TableCell className="num">{fmtDuration(c.seconds)}</TableCell>
                  <TableCell className="num">{fmtMoney(c.cost)}</TableCell>
                  <TableCell><Status tone={OUTCOME[c.outcome].tone}>{OUTCOME[c.outcome].label}</Status></TableCell>
                  <TableCell className="whitespace-nowrap text-zinc-600"><Dot tone={c.outcome === "no_answer" ? "amber" : c.outcome === "voicemail" ? "neutral" : "green"}>{c.endReason}</Dot></TableCell>
                  <TableCell className="whitespace-nowrap text-zinc-600">{agentName(c.agent)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
        <Pager pager={pager} noun="calls" />
      </PageBody>
      <CallDetail call={open} onClose={() => setOpen(null)} />
    </>
  );
}
