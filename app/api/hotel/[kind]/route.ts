import type { NextRequest } from "next/server";
import { callApp, dailyCap, fail, refuse } from "@/lib/app-api";
import { FREE_OFFERS } from "@/lib/free-offers";

// Looks a hotel up through the TopMedia app: /api/hotel/ratings, /api/hotel/description and /api/hotel/photos.
export const maxDuration = 120;

const KINDS = ["ratings", "description", "photos"];
// Every lookup costs money at the data providers. Room for 6 offers, each with a few tries of all three.
const count = dailyCap(FREE_OFFERS * 15);

export async function GET(req: NextRequest, { params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  if (!KINDS.includes(kind)) return fail("invalid", 404);
  const refused = refuse(req);
  if (refused) return refused;

  const get = (name: string, max: number) => (req.nextUrl.searchParams.get(name) ?? "").trim().slice(0, max);
  const query = new URLSearchParams({ hotel_name: get("hotel", 80), city: get("city", 60) });
  if (!query.get("hotel_name") || !query.get("city")) return fail("invalid", 400);
  if (kind === "description") {
    query.set("audience", get("audience", 10));
    query.set("language", get("language", 2));
  }
  if (!count(req)) return fail("used_up", 429);

  try {
    const res = await callApp(`hotel_${kind}?${query}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
    return Response.json(await res.json(), { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error(`Hotel ${kind} failed:`, err);
    return fail("failed", 502);
  }
}
