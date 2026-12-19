import { useState } from "react";
import { Pause, PhoneOutgoing, Play, Plus } from "lucide-react";
import { Field, PageBody, PageHeader } from "@/components/Page";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetBody, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Status } from "@/components/ui/status";
import CallDetail from "@/components/CallDetail";
import { useStore } from "@/lib/store";
import { OUTCOME } from "@/data/sample";
import { fmtDateTime, fmtDuration } from "@/lib/format";

const TONE = { running: ["green", "Running"], paused: ["amber", "Paused"], scheduled: ["blue", "Scheduled"], completed: ["neutral", "Completed"] };

function Progress({ done, total }) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return (
    <div className="flex min-w-[140px] items-center gap-2">
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-200"><div className="h-full rounded-full bg-brand-600" style={{ width: `${pct}%` }} /></div>
      <span className="num w-12 text-right text-xs text-zinc-500">{done}/{total}</span>
    </div>
  );
}

function NewRun({ open, onOpenChange }) {
  const { agents, lists, leads, dnc, createRun } = useStore();
  const [f, setF] = useState({ name: "", agent: agents[1]?.id || agents[0].id, list: lists[0]?.id, startDate: "2026-12-21", startTime: "10:00", endTime: "16:00", days: "Mon–Fri", tries: "2", gap: "24" });
  const set = (k) => (v) => setF((x) => ({ ...x, [k]: typeof v === "string" ? v : v.target.value }));
  const list = lists.find((l) => l.id === f.list);
  const dncSet = new Set(dnc.map((d) => d.phone));
  const byId = new Map(leads.map((l) => [l.id, l]));
  const blocked = list ? list.leadIds.filter((id) => dncSet.has(byId.get(id)?.phone)).length : 0;
  const total = list ? list.leadIds.length - blocked : 0;
  const agent = agents.find((a) => a.id === f.agent);
  const save = () => {
    createRun({ name: f.name || `${list.name} run`, agent: f.agent, list: f.list, start: `${f.startDate}T${f.startTime}:00-05:00`, hours: `${f.startTime}–${f.endTime}`, days: f.days, tries: Number(f.tries), total });
    onOpenChange(false);
  };
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-lg">
        <SheetHeader><SheetTitle>New call run</SheetTitle><SheetDescription>Pick who calls, who gets called, and when.</SheetDescription></SheetHeader>
        <SheetBody className="space-y-4">
          <Field label="Run name"><Input value={f.name} onChange={set("name")} placeholder={list ? `${list.name} run` : ""} /></Field>
          <Field label="Agent">
            <Select value={f.agent} onValueChange={set("agent")}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{agents.map((a) => <SelectItem key={a.id} value={a.id}>{a.name}</SelectItem>)}</SelectContent></Select>
          </Field>
          <Field label="Lead list">
            <Select value={f.list} onValueChange={set("list")}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{lists.map((l) => <SelectItem key={l.id} value={l.id}>{l.name} ({l.leadIds.length})</SelectItem>)}</SelectContent></Select>
          </Field>
          <div className="grid grid-cols-3 gap-3">
            <Field label="Start date"><Input type="date" value={f.startDate} onChange={set("startDate")} /></Field>
            <Field label="From"><Input type="time" value={f.startTime} onChange={set("startTime")} /></Field>
            <Field label="Until"><Input type="time" value={f.endTime} onChange={set("endTime")} /></Field>
          </div>
          <p className="-mt-2 text-xs text-zinc-500">Times are in the lead's local time (Nassau, Eastern Time).</p>
          <div className="grid grid-cols-3 gap-3">
            <Field label="Days"><Select value={f.days} onValueChange={set("days")}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{["Mon–Fri", "Mon–Thu", "Mon–Sat", "Every day"].map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent></Select></Field>
            <Field label="Tries per lead"><Select value={f.tries} onValueChange={set("tries")}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{["1", "2", "3"].map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent></Select></Field>
            <Field label="Wait between tries"><Select value={f.gap} onValueChange={set("gap")}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{[["4", "4 hours"], ["24", "1 day"], ["48", "2 days"]].map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent></Select></Field>
          </div>
          <div className="space-y-1 rounded-md border border-zinc-200 bg-zinc-50 p-3 text-sm">
            <div className="flex justify-between"><span className="text-zinc-600">Leads to call</span><span className="num">{total}</span></div>
            <div className="flex justify-between"><span className="text-zinc-600">Left out (do-not-call)</span><span className="num">{blocked}</span></div>
            <div className="flex justify-between"><span className="text-zinc-600">Opening line says it is an AI</span><span>{agent && /\bai\b/i.test(agent.welcome) ? "Yes" : "No"}</span></div>
          </div>
        </SheetBody>
        <SheetFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button disabled={!list || total === 0} onClick={save}>Schedule call run</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

function RunDetail({ run, onClose }) {
  const { calls, agents, lists } = useStore();
  const [call, setCall] = useState(null);
  if (!run) return null;
  const rc = calls.filter((c) => c.run === run.id);
  const counts = Object.values(OUTCOME).map((o) => [o, rc.filter((c) => c.outcome === o.key).length]).filter(([, n]) => n);
  return (
    <>
      <Sheet open={!!run} onOpenChange={(v) => !v && onClose()}>
        <SheetContent className="sm:max-w-xl">
          <SheetHeader>
            <SheetTitle>{run.name}</SheetTitle>
            <SheetDescription>{agents.find((a) => a.id === run.agent)?.name} · {lists.find((l) => l.id === run.list)?.name} · {run.days}, {run.hours}</SheetDescription>
          </SheetHeader>
          <SheetBody className="space-y-4">
            <Progress done={rc.length} total={run.total} />
            {counts.length > 0 && (
              <div className="flex flex-wrap gap-1.5">{counts.map(([o, n]) => <Status key={o.key} tone={o.tone}>{o.label}: {n}</Status>)}</div>
            )}
            {rc.length === 0 ? <p className="text-sm text-zinc-500">No calls yet. The first call goes out at {fmtDateTime(run.start)}.</p> : (
              <Table>
                <TableHeader><TableRow><TableHead>Business</TableHead><TableHead>Time</TableHead><TableHead>Duration</TableHead><TableHead>Outcome</TableHead></TableRow></TableHeader>
                <TableBody>
                  {rc.map((c) => (
                    <TableRow key={c.id} className="cursor-pointer" onClick={() => setCall(c)}>
                      <TableCell className="font-medium">{c.business}</TableCell>
                      <TableCell className="num whitespace-nowrap text-zinc-500">{fmtDateTime(c.time)}</TableCell>
                      <TableCell className="num">{fmtDuration(c.seconds)}</TableCell>
                      <TableCell><Status tone={OUTCOME[c.outcome].tone}>{OUTCOME[c.outcome].label}</Status></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </SheetBody>
        </SheetContent>
      </Sheet>
      <CallDetail call={call} onClose={() => setCall(null)} />
    </>
  );
}

export default function CallRuns() {
  const { runs, agents, lists, calls, setRunStatus, visit } = useStore();
  const [creating, setCreating] = useState(false);
  const [open, setOpen] = useState(null);
  return (
    <>
      <PageHeader title="Call runs" icon={PhoneOutgoing} description="An agent calling a lead list in set hours, with retries and the do-not-call list applied." actions={<Button onClick={() => setCreating(true)}><Plus /> New call run</Button>} />
      <PageBody>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Run</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Agent</TableHead>
              <TableHead>Lead list</TableHead>
              <TableHead>Progress</TableHead>
              <TableHead>Booked</TableHead>
              <TableHead>Schedule</TableHead>
              <TableHead className="w-24" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {runs.map((r) => {
              const rc = calls.filter((c) => c.run === r.id);
              const [tone, label] = TONE[r.status];
              return (
                <TableRow key={r.id} className="cursor-pointer" onClick={() => { setOpen(r); visit({ kind: "Call run", label: r.name, detail: r.status[0].toUpperCase() + r.status.slice(1), to: "/runs" }); }}>
                  <TableCell className="whitespace-nowrap font-medium">{r.name}</TableCell>
                  <TableCell><Status tone={tone}>{label}</Status></TableCell>
                  <TableCell className="whitespace-nowrap text-zinc-600">{agents.find((a) => a.id === r.agent)?.name}</TableCell>
                  <TableCell className="whitespace-nowrap text-zinc-600">{lists.find((l) => l.id === r.list)?.name}</TableCell>
                  <TableCell><Progress done={rc.length} total={r.total} /></TableCell>
                  <TableCell className="num">{rc.filter((c) => c.outcome === "booked").length}</TableCell>
                  <TableCell className="whitespace-nowrap text-zinc-600">{r.days}, {r.hours}</TableCell>
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    {r.status === "running" && <Button variant="outline" size="sm" onClick={() => setRunStatus(r.id, "paused")}><Pause /> Pause</Button>}
                    {r.status === "paused" && <Button variant="outline" size="sm" onClick={() => setRunStatus(r.id, "running")}><Play /> Resume</Button>}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </PageBody>
      <NewRun open={creating} onOpenChange={setCreating} />
      <RunDetail run={open} onClose={() => setOpen(null)} />
    </>
  );
}
