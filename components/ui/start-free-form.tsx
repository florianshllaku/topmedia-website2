"use client";

import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { LEAD_KEY } from "@/lib/free-offers";

type TextKey =
  | "title" | "name" | "agency" | "instagram" | "email" | "phone" | "nameHint" | "agencyHint" | "instagramHint" | "emailHint" | "optional" | "sticker" | "plan" | "planNote" | "submit";

const inputClass =
  "w-full rounded-2xl border-2 border-transparent bg-brand-blue/8 px-4 py-2 text-base outline-none transition-colors placeholder:text-brand-onyx/55 hover:bg-brand-blue/12 focus:border-brand-blue focus:bg-white";

// Submitting goes straight to the offers page. The details stay in the visitor's browser and are added to the WhatsApp
// message they send from there; nothing reaches us before that. To get every lead, POST the details from submit() to a route handler.
export function StartFreeForm({ next, plans, text }: { next: string; plans: { name: string; label: string; price: string }[]; text: Record<TextKey, string> }) {
  const router = useRouter();

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    // Always in Albanian, on the English page too: this is the WhatsApp message TopMedia receives.
    // Optional fields left empty stay out of it.
    const details = [
      ["Emri", get("name")],
      ["Agjencia", get("agency")],
      ["Telefoni", get("phone")],
      ["Instagrami", get("instagram")],
      ["Emaili", get("email")],
      ["Plani", get("plan")],
    ].flatMap(([label, value]) => (value ? [`${label}: ${value}`] : []));
    try {
      localStorage.setItem(LEAD_KEY, details.join("\n"));
    } catch {
      // Storage is blocked: the offers page opens anyway.
    }
    router.push(next);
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
      className="flex w-full flex-col justify-center gap-4 bg-white lg:gap-[1.6svh] px-5 py-10 text-brand-onyx sm:p-14 lg:py-[3.5svh]"
    >
      <span className="w-fit rotate-3 rounded-full bg-brand-lime px-5 py-2 font-[family-name:var(--font-titan)] text-lg shadow-[4px_4px_0_#0f0f0f]">
        {text.sticker}
      </span>
      <h2 className="text-2xl uppercase sm:text-3xl">{text.title}</h2>
      {/* two columns on desktop so the form fits the window; the last field spans both */}
      <div className="grid gap-3 lg:grid-cols-2">
        {fields.map(({ label, ...field }) => (
          <label key={field.name} className="flex flex-col gap-1 text-sm font-bold lg:last:col-span-2">
            <span>
              {label}
              {!field.required && optional}
            </span>
            {/* \S: spaces alone don't count as an answer */}
            <input maxLength={120} pattern={field.required && field.type === "text" ? ".*\\S.*" : undefined} {...field} className={`${inputClass} font-normal`} />
          </label>
        ))}
      </div>
      <fieldset className="@container">
        <legend className="text-sm font-bold">
          {text.plan}
          {optional}
        </legend>
        <div className="mt-2 grid gap-2 @sm:grid-cols-3">
          {plans.map((p) => (
            <label
              key={p.name}
              className="flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-transparent bg-brand-blue/8 px-4 py-2 transition-colors hover:bg-brand-blue/12 has-checked:bg-brand-blue has-checked:text-brand-white has-focus-visible:ring-2 has-focus-visible:ring-brand-blue @sm:flex-wrap @sm:gap-x-1.5 @sm:gap-y-0 @sm:px-2.5"
            >
              <input type="radio" name="plan" value={p.name} className="size-4 accent-brand-lime" />
              <span className="font-bold @sm:text-[15px]">{p.label}</span>
              <span className="ml-auto whitespace-nowrap text-sm opacity-75 @sm:ml-0 @sm:w-full">{p.price}</span>
            </label>
          ))}
        </div>
        <p className="mt-2 text-sm text-brand-onyx/70">{text.planNote}</p>
      </fieldset>
      <button
        type="submit"
        className="cursor-pointer rounded-full bg-brand-red px-8 py-3 text-lg font-semibold text-brand-white transition-shadow hover:shadow-[0_0_30px_#db162fcc] focus-visible:shadow-[0_0_30px_#db162fcc] active:shadow-[0_0_40px_#db162f]"
      >
        {text.submit}
      </button>
    </form>
  );
}
