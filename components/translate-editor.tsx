"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { norm } from "@/lib/i18n";

const hasLetters = (s: string) => /\p{L}/u.test(s);
const MODE_KEY = "translate-mode";

// The on/off switch lives in sessionStorage: saving rewrites sq.json, which can reload the page, and the mode should stay on.
const subscribeMode = (cb: () => void) => {
  window.addEventListener(MODE_KEY, cb);
  return () => window.removeEventListener(MODE_KEY, cb);
};
const readMode = () => sessionStorage.getItem(MODE_KEY) === "1";

// Elements that show text of their own (not just text of their children): the parts you can translate.
function textElements() {
  return Array.from(document.querySelectorAll<HTMLElement>("body *")).filter(
    (el) =>
      !el.closest("[data-translate-editor], script, style") &&
      Array.from(el.childNodes).some((n) => n.nodeType === Node.TEXT_NODE && hasLetters(n.textContent ?? "")),
  );
}

// Dev-only tool on the English page: turn it on, click any text, type the Albanian, save. It goes into messages/sq.json,
// which /sq reads. Green outline = translated, red dashes = still English.
export function TranslateEditor({ initial }: { initial: Record<string, string> }) {
  const on = useSyncExternalStore(subscribeMode, readMode, () => false);
  const [dict, setDict] = useState(initial);
  const [key, setKey] = useState<string | null>(null);
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!on) return;
    const els = textElements();
    const set = new Set(els);
    const keys = new Set(els.map((el) => norm(el.textContent ?? "")));
    if (countRef.current) countRef.current.textContent = `${[...keys].filter((k) => dict[k]).length}/${keys.size} done`;
    for (const el of els) el.style.outline = dict[norm(el.textContent ?? "")] ? "2px solid #96d00a" : "2px dashed #db162f";

    // Capture phase, so links and the menu don't react while translating.
    const onClick = (e: MouseEvent) => {
      let el = e.target as HTMLElement | null;
      if (el?.closest("[data-translate-editor]")) return;
      e.preventDefault();
      e.stopPropagation();
      while (el && !set.has(el)) el = el.parentElement;
      if (!el) return;
      const k = norm(el.textContent ?? "");
      setKey(k);
      setValue(dict[k] ?? "");
      setError("");
    };
    window.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("click", onClick, true);
      for (const el of els) el.style.outline = "";
    };
  }, [on, dict]);

  function toggle() {
    sessionStorage.setItem(MODE_KEY, on ? "0" : "1");
    window.dispatchEvent(new Event(MODE_KEY));
    setKey(null);
  }

  async function save() {
    if (key === null) return;
    const res = await fetch("/api/translations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, value }),
    }).catch(() => null);
    if (!res?.ok) return setError(`Not saved${res ? ` (${res.status})` : ""}. Is npm run dev still running?`);
    setDict(await res.json());
    setKey(null);
  }

  return (
    <div data-translate-editor className="fixed bottom-4 left-4 z-50 flex flex-col items-start gap-3 text-sm text-brand-onyx">
      {on && key !== null && (
        <div className="w-[min(28rem,calc(100vw-2rem))] rounded-2xl bg-brand-white p-4 shadow-2xl ring-2 ring-brand-blue">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">English</p>
          <p className="mt-1 max-h-32 overflow-auto">{key}</p>
          <label htmlFor="translate-sq" className="mt-3 block text-xs font-bold uppercase tracking-widest text-brand-blue">
            Shqip
          </label>
          <textarea
            id="translate-sq"
            autoFocus
            rows={4}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) save();
              if (e.key === "Escape") setKey(null);
            }}
            className="mt-1 w-full rounded-lg border border-brand-onyx/30 p-2"
            placeholder="Leave empty to show the English again"
          />
          {error && <p className="mt-1 text-brand-red">{error}</p>}
          <div className="mt-2 flex items-center gap-2">
            <button onClick={save} className="rounded-full bg-brand-blue px-5 py-2 font-semibold text-brand-white">
              Save
            </button>
            <button onClick={() => setKey(null)} className="rounded-full px-4 py-2 font-semibold">
              Cancel
            </button>
            <span className="ml-auto text-xs text-brand-onyx/60">Ctrl+Enter saves</span>
          </div>
        </div>
      )}
      <button onClick={toggle} className="rounded-full bg-brand-onyx px-5 py-2.5 font-semibold text-brand-white shadow-lg">
        {on ? (
          <>
            Translating: <span ref={countRef} /> · Stop
          </>
        ) : (
          "Translate to Albanian"
        )}
      </button>
    </div>
  );
}
