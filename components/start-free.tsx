import Image from "next/image";
import { Check } from "lucide-react";
import { plans } from "@/components/pricing";
import { StartFreeForm } from "@/components/ui/start-free-form";
import { getT, type Lang } from "@/lib/i18n";

const included = [
  "6 offer generations with your agency logo",
  "Real hotel photos, live ratings and an AI description",
  "Ready for WhatsApp or Instagram in 5 seconds",
  "No credit card needed",
];

// The Start For Free page: the 6 free offers on blue on the left (same slanted edge as the other heroes), the form filling the right half (stacked on phones).
export function StartFree({ lang }: { lang: Lang }) {
  const t = getT(lang);
  return (
    <main className="mx-auto w-full px-4 pb-16 lg:w-4/5 lg:px-0">
      {/* shortcut: 8rem ≈ header height + bottom gap (same as the home hero); paddings and gaps use svh so the hero fits the window */}
      <section className="grid overflow-hidden rounded-3xl bg-white text-brand-white lg:min-h-[calc(100svh-8rem)] lg:grid-cols-2">
        <div className="@container flex flex-col justify-center gap-6 bg-brand-blue lg:gap-[2.5svh] px-5 py-10 sm:p-14 lg:py-[4svh] lg:[clip-path:polygon(0_0,100%_0,calc(100%-3rem)_100%,0_100%)] lg:pr-20">
          <span className="flex w-fit items-center gap-2 rounded-full border border-brand-lime px-4 py-1.5 text-xs font-semibold sm:text-sm">
            <span className="size-2 rounded-full bg-brand-lime" />
            {t("Start For Free")}
          </span>
          <h1 className="text-balance text-4xl uppercase leading-tight [text-shadow:0_0_20px_rgb(242_243_244/0.5)] sm:whitespace-pre-line sm:text-[min(7.8cqw,3.75rem)]">
            {t("Stop telling.\nStart showing.")}
          </h1>
          <p className="text-xl font-semibold sm:text-2xl">{t("Your first branded offer, free, in 5 seconds.")}</p>
          <ul className="flex flex-col gap-3 text-lg lg:gap-[1.2svh]">
            {included.map((line) => (
              <li key={line} className="flex items-start gap-3">
                <Check aria-hidden strokeWidth={3} className="mt-0.5 size-6 shrink-0 text-brand-lime" />
                {t(line)}
              </li>
            ))}
          </ul>
          {/* The offer on the left; on the right the old way crossed out and the About page's quote sticker, overlapping the offer's edge. */}
          <div className="mt-2 flex items-center lg:mt-0">
            <Image
              src="/images/offer-card-2.png"
              alt={t("A branded TopMedia hotel offer with photos, ratings and price")}
              width={737}
              height={1305}
              sizes="192px"
              className="block h-auto w-[38%] max-w-48 shrink-0 -rotate-2 lg:h-[26svh] lg:w-auto"
            />
            <div className="relative flex min-w-0 flex-1 flex-col gap-5">
              <s className="text-balance pl-5 text-base leading-relaxed font-medium text-brand-white/85 decoration-brand-lime decoration-[3px] @sm:pl-7 @sm:text-lg">
                {t("Hotel name. Price. Dates. Send.")}
              </s>
              <p className="-ml-5 w-fit rotate-2 text-balance rounded-2xl bg-brand-lime px-4 py-4 text-center font-[family-name:var(--font-titan)] text-lg uppercase leading-snug text-brand-onyx shadow-[6px_6px_0_#0f0f0f] @sm:px-6 @sm:py-5 @sm:text-2xl">
                {t("“Trips deserve more than just one line of text.”")}
              </p>
            </div>
          </div>
        </div>
        <div className="flex bg-white">
          <StartFreeForm
            next={lang === "sq" ? "/sq/start-free/offers" : "/start-free/offers"}
            plans={plans.map((p) => ({ name: p.name, label: t(p.name), price: `${p.price}€ ${t("/ month")}` }))}
            text={{
              title: t("Tell us about your agency"),
              name: t("Your name"),
              agency: t("Agency name"),
              instagram: t("Instagram handle"),
              email: t("Email"),
              phone: t("Phone number"),
              nameHint: t("e.g. Arta Krasniqi"),
              agencyHint: t("e.g. Ventura Travel"),
              instagramHint: t("@venturatravel"),
              emailHint: t("info@venturatravel.com"),
              sticker: t("6 free offers"),
              optional: t("optional"),
              plan: t("Which plan interests you?"),
              planNote: t("The 6 offers cost you nothing. The plan is only what you would continue with."),
              submit: t("Claim my 6 offers"),
            }}
          />
        </div>
      </section>
    </main>
  );
}
