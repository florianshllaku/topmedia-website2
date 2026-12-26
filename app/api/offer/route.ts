const API = "https://app.topmedia.wtf/api/ventura/summer_offer";
const FREE = 5;
const TEXT = ["hotel", "city", "flag", "name", "people", "day_start", "day_end", "month", "price", "description", "fetch_ratings", "reviews_footer"];
const IMAGES = ["image1", "image2", "image3", "image4"];

const cookie = (req: Request, key: string) => req.headers.get("cookie")?.match(new RegExp(`(?:^|; )${key}=([^;]*)`))?.[1];

// Free-trial offer generator: forwards the form to the TopMedia API with our secret key (never sent to the browser)
// and returns the finished image. Only people who filled the lead form (tm_lead cookie) get in, up to 5 offers.
// shortcut: the 5-offer count lives in a cookie, so clearing cookies resets it; move it to a database before ads drive traffic here.
export async function POST(req: Request) {
  const key = process.env.TOPMEDIA_API_KEY;
  if (!key) return Response.json({ error: "config" }, { status: 500 });
  if (!cookie(req, "tm_lead")) return Response.json({ error: "lead" }, { status: 401 });
  const used = Number(cookie(req, "tm_free")) || 0;
  if (used >= FREE) return Response.json({ error: "limit" }, { status: 429 });

  const form = await req.formData().catch(() => null);
  if (!form) return Response.json({ error: "form" }, { status: 400 });
  // Pass on only the fields the API knows, so the browser can't send anything else with our key.
  const out = new FormData();
  for (const k of TEXT) {
    const v = form.get(k);
    if (typeof v === "string" && v.trim()) out.append(k, v.trim().slice(0, 1500));
  }
  for (const s of form.getAll("services")) if (typeof s === "string" && s.trim()) out.append("services", s.trim().slice(0, 100));
  for (const k of IMAGES) {
    const f = form.get(k);
    if (!(f instanceof File) || !f.type.startsWith("image/")) return Response.json({ error: "images" }, { status: 400 });
    out.append(k, f, f.name);
  }

  const res = await fetch(API, { method: "POST", headers: { "X-API-Key": key }, body: out }).catch(() => null);
  if (!res?.ok || !res.headers.get("content-type")?.startsWith("image/")) {
    console.error("offer API failed", res?.status, await res?.text().catch(() => ""));
    return Response.json({ error: "api" }, { status: 502 });
  }
  return new Response(res.body, {
    headers: {
      "Content-Type": res.headers.get("content-type")!,
      "X-Free-Left": String(FREE - used - 1),
      "Set-Cookie": `tm_free=${used + 1}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax; Secure`,
    },
  });
}
