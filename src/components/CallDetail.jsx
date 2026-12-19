import { Sheet, SheetBody, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Status } from "@/components/ui/status";
import { OUTCOME } from "@/data/sample";
import { useStore } from "@/lib/store";
import { fmtDateTime, fmtDuration, fmtMoney, fmtPhone } from "@/lib/format";
import { CalendarCheck } from "lucide-react";

export default function CallDetail({ call, onClose }) {
  const { agents, runs } = useStore();
  if (!call) return null;
  const agent = agents.find((a) => a.id === call.agent);
  const run = runs.find((r) => r.id === call.run);
  const o = OUTCOME[call.outcome];
  const rows = [
    ["Phone", <span className="num">{fmtPhone(call.phone)}</span>],
    ["Direction", call.direction],
    ["Agent", agent?.name],
    ["Call run", run?.name || "—"],
    ["Duration", <span className="num">{fmtDuration(call.seconds)}</span>],
    ["Cost", <span className="num">{fmtMoney(call.cost)}</span>],
    ["End reason", call.endReason],
    ["Call ID", <span className="num text-xs">{call.id}</span>],
  ];
  return (
    <Sheet open={!!call} onOpenChange={(v) => !v && onClose()}>
      <SheetContent className="sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>{call.business}</SheetTitle>
          <SheetDescription>{fmtDateTime(call.time)}</SheetDescription>
          <div className="mt-2"><Status tone={o.tone}>{o.label}</Status></div>
        </SheetHeader>
        <SheetBody className="space-y-5">
          {call.booking && (
            <div className="flex items-center gap-2 rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-900">
              <CalendarCheck className="h-4 w-4" /> Booked in Google Calendar: {call.booking}
            </div>
          )}
          <section>
            <h3 className="mb-1.5 text-sm font-medium">Summary</h3>
            <p className="text-sm text-zinc-600">{call.summary}</p>
          </section>
          <dl className="grid grid-cols-[110px_1fr] gap-x-3 gap-y-2 rounded-md border border-zinc-200 p-3 text-sm">
            {rows.map(([k, v]) => (<div key={k} className="contents"><dt className="text-zinc-500">{k}</dt><dd className="min-w-0 break-words">{v}</dd></div>))}
          </dl>
          <section>
            <h3 className="mb-2 text-sm font-medium">Transcript</h3>
            {call.seconds === 0 ? (
              <p className="text-sm text-zinc-500">The call did not connect, so there is no transcript.</p>
            ) : (
              <ol className="space-y-2.5">
                {call.transcript.map(([who, text], i) => (
                  <li key={i} className="grid grid-cols-[52px_1fr] gap-2 text-sm">
                    <span className={who === "agent" ? "text-brand-700" : "text-zinc-500"}>{who === "agent" ? "Agent" : "Caller"}</span>
                    <span className="text-zinc-800">{text}</span>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </SheetBody>
      </SheetContent>
    </Sheet>
  );
}
