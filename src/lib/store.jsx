import { createContext, useContext, useMemo, useState } from "react";
import { AGENTS, AGENT_TEMPLATES, CALLS, DNC, KNOWLEDGE, LEAD_POOL, LISTS, NUMBERS, RUNS, WORKSPACES } from "@/data/sample";

// In-memory demo store. Everything resets on reload; Phase 2 moves this to the database.
const Ctx = createContext(null);

export function StoreProvider({ children }) {
  const [workspace, setWorkspace] = useState(WORKSPACES[0]);
  const [agents, setAgents] = useState(AGENTS);
  const [leads, setLeads] = useState(LEAD_POOL);
  const [lists, setLists] = useState(LISTS);
  const [runs, setRuns] = useState(RUNS);
  const [dnc, setDnc] = useState(DNC);
  const [numbers] = useState(NUMBERS);
  const [knowledge] = useState(KNOWLEDGE);
  const [calls] = useState(CALLS);
  const [toast, setToast] = useState(null);
  const [recent, setRecent] = useState([
    { kind: "Agent", label: "Let's Go Bahama Booking", detail: "Inbound and outbound", to: "/agents/agt_booking" },
    { kind: "Call run", label: "Real estate follow-up", detail: "Running", to: "/runs" },
    { kind: "Lead list", label: "Nassau restaurants", detail: "8 leads", to: "/leads/lists" },
    { kind: "Agent", label: "Island Agent Outreach", detail: "Outbound", to: "/agents/agt_outreach" },
  ]);

  const api = useMemo(() => {
    const notify = (msg) => { setToast(msg); clearTimeout(window.__toast); window.__toast = setTimeout(() => setToast(null), 2800); };
    return {
      notify,
      saveAgent: (agent) => { setAgents((a) => a.map((x) => (x.id === agent.id ? { ...agent, edited: new Date().toISOString() } : x))); notify("Agent saved"); },
      createAgent: (name, templateKey = "outreach") => {
        const id = `agt_${Date.now()}`;
        const t = AGENT_TEMPLATES.find((x) => x.key === templateKey) || AGENT_TEMPLATES[1];
        const base = AGENTS.find((a) => a.id === t.from) || AGENTS[1];
        setAgents((a) => [...a, { ...base, id, name, direction: t.direction, prompt: t.prompt || base.prompt, welcome: t.welcome || base.welcome, status: "draft", phone: null, edited: new Date().toISOString() }]);
        return id;
      },
      visit: (item) => setRecent((r) => [item, ...r.filter((x) => x.to !== item.to || x.label !== item.label)].slice(0, 6)),
      addList: (name, source, newLeads) => {
        const id = `lst_${Date.now()}`;
        setLeads((all) => {
          const known = new Set(all.map((l) => l.phone));
          return [...all, ...newLeads.filter((l) => !known.has(l.phone))];
        });
        setLists((ls) => [{ id, name, source, created: new Date().toISOString().slice(0, 10), leadIds: newLeads.map((l) => l.id) }, ...ls]);
        notify(`List "${name}" saved with ${newLeads.length} leads`);
        return id;
      },
      createRun: (run) => { setRuns((r) => [{ ...run, id: `run_${Date.now()}`, status: "scheduled" }, ...r]); notify("Call run scheduled"); },
      setRunStatus: (id, status) => { setRuns((r) => r.map((x) => (x.id === id ? { ...x, status } : x))); notify(status === "paused" ? "Call run paused" : "Call run resumed"); },
      addDnc: (phone, reason) => { setDnc((d) => (d.some((x) => x.phone === phone) ? d : [{ phone, reason, added: new Date().toISOString().slice(0, 10), by: "Graham" }, ...d])); notify("Number added to do-not-call list"); },
      removeDnc: (phone) => { setDnc((d) => d.filter((x) => x.phone !== phone)); notify("Number removed from do-not-call list"); },
      setWorkspace,
    };
  }, []);

  const value = { recent, workspace, agents, leads, lists, runs, dnc, numbers, knowledge, calls, toast, ...api };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useStore = () => useContext(Ctx);
