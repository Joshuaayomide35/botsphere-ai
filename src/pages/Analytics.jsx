import { BarChart3 } from "lucide-react";
import { PageBody, PageHeader, Panel, Stat } from "@/components/Page";
import { useStore } from "@/lib/store";
import { OUTCOME } from "@/data/sample";
import { fmtMoney } from "@/lib/format";

const DAY = (iso) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "America/Nassau" });

export default function Analytics() {
  const { calls } = useStore();
  const days = [...new Set(calls.map((c) => DAY(c.time)))].reverse();
  const perDay = days.map((d) => ({ d, n: calls.filter((c) => DAY(c.time) === d).length, b: calls.filter((c) => DAY(c.time) === d && c.outcome === "booked").length }));
  const max = Math.max(...perDay.map((x) => x.n), 1);
  const outcomes = Object.values(OUTCOME).map((o) => ({ ...o, n: calls.filter((c) => c.outcome === o.key).length })).sort((a, b) => b.n - a.n);
  const top = Math.max(...outcomes.map((o) => o.n), 1);
  const talk = calls.filter((c) => c.connected);
  const avg = talk.reduce((s, c) => s + c.seconds, 0) / Math.max(talk.length, 1);
  const mins = calls.reduce((s, c) => s + c.seconds, 0) / 60;
  const cost = calls.reduce((s, c) => s + c.cost, 0);
  const booked = calls.filter((c) => c.outcome === "booked").length;

  return (
    <>
      <PageHeader title="Analytics" icon={BarChart3} description="Last 7 days, all agents" />
      <PageBody className="space-y-5">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-zinc-200 bg-zinc-200 md:grid-cols-4 [&>*]:bg-white">
          <Stat label="Booking rate" value={`${Math.round((booked / calls.length) * 100)}%`} hint={`${booked} bookings from ${calls.length} calls`} />
          <Stat label="Average talk time" value={`${Math.floor(avg / 60)}:${String(Math.round(avg % 60)).padStart(2, "0")}`} hint="Connected calls only" />
          <Stat label="Cost per minute" value={fmtMoney(cost / mins, 3)} hint="Phone line plus AI" />
          <Stat label="Cost per booking" value={fmtMoney(cost / Math.max(booked, 1), 2)} />
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          <Panel title="Calls per day">
            <div className="flex h-56 items-end gap-3 px-4 pb-3 pt-6">
              {perDay.map((x) => (
                <div key={x.d} className="flex flex-1 flex-col items-center gap-1.5">
                  <span className="num text-xs text-zinc-600">{x.n}</span>
                  <div className="relative w-full max-w-[44px] rounded-t bg-zinc-200" style={{ height: `${(x.n / max) * 150}px` }} title={`${x.n} calls, ${x.b} booked`}>
                    <div className="absolute inset-x-0 bottom-0 rounded-t bg-brand-600" style={{ height: `${(x.b / x.n) * 100}%` }} />
                  </div>
                  <span className="text-xs text-zinc-500">{x.d}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-4 border-t border-zinc-200 px-4 py-2 text-xs text-zinc-500">
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-brand-600" />Booked</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-zinc-200" />Other calls</span>
            </div>
          </Panel>
          <Panel title="Outcomes">
            <ul className="space-y-2.5 px-4 py-4">
              {outcomes.map((o) => (
                <li key={o.key} className="grid grid-cols-[140px_1fr_32px] items-center gap-3 text-sm">
                  <span className="text-zinc-600">{o.label}</span>
                  <div className="h-2 overflow-hidden rounded-full bg-zinc-100"><div className={o.key === "booked" ? "h-full bg-brand-600" : "h-full bg-zinc-400"} style={{ width: `${(o.n / top) * 100}%` }} /></div>
                  <span className="num text-right">{o.n}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </PageBody>
    </>
  );
}
