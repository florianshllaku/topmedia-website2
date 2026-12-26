"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CalendarDays, ChartNoAxesColumn, ChevronLeft, ChevronRight, Copy, CreditCard, Download, ImagePlus, LayoutGrid, Lock, Plus,
  RotateCw, SquarePen, SquarePlay, Star, Tag, User, Zap,
} from "lucide-react";

// The inner app is in Albanian, like the real app at app.topmedia.wtf (website-image.png); the offer it makes is Albanian too.
const MONTHS = ["Janar", "Shkurt", "Mars", "Prill", "Maj", "Qershor", "Korrik", "Gusht", "Shtator", "Tetor", "Nëntor", "Dhjetor"];
const SERVICES = ["Bileta e aeroplanit", "Transferi", "Akomodimi", "Ultra all inclusive", "All inclusive", "24/7 Mbështetje"];
const ON = ["Bileta e aeroplanit", "Transferi", "Akomodimi", "24/7 Mbështetje"];
// Flag names the API understands. Only "turkey" is confirmed from the API example; check the others with the API.
const FLAGS = [
  ["turkey", "Turqi"], ["egypt", "Egjipt"], ["greece", "Greqi"], ["albania", "Shqipëri"], ["montenegro", "Mal i Zi"],
  ["spain", "Spanjë"], ["italy", "Itali"], ["tunisia", "Tunizi"], ["bulgaria", "Bullgari"], ["uae", "Dubai"],
];
const TEMPLATES = ["Triangel Offer", "Ticketa Offer", "Four Square Offer", "Tri Circle Offer", "Summer Offer", "Plus Offer", "Winter Offer", "Citi Offer"];
const NAV = [
  [LayoutGrid, "Dashboard"], [SquarePen, "Create Post"], [Tag, "Create Offer"], [Tag, "Agency Offer"], [Plus, "Create Free Post"],
  [SquarePlay, "Video"], [CalendarDays, "Scheduling"], [ChartNoAxesColumn, "Analytics"], [CreditCard, "Payment"],
] as const;

export type OfferLabels = Record<"left" | "errApi" | "errLead" | "errLimit" | "errConfig" | "seePlans", string>;

type Offer = { url: string; secs: string };

// Photos are shrunk in the browser first, so 4 phone photos stay under the server's upload limit (~4.5 MB on Vercel).
async function shrink(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const s = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * s);
  c.height = Math.round(bmp.height * s);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((r, j) => c.toBlob((b) => (b ? r(b) : j(new Error("encode"))), "image/jpeg", 0.85));
}

// The WhatsApp message that goes with the offer, written from the form as you type.
function message(f: FormData) {
  const v = (k: string) => String(f.get(k) ?? "").trim();
  const first = v("name").split(/\s+/)[0] || "Arben";
  const people = Number(v("people")) || 2;
  return `${first}, për udhëtimin tuaj në ${v("city") || "Antalya"}, për ${people} ${people === 1 ? "person" : "persona"}, kemi përgatitur një ofertë në ${v("hotel") || "hotelin"}, për datat ${v("day_start") || "10"}–${v("day_end") || "17"} ${v("month") || "Korrik"}. Ju lutem shikoni atë. ✈️`;
}

const label = "text-xs font-bold uppercase tracking-wide text-brand-blue";
const input =
  "w-full rounded-xl border border-brand-onyx/10 border-l-4 border-l-brand-blue bg-[#eef0f6] px-3 py-2.5 text-sm outline-none transition-colors focus:bg-white focus:ring-2 focus:ring-brand-blue/30";

// Free-trial generator dressed as the real app in a browser window: form left, offer preview middle, message right.
export function OfferForm({ l, pricing }: { l: OfferLabels; pricing: string }) {
  const [making, setMaking] = useState(false);
  const [error, setError] = useState("");
  const [offers, setOffers] = useState<Offer[]>([]);
  const [shown, setShown] = useState(0);
  const [left, setLeft] = useState<number | null>(null);
  const [photos, setPhotos] = useState<string[]>([]);
  const [msg, setMsg] = useState(() => message(new FormData()));
  const [copied, setCopied] = useState(false);
  const current = offers[shown];

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMaking(true);
    setError("");
    const t0 = performance.now();
    const form = new FormData(e.currentTarget);
    try {
      for (const k of ["image1", "image2", "image3", "image4"]) form.set(k, await shrink(form.get(k) as File), `${k}.jpg`);
    } catch {
      setMaking(false);
      return setError(l.errApi);
    }
    const res = await fetch("/api/offer", { method: "POST", body: form }).catch(() => null);
    setMaking(false);
    if (!res?.ok) {
      const code = res ? ((await res.json().catch(() => ({}))) as { error?: string }).error : "";
      return setError(code === "lead" ? l.errLead : code === "limit" ? l.errLimit : code === "config" ? l.errConfig : l.errApi);
    }
    const url = URL.createObjectURL(await res.blob());
    setOffers((o) => [...o, { url, secs: ((performance.now() - t0) / 1000).toFixed(1) }]);
    setShown(offers.length);
    setLeft(Number(res.headers.get("X-Free-Left")));
  }

  function pickPhoto(i: number, file?: File) {
    setPhotos((p) => {
      const next = [...p];
      if (next[i]) URL.revokeObjectURL(next[i]);
      next[i] = file ? URL.createObjectURL(file) : "";
      return next;
    });
  }

  async function copy() {
    await navigator.clipboard.writeText(msg).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    // Browser window
    <div className="overflow-hidden rounded-2xl bg-[#2b1d33] shadow-[0_30px_80px_-20px_rgb(5_44_194/0.45)] ring-1 ring-brand-onyx/20">
      <div className="flex items-center gap-2 px-3 pt-2">
        <span className="flex gap-1.5 pr-2" aria-hidden>
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </span>
        <span className="flex min-w-0 items-center gap-2 rounded-t-lg bg-[#3d2c47] px-4 py-2 text-xs text-white/90">
          <Image src="/images/logo.png" alt="" width={16} height={16} className="size-4 rounded-full bg-white" />
          <span className="truncate">Create Offer — TopMedia</span>
        </span>
      </div>
      <div className="flex items-center gap-3 bg-[#3d2c47] px-3 py-2 text-white/70">
        <ChevronLeft aria-hidden size={18} />
        <ChevronRight aria-hidden size={18} className="hidden sm:block" />
        <RotateCw aria-hidden size={16} className="hidden sm:block" />
        <span className="flex flex-1 items-center gap-2 rounded-full bg-[#2b1d33] px-4 py-1.5 text-sm text-white/90">
          <Lock aria-hidden size={13} />
          app.topmedia.wtf/create-offer
        </span>
        <Star aria-hidden size={16} className="hidden sm:block" />
      </div>

      {/* App */}
      <div className="flex bg-[#f6f7fb] text-brand-onyx">
        <aside className="hidden w-52 shrink-0 flex-col bg-brand-blue py-6 text-sm text-white 2xl:flex">
          <div className="mx-auto flex size-24 items-center justify-center rounded-full bg-white">
            <Image src="/images/logo.png" alt="TopMedia" width={72} height={72} className="size-18" />
          </div>
          <nav aria-label="App" className="mt-8 flex flex-col gap-1 border-t border-white/15 px-3 pt-6">
            {NAV.map(([Icon, name]) => (
              <span
                key={name}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 ${name === "Create Offer" ? "bg-white font-bold text-brand-blue" : "text-white/85"}`}
              >
                <Icon aria-hidden size={16} />
                {name}
              </span>
            ))}
          </nav>
          <span className="mt-auto flex items-center gap-3 border-t border-white/15 px-6 pt-4 text-white/85">
            <User aria-hidden size={16} />
            Profile
          </span>
        </aside>

        <div className="min-w-0 flex-1 p-4 sm:p-6">
          {/* Not an h2: headings get Titan One site-wide, the real app uses plain bold here */}
          <p className="text-2xl font-bold">
            Create <span className="text-brand-blue">Offer</span>
          </p>
          <p className="text-sm text-brand-onyx/50">Plotësoni detajet majtas, shikoni rezultatin djathtas.</p>

          <div className="mt-4 flex gap-1 overflow-x-auto rounded-xl border border-brand-onyx/10 bg-white p-1.5 text-sm font-semibold">
            {TEMPLATES.map((name) => (
              <span
                key={name}
                title={name === "Summer Offer" ? undefined : "Në planet me pagesë"}
                className={`whitespace-nowrap rounded-lg px-4 py-2 ${name === "Summer Offer" ? "bg-brand-blue text-white" : "text-brand-onyx/40"}`}
              >
                {name}
              </span>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 xl:h-[46rem] xl:grid-cols-[minmax(0,23rem)_minmax(0,1fr)_15rem]">
            {/* Form */}
            <form
              onSubmit={submit}
              onChange={(e) => setMsg(message(new FormData(e.currentTarget)))}
              className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-brand-onyx/10 bg-[#fbfaf7]"
            >
              <div className="flex flex-col gap-4 overflow-y-auto p-5 [scrollbar-color:var(--color-brand-blue)_transparent]">
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1.5">
                    <span className={label}>Emri i qytetit</span>
                    <input name="city" required maxLength={40} placeholder="Antalya" className={input} />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className={label}>Flamuri</span>
                    <select name="flag" required className={input}>
                      {FLAGS.map(([v, n]) => (
                        <option key={v} value={v}>{n}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className={label}>Emri i hotelit</span>
                  <input name="hotel" required maxLength={80} placeholder="Rixos Sungate" className={input} />
                </label>
                <div className="flex flex-col gap-2 text-sm">
                  <label className="flex items-center gap-2 font-semibold">
                    <input type="checkbox" name="fetch_ratings" defaultChecked className="size-5 accent-brand-blue" />
                    <span className={label}>Merr rating-at live (Google · Booking · TripAdvisor)</span>
                  </label>
                  <label className="flex items-center gap-2 font-semibold">
                    <input type="checkbox" name="reviews_footer" defaultChecked className="size-5 accent-brand-blue" />
                    <span className={label}>Shfaq footer</span>
                  </label>
                </div>

                <p className={`${label} mt-2 border-b border-brand-onyx/10 pb-2`}>» Detajet e ofertës</p>
                <div className="grid grid-cols-3 gap-3">
                  <label className="flex flex-col gap-1.5">
                    <span className={label}>Nisja (dita)</span>
                    <input name="day_start" type="number" required min={1} max={31} placeholder="10" className={input} />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className={label}>Kthimi (dita)</span>
                    <input name="day_end" type="number" required min={1} max={31} placeholder="17" className={input} />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className={label}>Muaji</span>
                    <select name="month" required defaultValue="Korrik" className={input}>
                      {MONTHS.map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className={label}>Emri i klientit</span>
                  <input name="name" required maxLength={60} placeholder="Arben Krasniqi" className={input} />
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1.5">
                    <span className={label}>Personat</span>
                    <input name="people" type="number" required min={1} max={20} defaultValue={2} className={input} />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className={label}>Çmimi (€)</span>
                    <input name="price" type="number" required min={1} placeholder="450" className={input} />
                  </label>
                </div>

                <fieldset className="flex flex-col gap-2">
                  <legend className={`${label} mb-2`}>Shërbimet</legend>
                  <div className="flex flex-wrap gap-1.5">
                    {SERVICES.map((s) => (
                      <label key={s} className="cursor-pointer">
                        <input type="checkbox" name="services" value={s} defaultChecked={ON.includes(s)} className="peer sr-only" />
                        <span className="block rounded-full border border-brand-onyx/15 bg-white px-3 py-1.5 text-xs font-bold transition-colors peer-checked:border-brand-blue peer-checked:bg-brand-blue peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand-lime">
                          {s}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <label className="flex flex-col gap-1.5">
                  <span className={label}>Përshkrimi</span>
                  <textarea
                    name="description"
                    required
                    rows={4}
                    maxLength={1500}
                    placeholder="Disa rreshta për hotelin: plazhi, pishinat, pse i përshtatet këtij klienti..."
                    className={input}
                  />
                </label>

                <fieldset>
                  <legend className={`${label} mb-2`}>Fotot e hotelit (4)</legend>
                  <div className="grid grid-cols-4 gap-2">
                    {[0, 1, 2, 3].map((i) => (
                      <label
                        key={i}
                        className="relative flex aspect-square cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-brand-blue/40 bg-white text-brand-blue focus-within:ring-2 focus-within:ring-brand-blue"
                      >
                        {photos[i] ? (
                          // eslint-disable-next-line @next/next/no-img-element -- local preview of a picked file
                          <img src={photos[i]} alt={`Foto ${i + 1}`} className="absolute inset-0 size-full object-cover" />
                        ) : (
                          <ImagePlus aria-label={`Foto ${i + 1}`} size={22} />
                        )}
                        <input
                          name={`image${i + 1}`}
                          type="file"
                          accept="image/*"
                          required
                          onChange={(e) => pickPhoto(i, e.target.files?.[0])}
                          className="absolute inset-0 cursor-pointer opacity-0"
                        />
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-brand-onyx/10 bg-white p-4">
                <button
                  type="submit"
                  disabled={making}
                  className="flex items-center gap-2 rounded-xl bg-brand-blue px-5 py-3 font-bold text-white transition-shadow hover:shadow-[0_0_24px_#052cc280] disabled:opacity-60"
                >
                  <Zap aria-hidden size={18} className={making ? "animate-pulse" : ""} />
                  {making ? "Duke gjeneruar..." : "Gjenero Ofertën"}
                </button>
                {current && !making && !error && <span className="text-sm font-semibold text-brand-blue">✓ U gjenerua! {current.secs}s</span>}
                {left !== null && <span className="w-full text-xs font-bold text-brand-onyx/60">{l.left.replace("{n}", String(left))}</span>}
                {error && (
                  <p role="alert" className="w-full text-sm font-semibold text-brand-red">
                    {error} {error === l.errLimit && <a href={pricing} className="underline">{l.seePlans}</a>}
                  </p>
                )}
              </div>
            </form>

            {/* Preview */}
            <div className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-brand-onyx/10 bg-white">
              <div className="relative flex min-h-[28rem] flex-1 items-center justify-center bg-[#eef0f6] p-4">
                {current ? (
                  // eslint-disable-next-line @next/next/no-img-element -- a blob URL from the API, next/image can't optimize it
                  <img src={current.url} alt="Oferta e gjeneruar" className="max-h-[38rem] w-auto max-w-full rounded-xl shadow-xl" />
                ) : (
                  <div className={`relative ${making ? "animate-pulse" : ""}`}>
                    <Image src="/images/offer-card-2.png" alt="Shembull oferte" width={737} height={1305} className="h-auto max-h-[38rem] w-auto rounded-xl opacity-60 shadow-xl" />
                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-onyx px-4 py-2 text-xs font-bold uppercase tracking-widest text-white">
                      {making ? "Duke gjeneruar..." : "Shembull"}
                    </span>
                  </div>
                )}
                {current && (
                  <a
                    href={current.url}
                    download="topmedia-oferta.jpg"
                    className="absolute right-3 top-3 flex items-center gap-1.5 rounded-lg border border-brand-onyx/10 bg-white px-3 py-1.5 text-xs font-bold text-brand-onyx/70 hover:text-brand-blue"
                  >
                    <Download aria-hidden size={14} />
                    SHKARKO
                  </a>
                )}
              </div>
              {offers.length > 0 && (
                <div className="flex gap-2 overflow-x-auto border-t border-brand-onyx/10 p-3">
                  {offers.map((o, i) => (
                    <button
                      key={o.url}
                      type="button"
                      onClick={() => setShown(i)}
                      aria-label={`Oferta ${i + 1}`}
                      className={`shrink-0 overflow-hidden rounded-lg ring-2 ${i === shown ? "ring-brand-blue" : "ring-transparent"}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element -- blob URL thumbnail */}
                      <img src={o.url} alt="" className="h-16 w-auto" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Message */}
            <div className="flex min-h-0 flex-col gap-3 rounded-2xl border border-brand-onyx/10 bg-white p-4">
              <p className="rounded-lg border border-brand-onyx/10 bg-[#f6f7fb] px-3 py-2 text-sm font-bold">▸ Mesazhi për klientin</p>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-onyx/40">Mesazhi</p>
              <textarea
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                aria-label="Mesazhi për klientin"
                className="min-h-48 flex-1 resize-none rounded-xl border-2 border-brand-blue/70 p-3 text-sm leading-relaxed outline-none"
              />
              <button type="button" onClick={copy} className="flex items-center justify-center gap-2 rounded-lg border border-brand-onyx/15 py-2 text-sm font-bold">
                <Copy aria-hidden size={14} />
                {copied ? "U kopjua!" : "Kopjo mesazhin"}
              </button>
              <p className="mt-2 text-xs font-bold uppercase tracking-widest text-brand-onyx/40">Shkarko</p>
              <a
                href={current?.url}
                download="topmedia-oferta.jpg"
                aria-disabled={!current}
                className={`flex items-center justify-center gap-2 rounded-lg bg-brand-blue py-2.5 text-sm font-bold text-white ${current ? "" : "pointer-events-none opacity-40"}`}
              >
                <Download aria-hidden size={16} />
                Shkarko Ofertën
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
