// Sample data for the Phase 1 demo. Every business, person and phone number below is made up
// (phone numbers use the 555 test range). Real data arrives in Phase 2.

export const WORKSPACES = [
  { id: "ws_lgb", name: "Let's Go Bahamas", plan: "Pilot", initial: "L" },
  { id: "ws_demo", name: "Island Agent (sample client)", plan: "Trial", initial: "I" },
];

export const VOICES = [
  { id: "will", name: "Will", provider: "ElevenLabs", accent: "American, male" },
  { id: "aria", name: "Aria", provider: "ElevenLabs", accent: "American, female" },
  { id: "keisha", name: "Keisha", provider: "ElevenLabs", accent: "Caribbean, female" },
  { id: "marcus", name: "Marcus", provider: "Deepgram Aura", accent: "American, male" },
];

export const MODELS = ["GPT-4o", "GPT-4o mini", "GPT-5.2 mini"];

const BOOKING_PROMPT = `You are the booking assistant for Let's Go Bahamas, a tour and transport company in Nassau.
You speak like a friendly local host: warm, relaxed and clear. Keep every reply to one or two short sentences.

At the start of the call, say you are an AI assistant for Let's Go Bahamas.
Never pretend to be a human. If someone asks, say clearly that you are an AI assistant.

## What you help with
- Booking a tour, a taxi transfer or a private trip
- Checking what dates and times are free
- Moving or cancelling a booking the caller already has

## How you work
1. Ask for the caller's name, then repeat it back ("Thanks, Joshua").
2. Ask what they would like to book and for which day.
3. Use check_availability before offering any time. Offer at most two times.
4. Before booking, read back the name, phone number, service, date and time.
5. Use book_appointment only after the caller says yes.

## Rules
- If the caller asks not to be called again, say you understand, add them to the do-not-call list and end the call politely.
- Never quote a price you were not given. Offer to have the team call back with a quote.
- If you cannot help, offer to pass a message to the team.`;

const OUTREACH_PROMPT = `You are calling local businesses on behalf of Island Agent, which sets up AI phone assistants for small businesses in The Bahamas.
Start by saying you are an AI assistant calling for Island Agent, and ask if now is a good time for one minute.

Your goal is to book a 15-minute demo call with the owner or manager. Keep replies short and never push.
If the person is busy, offer a callback time. If they are not interested, thank them and end the call.
If they ask not to be called again, add them to the do-not-call list and end the call.`;

export const AGENTS = [
  {
    id: "agt_booking",
    name: "Let's Go Bahama Booking",
    direction: "Inbound and outbound",
    type: "Single prompt",
    voice: "will",
    model: "GPT-4o",
    language: "English (US)",
    phone: "+16127469118",
    welcome: "Hi, this is the AI booking assistant for Let's Go Bahamas. Who am I speaking with?",
    prompt: BOOKING_PROMPT,
    tools: ["check_availability", "book_appointment", "cancel_appointment", "reschedule_appointment", "end_call"],
    maxMinutes: 7,
    voicemail: "hang_up",
    edited: "2026-12-18T21:40:00-05:00",
    costPerMin: 0.103,
    status: "live",
  },
  {
    id: "agt_outreach",
    name: "Island Agent Outreach",
    direction: "Outbound",
    type: "Single prompt",
    voice: "keisha",
    model: "GPT-4o mini",
    language: "English (US)",
    phone: null,
    welcome: "Hi, this is an AI assistant calling for Island Agent. Do you have one minute?",
    prompt: OUTREACH_PROMPT,
    tools: ["check_availability", "book_appointment", "end_call"],
    maxMinutes: 4,
    voicemail: "leave_message",
    edited: "2026-12-17T15:12:00-05:00",
    costPerMin: 0.094,
    status: "draft",
  },
];

export const TOOLS = {
  check_availability: { label: "Check availability", detail: "Reads free times from Google Calendar" },
  book_appointment: { label: "Book appointment", detail: "Creates the booking in Google Calendar" },
  cancel_appointment: { label: "Cancel appointment", detail: "Finds the booking by phone number and cancels it" },
  reschedule_appointment: { label: "Reschedule appointment", detail: "Moves a booking to a new free time" },
  end_call: { label: "End call", detail: "Hangs up politely when the conversation is over" },
};

export const NUMBERS = [
  { id: "num_1", number: "+16127469118", nickname: "Main booking line", provider: "Vapi (Twilio)", inbound: "agt_booking", outbound: "agt_booking", country: "US", status: "active", monthly: 1.15 },
  { id: "num_2", number: "+12425550142", nickname: "Nassau local line", provider: "Not bought yet", inbound: null, outbound: null, country: "BS", status: "planned", monthly: null },
];

export const KNOWLEDGE = [
  { id: "kb_1", name: "letsgobahama.com (website)", type: "Website", items: 14, updated: "2026-12-12", agents: ["agt_booking"] },
  { id: "kb_2", name: "Tours and prices 2026.pdf", type: "PDF", items: 1, updated: "2026-12-10", agents: ["agt_booking"] },
  { id: "kb_3", name: "Island Agent services", type: "Text", items: 1, updated: "2026-12-17", agents: ["agt_outreach"] },
];

const CITIES = ["Nassau", "Freeport", "Paradise Island", "Marsh Harbour", "George Town"];
const TYPES = ["Restaurant", "Real estate agent", "Dentist", "Car rental", "Hotel", "Salon", "Taxi service", "Boat charter", "Gym", "Law firm"];
const NAME_PARTS = {
  Restaurant: ["Conch Shack", "Harbour Grill", "Coral Table", "Bay Street Kitchen", "Island Spice", "Blue Lagoon Cafe", "Sunset Fish Fry", "Palm Court Bistro"],
  "Real estate agent": ["Coastline Realty", "Island Homes Group", "Pineapple Properties", "Seaview Estates", "Nassau Key Realty"],
  Dentist: ["Bright Smile Dental", "Harbour Dental Care", "Island Family Dentistry", "Cable Beach Dental"],
  "Car rental": ["Island Wheels Rentals", "Bay Car Hire", "Sunshine Auto Rental", "Coastal Drive Rentals"],
  Hotel: ["Seagrape Inn", "Coral Sands Guesthouse", "Palm Breeze Hotel", "The Harbour Lodge"],
  Salon: ["Island Glow Salon", "Sea Salt Hair Studio", "Coral Nail Bar", "Bay Beauty Lounge"],
  "Taxi service": ["Nassau Ride Co", "Island Express Taxi", "Paradise Transfers", "Blue Cab Bahamas"],
  "Boat charter": ["Turquoise Charters", "Exuma Day Boats", "Reef Runner Tours", "Sailfish Charters"],
  Gym: ["Island Fit Studio", "Harbour Strength Gym", "Coral Core Fitness"],
  "Law firm": ["Albury & Knowles", "Bay Street Chambers", "Pinder Legal Group"],
};

// Deterministic pseudo-random so the demo looks the same on every load.
let seed = 42;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];

let n = 100;
export const LEAD_POOL = [];
for (const type of TYPES) {
  for (const name of NAME_PARTS[type]) {
    n += 1;
    const city = rnd() < 0.62 ? "Nassau" : pick(CITIES);
    LEAD_POOL.push({
      id: `ld_${n}`,
      name,
      type,
      city,
      country: "Bahamas",
      phone: `+1242555${String(n).padStart(4, "0").slice(-4)}`,
      website: rnd() < 0.7 ? `${name.toLowerCase().replace(/[^a-z]+/g, "")}.example.com` : "",
      email: rnd() < 0.45 ? `info@${name.toLowerCase().replace(/[^a-z]+/g, "")}.example.com` : "",
      rating: (3.6 + rnd() * 1.4).toFixed(1),
      reviews: Math.floor(8 + rnd() * 400),
      lastActiveDays: Math.floor(rnd() * 200),
      source: "Google Maps search",
    });
  }
}

export const LISTS = [
  { id: "lst_1", name: "Nassau restaurants", source: "Google Maps search", created: "2026-12-14", leadIds: LEAD_POOL.filter((l) => l.type === "Restaurant").map((l) => l.id) },
  { id: "lst_2", name: "Real estate and car rental", source: "Google Maps search", created: "2026-12-15", leadIds: LEAD_POOL.filter((l) => l.type === "Real estate agent" || l.type === "Car rental").map((l) => l.id) },
  { id: "lst_3", name: "Chamber of Commerce import", source: "CSV upload", created: "2026-12-16", leadIds: LEAD_POOL.filter((l) => ["Dentist", "Salon", "Gym"].includes(l.type)).map((l) => l.id) },
];

export const DNC = [
  { phone: "+12425550199", reason: "Asked not to be called", added: "2026-12-16", by: "AI agent" },
  { phone: "+12425550198", reason: "Added by Graham", added: "2026-12-15", by: "Graham" },
];

const OUTCOMES = [
  { key: "booked", label: "Booked", tone: "green", weight: 3 },
  { key: "callback", label: "Callback requested", tone: "blue", weight: 3 },
  { key: "interested", label: "Interested", tone: "blue", weight: 2 },
  { key: "not_interested", label: "Not interested", tone: "neutral", weight: 3 },
  { key: "voicemail", label: "Voicemail", tone: "neutral", weight: 4 },
  { key: "no_answer", label: "No answer", tone: "amber", weight: 4 },
  { key: "do_not_call", label: "Do not call", tone: "red", weight: 1 },
];
export const OUTCOME = Object.fromEntries(OUTCOMES.map((o) => [o.key, o]));
const weighted = () => {
  const total = OUTCOMES.reduce((s, o) => s + o.weight, 0);
  let r = rnd() * total;
  for (const o of OUTCOMES) { r -= o.weight; if (r <= 0) return o.key; }
  return "no_answer";
};

export const RUNS = [
  { id: "run_1", name: "Nassau restaurants, week 1", agent: "agt_outreach", list: "lst_1", status: "completed", start: "2026-12-15T10:00:00-05:00", hours: "10:00–16:00", days: "Mon–Fri", tries: 2, total: 8 },
  { id: "run_2", name: "Real estate follow-up", agent: "agt_outreach", list: "lst_2", status: "running", start: "2026-12-18T10:00:00-05:00", hours: "10:00–16:00", days: "Mon–Fri", tries: 3, total: 9 },
  { id: "run_3", name: "Chamber of Commerce leads", agent: "agt_outreach", list: "lst_3", status: "scheduled", start: "2026-12-21T10:00:00-05:00", hours: "09:30–15:30", days: "Mon–Thu", tries: 2, total: 11 },
];

const SUMMARIES = {
  booked: (b) => `Spoke with the manager of ${b}. They agreed to a demo and a time was booked in Google Calendar.`,
  callback: (b) => `Reached the front desk at ${b}. The owner is out today; asked for a call back tomorrow morning.`,
  interested: (b) => `The owner of ${b} is interested and asked for more details by email before booking.`,
  not_interested: (b) => `${b} already uses an answering service and is not interested right now.`,
  voicemail: (b) => `Reached the voicemail for ${b}. A short message was left with the callback number.`,
  no_answer: (b) => `No one answered at ${b}. The call will be retried in the next window.`,
  do_not_call: (b) => `${b} asked not to be called again. The number was added to the do-not-call list.`,
};

const TRANSCRIPTS = {
  booked: (b) => [
    ["agent", `Hi, this is an AI assistant calling for Island Agent. Am I speaking with someone at ${b}?`],
    ["user", "Yes, this is Denise, I'm the manager."],
    ["agent", "Thanks, Denise. We set up AI phone assistants that answer calls and book appointments. Could I book a quick 15-minute demo with you?"],
    ["user", "Sure, what do you have on Monday?"],
    ["agent", "I have Monday at 10:30 AM or 2:00 PM. Which works better?"],
    ["user", "Two o'clock is good."],
    ["agent", "Great. That's Denise, Monday at 2:00 PM, at this number. Shall I book it?"],
    ["user", "Yes please."],
    ["agent", "Done, you're booked. Thanks Denise, have a great day."],
  ],
  callback: (b) => [
    ["agent", `Hi, this is an AI assistant calling for Island Agent. Is the owner of ${b} available?`],
    ["user", "He's not in today. Can you call back tomorrow?"],
    ["agent", "Of course. Is the morning better, around 10?"],
    ["user", "Yes, around 10 is fine."],
    ["agent", "Thank you, I'll call back tomorrow at 10 AM. Have a good day."],
  ],
  do_not_call: (b) => [
    ["agent", `Hi, this is an AI assistant calling for Island Agent. Am I speaking with ${b}?`],
    ["user", "Please don't call this number again."],
    ["agent", "I understand. I've removed your number and you won't be called again. Have a good day."],
  ],
};
const genericTranscript = (b, key) => [
  ["agent", `Hi, this is an AI assistant calling for Island Agent. Am I speaking with ${b}?`],
  ["user", key === "interested" ? "Yes. Can you send me some information first?" : "We're all set, thank you."],
  ["agent", key === "interested" ? "Of course. What's the best email for you?" : "No problem at all. Thanks for your time."],
];

function makeCalls() {
  const calls = [];
  const runLeads = { run_1: LISTS[0].leadIds, run_2: LISTS[1].leadIds };
  let id = 1000;
  // Completed run: every lead called once or twice
  for (const [runId, leadIds] of Object.entries(runLeads)) {
    const base = runId === "run_1" ? new Date("2026-12-15T10:04:00-05:00") : new Date("2026-12-18T10:02:00-05:00");
    leadIds.forEach((leadId, i) => {
      if (runId === "run_2" && i > 5) return; // run 2 still running
      const lead = LEAD_POOL.find((l) => l.id === leadId);
      const outcome = runId === "run_1" && i === 3 ? "do_not_call" : weighted();
      const connected = !["no_answer", "voicemail"].includes(outcome);
      const secs = outcome === "no_answer" ? 0 : outcome === "voicemail" ? 18 + Math.floor(rnd() * 15) : 45 + Math.floor(rnd() * 170);
      const t = new Date(base.getTime() + i * 1000 * 60 * (9 + Math.floor(rnd() * 14)));
      id += 1;
      calls.push({
        id: `call_${id.toString(16)}${Math.floor(rnd() * 1e8).toString(16)}`,
        time: t.toISOString(),
        lead: leadId,
        business: lead.name,
        phone: lead.phone,
        agent: "agt_outreach",
        run: runId,
        direction: "Outbound",
        seconds: secs,
        cost: +(secs / 60 * 0.531).toFixed(3),
        outcome,
        endReason: outcome === "no_answer" ? "dial no answer" : outcome === "voicemail" ? "voicemail reached" : "agent hangup",
        connected,
        summary: SUMMARIES[outcome](lead.name),
        transcript: (TRANSCRIPTS[outcome] || ((b) => genericTranscript(b, outcome)))(lead.name),
        booking: outcome === "booked" ? "Mon, Dec 21 · 2:00 PM" : null,
      });
    });
  }
  // Inbound booking calls on the main line
  const inbound = [
    ["Kendra Moss", "+12425550201", "booked", 132, "2026-12-16T09:12:00"],
    ["Jamal Rolle", "+12425550202", "booked", 164, "2026-12-16T13:40:00"],
    ["Lisa Ferguson", "+13055550203", "callback", 71, "2026-12-17T11:05:00"],
    ["Peter Knowles", "+12425550204", "booked", 118, "2026-12-17T16:22:00"],
    ["Unknown caller", "+12425550205", "not_interested", 40, "2026-12-18T08:58:00"],
    ["Ana Gomez", "+17865550206", "booked", 149, "2026-12-18T14:31:00"],
  ];
  for (const [name, phone, outcome, secs, time] of inbound) {
    id += 1;
    calls.push({
      id: `call_${id.toString(16)}${Math.floor(rnd() * 1e8).toString(16)}`,
      time: new Date(time + "-05:00").toISOString(), lead: null, business: name, phone, agent: "agt_booking", run: null,
      direction: "Inbound", seconds: secs, cost: +(secs / 60 * 0.103).toFixed(3), outcome,
      endReason: "agent hangup", connected: true,
      summary: outcome === "booked" ? `${name} booked a Nassau island tour. Name, phone and time were read back and confirmed.` : outcome === "callback" ? `${name} asked for a private group quote. The team will call back.` : `Caller asked about prices only and did not book.`,
      transcript: [
        ["agent", "Hi, this is the AI booking assistant for Let's Go Bahamas. Who am I speaking with?"],
        ["user", `Hi, it's ${name.split(" ")[0]}.`],
        ["agent", `Thanks, ${name.split(" ")[0]}. What would you like to book today?`],
        ["user", outcome === "booked" ? "The island tour for two, this Saturday if you can." : "I wanted to ask about prices for a group."],
        ["agent", outcome === "booked" ? "Let me check Saturday. I have 9:00 AM or 1:00 PM free. Which would you like?" : "I'll pass that to the team so they can call you back with a quote."],
      ],
      booking: outcome === "booked" ? "Sat, Dec 19 · 9:00 AM" : null,
    });
  }
  return calls.sort((a, b) => b.time.localeCompare(a.time));
}

export const CALLS = makeCalls();
for (const c of CALLS.filter((x) => x.outcome === "do_not_call")) {
  DNC.unshift({ phone: c.phone, reason: "Asked not to be called", added: c.time.slice(0, 10), by: "AI agent" });
}
export { CITIES, TYPES };
export const COUNTRIES = ["Bahamas", "United States", "Turks and Caicos", "Jamaica", "Barbados"];

export const PLAN = { name: "Pilot", minutes: 500, budget: 50 };

const FOLLOWUP_PROMPT = `You call people back who called Let's Go Bahamas and could not get through.
Open by saying you are an AI assistant for Let's Go Bahamas returning their call.
Ask how you can help, then book, move or cancel a trip using your tools. Keep replies short.
If they ask not to be called again, add them to the do-not-call list and end the call.`;

const REMINDER_PROMPT = `You call customers the day before their booking to confirm it.
Open by saying you are an AI assistant for Let's Go Bahamas calling about tomorrow's booking.
Read back the service, date and time. If they need to change it, use reschedule_appointment.
If they cancel, use cancel_appointment and thank them. Keep the call under one minute.`;

export const AGENT_TEMPLATES = [
  { key: "booking", name: "Inbound booking line", detail: "Answers calls, checks the calendar and books, moves or cancels trips.", direction: "Inbound and outbound", from: "agt_booking" },
  { key: "outreach", name: "Business outreach", detail: "Calls a lead list and books a short demo with the owner or manager.", direction: "Outbound", from: "agt_outreach" },
  { key: "followup", name: "Missed-call follow-up", detail: "Calls back people whose call was missed and books them in.", direction: "Outbound", prompt: FOLLOWUP_PROMPT, welcome: "Hi, this is an AI assistant for Let's Go Bahamas returning your call. How can I help?" },
  { key: "reminder", name: "Booking reminders", detail: "Calls the day before to confirm, move or cancel a booking.", direction: "Outbound", prompt: REMINDER_PROMPT, welcome: "Hi, this is an AI assistant for Let's Go Bahamas calling about your booking tomorrow." },
];
