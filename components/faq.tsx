import { FinalCta } from "@/components/final-cta";
import { Plus } from "lucide-react";
import { getT, type Lang } from "@/lib/i18n";

type Faq = { q: string; a: string };
type T = (s: string) => string;

// All answers come from bnsn_topmedia/topmedia.md. No trial/refund question until "Start For Free" vs "no trial" is settled.
// The top 6 objections: shown on the home page and first on /faq.
export const topFaqs: Faq[] = [
  {
    q: "Do I need design skills to use TopMedia?",
    a: "Zero. You type the client's name, the trip type and the hotel. TopMedia does the rest. No Canva, no templates, no designer. If you can send a WhatsApp message, you can send a TopMedia offer.",
  },
  {
    q: "How fast is it, really?",
    a: "Under 5 seconds per offer. That's faster than searching Booking.com for one photo. Your client is still online when the offer lands, not talking to the next agency.",
  },
  {
    q: "Where do the photos, ratings and descriptions come from?",
    a: "Real hotel photos from Booking.com. Live ratings from Booking.com, Tripadvisor and Google. An AI-written description matched to the trip type: family, couple, friends or luxury. You can edit every word before you send it.",
  },
  {
    q: "Will the offer look like my agency or like TopMedia?",
    a: "Like your agency. Your logo and your brand colors go on every offer, plus your client's first name. The client sees your brand, not ours.",
  },
  {
    q: "Does it work on my phone with WhatsApp and Instagram?",
    a: "Yes. TopMedia runs in your browser on phone or desktop. Nothing to install. Generate the offer, copy the image, paste it into WhatsApp or Instagram DM. You also get a ready-to-send message in Albanian or English to go with it.",
  },
  {
    q: "How much does it cost?",
    a: "From 79 euros a month. Start: 1,000 generations, around 165 clients a month. Pro: 179 euros for 5,000 generations, around 800 clients. Unlimited: 299 euros for unlimited offers plus the 15-second video version.",
  },
];

export const moreFaqs: { title: string; items: Faq[] }[] = [
  {
    title: "Is it for me?",
    items: [
      {
        q: "I just started my agency. Is TopMedia for me?",
        a: "Especially for you. Clients judge you by your first message, not by how many years you've been open. With TopMedia, your first week looks like the work of an agency with a full design team.",
      },
      {
        q: "I send dozens of offers a day. Will it slow me down?",
        a: "The opposite. Every offer takes under 5 seconds, so 50 offers a day still look like they were built for each client. Busy agencies usually pick Pro or Unlimited.",
      },
      {
        q: "I've never used a tool like this before. Is it hard?",
        a: "No. If you can fill in a client's name and a hotel, you can use TopMedia. Open topmedia.wtf on your phone and send your first offer the same day.",
      },
    ],
  },
  {
    title: "The offer",
    items: [
      {
        q: "What exactly is in one offer?",
        a: "30 real hotel photos, live ratings from 3 platforms, a description written for the trip type, the price and dates, your logo and colors, and your client's first name. One image, ready to paste.",
      },
      {
        q: "What is the Social Post Generator?",
        a: "A bonus tool that turns your hotel offer into a ready-to-publish Instagram and Facebook post in 8 seconds, with your branding. Publish straight from TopMedia and track how it performs. Unlimited posts included.",
      },
    ],
  },
  {
    title: "Plans and pricing",
    items: [
      {
        q: "What counts as a generation?",
        a: "One generation is one hotel offer. Most agencies send a client around 6 options, so the 1,000 generations in Start cover about 165 clients a month.",
      },
      {
        q: "Why not just use Canva or hire a designer?",
        a: "Because no one can keep up. You send every client around 6 offers, and many clients write to you at the same time. No designer and no Canva template can build that many offers that fast. And neither pulls the hotel photos or ratings for you. TopMedia does it all in under 5 seconds.",
      },
      {
        q: "How many designs are included in the price?",
        a: "Every plan includes 1 offer design, built for your agency with your logo and brand colors. Want more than one, for example one for beach holidays and one for ski trips? Extra designs are available for an additional fee. Ask us on WhatsApp and we will tell you the price.",
      },
      {
        q: "How does billing work?",
        a: "TopMedia is a monthly subscription. You pay per month for the plan you pick: Start, Pro or Unlimited.",
      },
    ],
  },
];

// Accordion of native <details> (no JS needed); the first one starts open as a hint that they open.
export function FaqList({ items, t, className = "", openFirst = true }: { items: Faq[]; t: T; className?: string; openFirst?: boolean }) {
  return (
    <div className={`mx-auto flex max-w-3xl flex-col gap-4 ${className}`}>
      {items.map(({ q, a }, i) => (
        <details key={q} open={openFirst && i === 0} className="group rounded-2xl border-2 border-brand-onyx/10 open:border-brand-blue">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-lg font-bold sm:p-6 [&::-webkit-details-marker]:hidden">
            {t(q)}
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-lime text-brand-onyx transition-transform group-open:rotate-45">
              <Plus aria-hidden size={18} strokeWidth={3} />
            </span>
          </summary>
          <p className="px-5 pb-6 text-justify leading-relaxed text-brand-onyx/80 sm:px-6">{t(a)}</p>
        </details>
      ))}
    </div>
  );
}

// The full FAQ page: top 6 first, then the rest by topic, then a WhatsApp nudge for anything left.
export function FaqPage({ lang }: { lang: Lang }) {
  const t = getT(lang);
  const groups = [{ title: "The top 6", items: topFaqs }, ...moreFaqs];
  return (
    <main className="mx-auto w-full px-4 pb-16 lg:w-4/5 lg:px-0">
      {/* Hero, same build as the About, Pricing and How it works heroes: slanted onyx text panel on a blue bezel; right side loops the logo pulse */}
      <section className="relative isolate grid overflow-hidden rounded-3xl text-brand-white lg:min-h-[38rem] lg:grid-cols-[3fr_2fr] lg:overflow-visible">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 rounded-3xl border-2 border-brand-onyx bg-brand-onyx lg:bg-brand-blue" />
        <div className="@container flex flex-col justify-center gap-6 rounded-3xl bg-brand-onyx p-6 sm:p-14 lg:rounded-r-none lg:[clip-path:polygon(0_0,100%_0,calc(100%-3rem)_100%,0_100%)] lg:pr-20">
          <span className="flex w-fit items-center gap-2 rounded-full border border-brand-lime px-4 py-1.5 text-xs font-semibold sm:text-sm">
            <span className="size-2 rounded-full bg-brand-lime" />
            {t("FAQ")}
          </span>
          {/* Same size as the About headline: 4.6% of the panel width, at most 48px */}
          <h1 className="whitespace-pre-line text-3xl uppercase leading-tight [text-shadow:0_0_20px_rgb(242_243_244/0.5)] sm:text-[min(4.6cqw,3rem)]">
            {t("The questions every\nagency asks us.")}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-brand-white/80 sm:text-justify sm:text-xl">
            {t("Straight answers. No fine print. Everything you want to know before you send your first offer that actually looks different.")}
          </p>
          <ul className="flex flex-wrap gap-3 text-sm font-semibold">
            {["Straight answers", "No fine print", "A real person on WhatsApp"].map((f, i) => (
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
        <div className="relative flex items-center justify-center px-6 pt-4 pb-12 lg:px-4 lg:py-8">
          {/* The logo pulses like a heartbeat, on a loop for as long as the page is open */}
          <video
            src="/videos/topmedia-logo-pulse-v3-inside-heartbeat.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-label={t("The TopMedia logo pulsing like a heartbeat")}
            className="aspect-square w-full max-w-lg [mask-image:radial-gradient(circle,black_58%,transparent_70%)] object-cover sm:w-2/3 lg:w-full"
          />
        </div>
      </section>

      {groups.map((g, i) => (
        <section key={g.title} className="mt-16">
          <h2 className="mx-auto max-w-3xl text-2xl uppercase sm:text-3xl">{t(g.title)}</h2>
          <FaqList items={g.items} t={t} className="mt-6" openFirst={i === 0} />
        </section>
      ))}

      <FinalCta t={t} lang={lang} />
    </main>
  );
}
