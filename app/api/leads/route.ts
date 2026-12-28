import { callApp } from "@/lib/app-api";

const FIELDS = ["name", "agency", "phone", "email", "instagram", "plan"] as const;
const REQUIRED = ["name", "agency", "phone"];

// Saves one "Start For Free" lead in the app's database, table leads_new_website (POST /api/ventura/lead in the app).
// If the app can't be reached, the lead goes to the server log, so it is never lost.
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (body.website) return Response.json({ ok: true }); // honeypot field: only bots fill it
  const lead: Record<string, string> = {};
  for (const f of FIELDS) lead[f] = typeof body[f] === "string" ? body[f].trim().slice(0, 200) : "";
  if (REQUIRED.some((f) => !lead[f])) return Response.json({ error: "missing" }, { status: 400 });
  // The same rule as the form's phone field: at least 6 digits, no letters.
  if (!/^[^0-9A-Za-z]*([0-9][^0-9A-Za-z]*){6,}$/.test(lead.phone)) return Response.json({ error: "phone" }, { status: 400 });
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return Response.json({ error: "email" }, { status: 400 });
  const row = { ...lead, lang: body.lang === "sq" ? "sq" : "en" };

  const res = await callApp("lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(row),
  }).catch(() => null);
  if (!res?.ok) {
    console.error(`LEAD (not saved: ${res ? `HTTP ${res.status}` : "no connection"})`, JSON.stringify(row));
    return Response.json({ error: "save" }, { status: 502 });
  }
  const { id } = await res.json().catch(() => ({}));
  // Opens the free offer generator on /welcome (see app/api/offer).
  return Response.json({ ok: true, id }, { headers: { "Set-Cookie": "tm_lead=1; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax; Secure" } });
}
