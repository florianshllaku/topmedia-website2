import { createHmac, timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";
import { callApp, dailyCap, fail, refuse, usedOffers } from "@/lib/app-api";
import { FREE_OFFERS, USED_COOKIE } from "@/lib/free-offers";

// Makes one free Summer Offer through the TopMedia app's API.
export const maxDuration = 120;

// Only these fields are passed on, cut to a length the image can hold.
// contact_footer is left out on purpose: it would print Ventura Travel's own phone numbers.
const FIELDS: Record<string, number> = {
  name: 60, hotel: 80, city: 60, flag: 30, people: 3, month: 12, day_start: 2, day_end: 2, price: 12,
  room_type: 80, package_type: 80, hotel_color: 20, description: 280,
  google_rating: 6, google_reviews: 12, booking_rating: 6, booking_reviews: 12, tripadvisor_rating: 6, tripadvisor_reviews: 12,
  reviews_footer: 2, fetch_ratings: 2, badge_enabled: 2, badge_color: 20,
  info_bg: 7, info_text: 7, icon_color: 7, circle_color: 7, circle_text: 7,
};
const MAX_PHOTO = 2 * 1024 * 1024;

// Every render, redraws included, costs the app work: room for each offer to be redrawn a few times.
const count = dailyCap(FREE_OFFERS * 6);

// Proof that an offer for this hotel was already counted. Redrawing it (new colors, photos, text) with the proof is free;
// another hotel needs a new offer, which the "+" on the page starts.
const offerToken = (hotel: string, city: string) =>
  createHmac("sha256", process.env.VT_API_KEY ?? "").update(`free-offer|${hotel.toLowerCase()}|${city.toLowerCase()}`).digest("base64url");
const sameToken = (a: unknown, b: string) => typeof a === "string" && a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

export async function POST(req: NextRequest) {
  const form = await req.formData().catch(() => null);
  if (!form) return fail("invalid", 400);
  const field = (name: string) => String(form.get(name) ?? "").trim().slice(0, FIELDS[name]);
  const token = offerToken(field("hotel"), field("city"));
  const again = sameToken(form.get("offer_token"), token);
  const refused = refuse(req, again);
  if (refused) return refused;
  const out = new FormData();
  for (const [name, max] of Object.entries(FIELDS)) {
    const value = form.get(name);
    if (typeof value === "string" && value.trim()) out.set(name, value.trim().slice(0, max));
  }
  if (!out.get("name") || !out.get("hotel") || !out.get("city")) return fail("invalid", 400);
  // The app keeps a copy of every free offer, with the lead it belongs to (table leads_new_website_offers).
  out.set("save_copy", "on");
  // The website's offers get a black wash over the header photo instead of the app's brand blue.
  out.set("header_tint", "000000");
  const leadId = form.get("lead_id");
  if (typeof leadId === "string" && /^\d{1,9}$/.test(leadId)) out.set("lead_id", leadId);
  for (const s of form.getAll("services").slice(0, 5)) if (typeof s === "string") out.append("services", s.slice(0, 40));
  for (let i = 1; i <= 4; i++) {
    const photo = form.get(`image${i}`);
    if (!(photo instanceof File) || !photo.size) continue;
    if (photo.type !== "image/jpeg" || photo.size > MAX_PHOTO) return fail("photo", 400);
    out.set(`image${i}`, photo, `photo${i}.jpg`);
  }
  // The agency's own logo, drawn where the Ventura logo sits. The page sends it as a PNG to keep its transparency.
  const logo = form.get("logo");
  if (logo instanceof File && logo.size) {
    if (logo.type !== "image/png" || logo.size > MAX_PHOTO) return fail("photo", 400);
    out.set("logo", logo, "logo.png");
  }

  // Counted before the render, so parallel requests can't slip past the cap.
  const undo = count(req);
  if (!undo) return fail("used_up", 429);

  try {
    const res = await callApp("summer_offer", { method: "POST", body: out });
    if (!res.ok || !res.headers.get("content-type")?.startsWith("image/")) {
      throw new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
    }
    const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
    const headers = new Headers({ "Content-Type": "image/jpeg", "Cache-Control": "no-store", "X-Offer-Token": token });
    // Not HttpOnly: the page reads it to show how many offers are left. A redraw doesn't count.
    if (!again) headers.set("Set-Cookie", `${USED_COOKIE}=${usedOffers(req) + 1}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`);
    return new Response(await res.arrayBuffer(), { headers });
  } catch (err) {
    // A failed offer doesn't count.
    undo();
    console.error("Summer offer failed:", err);
    return fail("failed", 502);
  }
}
