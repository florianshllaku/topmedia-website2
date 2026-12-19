import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { norm } from "@/lib/i18n";

const FILE = path.join(process.cwd(), "messages", "sq.json");

// Saves one translation from the in-page editor. Dev only: the live site can't write files, and nobody else should.
export async function POST(req: Request) {
  if (process.env.NODE_ENV !== "development") return new Response("Translations can only be saved in dev.", { status: 403 });
  const { key, value } = await req.json().catch(() => ({}));
  if (typeof key !== "string" || typeof value !== "string" || !norm(key)) {
    return Response.json({ error: "Send { key, value } as text." }, { status: 400 });
  }
  const dict: Record<string, string> = JSON.parse(await readFile(FILE, "utf8"));
  // An empty translation removes it, so the English shows again.
  if (value.trim()) dict[norm(key)] = value.trim();
  else delete dict[norm(key)];
  await writeFile(FILE, JSON.stringify(dict, null, 2) + "\n");
  return Response.json(dict);
}
