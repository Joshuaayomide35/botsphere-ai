import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Bot, Home as HomeIcon, ListChecks, PhoneOutgoing } from "lucide-react";
import { PageBody, PageHeader, Panel } from "@/components/Page";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Status } from "@/components/ui/status";
import CallDetail from "@/components/CallDetail";
import { useStore } from "@/lib/store";
import { AGENT_TEMPLATES, OUTCOME, PLAN } from "@/data/sample";
import { fmtDateTime, fmtDuration, fmtMoney } from "@/lib/format";

const KIND_ICON = { Agent: Bot, "Lead list": ListChecks, "Call run": PhoneOutgoing };

function UsageCard() {
  const { calls } = useStore();
  const spend = calls.reduce((s, c) => s + c.cost, 0);
  const minutes = calls.reduce((s, c) => s + c.seconds, 0) / 60;
  const booked = calls.filter((c) => c.outcome === "booked").length;
  const connected = calls.filter((c) => c.connected).length;
  const cells = [
    ["Calls", calls.length, `${Math.round((connected / calls.length) * 100)}% connected`],
    ["Bookings", booked, "Added to Google Calendar"],
    ["Minutes", Math.round(minutes), `of ${PLAN.minutes} in the ${PLAN.name} plan`],
  ];
  return (
    <Panel className="overflow-hidden">
      <div className="grid gap-px bg-zinc-200 md:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))] [&>*]:bg-white">
        <div className="px-4 py-3">
          <div className="text-sm font-medium">Usage</div>
          <div className="text-xs text-zinc-500">December 2026</div>
          <div className="mt-3 text-3xl font-semibold tabular-nums">{fmtMoney(spend, 2)}</div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-zinc-100"><div className="h-full rounded-full bg-zinc-900" style={{ width: `${Math.min(100, (spend / PLAN.budget) * 100)}%` }} /></div>
          <div className="mt-1 text-xs text-zinc-500">of ${PLAN.budget} monthly budget · phone line plus AI</div>
        </div>
        {cells.map(([label, value, hint]) => (
          <div key={label} className="px-4 py-3">
            <div className="text-xs text-zinc-500">{label}</div>
            <div className="mt-1 text-xl font-semibold tabular-nums">{value}</div>
            <div className="mt-0.5 text-xs text-zinc-500">{hint}</div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function RecentlyViewed() {
  const { recent } = useStore();
  return (
    <Panel title="Recently viewed">
      <div className="grid gap-px bg-zinc-200 sm:grid-cols-2 [&>*]:bg-white">
        {recent.slice(0, 4).map((r) => {
          const Icon = KIND_ICON[r.kind] || Bot;
          return (
            <Link key={r.kind + r.label} to={r.to} className="group flex items-center gap-3 px-4 py-3 hover:bg-zinc-50">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-zinc-200"><Icon className="h-4 w-4 text-brand-600" /></span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{r.label}</span>
                <span className="block truncate text-xs text-zinc-500">{r.kind} · {r.detail}</span>
              </span>
              <ArrowRight className="h-4 w-4 text-zinc-400 group-hover:text-zinc-900" />
            </Link>
          );
        })}
      </div>
    </Panel>
  );
}

function Suggested() {
  const { createAgent, agents } = useStore();
  const nav = useNavigate();
  return (
    <section>
      <h2 className="mb-2 text-sm font-medium">Suggested agents</h2>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {AGENT_TEMPLATES.map((t) => (
          <button key={t.key} onClick={() => { const id = createAgent(`${t.name} ${agents.length + 1}`, t.key); nav(`/agents/${id}`); }} className="group flex flex-col rounded-md border border-zinc-200 p-4 text-left hover:border-zinc-300 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-900">
            <span className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-50"><Bot className="h-4 w-4 text-brand-700" /></span>
              <span className="text-sm font-medium">{t.name}</span>
            </span>
            <span className="mt-2 flex-1 text-sm text-zinc-600">{t.detail}</span>
            <span className="mt-3 flex items-center justify-between text-xs text-zinc-500">{t.direction}<span className="text-zinc-900 opacity-0 group-hover:opacity-100">Use template</span></span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const { calls, runs, workspace } = useStore();
  const [open, setOpen] = useState(null);
  const active = runs.filter((r) => r.status === "running" || r.status === "scheduled");
  return (
    <>
      <PageHeader title="Welcome back, Graham" icon={HomeIcon} description={workspace.name} actions={<Button asChild><Link to="/runs">New call run</Link></Button>} />
      <PageBody className="space-y-5">
        <UsageCard />
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
          <RecentlyViewed />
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
        </div>
        <Suggested />
        <Panel title="Latest calls" action={<Link to="/calls" className="flex items-center gap-1 text-xs text-brand-700 hover:underline">All calls <ArrowRight className="h-3 w-3" /></Link>}>
          <div className="overflow-x-auto p-3">
            <Table>
              <TableHeader><TableRow><TableHead>Time</TableHead><TableHead>Business or caller</TableHead><TableHead>Duration</TableHead><TableHead>Outcome</TableHead></TableRow></TableHeader>
              <TableBody>
                {calls.slice(0, 6).map((c) => (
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
      </PageBody>
      <CallDetail call={open} onClose={() => setOpen(null)} />
    </>
  );
}
