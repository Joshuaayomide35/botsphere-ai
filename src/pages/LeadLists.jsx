import { useState } from "react";
import { Link } from "react-router-dom";
import { ListChecks, Plus } from "lucide-react";
import { PageBody, PageHeader } from "@/components/Page";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetBody, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Status, Tag } from "@/components/ui/status";
import { useStore } from "@/lib/store";
import { fmtDate, fmtPhone } from "@/lib/format";

export default function LeadLists() {
  const { lists, leads, dnc, calls, runs } = useStore();
  const [open, setOpen] = useState(null);
  const dncSet = new Set(dnc.map((d) => d.phone));
  const byId = new Map(leads.map((l) => [l.id, l]));
  const lastCall = (leadId) => calls.find((c) => c.lead === leadId);
  const list = lists.find((l) => l.id === open);

  return (
    <>
      <PageHeader title="Lead lists" icon={ListChecks} actions={<Button asChild><Link to="/leads/find"><Plus /> Find leads</Link></Button>} />
      <PageBody>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>List name</TableHead>
              <TableHead>Source</TableHead>
              <TableHead>Leads</TableHead>
              <TableHead>Do not call</TableHead>
              <TableHead>Used in</TableHead>
              <TableHead>Created</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {lists.map((l) => {
              const used = runs.filter((r) => r.list === l.id);
              const blocked = l.leadIds.filter((id) => dncSet.has(byId.get(id)?.phone)).length;
              return (
                <TableRow key={l.id} className="cursor-pointer" onClick={() => setOpen(l.id)}>
                  <TableCell className="font-medium">{l.name}</TableCell>
                  <TableCell><Tag>{l.source}</Tag></TableCell>
                  <TableCell className="num">{l.leadIds.length}</TableCell>
                  <TableCell className="num">{blocked}</TableCell>
                  <TableCell className="text-zinc-600">{used.length ? used.map((r) => r.name).join(", ") : "Not used yet"}</TableCell>
                  <TableCell className="num text-zinc-500">{fmtDate(l.created)}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </PageBody>
      <Sheet open={!!list} onOpenChange={(v) => !v && setOpen(null)}>
        <SheetContent className="sm:max-w-xl">
          {list && (
            <>
              <SheetHeader>
                <SheetTitle>{list.name}</SheetTitle>
                <SheetDescription>{list.leadIds.length} leads · {list.source} · {fmtDate(list.created)}</SheetDescription>
              </SheetHeader>
              <SheetBody className="p-3">
                <Table>
                  <TableHeader><TableRow><TableHead>Business</TableHead><TableHead>Phone</TableHead><TableHead>Last result</TableHead></TableRow></TableHeader>
                  <TableBody>
                    {list.leadIds.map((id) => byId.get(id)).filter(Boolean).map((l) => {
                      const c = lastCall(l.id);
                      return (
                        <TableRow key={l.id}>
                          <TableCell><div className="font-medium">{l.name}</div><div className="text-xs text-zinc-500">{l.type} · {l.city}</div></TableCell>
                          <TableCell className="num whitespace-nowrap">{fmtPhone(l.phone)}</TableCell>
                          <TableCell>{dncSet.has(l.phone) ? <Status tone="red">Do not call</Status> : c ? <span className="text-zinc-600">{c.summary.split(".")[0]}</span> : <Status>Not called</Status>}</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </SheetBody>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
