import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./index.css";
import Shell from "@/layout/Shell";
import { StoreProvider } from "@/lib/store";
import Home from "@/pages/Home";
import LeadFinder from "@/pages/LeadFinder";
import LeadLists from "@/pages/LeadLists";
import Agents from "@/pages/Agents";
import AgentEditor from "@/pages/AgentEditor";
import Knowledge from "@/pages/Knowledge";
import PhoneNumbers from "@/pages/PhoneNumbers";
import CallRuns from "@/pages/CallRuns";
import Calls from "@/pages/Calls";
import Analytics from "@/pages/Analytics";
import Settings from "@/pages/Settings";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <StoreProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Shell />}>
            <Route index element={<Home />} />
            <Route path="leads/find" element={<LeadFinder />} />
            <Route path="leads/lists" element={<LeadLists />} />
            <Route path="agents" element={<Agents />} />
            <Route path="agents/:id" element={<AgentEditor />} />
            <Route path="knowledge" element={<Knowledge />} />
            <Route path="numbers" element={<PhoneNumbers />} />
            <Route path="runs" element={<CallRuns />} />
            <Route path="calls" element={<Calls />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="settings" element={<Settings />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  </React.StrictMode>
);
