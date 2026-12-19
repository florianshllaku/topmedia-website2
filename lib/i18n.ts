import sq from "@/messages/sq.json";

export type Lang = "en" | "sq";

// Keys are the English text itself, so English needs no file and the JSON reads as "English": "Albanian".
const dicts: Record<Lang, Record<string, string>> = { en: {}, sq };

// Same text whether it came from JSX (line breaks) or from the page (rendered textContent).
export const norm = (s: string) => s.replace(/\s+/g, " ").trim();

// Missing translations fall back to the English text.
export const getT = (lang: Lang) => (s: string) => dicts[lang][norm(s)] || s;

export const sqDict = sq as Record<string, string>;
