import { Phone, Plus } from "lucide-react";
import { PageBody, PageHeader } from "@/components/Page";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Status, Tag } from "@/components/ui/status";
import { useStore } from "@/lib/store";
import { fmtPhone } from "@/lib/format";

export default function PhoneNumbers() {
  const { numbers, agents } = useStore();
  const name = (id) => agents.find((a) => a.id === id)?.name || "—";
  return (
    <>
      <PageHeader title="Phone numbers" icon={Phone} description={`${numbers.length} numbers. Each number can answer with one agent and call out with another.`} actions={<Button><Plus /> Add number</Button>} />
      <PageBody className="space-y-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Number</TableHead>
              <TableHead>Nickname</TableHead>
              <TableHead>Inbound agent</TableHead>
              <TableHead>Outbound agent</TableHead>
              <TableHead>Provider</TableHead>
              <TableHead>Monthly</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {numbers.map((n) => (
              <TableRow key={n.id}>
                <TableCell className="num whitespace-nowrap">{fmtPhone(n.number)}</TableCell>
                <TableCell>{n.nickname}</TableCell>
                <TableCell className="text-zinc-600">{name(n.inbound)}</TableCell>
                <TableCell className="text-zinc-600">{name(n.outbound)}</TableCell>
                <TableCell><Tag>{n.provider}</Tag></TableCell>
                <TableCell className="num">{n.monthly ? `$${n.monthly.toFixed(2)}` : "—"}</TableCell>
                <TableCell>{n.status === "active" ? <Status tone="green">Active</Status> : <Status tone="blue">Planned</Status>}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <p className="max-w-2xl text-sm text-zinc-500">A Bahamas (242) number usually gets more answers from local businesses than a US number. Calls to the Bahamas cost about $0.42–0.46 a minute on Twilio, so we will compare carriers before buying one.</p>
      </PageBody>
    </>
  );
}
