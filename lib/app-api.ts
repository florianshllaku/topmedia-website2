import type { NextRequest } from "next/server";
import { FREE_OFFERS, USED_COOKIE } from "@/lib/free-offers";

// Server only: what the free offers page's API routes share. They call the TopMedia app, and the key never leaves the server.

export const fail = (error: string, status: number) => Response.json({ error }, { status });

export const usedOffers = (req: NextRequest) => Math.max(0, Number(req.cookies.get(USED_COOKIE)?.value) || 0);

// Why this request may not go on, or null. `again`: it redraws an offer that was already counted, so used-up offers don't stop it.
export function refuse(req: NextRequest, again = false) {
  // Other websites may not use these routes from their visitors' browsers.
  const origin = req.headers.get("origin");
  if (req.headers.get("sec-fetch-site") === "cross-site" || (origin && URL.parse(origin)?.host !== req.headers.get("host"))) return fail("forbidden", 403);
  if (!again && usedOffers(req) >= FREE_OFFERS) return fail("used_up", 429);
  if (!process.env.VT_API_KEY) {
    console.error("VT_API_KEY is not set");
    return fail("unavailable", 503);
  }
  return null;
}

export const callApp = (path: string, init: RequestInit & { headers?: Record<string, string> } = {}) =>
  fetch(`${process.env.VT_API_URL || "https://app.topmedia.wtf"}/api/ventura/${path}`, {
    ...init,
    headers: { ...init.headers, "X-API-Key": process.env.VT_API_KEY ?? "" },
    signal: AbortSignal.timeout(110_000),
  });

// shortcut: the cookie can be cleared, so each address also gets a daily cap. It lives in this server's memory only;
// move it to a database if people start abusing it.
const DAY = 24 * 60 * 60 * 1000;

export function dailyCap(max: number) {
  const seen = new Map<string, number[]>();
  // Counts this request and returns a function that takes it back, or null when the address is over the cap.
  return (req: NextRequest) => {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
    const now = Date.now();
    for (const [k, times] of seen) if (!times.length || now - times[times.length - 1] > DAY) seen.delete(k);
    const times = (seen.get(ip) ?? []).filter((time) => now - time < DAY);
    if (times.length >= max) return null;
    times.push(now);
    seen.set(ip, times);
    return () => {
      const list = seen.get(ip) ?? [];
      const at = list.indexOf(now);
      if (at >= 0) list.splice(at, 1);
    };
  };
}
