import { useState } from "react";
import { Link } from "react-router-dom";
import { ListChecks, Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { FilterButton, SortHead, useSort } from "@/components/TableKit";
import { PageBody, PageHeader } from "@/components/Page";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetBody, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Status, Tag } from "@/components/ui/status";
import { useStore } from "@/lib/store";
import { fmtDate, fmtPhone } from "@/lib/format";

export default function LeadLists() {
  const { lists, leads, dnc, calls, runs, visit } = useStore();
  const [open, setOpen] = useState(null);
  const [q, setQ] = useState("");
  const [source, setSource] = useState("all");
  const dncSet = new Set(dnc.map((d) => d.phone));
  const byId = new Map(leads.map((l) => [l.id, l]));
  const lastCall = (leadId) => calls.find((c) => c.lead === leadId);
  const list = lists.find((l) => l.id === open);
  const rows = lists.filter((l) => (source === "all" || l.source === source) && l.name.toLowerCase().includes(q.toLowerCase()));
  const { sorted, sort, toggle } = useSort(rows, { key: "created", dir: "desc" }, { size: (l) => l.leadIds.length });

  return (
    <>
      <PageHeader title="Lead lists" icon={ListChecks} actions={<Button asChild><Link to="/leads/find"><Plus /> Find leads</Link></Button>} />
      <PageBody className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-400" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by list name" className="pl-8" />
          </div>
          <FilterButton label="Source" value={source} onChange={setSource} options={[...new Set(lists.map((l) => l.source))].map((v) => ({ value: v, label: v }))} />
          <span className="ml-auto text-sm text-zinc-500">{rows.length} {rows.length === 1 ? "list" : "lists"}</span>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <SortHead label="List name" k="name" sort={sort} toggle={toggle} />
              <TableHead>Source</TableHead>
              <SortHead label="Leads" k="size" sort={sort} toggle={toggle} />
              <TableHead>Do not call</TableHead>
              <TableHead>Used in</TableHead>
              <SortHead label="Created" k="created" sort={sort} toggle={toggle} />
            </TableRow>
          </TableHeader>
          <TableBody>
            {sorted.map((l) => {
              const used = runs.filter((r) => r.list === l.id);
              const blocked = l.leadIds.filter((id) => dncSet.has(byId.get(id)?.phone)).length;
              return (
                <TableRow key={l.id} className="cursor-pointer" onClick={() => { setOpen(l.id); visit({ kind: "Lead list", label: l.name, detail: `${l.leadIds.length} leads`, to: "/leads/lists" }); }}>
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
