"use client";

import { useState, type FormEvent } from "react";
import { whatsappUrl } from "@/components/ui/whatsapp-button";

type TextKey =
  | "title" | "name" | "agency" | "instagram" | "email" | "phone" | "nameHint" | "agencyHint" | "instagramHint" | "emailHint" | "optional" | "sticker" | "plan" | "planNote" | "submit"
  | "sentTitle" | "sentNote" | "reopen" | "greeting" | "planLabel";

const inputClass =
  "w-full rounded-2xl border-2 border-transparent bg-brand-blue/8 px-4 py-3.5 text-base outline-none transition-colors placeholder:text-brand-onyx/55 hover:bg-brand-blue/12 focus:border-brand-blue focus:bg-white";

// The site has no backend: submitting opens WhatsApp with the details written as a message, and the visitor presses send.
// To store leads as well, POST them from submit() to a route handler.
export function StartFreeForm({ plans, text }: { plans: { name: string; label: string; price: string }[]; text: Record<TextKey, string> }) {
  const [url, setUrl] = useState("");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    // Optional fields left empty stay out of the message.
    const details = [
      [text.name, get("name")],
      [text.agency, get("agency")],
      [text.phone, get("phone")],
      [text.instagram, get("instagram")],
      [text.email, get("email")],
      [text.planLabel, get("plan")],
    ].flatMap(([label, value]) => (value ? [`${label}: ${value}`] : []));
    const link = whatsappUrl([text.greeting, "", ...details].join("\n"));
    setUrl(link);
    window.open(link, "_blank", "noopener,noreferrer");
  }

  const fields = [
    { name: "name", required: true, label: text.name, type: "text", autoComplete: "name", placeholder: text.nameHint },
    { name: "agency", required: true, label: text.agency, type: "text", autoComplete: "organization", placeholder: text.agencyHint },
    // At least 6 digits; spaces, +, -, / and brackets are fine.
    { name: "phone", required: true, label: text.phone, type: "tel", autoComplete: "tel", pattern: "[^0-9A-Za-z]*([0-9][^0-9A-Za-z]*){6,}", placeholder: "+383 4X XXX XXX" },
    { name: "instagram", label: text.instagram, type: "text", autoComplete: "off", autoCapitalize: "none", spellCheck: false, placeholder: text.instagramHint },
    { name: "email", label: text.email, type: "email", autoComplete: "email", placeholder: text.emailHint },
  ];

  const optional = <span className="font-normal text-brand-onyx/60"> ({text.optional})</span>;

  return (
    // method="post" keeps personal details out of the URL if someone submits before the page's JavaScript is ready.
    <form
      method="post"
      onSubmit={submit}
      onChange={() => setUrl("")}
      className="relative flex w-full flex-col gap-5 rounded-3xl bg-white p-5 pt-10 text-brand-onyx shadow-[8px_8px_0_#96d00a] sm:p-8 sm:pt-11"
    >
      <span className="absolute -top-5 right-6 rotate-3 rounded-full bg-brand-lime px-5 py-2 font-[family-name:var(--font-titan)] text-lg shadow-[4px_4px_0_#0f0f0f]">
        {text.sticker}
      </span>
      <h2 className="text-2xl uppercase sm:text-3xl">{text.title}</h2>
      <div className="flex flex-col gap-4">
        {fields.map(({ label, ...field }) => (
          <label key={field.name} className="flex flex-col gap-1.5 text-sm font-bold">
            <span>
              {label}
              {!field.required && optional}
            </span>
            {/* \S: spaces alone don't count as an answer */}
            <input maxLength={120} pattern={field.required && field.type === "text" ? ".*\\S.*" : undefined} {...field} className={`${inputClass} font-normal`} />
          </label>
        ))}
      </div>
      <fieldset>
        <legend className="text-sm font-bold">
          {text.plan}
          {optional}
        </legend>
        <div className="mt-2 grid gap-3 sm:grid-cols-3">
          {plans.map((p) => (
            <label
              key={p.name}
              className="flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-transparent bg-brand-blue/8 px-4 py-3 transition-colors hover:bg-brand-blue/12 has-checked:bg-brand-blue has-checked:text-brand-white has-focus-visible:ring-2 has-focus-visible:ring-brand-blue sm:flex-col sm:items-start sm:gap-1"
            >
              <input type="radio" name="plan" value={p.name} className="size-4 accent-brand-lime" />
              <span className="font-bold">{p.label}</span>
              <span className="ml-auto whitespace-nowrap text-sm opacity-75 sm:ml-0">{p.price}</span>
            </label>
          ))}
        </div>
        <p className="mt-2 text-sm text-brand-onyx/70">{text.planNote}</p>
      </fieldset>
      <button
        type="submit"
        className="cursor-pointer rounded-full bg-brand-red px-8 py-4 text-lg font-semibold text-brand-white transition-shadow hover:shadow-[0_0_30px_#db162fcc] focus-visible:shadow-[0_0_30px_#db162fcc] active:shadow-[0_0_40px_#db162f]"
      >
        {text.submit}
      </button>
      {/* Stays in the page while empty so screen readers announce the message; -mt-5 cancels the form gap. */}
      <div role="status" className="text-center text-sm empty:-mt-5">
        {url && (
          <div className="rounded-xl bg-brand-lime/20 p-4">
            <p className="text-base font-bold">{text.sentTitle}</p>
            <p className="mt-1">{text.sentNote}</p>
            <a href={url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-bold text-brand-blue underline">
              {text.reopen}
            </a>
          </div>
        )}
      </div>
    </form>
  );
}
