import Image from "next/image";
import { X } from "lucide-react";
import { FinalCta } from "@/components/final-cta";
import { getT, type Lang } from "@/lib/i18n";

// Origin story, Florian's own words; `strong` = the punch lines with the blue bar (same as the home page's problem block).
const origin = [
  { text: "It started in Prishtina in 2024, with a WhatsApp message every traveler has received and every agency has sent." },
  { text: "Our founder was searching for a skiing trip to Bulgaria, messaging local travel agencies for options. Every single one sent back the same thing: a plain-text list. Hotel names, prices, nothing else. No photos, no ratings, no sense of who the agency actually was." },
  { text: "That frustration turned into a question. What if the offer itself looked as good as the destination?", strong: true },
  { text: "We had already been building content tools to help agencies automate their social media posting. The templates worked. But the real problem was happening one step earlier, inside the DM, the moment an agency sends an offer and the client either replies or disappears." },
  { text: "So we solved that one instead.", strong: true },
  { text: "TopMedia turns a plain-text hotel offer into a branded, personalized visual in under 5 seconds, photos pulled from Booking.com, ratings from 3 platforms, the client's name on the image, your logo and colors throughout. Ready to paste into WhatsApp or Instagram the moment you generate it." },
];

// The story as a vertical timeline (bnsn_topmedia/topmedia.md, Backstory). Florian speaks as "I" until the people join in.
const timeline = [
  {
    when: "2024",
    title: "The holiday that never happened",
    text: "I tried to book a family holiday to Bansko, Bulgaria. Three agencies replied the same way: a hotel name, a price, some dates. No photos. No way to compare. I couldn't decide, so I gave up on the trip. The agencies lost the booking and never knew why.",
  },
  {
    when: "2026",
    title: "A content machine for travel agencies",
    text: "I was building a content automation engine: templated, formatted posts for travel agencies, made in seconds instead of hours.",
  },
  {
    when: "The idea",
    title: "What if we solved the first problem?",
    text: "Then it hit me. The same engine could fix what cost those agencies my booking in 2024. Not posts. Offers. The message that decides who wins the client.",
  },
  {
    when: "The search",
    title: "We messaged 100 agencies",
    text: "We sent DMs to 100 agencies and asked for an offer, like a real client would. 98 of them sent back the same plain-text list.",
  },
  {
    when: "The survey",
    title: "We asked the people who book",
    text: "We asked 30+ people to message travel agencies for an offer, then tell us one thing: could they make a decision based only on what the agency sent back? The 2 most common answers: \"I wish I could see images of the hotels\" and \"I want a description of each hotel, so I can see the difference between the options.\" That decided what TopMedia had to do.",
  },
  {
    when: "Launch",
    title: "TopMedia goes live",
    text: "TopMedia launches as a standalone SaaS for travel agencies across Kosovo and the Balkans. Plain text in, branded visual out, in under 5 seconds.",
  },
];

// Florian's 3 values.
const values = [
  { title: "Show, do not tell.", text: "A client who sees your offer makes a decision. A client who reads a list of names and prices goes quiet. Everything we build is designed to close that gap." },
  { title: "Built for this market.", text: "TopMedia was not adapted from a tool made for someone else. It was built in Kosovo, for agencies in Kosovo and the Balkans." },
  { title: "Speed is respect.", text: "When a client asks for options, every minute you wait costs trust. Five seconds is not a feature. It is the standard we hold ourselves to." },
];

// The About page: hero, founder, Prishtina, origin story, timeline, values, where we are heading, CTA. Every text goes through t() for /sq.
export function About({ lang }: { lang: Lang }) {
  const t = getT(lang);
  return (
    <main className="mx-auto w-full px-4 pb-16 lg:w-4/5 lg:px-0">
      {/* Hero, same build as the home hero: slanted onyx text panel on a blue bezel; right side shows the story (plain text → our offer) */}
      <section className="relative isolate grid overflow-hidden rounded-3xl text-brand-white lg:min-h-[38rem] lg:grid-cols-[3fr_2fr] lg:overflow-visible">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 rounded-3xl border-2 border-brand-onyx bg-brand-onyx lg:bg-brand-blue" />
        <div className="@container flex flex-col justify-center gap-6 rounded-3xl bg-brand-onyx p-6 sm:p-14 lg:rounded-r-none lg:[clip-path:polygon(0_0,100%_0,calc(100%-3rem)_100%,0_100%)] lg:pr-20">
          <span className="flex w-fit items-center gap-2 rounded-full border border-brand-lime px-4 py-1.5 text-xs font-semibold sm:text-sm">
            <span className="size-2 rounded-full bg-brand-lime" />
            {t("About TopMedia")}
          </span>
          {/* One sentence to translate. The English shows on Florian's 2 lines (sized to the panel width so each stays on 1 line,
              ~20.7em in Titan One); a translation shows as one headline and wraps on its own. */}
          {(() => {
            const en = "We Built the Tool We Wished Existed When We Were the Client";
            const head = t(en);
            const h1 = "text-3xl uppercase leading-tight [text-shadow:0_0_20px_rgb(242_243_244/0.5)]";
            return head === en ? (
              <h1 className={`${h1} sm:text-[min(4.6cqw,3rem)] sm:whitespace-nowrap`}>
                {/* Plain text + <br>, no spans: the translate editor sees the whole headline as 1 box (the space keeps the words apart) */}
                {"We Built the Tool We Wished Existed "}
                <br />
                {"When We Were the Client"}
              </h1>
            ) : (
              // Phone: flows freely at a readable size (~4 lines). sm+: each "\n" line of the translation stays on 1 line,
              // sized to the panel like the English (longest sq line ~17em), so the headline keeps its 3 lines.
              <h1 className={`${h1} text-2xl sm:whitespace-pre sm:text-[min(5.2cqw,3rem)]`}>{head}</h1>
            );
          })()}
          <p className="max-w-2xl text-lg leading-relaxed text-brand-white/80 sm:text-justify sm:text-xl">
            {t("TopMedia started in Prishtina in 2024 when our founder searched for a skiing trip to Bulgaria, got a plain-text list from every agency he contacted, and decided the offer itself was the problem worth solving. Everything we build comes from that moment.")}
          </p>
          {/* All 3 on one line when there is room; they wrap on narrow screens */}
          <ul className="flex flex-wrap gap-3 text-sm font-semibold">
            {["Prishtina, Kosovo", "Since 2024", "Built with a survey of 30+ people"].map((f, i) => (
              <li key={f} className="flex w-fit items-center gap-2 rounded-full bg-brand-white/10 px-4 py-2">
                {/* "Live" signal: a ring pulses out of the dot; staggered per pill, off for reduced motion */}
                <span className="relative flex size-2">
                  <span
                    aria-hidden
                    className="absolute inline-flex size-full rounded-full bg-brand-lime opacity-75 motion-safe:animate-ping"
                    style={{ animationDelay: `${i * 0.4}s` }}
                  />
                  <span className="relative inline-flex size-2 rounded-full bg-brand-lime" />
                </span>
                {t(f)}
              </li>
            ))}
          </ul>
        </div>
        {/* Card capped at 18rem on desktop so it never makes the hero taller than the text side (same size as the Pricing and How it works heroes) */}
        <div className="relative flex items-center justify-center px-6 pt-4 pb-12 lg:px-4 lg:py-8">
          <div className="relative w-3/4 max-w-xs sm:w-1/2 lg:w-[62%] lg:max-w-[18rem]">
            <Image
              src="/images/offer-card-3.png"
              alt={t("A branded TopMedia hotel offer with photos, ratings and price")}
              width={725}
              height={1293}
              sizes="(min-width: 1024px) 18vw, 60vw"
              className="block h-auto w-full rotate-2 drop-shadow-[0_8px_24px_rgb(15_15_15/0.35)]"
              loading="eager"
            />
            <span className="absolute -right-3 -bottom-4 -rotate-3 rounded-full bg-brand-lime px-4 py-1.5 text-sm font-bold text-brand-onyx shadow-[4px_4px_0_#0f0f0f]">
              {t("What we built")}
            </span>
            {/* The plain-text reply every agency sent, overlapping the card's top-left */}
            <div className="absolute -top-6 -left-12 w-max -rotate-6 rounded-2xl rounded-tl-none bg-brand-white/45 p-3 text-[11px] leading-relaxed text-brand-onyx shadow-xl ring-1 ring-brand-white/50 backdrop-blur-sm sm:-left-28 sm:p-4 sm:text-sm">
              <p className="mb-1 font-bold text-brand-onyx/60">{t("What every agency sent")}</p>
              <p className="mb-1 font-semibold">26.08.2026 | 30.08.2026 | 4 Night(s)</p>
              <ul className="list-disc space-y-0.5 pl-4 whitespace-nowrap marker:text-brand-onyx/50">
                <li>Asteria Bloom Side, 750 euro P.P.</li>
                <li>Concordia Celes Hotel, 520 euro P.P.</li>
                <li>Sunthalia Hotels &amp; Resorts, 700 euro P.P.</li>
              </ul>
              <span className="absolute -top-3 -right-3 flex size-7 items-center justify-center rounded-full bg-brand-red text-brand-white">
                <X aria-hidden size={16} strokeWidth={3} />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Founder: photo + a short personal note */}
      <section className="mt-20 grid items-center gap-10 md:grid-cols-[2fr_3fr] lg:gap-16">
        <figure className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border-2 border-brand-blue">
            <Image
              src="/images/florian-shllaku.jpg"
              alt={t("Florian Shllaku, founder of TopMedia")}
              fill
              sizes="(min-width: 768px) 35vw, 100vw"
              className="object-cover object-[50%_20%]"
            />
          </div>
          <figcaption className="absolute -bottom-5 left-6 rounded-full bg-brand-lime px-5 py-2 font-bold text-brand-onyx shadow-[4px_4px_0_#0f0f0f]">
            Florian Shllaku · {t("Founder")}
          </figcaption>
        </figure>
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-brand-blue">{t("A note from the founder")}</p>
          <blockquote className="mt-5 space-y-4 border-l-4 border-brand-blue pl-6 text-lg leading-relaxed text-brand-onyx/85">
            <p>{t("My name is Florian Shllaku. I started TopMedia in 2024 in Prishtina, not because I saw a market gap on a spreadsheet, but because I was the client sitting on the other side of a WhatsApp message, waiting for a travel offer that never looked like anything.")}</p>
            <p>{t("I had been building content tools for travel agencies, helping them post on Instagram, automate their templates, stay consistent online. The tools worked. But every time I looked at how agencies were actually sending offers to clients, the same plain-text list, no photos, no branding, no personality, I kept thinking someone needs to fix this.")}</p>
            <p>{t("Then I realized I was already close enough to fix it myself.")}</p>
            <p className="text-xl font-bold text-brand-onyx sm:text-2xl">{t("So I stopped building around the problem and built directly at it.")}</p>
            <p>{t("TopMedia is what came out of that. A tool made in Kosovo, for agencies in Kosovo and the Balkans, that makes the offer itself do the selling before the client ever asks a follow-up question.")}</p>
          </blockquote>
        </div>
      </section>

      {/* Prishtina: wide photo; its caption leads into "Born in Prishtina" below */}
      <figure className="relative mt-20 overflow-hidden rounded-3xl">
        {/* 3769px source: sharp at full width */}
        <div className="relative aspect-[4/3] w-full sm:aspect-[21/9]">
          <Image
            src="/images/prishtina-2.jpg"
            alt={t("Prishtina skyline under a blue sky")}
            fill
            sizes="(min-width: 1024px) 80vw, 100vw"
            className="object-cover object-[50%_45%]"
          />
        </div>
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-onyx/90 to-transparent p-6 pt-16 text-brand-white sm:p-10 sm:pt-24">
          <p className="max-w-3xl font-[family-name:var(--font-titan)] text-xl uppercase leading-snug sm:text-3xl">
            <span className="block text-brand-lime">{t("Built in Prishtina.")}</span>
            <span className="block">{t("Built for the agencies that are rewriting how travel is sold in the Balkans.")}</span>
          </p>
        </figcaption>
      </figure>

      {/* Origin story: a short sales-letter block, ending on the big idea */}
      <section className="mt-10 py-14 text-brand-onyx">
        <h2 className="mx-auto max-w-4xl text-center text-3xl uppercase sm:text-4xl">{t("Born in Prishtina. Built for the DM.")}</h2>
        <div className="mx-auto mt-10 max-w-3xl space-y-6 text-lg leading-relaxed">
          {origin.map(({ text, strong }) =>
            strong ? (
              <p key={text} className="border-l-4 border-brand-blue pl-4 text-xl font-bold">
                {t(text)}
              </p>
            ) : (
              <p key={text} className="text-brand-onyx/80">
                {t(text)}
              </p>
            ),
          )}
        </div>
        <p className="mx-auto mt-12 w-fit max-w-full -rotate-1 rounded-2xl bg-brand-lime px-6 py-4 text-center font-[family-name:var(--font-titan)] text-2xl uppercase leading-snug text-brand-onyx shadow-[6px_6px_0_#0f0f0f] sm:text-3xl">
          {/* Quotes inside t(): the translate editor keys on the span's full text, quotes included */}
          <span>{t("“The agency that shows wins.")}</span>
          <br />
          <span>{t("The one that tells loses.”")}</span>
        </p>
      </section>

      {/* Timeline: one dashed line down the middle, events alternate left and right (phones: line on the left, all cards right of it) */}
      <section className="mt-10">
        <h2 className="text-center text-3xl uppercase sm:text-4xl">{t("From one lost booking to TopMedia")}</h2>
        <ol className="relative mx-auto mt-12 max-w-5xl space-y-10">
          <span aria-hidden className="absolute top-7 bottom-7 left-[26px] border-l-4 border-dashed border-brand-blue/30 md:left-1/2 md:-translate-x-1/2" />
          {timeline.map((e, i) => {
            const left = i % 2 === 0;
            const last = i === timeline.length - 1;
            return (
              <li key={e.title} className={`relative pl-20 md:w-1/2 md:pl-0 ${left ? "md:pr-14" : "md:ml-auto md:pl-14"}`}>
                <span
                  className={`absolute top-0 left-0 flex size-14 items-center justify-center rounded-full font-[family-name:var(--font-titan)] text-2xl ring-8 ring-background bg-brand-lime text-brand-onyx ${left ? "md:right-[-28px] md:left-auto" : "md:left-[-28px]"}`}
                >
                  {i + 1}
                </span>
                <div className={`rounded-2xl p-7 ${last ? "bg-brand-onyx text-brand-white" : "bg-brand-blue text-brand-white"}`}>
                  <p className="text-sm font-bold uppercase tracking-widest text-brand-lime">{t(e.when)}</p>
                  <h3 className="mt-2 text-2xl">{t(e.title)}</h3>
                  <p className="mt-3 text-justify leading-relaxed text-brand-white/85 hyphens-auto">{t(e.text)}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Values: onyx edge to edge like the home page's features (shadow + clip trick, no sideways scroll) */}
      <section className="mt-20 bg-brand-onyx py-20 text-brand-white shadow-[0_0_0_100vmax_#0f0f0f] [clip-path:inset(0_-100vmax)]">
        <h2 className="text-center text-3xl uppercase sm:text-4xl">{t("Our values")}</h2>
        <ul className="mt-16 grid gap-x-8 gap-y-12 md:auto-rows-fr md:grid-cols-3">
          {values.map((v, i) => (
            <li key={v.title} className="relative rounded-2xl bg-brand-blue p-8 pt-10 transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_0_40px_rgb(150_208_10/0.35)]">
              <span className="absolute -top-5 -left-3 flex size-14 items-center justify-center rounded-full bg-brand-lime font-[family-name:var(--font-titan)] text-2xl text-brand-onyx ring-8 ring-brand-onyx sm:-left-5">
                {i + 1}
              </span>
              <h3 className="text-xl lg:text-2xl">{t(v.title)}</h3>
              <p className="mt-4 leading-relaxed text-brand-white/80">{t(v.text)}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Where TopMedia is heading: the countries now, then the offer page */}
      <section className="mt-20 rounded-3xl bg-brand-blue px-6 py-14 text-brand-white sm:px-14 sm:py-20">
        <h2 className="text-center text-3xl uppercase sm:text-4xl">{t("Where TopMedia Is Heading")}</h2>
        <ul className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-semibold">
          {["Kosovo", "Albania", "North Macedonia"].map((c, i) => (
            <li key={c} className="flex items-center gap-2 rounded-full bg-brand-white/10 px-4 py-2">
              <span className="relative flex size-2">
                <span aria-hidden className="absolute inline-flex size-full rounded-full bg-brand-lime opacity-75 motion-safe:animate-ping" style={{ animationDelay: `${i * 0.4}s` }} />
                <span className="relative inline-flex size-2 rounded-full bg-brand-lime" />
              </span>
              {t(c)}
            </li>
          ))}
        </ul>
        <div className="mx-auto mt-10 max-w-3xl space-y-6 text-lg leading-relaxed sm:text-justify">
          <p className="text-brand-white/80">{t("TopMedia is expanding across Kosovo, Albania, and North Macedonia, bringing the same branded offer experience to every agency in the region that is still sending plain-text lists and losing clients to silence.")}</p>
          <p className="border-l-4 border-brand-lime pl-4 text-xl font-bold">{t("But the bigger move is what comes next.")}</p>
          <p className="text-brand-white/80">{t("We are building a platform that takes everything inside the offer image and opens it up. A dedicated page where the client does not just see a photo and a price, they land on a full experience: hotel details, room options, trip highlights, ratings from every platform, all under your agency's brand.")}</p>
          <p className="text-brand-white/80">{t("The client clicks a link in your WhatsApp message and arrives somewhere that looks like you built it just for them, because you did.")}</p>
          <p className="text-xl font-bold text-brand-lime">{t("No more static images. No more clients asking for more information. Everything they need to say yes, in one place, sent in under five seconds.")}</p>
        </div>
      </section>

      <FinalCta t={t} lang={lang} />
    </main>
  );
}
