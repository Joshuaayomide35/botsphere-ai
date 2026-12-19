import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bot, MoreHorizontal, Plus, Search } from "lucide-react";
import { PageBody, PageHeader } from "@/components/Page";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Status, Tag } from "@/components/ui/status";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useStore } from "@/lib/store";
import { AGENT_TEMPLATES, VOICES } from "@/data/sample";
import { cn } from "@/lib/utils";
import { fmtDateTime, fmtPhone } from "@/lib/format";

export function VoiceChip({ id }) {
  const v = VOICES.find((x) => x.id === id);
  if (!v) return null;
  return (
    <span className="inline-flex items-center gap-2">
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-50 text-[11px] font-semibold text-brand-800">{v.name[0]}</span>
      {v.name}
    </span>
  );
}

export default function Agents() {
  const { agents, createAgent } = useStore();
  const [q, setQ] = useState("");
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState("");
  const [tpl, setTpl] = useState("outreach");
  const nav = useNavigate();
  const rows = agents.filter((a) => a.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <PageHeader
        title="Agents"
        icon={Bot}
        actions={<>
          <div className="relative w-full sm:w-60">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-400" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search agents" className="pl-8" />
          </div>
          <Button onClick={() => setCreating(true)}><Plus /> Create agent</Button>
        </>}
      />
      <PageBody>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Agent name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Calls</TableHead>
              <TableHead>Voice</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Edited</TableHead>
              <TableHead className="w-10" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((a) => (
              <TableRow key={a.id} className="cursor-pointer" onClick={() => nav(`/agents/${a.id}`)}>
                <TableCell>
                  <span className="flex items-center gap-2.5 font-medium">
                    <span className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-200 bg-white"><Bot className="h-4 w-4 text-brand-600" /></span>
                    {a.name}
                  </span>
                </TableCell>
                <TableCell><Tag>{a.type}</Tag></TableCell>
                <TableCell className="text-zinc-600">{a.direction}</TableCell>
                <TableCell><VoiceChip id={a.voice} /></TableCell>
                <TableCell>{a.phone ? <span className="num rounded-full border border-zinc-200 px-2.5 py-1">{fmtPhone(a.phone)}</span> : <span className="text-zinc-400">No number</span>}</TableCell>
                <TableCell>{a.status === "live" ? <Status tone="green">Live</Status> : <Status>Draft</Status>}</TableCell>
                <TableCell className="num whitespace-nowrap text-zinc-500">{fmtDateTime(a.edited)}</TableCell>
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <DropdownMenu>
                    <DropdownMenuTrigger aria-label="Agent actions" className="rounded p-1 text-zinc-500 hover:bg-zinc-100"><MoreHorizontal className="h-4 w-4" /></DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onSelect={() => nav(`/agents/${a.id}`)}>Edit agent</DropdownMenuItem>
                      <DropdownMenuItem onSelect={() => nav("/calls")}>View calls</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </PageBody>
      <Dialog open={creating} onOpenChange={setCreating}>
        <DialogContent className="max-w-lg">
          <DialogTitle>Create agent</DialogTitle>
          <DialogDescription>Pick a template to start from. You can change everything in the editor.</DialogDescription>
          <div className="grid gap-2 sm:grid-cols-2">
            {AGENT_TEMPLATES.map((t) => (
              <button key={t.key} onClick={() => setTpl(t.key)} className={cn("rounded-md border px-3 py-2 text-left", tpl === t.key ? "border-zinc-900 bg-zinc-50" : "border-zinc-200 hover:bg-zinc-50")}>
                <div className="text-sm font-medium">{t.name}</div>
                <div className="text-xs text-zinc-500">{t.direction}</div>
              </button>
            ))}
          </div>
          <Input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="Agent name, e.g. Restaurant outreach" />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setCreating(false)}>Cancel</Button>
            <Button disabled={!name.trim()} onClick={() => { const id = createAgent(name.trim(), tpl); setCreating(false); setName(""); nav(`/agents/${id}`); }}>Create agent</Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
