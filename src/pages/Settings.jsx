import { useState } from "react";
import { Settings as SettingsIcon, Trash2 } from "lucide-react";
import { Field, PageBody, PageHeader, Panel } from "@/components/Page";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Status } from "@/components/ui/status";
import { useStore } from "@/lib/store";
import { fmtDate, fmtPhone, toE164 } from "@/lib/format";

function DncTab() {
  const { dnc, addDnc, removeDnc } = useStore();
  const [num, setNum] = useState("");
  const clean = toE164(num);
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input value={num} onChange={(e) => setNum(e.target.value)} placeholder="Phone number, e.g. 242 555 0199" className="sm:w-72" />
        <Button disabled={!clean} onClick={() => { addDnc(clean, "Added by Graham"); setNum(""); }}>Add to do-not-call</Button>
      </div>
      <Table>
        <TableHeader><TableRow><TableHead>Phone</TableHead><TableHead>Reason</TableHead><TableHead>Added by</TableHead><TableHead>Date</TableHead><TableHead className="w-10" /></TableRow></TableHeader>
        <TableBody>
          {dnc.map((d) => (
            <TableRow key={d.phone}>
              <TableCell className="num">{fmtPhone(d.phone)}</TableCell>
              <TableCell className="text-zinc-600">{d.reason}</TableCell>
              <TableCell className="text-zinc-600">{d.by}</TableCell>
              <TableCell className="num text-zinc-500">{fmtDate(d.added)}</TableCell>
              <TableCell><button aria-label={`Remove ${d.phone}`} onClick={() => removeDnc(d.phone)} className="rounded p-1 text-zinc-500 hover:bg-zinc-100 hover:text-danger"><Trash2 className="h-4 w-4" /></button></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default function Settings() {
  const { workspace, notify } = useStore();
  return (
    <>
      <PageHeader title="Settings" icon={SettingsIcon} />
      <PageBody>
        <Tabs defaultValue="business">
          <TabsList className="overflow-x-auto">
            <TabsTrigger value="business">Business</TabsTrigger>
            <TabsTrigger value="rules">Calling rules</TabsTrigger>
            <TabsTrigger value="dnc">Do-not-call list</TabsTrigger>
            <TabsTrigger value="engine">Calling engine</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
          </TabsList>
          <TabsContent value="business">
            <Panel className="max-w-2xl">
              <div className="grid gap-4 p-4 sm:grid-cols-2">
                <Field label="Business name"><Input defaultValue={workspace.name} /></Field>
                <Field label="Website"><Input defaultValue="letsgobahama.com" /></Field>
                <Field label="Time zone"><Input defaultValue="Eastern Time (Nassau)" /></Field>
                <Field label="Bookings calendar"><Input defaultValue="Google Calendar: team.islandagent@gmail.com" /></Field>
              </div>
              <div className="flex justify-end border-t border-zinc-200 px-4 py-3"><Button onClick={() => notify("Business details saved")}>Save changes</Button></div>
            </Panel>
          </TabsContent>
          <TabsContent value="rules">
            <Panel className="max-w-2xl">
              <div className="divide-y divide-zinc-200">
                {[["Opening line must say the caller is an AI", true, true], ["Stop and add to do-not-call when asked", true, true], ["Never call outside the lead's local calling hours", true, true], ["Hang up when voicemail is detected", true, false], ["Skip leads called in the last 30 days", false, false]].map(([label, on, locked]) => (
                  <div key={label} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                    <span>{label}{locked && <span className="ml-2 text-xs text-zinc-500">Always on</span>}</span>
                    <Switch defaultChecked={on} disabled={locked} aria-label={label} />
                  </div>
                ))}
              </div>
              <div className="grid gap-4 border-t border-zinc-200 p-4 sm:grid-cols-3">
                <Field label="Earliest call"><Input type="time" defaultValue="09:30" /></Field>
                <Field label="Latest call"><Input type="time" defaultValue="17:00" /></Field>
                <Field label="Most tries per lead"><Input type="number" defaultValue={3} min={1} max={5} /></Field>
              </div>
            </Panel>
          </TabsContent>
          <TabsContent value="dnc"><DncTab /></TabsContent>
          <TabsContent value="engine">
            <div className="grid max-w-3xl gap-4 sm:grid-cols-2">
              <Panel>
                <div className="space-y-2 p-4">
                  <div className="flex items-center justify-between"><span className="font-medium">Vapi</span><Status tone="green">In use</Status></div>
                  <p className="text-sm text-zinc-600">Runs today's calls. Proven with real bookings on the main line.</p>
                  <p className="num text-xs text-zinc-500">≈ $0.10/min before the phone line</p>
                </div>
              </Panel>
              <Panel>
                <div className="space-y-2 p-4">
                  <div className="flex items-center justify-between"><span className="font-medium">Botsphere engine</span><Status tone="blue">In build</Status></div>
                  <p className="text-sm text-zinc-600">Our own calling engine. Switched on only after it matches Vapi on the same test calls.</p>
                  <p className="num text-xs text-zinc-500">≈ $0.06/min before the phone line</p>
                </div>
              </Panel>
            </div>
          </TabsContent>
          <TabsContent value="team">
            <Table className="max-w-3xl">
              <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Email</TableHead><TableHead>Role</TableHead></TableRow></TableHeader>
              <TableBody>
                <TableRow><TableCell className="font-medium">Graham</TableCell><TableCell className="text-zinc-600">team.islandagent@gmail.com</TableCell><TableCell>Admin</TableCell></TableRow>
                <TableRow><TableCell className="font-medium">Joshua</TableCell><TableCell className="text-zinc-600">Builder</TableCell><TableCell>Admin</TableCell></TableRow>
              </TableBody>
            </Table>
          </TabsContent>
        </Tabs>
      </PageBody>
    </>
  );
}
