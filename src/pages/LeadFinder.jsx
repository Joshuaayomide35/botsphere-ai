import { useMemo, useRef, useState } from "react";
import { FileUp, Loader2, MapPin, Search, Star } from "lucide-react";
import { Field, PageBody, PageHeader, Panel, Empty } from "@/components/Page";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Status } from "@/components/ui/status";
import { useStore } from "@/lib/store";
import { CITIES, COUNTRIES, TYPES } from "@/data/sample";
import { fmtPhone, toE164 } from "@/lib/format";

function SaveBar({ count, defaultName, onSave, disabled }) {
  const [name, setName] = useState(defaultName);
  return (
    <div className="flex flex-col gap-2 border-t border-zinc-200 bg-zinc-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-sm text-zinc-600">{count} leads ready to save</span>
      <div className="flex gap-2">
        <Input value={name} onChange={(e) => setName(e.target.value)} className="h-8 w-full sm:w-64" aria-label="List name" />
        <Button size="sm" disabled={disabled || !name.trim()} onClick={() => onSave(name.trim())}>Save as list</Button>
      </div>
    </div>
  );
}

function LeadTable({ rows, dncSet, existing }) {
  return (
    <Table className="min-w-[760px]">
      <TableHeader>
        <TableRow>
          <TableHead>Business</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>City</TableHead>
          <TableHead>Phone</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Rating</TableHead>
          <TableHead>Check</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((l) => (
          <TableRow key={l.id}>
            <TableCell className="font-medium">{l.name}</TableCell>
            <TableCell className="text-zinc-600">{l.type}</TableCell>
            <TableCell className="text-zinc-600">{l.city}</TableCell>
            <TableCell className="num whitespace-nowrap">{l.phone ? fmtPhone(l.phone) : <span className="text-danger">Missing</span>}</TableCell>
            <TableCell className="max-w-[200px] truncate text-zinc-600">{l.email || "—"}</TableCell>
            <TableCell className="num">{l.rating ? <span className="inline-flex items-center gap-1"><Star className="h-3 w-3 fill-zinc-400 text-zinc-400" />{l.rating}</span> : "—"}</TableCell>
            <TableCell>
              {!l.phone ? <Status tone="red">No phone</Status> : dncSet.has(l.phone) ? <Status tone="red">Do not call</Status> : existing.has(l.phone) ? <Status tone="amber">Already saved</Status> : <Status tone="green">Ready</Status>}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function SearchTab() {
  const { leads, dnc, addList } = useStore();
  const [form, setForm] = useState({ country: "Bahamas", city: "Nassau", type: "Restaurant", active: "90", count: "25" });
  const [state, setState] = useState("idle");
  const [results, setResults] = useState([]);
  const dncSet = useMemo(() => new Set(dnc.map((d) => d.phone)), [dnc]);
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));
  const run = () => {
    setState("loading");
    setTimeout(() => {
      const pool = leads.filter((l) => l.type === form.type && (form.active === "any" || l.lastActiveDays <= Number(form.active)));
      const inCity = pool.filter((l) => l.city === form.city);
      setResults((inCity.length ? inCity : pool).slice(0, Number(form.count)));
      setState("done");
    }, 900);
  };
  return (
    <div className="space-y-4">
      <Panel title="Search businesses">
        <div className="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-5">
          <Field label="Country"><Select value={form.country} onValueChange={set("country")}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{COUNTRIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent></Select></Field>
          <Field label="City"><Select value={form.city} onValueChange={set("city")}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{CITIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent></Select></Field>
          <Field label="Business type"><Select value={form.type} onValueChange={set("type")}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent></Select></Field>
          <Field label="Active in the last"><Select value={form.active} onValueChange={set("active")}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{[["30", "30 days"], ["60", "60 days"], ["90", "90 days"], ["180", "180 days"], ["any", "Any time"]].map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent></Select></Field>
          <Field label="How many leads"><Select value={form.count} onValueChange={set("count")}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{["25", "50", "100", "150"].map((v) => <SelectItem key={v} value={v}>{v}</SelectItem>)}</SelectContent></Select></Field>
        </div>
        <div className="flex flex-col gap-2 border-t border-zinc-200 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-1.5 text-xs text-zinc-500"><MapPin className="h-3.5 w-3.5" /> Searches Google Maps listings. Fewer leads come back when not enough businesses pass the "active" check.</p>
          <Button onClick={run} disabled={state === "loading"}>{state === "loading" ? <Loader2 className="animate-spin" /> : <Search />} Find leads</Button>
        </div>
      </Panel>
      {state === "done" && (
        <Panel title={`${results.length} businesses found`}>
          {results.length === 0 ? <Empty>No businesses matched. Try "Any time" or another business type.</Empty> : (
            <>
              <div className="overflow-x-auto p-3"><LeadTable rows={results} dncSet={dncSet} existing={new Set()} /></div>
              <SaveBar count={results.filter((r) => !dncSet.has(r.phone)).length} defaultName={`${form.city} ${form.type.toLowerCase()}s`} onSave={(name) => { addList(name, "Google Maps search", results.filter((r) => !dncSet.has(r.phone))); setState("idle"); }} />
            </>
          )}
        </Panel>
      )}
    </div>
  );
}

function parseCsv(text) {
  const lines = text.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) return [];
  const split = (l) => l.match(/("([^"]|"")*"|[^,]*)(,|$)/g).map((c) => c.replace(/,$/, "").replace(/^"|"$/g, "").replace(/""/g, '"').trim());
  const head = split(lines[0]).map((h) => h.toLowerCase());
  const col = (...names) => head.findIndex((h) => names.some((n) => h.includes(n)));
  const ci = { name: col("business", "company", "name"), phone: col("phone", "tel", "number"), email: col("email"), type: col("type", "category", "industry"), city: col("city", "town", "island") };
  return lines.slice(1).map((l, i) => {
    const c = split(l);
    return { id: `csv_${Date.now()}_${i}`, name: c[ci.name] || "Unnamed business", phone: toE164(c[ci.phone]), email: ci.email >= 0 ? c[ci.email] : "", type: ci.type >= 0 ? c[ci.type] : "Unknown", city: ci.city >= 0 ? c[ci.city] : "", country: "Bahamas", source: "CSV upload", rating: null };
  });
}

const SAMPLE_CSV = "business,phone,email,type,city\nSeabreeze Pharmacy,242 555 0301,info@seabreeze.example.com,Pharmacy,Nassau\nCoral Reef Cleaners,(242) 555-0302,,Cleaning,Nassau\nHarbour Hardware,555 0303,sales@harbourhw.example.com,Hardware,Nassau\nIsland Glow Salon,+1 242 555 0117,,Salon,Nassau\nBluewater Plumbing,242-555-0199,,Plumbing,Freeport\nNo Number Ltd,,hello@nonumber.example.com,Retail,Nassau";

function UploadTab() {
  const { leads, dnc, addList } = useStore();
  const [rows, setRows] = useState(null);
  const [file, setFile] = useState("");
  const input = useRef();
  const dncSet = useMemo(() => new Set(dnc.map((d) => d.phone)), [dnc]);
  const existing = useMemo(() => new Set(leads.map((l) => l.phone)), [leads]);
  const load = (name, text) => { setFile(name); setRows(parseCsv(text)); };
  const clean = (rows || []).filter((r) => r.phone && !dncSet.has(r.phone));
  const dupes = (rows || []).filter((r) => r.phone && existing.has(r.phone)).length;

  return (
    <div className="space-y-4">
      <Panel title="Upload a spreadsheet">
        <div className="space-y-3 p-4">
          <p className="text-sm text-zinc-600">Upload a CSV file with at least a business name and phone column. Phone numbers are cleaned to +1 format, and numbers on the do-not-call list are left out.</p>
          <div className="flex flex-wrap gap-2">
            <input ref={input} type="file" accept=".csv,text/csv" className="hidden" onChange={(e) => { const f = e.target.files[0]; if (f) f.text().then((t) => load(f.name, t)); e.target.value = ""; }} />
            <Button onClick={() => input.current.click()}><FileUp /> Choose CSV file</Button>
            <Button variant="outline" onClick={() => load("sample-leads.csv", SAMPLE_CSV)}>Use sample file</Button>
          </div>
        </div>
      </Panel>
      {rows && (
        <Panel title={`${file}: ${rows.length} rows`}>
          {rows.length === 0 ? <Empty>The file had no rows. Check that the first line holds the column names.</Empty> : (
            <>
              <div className="flex flex-wrap gap-x-5 gap-y-1 px-4 pt-3 text-sm text-zinc-600">
                <span>{clean.length} ready</span>
                <span>{rows.filter((r) => !r.phone).length} missing a phone number</span>
                <span>{rows.filter((r) => r.phone && dncSet.has(r.phone)).length} on do-not-call</span>
                <span>{dupes} already in another list</span>
              </div>
              <div className="overflow-x-auto p-3"><LeadTable rows={rows} dncSet={dncSet} existing={existing} /></div>
              <SaveBar count={clean.length} defaultName={file.replace(/\.csv$/i, "")} disabled={clean.length === 0} onSave={(name) => { addList(name, "CSV upload", clean); setRows(null); }} />
            </>
          )}
        </Panel>
      )}
    </div>
  );
}

export default function LeadFinder() {
  return (
    <>
      <PageHeader title="Lead finder" icon={Search} description="Find businesses to call, or bring your own list." />
      <PageBody>
        <Tabs defaultValue="search">
          <TabsList>
            <TabsTrigger value="search">Search Google Maps</TabsTrigger>
            <TabsTrigger value="upload">Upload CSV</TabsTrigger>
          </TabsList>
          <TabsContent value="search"><SearchTab /></TabsContent>
          <TabsContent value="upload"><UploadTab /></TabsContent>
        </Tabs>
      </PageBody>
    </>
  );
}
