export const fmtPhone = (e164) => {
  if (!e164) return "—";
  const d = e164.replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("1")) return `+1 (${d.slice(1, 4)}) ${d.slice(4, 7)}-${d.slice(7)}`;
  return e164;
};
export const fmtDuration = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
export const fmtMoney = (v, digits = 3) => `$${Number(v).toFixed(digits)}`;
const TZ = "America/Nassau";
export const fmtDateTime = (iso) => {
  const d = new Date(iso);
  const date = d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: TZ });
  const time = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: TZ });
  return `${date} · ${time}`;
};
export const fmtDate = (iso) => new Date(iso.length === 10 ? iso + "T12:00:00" : iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

// Clean a typed or imported phone number to +1 format (North American numbers, incl. Bahamas 242).
export const toE164 = (raw) => {
  const d = String(raw || "").replace(/\D/g, "");
  if (d.length === 10) return `+1${d}`;
  if (d.length === 11 && d.startsWith("1")) return `+${d}`;
  if (d.length === 7) return `+1242${d}`; // local Bahamas number without area code
  return null;
};
