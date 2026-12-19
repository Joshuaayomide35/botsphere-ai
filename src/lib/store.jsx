import { createContext, useContext, useMemo, useState } from "react";
import { AGENTS, CALLS, DNC, KNOWLEDGE, LEAD_POOL, LISTS, NUMBERS, RUNS, WORKSPACES } from "@/data/sample";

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

  const api = useMemo(() => {
    const notify = (msg) => { setToast(msg); clearTimeout(window.__toast); window.__toast = setTimeout(() => setToast(null), 2800); };
    return {
      notify,
      saveAgent: (agent) => { setAgents((a) => a.map((x) => (x.id === agent.id ? { ...agent, edited: new Date().toISOString() } : x))); notify("Agent saved"); },
      createAgent: (name) => {
        const id = `agt_${Date.now()}`;
        setAgents((a) => [...a, { ...AGENTS[1], id, name, status: "draft", phone: null, edited: new Date().toISOString() }]);
        return id;
      },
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

  const value = { workspace, agents, leads, lists, runs, dnc, numbers, knowledge, calls, toast, ...api };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useStore = () => useContext(Ctx);
