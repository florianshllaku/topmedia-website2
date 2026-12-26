"use client";

import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";

type Labels = Record<"name" | "agency" | "phone" | "email" | "instagram" | "optional" | "submit" | "sending" | "error", string>;

// The "Start For Free" form: sends the lead to /api/leads, then opens the welcome page.
export function LeadForm({ lang, l, next }: { lang: string; l: Labels; next: string }) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, lang }),
    }).catch(() => null);
    if (!res?.ok) return setState("error");
    sessionStorage.setItem("tm-name", String(data.name).trim().split(/\s+/)[0]);
    router.push(next);
  }

  const input =
    "w-full rounded-2xl border-2 border-brand-onyx/15 bg-white px-4 py-3 text-base outline-none transition-colors placeholder:text-brand-onyx/35 focus:border-brand-blue";
  const field = (name: keyof Labels, type: string, placeholder: string, required = true, autoComplete?: string) => (
    <label className="flex flex-col gap-1.5 text-sm font-bold">
      <span>
        {l[name]} {!required && <span className="font-medium text-brand-onyx/50">({l.optional})</span>}
      </span>
      <input name={name} type={type} required={required} placeholder={placeholder} autoComplete={autoComplete} maxLength={200} className={input} />
    </label>
  );

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      {field("name", "text", "Arta Krasniqi", true, "name")}
      {field("agency", "text", "Arta Travel", true, "organization")}
      {field("phone", "tel", "+383 44 123 456", true, "tel")}
      {field("email", "email", "arta@artatravel.com", false, "email")}
      {field("instagram", "text", "@artatravel", false)}
      {/* Honeypot: hidden from people, bots fill it and get ignored */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-2 rounded-full bg-brand-red px-8 py-4 text-lg font-bold text-brand-white transition-shadow hover:shadow-[0_0_30px_#db162fcc] focus-visible:shadow-[0_0_30px_#db162fcc] active:shadow-[0_0_40px_#db162f] disabled:opacity-60"
      >
        {state === "sending" ? l.sending : l.submit}
      </button>
      {state === "error" && (
        <p role="alert" className="text-sm font-semibold text-brand-red">
          {l.error}
        </p>
      )}
    </form>
  );
}

// First name from the form, shown on the welcome page (", Arta").
export function WelcomeName() {
  // Server renders no name; the browser fills it in after hydration.
  const name = useSyncExternalStore(() => () => {}, () => sessionStorage.getItem("tm-name") ?? "", () => "");
  return name ? <span>, {name}</span> : null;
}
