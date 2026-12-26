import Link from "next/link";
import { Permanent_Marker } from "next/font/google";
import { Check } from "lucide-react";
import { LeadForm, WelcomeName } from "@/components/ui/lead-form";
import { OfferForm } from "@/components/ui/offer-form";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { getT, type Lang } from "@/lib/i18n";

// Handwritten short lines (brand rule: Permanent Marker, lime on blue).
const marker = Permanent_Marker({ weight: "400", subsets: ["latin"] });

const perks = [
  "5 offers with your agency's logo",
  "Real hotel photos, live ratings and an AI description",
  "Ready for WhatsApp in 5 seconds",
  "No credit card. No designer.",
];

// /start: the "Start For Free" page. Blue pitch on the left, lead form on the right (stacked on phones).
export function StartPage({ lang }: { lang: Lang }) {
  const t = getT(lang);
  const sq = lang === "sq";
  return (
    <main className="mx-auto w-full px-4 pb-16 lg:w-4/5 lg:px-0">
      <section className="grid overflow-hidden rounded-3xl border-2 border-brand-onyx lg:grid-cols-[3fr_2fr]">
        <div className="flex flex-col justify-center gap-6 bg-brand-blue p-6 text-brand-white sm:p-14">
          <span className="flex w-fit items-center gap-2 rounded-full border border-brand-lime px-4 py-1.5 text-xs font-semibold sm:text-sm">
            <span className="size-2 rounded-full bg-brand-lime" />
            {t("5 free offers")}
          </span>
          <h1 className="text-3xl uppercase leading-tight [text-shadow:0_0_20px_rgb(242_243_244/0.4)] sm:text-5xl">
            {t("Start free. Send your first branded offer today.")}
          </h1>
          {/* The old way, crossed out in lime */}
          <p className="text-lg text-brand-white/70 sm:text-xl">
            <span className="line-through decoration-brand-lime decoration-4">{t("Hotel name. Price. Dates. Send.")}</span>
          </p>
          <p className={`${marker.className} -rotate-2 text-2xl text-brand-lime sm:text-3xl`}>{t("Trips deserve more than one line of text.")}</p>
          <ul className="flex flex-col gap-3">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-lime text-brand-onyx">
                  <Check aria-hidden size={15} strokeWidth={5} />
                </span>
                {t(p)}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-center gap-6 bg-brand-white p-6 sm:p-12">
          <div>
            <h2 className="text-2xl uppercase sm:text-3xl">{t("Where should we send your access?")}</h2>
            <p className="mt-2 text-brand-onyx/70">{t("30 seconds. Then your agency looks different.")}</p>
          </div>
          <LeadForm
            lang={lang}
            next={sq ? "/sq/welcome" : "/welcome"}
            l={{
              name: t("Your name"),
              agency: t("Agency name"),
              phone: t("WhatsApp number"),
              email: t("Email"),
              instagram: t("Agency Instagram"),
              optional: t("optional"),
              submit: t("Get My 5 Free Offers"),
              sending: t("Sending..."),
              error: t("Something went wrong. Try again, or write to us on WhatsApp."),
            }}
          />
          <p className="text-sm text-brand-onyx/50">{t("We only use your details to set up your account. No spam.")}</p>
        </div>
      </section>
    </main>
  );
}

// /welcome: shown right after the lead form. Greets by first name, then the free offer generator (5 offers).
export function WelcomePage({ lang }: { lang: Lang }) {
  const t = getT(lang);
  return (
    <main className="mx-auto w-full px-4 pb-16 lg:w-4/5 lg:px-0">
      <section className="flex flex-col items-center gap-6 rounded-3xl border-2 border-brand-onyx bg-brand-blue px-6 py-14 text-center text-brand-white sm:px-14 sm:py-20">
        <span className="flex items-center gap-2 rounded-full border border-brand-lime px-4 py-1.5 text-xs font-semibold sm:text-sm">
          <span className="size-2 rounded-full bg-brand-lime" />
          {t("You're in")}
        </span>
        <h1 className="max-w-4xl text-4xl uppercase leading-tight [text-shadow:0_0_20px_rgb(242_243_244/0.4)] sm:text-6xl">
          {t("Welcome to TopMedia")}
          <WelcomeName />!
        </h1>
        <p className={`${marker.className} -rotate-2 text-3xl text-brand-lime sm:text-4xl`}>{t("Something is changing.")}</p>
        <p className="max-w-2xl text-lg text-brand-white/80 sm:text-xl">
          {t("Fill in your client's trip below. In a few seconds you get the finished offer, ready for WhatsApp. You have 5 free offers.")}
        </p>
      </section>

      {/* The app in a browser window, a bit wider than the page on big screens so the 3 panels have room */}
      <section className="mt-10 xl:-mx-[5vw]">
        <h2 className="mb-6 text-center text-2xl uppercase sm:text-3xl">{t("Make your first offer")}</h2>
        <OfferForm
          pricing={lang === "sq" ? "/sq/pricing" : "/pricing"}
          l={{
            left: t("{n} free offers left"),
            errApi: t("The offer could not be made. Check the photos and try again."),
            errLead: t("Fill in the start form first, so we know who you are."),
            errLimit: t("You used your 5 free offers."),
            errConfig: t("The offer generator is not set up yet. Write to us on WhatsApp."),
            seePlans: t("See the plans"),
          }}
        />
      </section>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <WhatsAppButton label={t("Write to Us on WhatsApp")} />
        <Link href={lang === "sq" ? "/sq" : "/"} className="whitespace-nowrap rounded-full border-2 border-brand-onyx px-8 py-2.5 font-semibold">
          {t("Back to Home")}
        </Link>
      </div>
    </main>
  );
}
