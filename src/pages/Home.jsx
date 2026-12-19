import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Home as HomeIcon } from "lucide-react";
import { PageBody, PageHeader, Panel, Stat } from "@/components/Page";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Status } from "@/components/ui/status";
import CallDetail from "@/components/CallDetail";
import { useStore } from "@/lib/store";
import { OUTCOME } from "@/data/sample";
import { fmtDateTime, fmtDuration, fmtMoney } from "@/lib/format";

export default function Home() {
  const { calls, runs, lists, workspace } = useStore();
  const [open, setOpen] = useState(null);
  const connected = calls.filter((c) => c.connected).length;
  const booked = calls.filter((c) => c.outcome === "booked").length;
  const minutes = calls.reduce((s, c) => s + c.seconds, 0) / 60;
  const cost = calls.reduce((s, c) => s + c.cost, 0);
  const active = runs.filter((r) => r.status === "running" || r.status === "scheduled");

  return (
    <>
      <PageHeader title={`Welcome back, Graham`} icon={HomeIcon} description={`${workspace.name} · last 7 days`} actions={<Button asChild><Link to="/runs">New call run</Link></Button>} />
      <PageBody className="space-y-5">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-zinc-200 bg-zinc-200 md:grid-cols-5 [&>*]:bg-white">
          <Stat label="Calls" value={calls.length} />
          <Stat label="Connected" value={`${Math.round((connected / calls.length) * 100)}%`} hint={`${connected} of ${calls.length}`} />
          <Stat label="Bookings" value={booked} hint="Added to Google Calendar" />
          <Stat label="Minutes" value={minutes.toFixed(0)} />
          <div className="col-span-2 md:col-span-1"><Stat label="Cost" value={fmtMoney(cost, 2)} hint="Calls and AI" /></div>
        </div>
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
          <Panel title="Latest calls" action={<Link to="/calls" className="flex items-center gap-1 text-xs text-brand-700 hover:underline">All calls <ArrowRight className="h-3 w-3" /></Link>}>
            <div className="overflow-x-auto p-3">
              <Table>
                <TableHeader><TableRow><TableHead>Time</TableHead><TableHead>Business or caller</TableHead><TableHead>Duration</TableHead><TableHead>Outcome</TableHead></TableRow></TableHeader>
                <TableBody>
                  {calls.slice(0, 8).map((c) => (
                    <TableRow key={c.id} className="cursor-pointer" onClick={() => setOpen(c)}>
                      <TableCell className="num whitespace-nowrap text-zinc-500">{fmtDateTime(c.time)}</TableCell>
                      <TableCell className="font-medium">{c.business}</TableCell>
                      <TableCell className="num">{fmtDuration(c.seconds)}</TableCell>
                      <TableCell><Status tone={OUTCOME[c.outcome].tone}>{OUTCOME[c.outcome].label}</Status></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Panel>
          <div className="space-y-5">
            <Panel title="Call runs" action={<Link to="/runs" className="text-xs text-brand-700 hover:underline">Open</Link>}>
              <ul className="divide-y divide-zinc-200">
                {active.map((r) => (
                  <li key={r.id} className="flex items-center justify-between gap-3 px-4 py-2.5">
                    <span className="min-w-0 truncate text-sm">{r.name}</span>
                    {r.status === "running" ? <Status tone="green">Running</Status> : <Status tone="blue">Scheduled</Status>}
                  </li>
                ))}
              </ul>
            </Panel>
            <Panel title="Get started">
              <ol className="space-y-2.5 px-4 py-3 text-sm">
                <li className="flex gap-2"><span className="num text-zinc-400">1</span><span><Link className="text-brand-700 hover:underline" to="/leads/find">Find leads</Link> or upload a spreadsheet. {lists.length} lists saved.</span></li>
                <li className="flex gap-2"><span className="num text-zinc-400">2</span><span>Check your <Link className="text-brand-700 hover:underline" to="/agents">agent's script</Link> and opening line.</span></li>
                <li className="flex gap-2"><span className="num text-zinc-400">3</span><span>Start a <Link className="text-brand-700 hover:underline" to="/runs">call run</Link> and watch results come in.</span></li>
              </ol>
            </Panel>
          </div>
        </div>
      </PageBody>
      <CallDetail call={open} onClose={() => setOpen(null)} />
    </>
  );
}
