import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AlertTriangle, ArrowLeft, BookOpen, Braces, Clock, FileSearch, Mic, PhoneCall, Play, ShieldCheck, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Status } from "@/components/ui/status";
import { useStore } from "@/lib/store";
import { MODELS, TOOLS, VOICES } from "@/data/sample";
import { fmtPhone } from "@/lib/format";

const AI_WORDS = /\b(ai|a\.i\.|artificial intelligence|virtual assistant|automated assistant)\b/i;

const TEST_SCRIPT = [
  ["agent", null],
  ["user", "Hi, I'd like to book the island tour for Saturday."],
  ["agent", "Happy to help. Can I get your name, please?"],
  ["user", "It's Joshua."],
  ["agent", "Thanks, Joshua. I have Saturday at 9:00 AM or 1:00 PM free. Which works for you?"],
  ["user", "Nine is good."],
  ["agent", "Great. That's Joshua, the island tour, Saturday at 9:00 AM. Shall I book it?"],
];

export default function AgentEditor() {
  const { id } = useParams();
  const { agents, saveAgent, knowledge, visit } = useStore();
  const original = agents.find((a) => a.id === id);
  const [a, setA] = useState(original);
  const [test, setTest] = useState([]);
  useEffect(() => { setA(original); if (original) visit({ kind: "Agent", label: original.name, detail: original.direction, to: `/agents/${original.id}` }); }, [id]);
  if (!a) return <div className="p-6 text-sm text-zinc-500">This agent does not exist. <Link className="text-brand-700 underline" to="/agents">Back to agents</Link></div>;

  const set = (k, v) => setA((x) => ({ ...x, [k]: v }));
  const disclosesAi = AI_WORDS.test(a.welcome);
  const dirty = JSON.stringify(a) !== JSON.stringify(original);
  const runTest = () => {
    setTest([]);
    TEST_SCRIPT.forEach(([who, text], i) => setTimeout(() => setTest((t) => [...t, [who, text ?? a.welcome]]), i * 450));
  };

  return (
    <div className="flex flex-col xl:h-full">
      <div className="flex flex-wrap items-center gap-2 border-b border-zinc-200 px-4 py-2.5">
        <Link to="/agents" aria-label="Back to agents" className="rounded p-1.5 text-zinc-500 hover:bg-zinc-100"><ArrowLeft className="h-4 w-4" /></Link>
        <Input value={a.name} onChange={(e) => set("name", e.target.value)} className="h-8 w-auto min-w-[220px] border-transparent px-1.5 text-base font-semibold hover:border-zinc-200" aria-label="Agent name" />
        {a.status === "live" ? <Status tone="green">Live</Status> : <Status>Draft</Status>}
        <div className="ml-auto flex items-center gap-2">
          <span className="hidden text-xs text-zinc-500 md:inline">Est. cost <span className="num text-zinc-700">${a.costPerMin.toFixed(3)}/min</span> before phone line</span>
          <Button variant="outline" size="sm" onClick={runTest}><Play /> Test</Button>
          <Button size="sm" disabled={!dirty || !disclosesAi} onClick={() => saveAgent(a)}>Save changes</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:min-h-0 xl:flex-1 xl:grid-cols-[minmax(0,1fr)_360px_320px] xl:overflow-hidden">
        {/* Prompt column */}
        <div className="flex flex-col border-zinc-200 xl:min-h-0 xl:border-r">
          <div className="flex flex-wrap items-center gap-2 border-b border-zinc-200 px-4 py-2.5">
            <Select value={a.model} onValueChange={(v) => set("model", v)}>
              <SelectTrigger className="h-8 w-36"><SelectValue /></SelectTrigger>
              <SelectContent>{MODELS.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent>
            </Select>
            <Select value={a.voice} onValueChange={(v) => set("voice", v)}>
              <SelectTrigger className="h-8 w-56"><SelectValue /></SelectTrigger>
              <SelectContent>{VOICES.map((v) => <SelectItem key={v.id} value={v.id}>{v.name} · {v.accent}</SelectItem>)}</SelectContent>
            </Select>
            <Select value={a.language} onValueChange={(v) => set("language", v)}>
              <SelectTrigger className="h-8 w-36"><SelectValue /></SelectTrigger>
              <SelectContent>{["English (US)", "English (UK)", "Spanish"].map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="flex min-h-[420px] flex-1 flex-col gap-3 p-4">
            <label className="text-sm font-medium" htmlFor="prompt">Prompt</label>
            <Textarea id="prompt" value={a.prompt} onChange={(e) => set("prompt", e.target.value)} className="min-h-[320px] flex-1 resize-y xl:resize-none font-mono text-[13px] leading-relaxed" />
            <div className="space-y-1.5">
              <label className="text-sm font-medium" htmlFor="welcome">Opening line</label>
              <Input id="welcome" value={a.welcome} onChange={(e) => set("welcome", e.target.value)} />
              {disclosesAi ? (
                <p className="flex items-center gap-1.5 text-xs text-zinc-500"><ShieldCheck className="h-3.5 w-3.5 text-success" /> Says it is an AI. Required before the agent can go live.</p>
              ) : (
                <p className="flex items-center gap-1.5 text-xs text-danger"><AlertTriangle className="h-3.5 w-3.5" /> The opening line must say the caller is an AI (for example "an AI assistant"). Add it to save.</p>
              )}
            </div>
          </div>
        </div>

        {/* Settings column */}
        <div className="border-t border-zinc-200 px-4 xl:min-h-0 xl:overflow-y-auto xl:border-r xl:border-t-0">
          <Accordion type="multiple" defaultValue={["tools"]}>
            <AccordionItem value="tools">
              <AccordionTrigger icon={Wrench}>Functions</AccordionTrigger>
              <AccordionContent className="space-y-2">
                {Object.entries(TOOLS).map(([key, t]) => (
                  <div key={key} className="flex items-start justify-between gap-3 rounded-md border border-zinc-200 px-3 py-2">
                    <div>
                      <div className="num text-[12px]">{key}</div>
                      <div className="text-xs text-zinc-500">{t.detail}</div>
                    </div>
                    <Switch aria-label={t.label} checked={a.tools.includes(key)} onCheckedChange={(on) => set("tools", on ? [...a.tools, key] : a.tools.filter((x) => x !== key))} />
                  </div>
                ))}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="kb">
              <AccordionTrigger icon={BookOpen}>Knowledge base</AccordionTrigger>
              <AccordionContent className="space-y-1.5">
                {knowledge.filter((k) => k.agents.includes(a.id)).map((k) => <div key={k.id} className="rounded-md border border-zinc-200 px-3 py-2 text-sm">{k.name}</div>)}
                <Link to="/knowledge" className="inline-block text-xs text-brand-700 hover:underline">Manage knowledge base</Link>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="call">
              <AccordionTrigger icon={PhoneCall}>Call settings</AccordionTrigger>
              <AccordionContent className="space-y-3">
                <label className="flex items-center justify-between gap-3 text-sm">Maximum call length (minutes)
                  <Input type="number" min={1} max={30} value={a.maxMinutes} onChange={(e) => set("maxMinutes", Number(e.target.value))} className="h-8 w-20" />
                </label>
                <label className="block space-y-1.5 text-sm">When voicemail answers
                  <Select value={a.voicemail} onValueChange={(v) => set("voicemail", v)}>
                    <SelectTrigger className="h-8"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hang_up">Hang up (no charge after detection)</SelectItem>
                      <SelectItem value="leave_message">Leave a short message</SelectItem>
                    </SelectContent>
                  </Select>
                </label>
                <div className="text-xs text-zinc-500">Phone number: <span className="num text-zinc-700">{a.phone ? fmtPhone(a.phone) : "none"}</span></div>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="speech">
              <AccordionTrigger icon={Mic}>Speech settings</AccordionTrigger>
              <AccordionContent className="space-y-2 text-sm text-zinc-600">
                <p>Speech to text: Deepgram nova-3</p>
                <p>Background noise reduction: on</p>
                <p>Interruptions: the agent stops talking when the caller speaks</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="extract">
              <AccordionTrigger icon={FileSearch}>Post-call extraction</AccordionTrigger>
              <AccordionContent className="flex flex-wrap gap-1.5">
                {["contact_name", "contact_phone", "contact_email", "outcome", "booking_time", "callback_time", "notes"].map((f) => <span key={f} className="num rounded border border-zinc-200 px-1.5 py-0.5 text-[12px]">{f}</span>)}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="safety">
              <AccordionTrigger icon={ShieldCheck}>Safety rules</AccordionTrigger>
              <AccordionContent className="space-y-2.5">
                {["Says it is an AI in the opening line", "Never pretends to be human", "Adds the number to do-not-call when asked, then ends the call"].map((r) => (
                  <div key={r} className="flex items-center justify-between gap-3 text-sm"><span>{r}</span><Switch checked disabled aria-label={r} /></div>
                ))}
                <p className="text-xs text-zinc-500">These are always on for every agent.</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="webhook" className="border-b-0">
              <AccordionTrigger icon={Braces}>Webhook</AccordionTrigger>
              <AccordionContent className="text-sm text-zinc-600">Call results are saved to Botsphere automatically. An extra webhook can be added in Phase 2.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        {/* Test column */}
        <div className="flex min-h-[320px] flex-col border-t border-zinc-200 xl:border-t-0">
          <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-2.5">
            <span className="text-sm font-medium">Test conversation</span>
            <span className="text-xs text-zinc-500">Sample, no call made</span>
          </div>
          <div className="flex-1 space-y-2.5 overflow-y-auto p-4">
            {test.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-sm text-zinc-500">
                <Mic className="h-8 w-8 text-zinc-300" />
                <p>Play a sample conversation to see how the agent opens and books.</p>
                <Button variant="outline" size="sm" onClick={runTest}><Play /> Run test</Button>
              </div>
            ) : (
              test.map(([who, text], i) => (
                <div key={i} className={who === "agent" ? "mr-6 rounded-md border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm" : "ml-6 rounded-md bg-zinc-900 px-3 py-2 text-sm text-white"}>
                  {text}
                </div>
              ))
            )}
          </div>
          <div className="flex items-center gap-1.5 border-t border-zinc-200 px-4 py-2.5 text-xs text-zinc-500"><Clock className="h-3.5 w-3.5" /> Live test calls start in Phase 2</div>
        </div>
      </div>
    </div>
  );
}
