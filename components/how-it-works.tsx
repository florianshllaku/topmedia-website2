import Image from "next/image";
import { ArrowDown, ArrowRight, Check, Layers, TriangleAlert, Zap } from "lucide-react";
import { FinalCta } from "@/components/final-cta";
import { getT, type Lang } from "@/lib/i18n";

// Onboarding, from the first call to the first offer. `visual` picks the small picture beside each step.
const onboarding = [
  {
    title: "We get on a call",
    text: "Send us a message on WhatsApp and we jump on a call. We learn about your agency, your clients, the trips you sell and how you want your brand to look. All we need from you is your logo, your brand colors and 30 minutes for the call.",
    visual: "call",
  },
  {
    title: "We design 2 offer templates for you",
    text: "With your logo and brand colors, we create 2 different designs for your offer. You see both and pick the direction you like.",
    visual: "designs",
  },
  {
    title: "We refine it until you love it",
    text: "Bigger logo? Different colors? Photos on the other side? Tell us, and we change it. We keep going until you are fully satisfied with the design.",
    visual: "refine",
  },
  {
    title: "We automate it inside TopMedia",
    text: "Once you choose the design, we build it into TopMedia: we create your forms, set up the layout and connect the photos, ratings and descriptions. You never touch a template again.",
    visual: "automate",
  },
  {
    title: "You type, you hit Create",
    text: "From now on, you enter the hotel name, your client's name, the dates and the trip type, and hit Create. Your branded offer is ready in under 5 seconds.",
    visual: "create",
  },
];

// The delivery steps from bnsn_topmedia/topmedia.md, section 9, grouped by who does the work. Numbers run 1 to 7 across the groups.
const phases = [
  {
    title: "10 seconds of your time",
    steps: [
      { title: "Open TopMedia", text: "From your phone or your desktop at topmedia.wtf. Nothing to install." },
      { title: "Type the offer", text: "Your client's name, the trip type and the hotel. The same details you would type into WhatsApp anyway." },
    ],
  },
  {
    title: "Under 5 seconds",
    featured: true,
    steps: [
      { title: "Photos, ratings, description", text: "30 hotel photos from Booking.com, live ratings from Booking.com, Tripadvisor and Google, and a description written for the trip type." },
      { title: "Your brand, their name", text: "Your logo and brand colors go on the offer, with your client's first name on the image." },
      { title: "The offer is ready", text: "A branded, personalized visual offer, built before your client finishes reading your last message." },
    ],
  },
  {
    title: "Paste and win the booking",
    steps: [
      { title: "Paste it into the chat", text: "Copy the image and paste it straight into WhatsApp or Instagram DM." },
      { title: "Send the message with it", text: "The text that goes with the offer is written for you, in Albanian or English." },
    ],
  },
];

// The How it works page: hero (same build as the About and Pricing heroes), onboarding from the first call, the 7 steps of one offer, CTA. Every text goes through t() for /sq.
export function HowItWorks({ lang }: { lang: Lang }) {
  const t = getT(lang);
  let n = 0;
  return (
    <main className="mx-auto w-full px-4 pb-16 lg:w-4/5 lg:px-0">
      {/* Hero: slanted onyx text panel on a blue bezel; right side shows the input (what you type) turning into the offer */}
      <section className="relative isolate grid overflow-hidden rounded-3xl text-brand-white lg:min-h-[38rem] lg:grid-cols-[3fr_2fr] lg:overflow-visible">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 rounded-3xl border-2 border-brand-onyx bg-brand-onyx lg:bg-brand-blue" />
        <div className="@container flex flex-col justify-center gap-6 rounded-3xl bg-brand-onyx p-6 sm:p-14 lg:rounded-r-none lg:[clip-path:polygon(0_0,100%_0,calc(100%-3rem)_100%,0_100%)] lg:pr-20">
          <span className="flex w-fit items-center gap-2 rounded-full border border-brand-lime px-4 py-1.5 text-xs font-semibold sm:text-sm">
            <span className="size-2 rounded-full bg-brand-lime" />
            {t("How it works")}
          </span>
          {/* Same size as the About headline: 4.6% of the panel width, at most 48px */}
          <h1 className="whitespace-pre-line text-3xl uppercase leading-tight [text-shadow:0_0_20px_rgb(242_243_244/0.5)] sm:text-[min(4.6cqw,3rem)]">
            {t("Stop sending lists.\nStart sending offers.")}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-brand-white/80 sm:text-justify sm:text-xl">
            {t("You type the hotel name, your client's name and the trip type. TopMedia pulls the photos, the ratings from 3 platforms and a description written for that trip, puts your logo on it, and hands you an offer ready to paste into WhatsApp or Instagram. In under 5 seconds. No designer, no Canva, no second tab.")}
          </p>
          <ul className="flex flex-wrap gap-3 text-sm font-semibold">
            {["Under 5 seconds per offer", "Zero design skills", "From your phone or desktop"].map((f, i) => (
              <li key={f} className="flex w-fit items-center gap-2 rounded-full bg-brand-white/10 px-4 py-2">
                <span className="relative flex size-2">
                  <span aria-hidden className="absolute inline-flex size-full rounded-full bg-brand-lime opacity-75 motion-safe:animate-ping" style={{ animationDelay: `${i * 0.4}s` }} />
                  <span className="relative inline-flex size-2 rounded-full bg-brand-lime" />
                </span>
                {t(f)}
              </li>
            ))}
          </ul>
        </div>
        {/* Card capped at 18rem on desktop so it never makes the hero taller than the text side (keeps it the Pricing hero's size) */}
        <div className="relative flex items-center justify-center px-6 pt-16 pb-12 lg:px-4 lg:py-8">
          <div className="relative w-3/4 max-w-xs sm:w-1/2 lg:w-[62%] lg:max-w-[18rem]">
            <Image
              src="/images/offer-card-2.png"
              alt={t("A branded TopMedia hotel offer with photos, ratings and price")}
              width={737}
              height={1305}
              sizes="(min-width: 1024px) 18vw, 60vw"
              className="block h-auto w-full rotate-2 drop-shadow-[0_8px_24px_rgb(15_15_15/0.35)]"
              loading="eager"
            />
            <span className="absolute -right-3 -bottom-4 -rotate-3 rounded-full bg-brand-lime px-4 py-1.5 text-sm font-bold text-brand-onyx shadow-[4px_4px_0_#0f0f0f]">
              {t("Ready in 5 seconds")}
            </span>
            {/* What you type, overlapping the card's top-left */}
            <div className="absolute -top-10 -left-10 w-max -rotate-6 rounded-2xl bg-brand-white/45 p-3 text-[11px] leading-relaxed text-brand-onyx shadow-xl ring-1 ring-brand-white/50 backdrop-blur-sm sm:-left-28 sm:p-4 sm:text-sm">
              <p className="mb-2 font-bold text-brand-onyx">{t("What you type")}</p>
              <dl className="grid grid-cols-[auto_auto] gap-x-3 gap-y-1">
                <dt className="text-brand-onyx/60">{t("Client name")}</dt>
                <dd className="font-semibold">Leart Kastrati</dd>
                <dt className="text-brand-onyx/60">{t("Trip type")}</dt>
                <dd className="font-semibold">{t("Family")}</dd>
                <dt className="text-brand-onyx/60">{t("Hotel name")}</dt>
                <dd className="font-semibold">Sherwood Lara</dd>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* From the first call to the first offer: a vertical timeline, text on one side and a small picture of the step on the other */}
      <section id="process" className="mt-10 scroll-mt-6 py-14 text-brand-onyx">
        <h2 className="text-center text-3xl uppercase sm:text-4xl">{t("From the first call to your first offer")}</h2>
        <p className="mx-auto mt-4 max-w-3xl text-center text-lg text-brand-onyx/80">
          {t("We do the setup with you. You do not learn a design tool, you do not build a template, you do not wait weeks. You just tell us what you like.")}
        </p>
        <ol className="relative mx-auto mt-14 max-w-5xl space-y-12">
          {/* The dashed path behind the numbers */}
          <span aria-hidden className="absolute top-7 bottom-7 left-[26px] border-l-4 border-dashed border-brand-blue/30" />
          {onboarding.map((s, i) => (
            <li key={s.title} className="relative grid gap-6 pl-20 md:grid-cols-2 md:items-center md:gap-10">
              <span className="absolute top-0 left-0 flex size-14 items-center justify-center rounded-full bg-brand-lime font-[family-name:var(--font-titan)] text-2xl text-brand-onyx ring-8 ring-background">
                {i + 1}
              </span>
              <div>
                <h3 className="text-2xl uppercase">{t(s.title)}</h3>
                <p className="mt-3 text-justify text-lg leading-relaxed text-brand-onyx/75">{t(s.text)}</p>
              </div>
              <div className="flex items-center justify-center">
                <StepVisual kind={s.visual} t={t} />
              </div>
            </li>
          ))}
        </ol>
        {/* More than one design */}
        <div className="mx-auto mt-14 flex max-w-5xl flex-col gap-5 rounded-3xl border-2 border-brand-onyx bg-brand-lime p-8 text-brand-onyx shadow-[8px_8px_0_#0f0f0f] sm:flex-row sm:items-center sm:p-10">
          <Layers aria-hidden className="size-12 shrink-0" strokeWidth={2.5} />
          <div>
            <h3 className="text-2xl uppercase">{t("Need more than one design?")}</h3>
            <p className="mt-2 text-lg leading-relaxed">
              {t("TopMedia can hold more than one design for your agency. One for beach holidays, one for ski trips, one for luxury clients. Want your own design from scratch? We build it with you, the same way: we propose, you choose, we automate.")}
            </p>
          </div>
        </div>
      </section>

      {/* Plain text in, branded offer out: 3 phases, numbered 1 to 8; the middle (TopMedia's part) is blue and lifted like Pro on Pricing */}
      <section id="steps" className="mt-10 scroll-mt-6 py-14 text-brand-onyx">
        <h2 className="text-center text-3xl uppercase sm:text-4xl">{t("Plain text in. Branded offer out.")}</h2>
        <p className="mx-auto mt-4 max-w-3xl text-center text-lg text-brand-onyx/80">
          {t("You do the part only you can do: know your client. TopMedia does everything that used to take 20 minutes of open tabs and copied photos.")}
        </p>
        <ol className="mt-14 grid items-center gap-8 lg:grid-cols-3">
          {phases.map((p) => (
            <li
              key={p.title}
              className={`flex h-full flex-col rounded-3xl p-8 ${
                p.featured ? "bg-brand-blue text-brand-white shadow-[8px_8px_0_#0f0f0f] lg:-my-6 lg:py-14" : "border-2 border-brand-onyx/10 bg-brand-white"
              }`}
            >
              <h3 className="text-2xl uppercase">{t(p.title)}</h3>
              <ol className="mt-6 space-y-6">
                {p.steps.map((s) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-lime font-[family-name:var(--font-titan)] text-lg text-brand-onyx">
                      {++n}
                    </span>
                    <div>
                      <p className="font-bold">{t(s.title)}</p>
                      <p className={`mt-1 leading-relaxed ${p.featured ? "text-brand-white/85" : "text-brand-onyx/70"}`}>{t(s.text)}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
        {/* Before -> after: the same Bansko request answered two ways (both phones cut from Florian's "before and after.png") */}
        <div className="mt-20 overflow-hidden rounded-3xl bg-brand-blue px-6 pt-12 pb-16 text-brand-white sm:px-12">
          <h3 className="text-center text-2xl uppercase sm:text-3xl">{t("Same request. Two answers.")}</h3>
          <p className="mx-auto mt-3 max-w-2xl text-center text-brand-white/80">
            {t("A client asks for a week in Bansko. On the left, what most agencies send. On the right, what you send with TopMedia.")}
          </p>
          <div className="mx-auto mt-12 grid max-w-4xl items-center justify-items-center gap-y-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-x-8">
            {/* Before: the plain-text list, slightly faded, with an "offer error" popup */}
            <figure className="relative w-52 -rotate-2 sm:w-60">
              <span className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand-white px-5 py-1.5 text-sm font-bold text-brand-onyx shadow-[4px_4px_0_#0f0f0f]">
                {t("Before")}
              </span>
              <Image
                src="/images/before-plain-text-offer.png"
                alt={t("A plain-text Instagram reply from an agency: 7 hotel names and prices, no photos")}
                width={734}
                height={1548}
                sizes="240px"
                className="h-auto w-full saturate-50 drop-shadow-[0_12px_30px_rgb(15_15_15/0.45)]"
              />
              <div className="absolute top-[58%] -left-8 flex w-72 rotate-[-5deg] items-start gap-3 rounded-2xl bg-brand-white p-3 text-brand-onyx shadow-[4px_4px_0_#db162f] ring-2 ring-brand-red sm:-left-16">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-red text-brand-white">
                  <TriangleAlert aria-hidden size={16} strokeWidth={2.5} />
                </span>
                <div>
                  <p className="text-sm font-black uppercase text-brand-red">{t("Offer error")}</p>
                  <p className="mt-0.5 whitespace-nowrap text-sm font-semibold">{t("0 photos · 0 ratings · 0 brand")}</p>
                  <p className="mt-0.5 text-xs text-brand-onyx/60">{t("7 hotel names the client has to Google alone.")}</p>
                </div>
              </div>
            </figure>

            {/* The transformation */}
            <div className="flex flex-col items-center gap-3 text-center">
              <span className="flex size-16 items-center justify-center rounded-full bg-brand-lime text-brand-onyx shadow-[4px_4px_0_#0f0f0f] motion-safe:animate-pulse">
                <Zap aria-hidden size={28} strokeWidth={2.5} />
              </span>
              <p className="font-[family-name:var(--font-titan)] text-xl uppercase">{t("TopMedia")}</p>
              <p className="text-sm font-semibold text-brand-white/80">{t("Under 5 seconds")}</p>
              <ArrowRight aria-hidden className="hidden size-10 text-brand-lime lg:block" strokeWidth={3} />
              <ArrowDown aria-hidden className="size-10 text-brand-lime lg:hidden" strokeWidth={3} />
            </div>

            {/* After: the branded offers, with an "offer ready" popup */}
            <figure className="relative w-52 rotate-2 sm:w-60">
              <span className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand-lime px-5 py-1.5 text-sm font-bold text-brand-onyx shadow-[4px_4px_0_#0f0f0f]">
                {t("After")}
              </span>
              <Image
                src="/images/after-branded-offer.png"
                alt={t("The same request answered with TopMedia: a personal message and 3 branded hotel offers with photos, ratings and price")}
                width={732}
                height={1548}
                sizes="240px"
                className="h-auto w-full drop-shadow-[0_12px_30px_rgb(15_15_15/0.45)]"
              />
              <div className="absolute -bottom-8 -right-8 flex w-72 rotate-[4deg] items-start gap-3 rounded-2xl bg-brand-white p-3 text-brand-onyx shadow-[4px_4px_0_#0f0f0f] ring-2 ring-brand-lime sm:-right-16">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-lime">
                  <Check aria-hidden size={16} strokeWidth={4} />
                </span>
                <div>
                  <p className="text-sm font-black uppercase text-brand-blue">{t("Offer ready")}</p>
                  <p className="mt-0.5 whitespace-nowrap text-sm font-semibold">{t("Photos · ratings · your brand")}</p>
                  <p className="mt-0.5 text-xs text-brand-onyx/60">{t("With the client's name on every offer.")}</p>
                </div>
              </div>
            </figure>
          </div>
        </div>
      </section>

      <FinalCta t={t} lang={lang} />
    </main>
  );
}

// The small picture beside each onboarding step, on the plain page background.
function StepVisual({ kind, t }: { kind: string; t: (s: string) => string }) {
  if (kind === "call")
    return (
      <div className="w-full max-w-xs space-y-2 text-sm">
        <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-none bg-brand-blue px-4 py-2 text-brand-white">{t("Hi! I want my offers to look like this.")}</p>
        <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-none bg-brand-lime px-4 py-2 font-semibold text-brand-onyx">{t("Let's jump on a call today.")}</p>
      </div>
    );
  if (kind === "designs")
    return (
      <div className="flex items-end gap-4">
        {[
          ["/images/offer-card-2.png", 737, 1305, "Design A", "-rotate-3"],
          ["/images/design-2.jpg", 1080, 1920, "Design B", "rotate-3"],
        ].map(([src, w, h, label, rot]) => (
          <figure key={label as string} className={`w-28 sm:w-36 ${rot}`}>
            <Image src={src as string} alt="" width={w as number} height={h as number} sizes="144px" className="h-auto w-full rounded-lg shadow-[4px_4px_0_#0f0f0f]" />
            <figcaption className="mt-2 text-center text-sm font-bold">{t(label as string)}</figcaption>
          </figure>
        ))}
      </div>
    );
  if (kind === "refine")
    return (
      <ul className="flex flex-wrap justify-center gap-2 text-sm font-semibold">
        {["Bigger logo", "Darker blue", "Photos on the left"].map((c) => (
          <li key={c} className="rounded-full bg-brand-onyx/5 px-4 py-2 text-brand-onyx/60 line-through decoration-brand-onyx">{t(c)}</li>
        ))}
        <li className="flex items-center gap-2 rounded-full bg-brand-lime px-4 py-2 font-bold text-brand-onyx">
          <Check aria-hidden size={16} strokeWidth={4} />
          {t("Approved")}
        </li>
      </ul>
    );
  if (kind === "automate")
    return (
      <ul className="grid w-full max-w-xs gap-2 text-sm font-semibold">
        {["Your forms", "Your layout", "Photos, ratings and descriptions connected"].map((c) => (
          <li key={c} className="flex items-center gap-3 rounded-xl bg-brand-onyx/5 px-4 py-2.5">
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-lime text-brand-onyx">
              <Check aria-hidden size={13} strokeWidth={4} />
            </span>
            {t(c)}
          </li>
        ))}
      </ul>
    );
  // "create": a small copy of the Create Offer form in the app (public/images/website-image.png), filled with the Design B offer
  const field = (label: string, value: string, wide = false) => (
    <div className={wide ? "col-span-2" : ""}>
      <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-brand-blue">{t(label)}</p>
      <p className="truncate rounded-lg border-l-4 border-brand-blue bg-[#eceef2] px-3 py-1.5 font-medium">{value}</p>
    </div>
  );
  return (
    <div aria-hidden className="w-full max-w-xs rounded-2xl bg-[#f7f7f8] p-4 text-xs text-brand-onyx shadow-[4px_4px_0_#0f0f0f]">
      <p className="text-lg font-bold">
        {t("Create")} <span className="text-brand-blue">{t("Offer")}</span>
      </p>
      <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2.5">
        {field("Hotel name", "Sherwood Exclusive Lara", true)}
        <p className="col-span-2 -mt-1 text-[11px] text-brand-onyx/55">Google 4.5★ · Booking 8.3/10 · TripAdvisor 4.7★</p>
        {field("Client name", "Leart Kastrati")}
        {field("City", "Antalya")}
        {field("Departure", "02.07.2026")}
        {field("Return", "12.07.2026")}
        <div className="col-span-2">
          <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-brand-blue">{t("Trip type")}</p>
          <p className="flex w-fit gap-1 rounded-full border border-brand-onyx/15 bg-brand-white p-1 text-[11px] font-bold">
            {["Family", "Couple", "Friends", "Luxury"].map((x) => (
              <span key={x} className={`rounded-full px-2.5 py-1 ${x === "Family" ? "bg-brand-blue text-brand-white" : "text-brand-onyx/70"}`}>
                {t(x)}
              </span>
            ))}
          </p>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-3 border-t border-brand-onyx/10 pt-4">
        <span className="flex items-center gap-2 rounded-lg bg-brand-blue px-4 py-2 font-bold text-brand-white shadow-[0_4px_14px_rgb(5_44_194/0.35)]">
          <Zap aria-hidden size={16} strokeWidth={2.5} />
          {t("Create offer")}
        </span>
        <span className="text-xs font-semibold text-brand-blue">✓ {t("Ready!")} 1.2s</span>
      </div>
    </div>
  );
}
