import { appendFile } from "node:fs/promises";
import path from "node:path";

const FIELDS = ["name", "agency", "phone", "email", "instagram"] as const;
const REQUIRED = ["name", "agency", "phone"];

// Saves one "Start For Free" lead. With LEADS_WEBHOOK_URL set (Google Sheet script, Make, Zapier...) the lead is sent there;
// without it, dev writes leads.jsonl and the live site writes it to the server log, so no lead is ever dropped.
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (body.website) return Response.json({ ok: true }); // honeypot field: only bots fill it
  const lead: Record<string, string> = {};
  for (const f of FIELDS) lead[f] = typeof body[f] === "string" ? body[f].trim().slice(0, 200) : "";
  if (REQUIRED.some((f) => !lead[f])) return Response.json({ error: "missing" }, { status: 400 });
  if (!/^\+?[\d\s()-]{6,20}$/.test(lead.phone)) return Response.json({ error: "phone" }, { status: 400 });
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return Response.json({ error: "email" }, { status: 400 });
  const row = { ...lead, lang: body.lang === "sq" ? "sq" : "en", at: new Date().toISOString() };

  const hook = process.env.LEADS_WEBHOOK_URL;
  if (hook) {
    const res = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(row) }).catch(() => null);
    if (!res?.ok) {
      console.error("LEAD (webhook failed)", JSON.stringify(row));
      return Response.json({ error: "save" }, { status: 502 });
    }
  } else if (process.env.NODE_ENV === "development") {
    await appendFile(path.join(process.cwd(), "leads.jsonl"), JSON.stringify(row) + "\n");
  } else {
    console.log("LEAD", JSON.stringify(row));
  }
  // Opens the free offer generator on /welcome (see app/api/offer).
  return Response.json({ ok: true }, { headers: { "Set-Cookie": "tm_lead=1; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax; Secure" } });
}
