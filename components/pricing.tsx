import { Check } from "lucide-react";
import { FinalCta } from "@/components/final-cta";
import { FaqList, moreFaqs } from "@/components/faq";
import { Countdown } from "@/components/ui/countdown";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { getT, type Lang } from "@/lib/i18n";

// Plans and numbers from bnsn_topmedia/topmedia.md, section 8 (6 offers per client request).
// Pro and Unlimited also make video offers.
const withVideo = () => core.map((f) => (f === "1 designed image offer, ready to send" ? "1 designed image or video offer, ready to send" : f));

const core = [
  "Real hotel photos from trusted sources",
  "Hotel ratings from Booking.com, Tripadvisor and Google",
  "An AI description written for the trip type",
  "1 designed image offer, ready to send",
  "The message to send with every offer",
];

export const plans = [
  {
    name: "Start",
    for: "For the agency sending its first branded offers.",
    price: 79,
    volume: "1,000 generations a month",
    clients: "About 165 clients a month",
    features: core,
  },
  {
    name: "Pro",
    for: "For the agency that answers DMs all day.",
    price: 179,
    volume: "5,000 generations a month",
    clients: "Around 800 clients a month",
    features: [...withVideo(), "Ready-made questions to copy and paste on social media"],
    featured: true,
  },
  {
    name: "Unlimited",
    for: "For the agency that never wants to count.",
    price: 299,
    volume: "Unlimited generations",
    clients: "Unlimited clients",
    features: [...withVideo(), "Ready-made questions to copy and paste on social media", "No monthly limit on offers or clients"],
  },
];

// The Pricing page: hero (same build as the About hero), plans, the bonus, pricing FAQ, CTA. Every text goes through t() for /sq.
export function Pricing({ lang }: { lang: Lang }) {
  const t = getT(lang);
  const pricingFaqs = moreFaqs.find((g) => g.title === "Plans and pricing")?.items ?? [];
  return (
    <main className="mx-auto w-full px-4 pb-16 lg:w-4/5 lg:px-0">
      {/* Hero, same build as the About hero: slanted onyx text panel on a blue bezel; right side plays the logo animation */}
      <section className="relative isolate grid overflow-hidden rounded-3xl text-brand-white lg:min-h-[38rem] lg:grid-cols-[3fr_2fr] lg:overflow-visible">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 rounded-3xl border-2 border-brand-onyx bg-brand-onyx lg:bg-[#0032c8]" />
        <div className="@container flex flex-col justify-center gap-6 rounded-3xl bg-brand-onyx p-6 sm:p-14 lg:rounded-r-none lg:[clip-path:polygon(0_0,100%_0,calc(100%-3rem)_100%,0_100%)] lg:pr-20">
          <span className="flex w-fit items-center gap-2 rounded-full border border-brand-lime px-4 py-1.5 text-xs font-semibold sm:text-sm">
            <span className="size-2 rounded-full bg-brand-lime" />
            {t("Pricing")}
          </span>
          {/* Same size as the About headline: 4.6% of the panel width, at most 48px */}
          <h1 className="whitespace-pre-line text-3xl uppercase leading-tight [text-shadow:0_0_20px_rgb(242_243_244/0.5)] sm:text-[min(4.6cqw,3rem)]">
            {t("Look established\nfrom your first offer.")}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-brand-white/80 sm:text-justify sm:text-xl">
            {t("Clients book with the agency they trust, and trust starts with the first message. From 79 euros a month, every offer you send looks like it came from an agency with a full design team: real hotel photos, ratings from 3 platforms, your logo and your client's name. In under 5 seconds, before the competitor even replies.")}
          </p>
          <ul className="flex flex-wrap gap-3 text-sm font-semibold">
            {["From 79 euros a month", "Under 5 seconds per offer", "Built for WhatsApp and Instagram"].map((f, i) => (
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
          {/* Rings swirl into the logo once; no loop, so it stays on the last frame (the poster). The radial mask fades the square edge to an invisible circle. */}
          <video
            src="/videos/topmedia-rings-swirl-v3.mp4"
            poster="/videos/topmedia-rings-swirl-end-v3.jpg"
            autoPlay
            muted
            playsInline
            preload="auto"
            aria-label={t("The TopMedia logo, its rings swirling into place")}
            className="aspect-square w-full max-w-lg [mask-image:radial-gradient(circle,black_58%,transparent_70%)] object-cover sm:w-2/3 lg:w-full"
          />
        </div>
      </section>

      {/* Plans: Pro in the middle, blue and lifted */}
      <section id="plans" className="mt-10 scroll-mt-6 py-14 text-brand-onyx">
        <h2 className="text-center text-3xl uppercase sm:text-4xl">{t("Pick your plan. Send your first offer today.")}</h2>
        <p className="mx-auto mt-4 max-w-3xl text-center text-lg text-brand-onyx/80">
          {t("Every plan gives you the full offer: photos, ratings, a description for the trip type, and your brand on every image. The only difference is how many clients you send to.")}
        </p>
        <ul className="mt-14 grid items-center gap-8 lg:grid-cols-3">
          {plans.map((p) => (
            <li
              key={p.name}
              className={`relative flex h-full flex-col rounded-3xl p-8 transition-[translate,box-shadow] duration-300 hover:-translate-y-1 ${
                p.featured
                  ? "bg-brand-blue text-brand-white shadow-[8px_8px_0_#0f0f0f] lg:-my-6 lg:py-14"
                  : "border-2 border-brand-onyx/10 bg-brand-white hover:shadow-[0_0_40px_rgb(5_44_194/0.2)]"
              }`}
            >
              {p.featured && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 -rotate-2 whitespace-nowrap rounded-full bg-brand-lime px-5 py-1.5 text-sm font-bold text-brand-onyx shadow-[4px_4px_0_#0f0f0f]">
                  {t("Built for busy agencies")}
                </span>
              )}
              <h3 className="text-2xl uppercase">{t(p.name)}</h3>
              <p className={`mt-2 ${p.featured ? "text-brand-white/80" : "text-brand-onyx/70"}`}>{t(p.for)}</p>
              <p className="mt-6 flex items-end gap-2">
                <span className="font-[family-name:var(--font-titan)] text-6xl leading-none">{p.price}€</span>
                <span className={`pb-1 font-semibold ${p.featured ? "text-brand-white/70" : "text-brand-onyx/60"}`}>{t("/ month")}</span>
              </p>
              <div className={`mt-6 space-y-1 rounded-2xl p-4 ${p.featured ? "bg-brand-white/10" : "bg-brand-blue/5"}`}>
                <p className="font-bold">{t(p.volume)}</p>
                <p className={p.featured ? "text-brand-white/80" : "text-brand-onyx/70"}>{t(p.clients)}</p>
              </div>
              <p className={`mt-6 text-sm font-bold uppercase tracking-widest ${p.featured ? "text-brand-lime" : "text-brand-blue"}`}>
                {t("A full presentation of every hotel")}
              </p>
              <ul className="mt-4 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-lime text-brand-onyx">
                      <Check aria-hidden size={13} strokeWidth={4} />
                    </span>
                    <span className={p.featured ? "text-brand-white/90" : "text-brand-onyx/80"}>{t(f)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 [&>a]:justify-center">
                <WhatsAppButton
                  label={t(`Choose ${p.name}`)}
                  message={`Përshëndetje! Jam i interesuar për planin ${p.name} të TopMedia-s dhe do të doja të mësoja më shumë rreth platformës dhe mënyrës se si mund ta përdor në agjencionin tem.`}
                />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center text-sm text-brand-onyx/60">
          {t("Monthly subscription. Prices in euros. One generation is one hotel offer; most clients get around 6 options.")}
        </p>
      </section>

      {/* Bonus: the Social Post Generator (topmedia.md, Bonus) */}
      <section className="mt-20 grid items-center gap-8 rounded-3xl bg-brand-blue px-6 py-14 text-brand-white sm:px-14 md:grid-cols-[2fr_3fr]">
        <div className="text-center md:text-left">
          <span className="inline-block -rotate-3 rounded-full bg-brand-lime px-5 py-1.5 text-sm font-bold text-brand-onyx shadow-[4px_4px_0_#0f0f0f]">
            {t("Bonus included")}
          </span>
          <h2 className="mt-6 text-3xl uppercase sm:text-4xl">{t("A 129€ tool. Free with every plan.")}</h2>
          <p className="mt-3 text-xl font-bold">
            {t("The Social Post Generator")} · <span className="text-brand-white/60 line-through">129€</span> <span className="text-brand-lime">{t("Free")}</span>
          </p>
          <p className="mt-8 text-sm font-bold uppercase tracking-widest text-brand-lime">{t("Bonus offer ends in")}</p>
          <div className="mt-3">
            <Countdown labels={[t("Days"), t("Hours"), t("Minutes"), t("Seconds")]} />
          </div>
        </div>
        <div className="space-y-5 text-lg leading-relaxed">
          <p className="text-justify text-brand-white/85">
            {t("Turn any hotel offer into a ready-to-publish Instagram and Facebook post in 8 seconds. Fill in the offer, click once, and get a post with your agency branding. Publish to Instagram and Facebook from inside TopMedia and see how every post performs.")}
          </p>
          <p className="border-l-4 border-brand-lime pl-4 text-xl font-bold">{t("Unlimited posts. No designer. Your offer goes from DM to feed in under a minute.")}</p>
        </div>
      </section>

      {/* Pricing questions: the "Plans and pricing" group from the FAQ page */}
      <section className="mt-10 py-14 text-brand-onyx">
        <h2 className="text-center text-3xl uppercase sm:text-4xl">{t("Questions about pricing")}</h2>
        <FaqList items={pricingFaqs} t={t} className="mt-10" />
      </section>

      <FinalCta lang={lang} />
    </main>
  );
}
