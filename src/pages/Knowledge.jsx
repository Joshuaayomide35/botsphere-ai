import { BookOpen, Plus } from "lucide-react";
import { PageBody, PageHeader } from "@/components/Page";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Tag } from "@/components/ui/status";
import { useStore } from "@/lib/store";
import { fmtDate } from "@/lib/format";

export default function Knowledge() {
  const { knowledge, agents } = useStore();
  return (
    <>
      <PageHeader title="Knowledge base" icon={BookOpen} description="What your agents can look up during a call: your website, price lists and FAQs." actions={<Button><Plus /> Add source</Button>} />
      <PageBody>
        <Table>
          <TableHeader><TableRow><TableHead>Source</TableHead><TableHead>Type</TableHead><TableHead>Pages or files</TableHead><TableHead>Used by</TableHead><TableHead>Updated</TableHead></TableRow></TableHeader>
          <TableBody>
            {knowledge.map((k) => (
              <TableRow key={k.id}>
                <TableCell className="font-medium">{k.name}</TableCell>
                <TableCell><Tag>{k.type}</Tag></TableCell>
                <TableCell className="num">{k.items}</TableCell>
                <TableCell className="text-zinc-600">{k.agents.map((id) => agents.find((a) => a.id === id)?.name).join(", ")}</TableCell>
                <TableCell className="num text-zinc-500">{fmtDate(k.updated)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </PageBody>
    </>
  );
}
