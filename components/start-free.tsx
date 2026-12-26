import { plans } from "@/components/pricing";
import { StartFreeForm } from "@/components/ui/start-free-form";
import { getT, type Lang } from "@/lib/i18n";

const steps = [
  "Fill in the form.",
  "Get the presentation for your offers.",
  "Send it to one of your clients. All free.",
];

// The Start For Free page: the 6 free offers on the left, the sign-up form on the right (stacked on phones).
export function StartFree({ lang }: { lang: Lang }) {
  const t = getT(lang);
  return (
    <main className="mx-auto w-full px-4 pb-16 lg:w-4/5 lg:px-0">
      <section className="grid overflow-hidden rounded-3xl border-2 border-brand-onyx bg-brand-onyx text-brand-white lg:grid-cols-2">
        <div className="@container flex flex-col justify-center gap-6 p-6 sm:p-14">
          <span className="flex w-fit items-center gap-2 rounded-full border border-brand-lime px-4 py-1.5 text-xs font-semibold sm:text-sm">
            <span className="size-2 rounded-full bg-brand-lime" />
            {t("Start For Free")}
          </span>
          <h1 className="whitespace-pre-line text-4xl uppercase leading-tight [text-shadow:0_0_20px_rgb(242_243_244/0.5)] sm:text-[min(7.8cqw,3.75rem)]">
            {t("See it on your own\noffers first.")}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-brand-white/80">
            {t("Try TopMedia with 6 free offers. Real hotel photos, ratings from 3 platforms and your client's name on every one. Send them to your clients and see what they reply.")}
          </p>
          <ol className="flex flex-col gap-4">
            {steps.map((step, i) => (
              <li key={step} className="flex items-center gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-lime font-[family-name:var(--font-titan)] text-lg text-brand-onyx">
                  {i + 1}
                </span>
                <span className="font-semibold">{t(step)}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="flex items-center bg-brand-blue p-4 pt-10 pr-6 pb-6 sm:p-10 sm:pt-14">
          <StartFreeForm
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
              sticker: t("6 offers. Free."),
              optional: t("optional"),
              plan: t("Which plan interests you?"),
              planNote: t("The 6 offers cost you nothing. The plan is only what you would continue with."),
              submit: t("Claim my 6 offers"),
              sentTitle: t("One last step: press send in WhatsApp."),
              sentNote: t("We only get your details once you send the message."),
              reopen: t("WhatsApp did not open? Open it here."),
              greeting: t("Hello! I want to try TopMedia with 6 free offers."),
              planLabel: t("Plan"),
            }}
          />
        </div>
      </section>
    </main>
  );
}
