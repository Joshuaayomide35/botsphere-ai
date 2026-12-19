import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Download, History, Search } from "lucide-react";
import { PageBody, PageHeader, Empty } from "@/components/Page";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dot, Status } from "@/components/ui/status";
import CallDetail from "@/components/CallDetail";
import { useStore } from "@/lib/store";
import { OUTCOME } from "@/data/sample";
import { fmtDateTime, fmtDuration, fmtMoney, fmtPhone } from "@/lib/format";

const PAGE = 12;

export default function Calls() {
  const { calls, agents } = useStore();
  const [q, setQ] = useState("");
  const [agent, setAgent] = useState("all");
  const [outcome, setOutcome] = useState("all");
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(null);

  const rows = useMemo(() => calls.filter((c) =>
    (agent === "all" || c.agent === agent) &&
    (outcome === "all" || c.outcome === outcome) &&
    (!q || `${c.business} ${c.phone} ${c.id}`.toLowerCase().includes(q.toLowerCase()))
  ), [calls, q, agent, outcome]);
  const pages = Math.max(1, Math.ceil(rows.length / PAGE));
  const shown = rows.slice(page * PAGE, page * PAGE + PAGE);
  const agentName = (id) => agents.find((a) => a.id === id)?.name;

  return (
    <>
      <PageHeader title="Call history" icon={History} actions={<Button variant="outline" size="sm"><Download /> Export CSV</Button>} />
      <PageBody className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-400" />
            <Input value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} placeholder="Search business, phone or call ID" className="pl-8" />
          </div>
          <Select value={agent} onValueChange={(v) => { setAgent(v); setPage(0); }}>
            <SelectTrigger className="w-full sm:w-52"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All agents</SelectItem>
              {agents.map((a) => <SelectItem key={a.id} value={a.id}>{a.name}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={outcome} onValueChange={(v) => { setOutcome(v); setPage(0); }}>
            <SelectTrigger className="w-full sm:w-48"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All outcomes</SelectItem>
              {Object.values(OUTCOME).map((o) => <SelectItem key={o.key} value={o.key}>{o.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        {rows.length === 0 ? (
          <Empty>No calls match these filters.</Empty>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Time</TableHead>
                <TableHead>Business or caller</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Direction</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Cost</TableHead>
                <TableHead>Outcome</TableHead>
                <TableHead>End reason</TableHead>
                <TableHead>Agent</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shown.map((c) => (
                <TableRow key={c.id} className="cursor-pointer" onClick={() => setOpen(c)}>
                  <TableCell className="num whitespace-nowrap text-zinc-600">{fmtDateTime(c.time)}</TableCell>
                  <TableCell className="whitespace-nowrap font-medium">{c.business}</TableCell>
                  <TableCell className="num whitespace-nowrap">{fmtPhone(c.phone)}</TableCell>
                  <TableCell className="text-zinc-600">{c.direction}</TableCell>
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
        <div className="flex items-center justify-between text-sm text-zinc-500">
          <span>Page {page + 1} of {pages} · {rows.length} calls</span>
          <div className="flex gap-1">
            <Button variant="outline" size="icon" aria-label="Previous page" disabled={page === 0} onClick={() => setPage(page - 1)}><ChevronLeft /></Button>
            <Button variant="outline" size="icon" aria-label="Next page" disabled={page >= pages - 1} onClick={() => setPage(page + 1)}><ChevronRight /></Button>
          </div>
        </div>
      </PageBody>
      <CallDetail call={open} onClose={() => setOpen(null)} />
    </>
  );
}
