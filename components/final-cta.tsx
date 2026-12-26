import Image from "next/image";
import { getT, type Lang } from "@/lib/i18n";

// Final CTA, shared by the home and About pages: photo on the left, pitch on the right (stacked on phones).
export function FinalCta({ lang }: { lang: Lang }) {
  const t = getT(lang);
  return (
    <section className="mt-20 grid overflow-hidden rounded-3xl border-2 border-brand-blue bg-brand-white text-brand-onyx md:grid-cols-[2fr_3fr]">
      <div className="relative min-h-80">
        <Image
          src="/images/cta-founder-2.jpg"
          alt={t("Agency founder showing a branded TopMedia offer on her phone")}
          fill
          sizes="(min-width: 768px) 40vw, 100vw"
          className="object-cover object-[65%_40%]"
        />
      </div>
      <div className="flex flex-col justify-center gap-6 p-8 sm:p-12">
        <h2 className="text-3xl uppercase sm:text-4xl">{t("Still sending plain-text offers?")}</h2>
        <p className="sm:text-justify text-xl font-bold sm:text-2xl">
          {t("Every booking you lose today goes to the agency that looked more professional in the client's inbox.")}
        </p>
        <p className="sm:text-justify text-brand-onyx/70">
          {t("TopMedia takes 5 seconds. The next client you send to is already talking to 3 other agencies. Be the 1 that shows up differently.")}
        </p>
        <a
          href={lang === "sq" ? "/sq/start-free" : "/start-free"}
          className="w-fit whitespace-nowrap rounded-full bg-brand-red px-8 py-3 font-semibold text-brand-white transition-shadow hover:shadow-[0_0_30px_#db162fcc] focus-visible:shadow-[0_0_30px_#db162fcc] active:shadow-[0_0_40px_#db162f]"
        >
          {t("Start For Free")}
        </a>
      </div>
    </section>
  );
}
