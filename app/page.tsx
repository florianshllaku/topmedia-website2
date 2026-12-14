import Image from "next/image";
import { AnimatedFeatureCard } from "@/components/ui/feature-card-1";


const benefits = [
  {"index":"001","title":"Look more professional than competitors on DMs","desc":"Your offer lands in the client's chat with real hotel photos, live ratings, and your logo front and center. It looks nothing like the plain-text message every other agency just sent. You stand out before they even read a word.","imageSrc":"/images/star-badge.png","imageWidth":1024,"imageHeight":1024,color:"blue" as const},
  {"index":"002","title":"Close bookings before the client even calls","desc":"When your offer looks like it was built by a full design team, clients stop comparing prices. They reply. They ask how to pay. The visual does the selling before you say another word.","imageSrc":"/images/handshke.png","imageWidth":1024,"imageHeight":1024,color:"lime" as const},
  {"index":"003","title":"One click. Five seconds. A fully branded offer","desc":"No Canva. No designer. No waiting. You type the hotel name, hit the button, and TopMedia builds the entire offer for you. Photos pulled, ratings in, description written, logo on. Done before the client finishes reading your first message.","imageSrc":"/images/thunderbolt.png","imageWidth":1024,"imageHeight":1024,color:"red" as const},
  {"index":"004","title":"Personal for every client and branded to your agency","desc":"The client's name is on it. The description is written for their exact trip type. Your logo and colors are on every single one. When clients forward it to friends, those friends see your agency name before they even ask who sent it. Personal to them. Yours in every pixel.","imageSrc":"/images/fingerprint.png","imageWidth":1024,"imageHeight":1024,color:"blue" as const},
];

const steps = [
  {
    title: "Shoot us a message and let's talk",
    desc: "No forms. No demo calls. No waiting. Just send us a message on WhatsApp, tell us about your agency, and we start the conversation right there. We will walk you through everything and get you set up from day one.",
  },
  {
    title: "We build your brand inside TopMedia",
    desc: "We set up your agency logo, colors, and offer template together. You tell us how you want it to look and we automate the whole design so every offer you send carries your brand automatically. You never touch a template again.",
  },
  {
    title: "Send branded offers and close bookings",
    desc: "Your setup is done. Type a hotel name, hit the button, and your offer is ready in 5 seconds. Personalized for the client. Branded to your agency. Ready to paste into WhatsApp or Instagram DM and win the booking.",
  },
];

// Each part of the offer is marked as a box in offer-card-2.png pixels: [left, top, width, height].
// The dot goes on `at` (a pixel point inside the box) or, without it, the box centre, so it always lands on the
// part at any screen size. If the offer image changes, re-measure the boxes (IMG_W/IMG_H must match the image).
const IMG_W = 737;
const IMG_H = 1305;
const labels = [
  { text: "Your Agency Logo", box: [228, 18, 282, 64], at: [262, 48], labelY: -3, side: "right" }, // on the emblem
  { text: "Hotel Name", box: [25, 152, 605, 48], at: [45, 176], labelY: 8, side: "left" },
  { text: "AI Trip Description", box: [25, 228, 683, 92], at: [45, 274], labelY: 20.7, side: "left" },
  { text: "Live Ratings", box: [25, 333, 503, 32], at: [440, 349], labelY: 20, side: "right" },
  { text: "Personalized for Your Client", box: [8, 555, 314, 93], labelY: 40, side: "left" },
  { text: "Travel Dates", box: [8, 670, 344, 35], labelY: 52.7, side: "left" },
  { text: "Real Hotel Photos", box: [368, 512, 369, 400], labelY: 54, side: "right" },
  { text: "What is Included", box: [8, 733, 347, 85], labelY: 65, side: "left" },
  { text: "Offer Price", box: [92, 852, 153, 153], at: [215, 885], labelY: 80, side: "right" },
].map((l) => {
  const [bx, by, bw, bh] = l.box;
  const [px, py] = l.at ?? [bx + bw / 2, by + bh / 2];
  if (px < bx || px > bx + bw || py < by || py > by + bh) throw new Error(`Dot for "${l.text}" is outside its box`);
  return { ...l, x: (px / IMG_W) * 100, y: (py / IMG_H) * 100 };
});
// How far outside the card the labels start, in % of the card width.
const GAP = 4;

// Slanted right edge of the dark box (desktop only): ~2° from top-right to bottom-left, revealing the blue panel.
// tan(2°) ≈ 0.0349 × the hero height (100svh - 8rem); shortcut: if the hero grows taller than the screen, the angle gets slightly steeper.
const SLANT = "polygon(0 0, 100% 0, calc(100% - (100svh - 8rem) * 0.0349) 100%, 0 100%)";

// Phones: the card keeps its 3/4 width, so labels sit level with their dot, starting in the side margin and overlapping the card edge.
function Callouts({ phone = false, className }: { phone?: boolean; className: string }) {
  const items = labels.map((l) => ({ ...l, labelY: phone ? l.y : l.labelY }));
  const edge = phone ? -16 : 100 + GAP;
  return (
    <div aria-hidden className={className}>
      <svg className="absolute inset-0 size-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
        {items.map((l) => (
          <line
            key={l.text}
            x1={l.x}
            y1={l.y}
            x2={l.side === "left" ? -GAP : 100 + GAP}
            className={phone ? "hidden" : "stroke-brand-white"}
            y2={l.labelY}
            strokeWidth={2}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {items.map((l) => (
        <div key={l.text}>
          <span className={`absolute size-2 -translate-x-1/2 -translate-y-1/2 ${phone ? "hidden" : ""}`} style={{ left: `${l.x}%`, top: `${l.y}%` }}>
            <span className="absolute inset-0 rounded-full bg-brand-white motion-safe:animate-ping" />
            <span className="absolute inset-0 rounded-full bg-brand-white ring-2 ring-brand-blue" />
          </span>
          <span
            className={`absolute flex w-max -translate-y-1/2 items-center whitespace-nowrap rounded-full border border-brand-white font-semibold text-brand-white ${
              phone ? "bg-brand-blue px-1.5 py-0.5 text-[8px]" : "px-2.5 py-1 text-[11px]"
            }`}
            style={{ top: `${l.labelY}%`, [(l.side === "left") === phone ? "left" : "right"]: `${edge}%` }}
          >
            {l.text}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main className="mx-auto w-full px-4 pb-10 lg:w-4/5 lg:px-0">
      {/* shortcut: 8rem ≈ header height (92px logo + padding) + bottom gap; update if the header size changes */}
      <section className="relative isolate grid lg:min-h-[calc(100svh-8rem)] text-brand-white lg:grid-cols-[3fr_2fr]">
        {/* Blue panel with a thin bezel behind the whole hero (the dark box covers its left part); from 1536px it reaches past the right-hand labels (they stick out ~8rem). */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 rounded-3xl border-2 border-brand-onyx bg-brand-onyx lg:bg-brand-blue 2xl:-right-36" />
        <div
          className="flex flex-col justify-center gap-6 rounded-3xl bg-brand-onyx p-6 sm:p-14 lg:rounded-r-none lg:[clip-path:var(--slant)]"
          style={{ "--slant": SLANT } as React.CSSProperties}
        >
          <span className="hidden w-fit items-center gap-2 rounded-full border border-brand-lime sm:flex px-4 py-1.5 text-xs font-semibold sm:text-sm">
            <span className="size-2 rounded-full bg-brand-lime" />
            For travel agencies that want to close more bookings...
          </span>
          <h1 className="text-3xl font-extrabold uppercase leading-tight [text-shadow:0_0_20px_rgb(242_243_244/0.5)] sm:text-5xl">
            The agency that shows wins.
            <br />
            The agency that tells loses.
            <br />
            Which one are you?
          </h1>
          <p className="max-w-2xl text-brand-white/80 sm:text-justify">
            Most agencies tell. They type a hotel name, a price, and hit send. They have been doing it that way for
            years and they think that is enough. TopMedia makes you the agency that shows... with real hotel photos,
            live ratings, and an offer built for that one client... and showing is what closes bookings before the
            competitor even replies.
          </p>
          <div className="flex items-center gap-x-4 sm:gap-x-8">
            <a href="#contact" className="whitespace-nowrap rounded-full bg-brand-red px-5 py-3 text-sm font-semibold text-brand-white sm:px-8 sm:text-base transition-shadow hover:shadow-[0_0_30px_#db162fcc] focus-visible:shadow-[0_0_30px_#db162fcc] active:shadow-[0_0_40px_#db162f]">
              Start For Free
            </a>
            {/* shortcut: no WhatsApp number yet, so this opens WhatsApp without a chat; put the number in as https://wa.me/383XXXXXXXX */}
            <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-sm font-semibold sm:text-base">
              Write to Us on WhatsApp
            </a>
          </div>
          <ul className="flex flex-col gap-2 sm:pl-10">
            {/* Same wording as the benefit cards below */}
            {benefits.map(({ title: c }) => (
              <li key={c} className="flex items-center gap-3">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-lime text-xs font-bold text-brand-onyx">
                  ✓
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-center justify-center py-8 lg:py-0 2xl:justify-end">
          <div className="relative w-3/4 max-w-sm sm:w-[42%] lg:w-[66%] lg:max-w-none 2xl:w-[calc(100%-13.5rem)]">
            <Image
              src="/images/offer-card-2.png"
              alt="A branded TopMedia hotel offer with photos, ratings and price"
              width={737}
              height={1305}
              sizes="(min-width: 1024px) 20vw, 75vw"
              className="block h-auto w-full drop-shadow-[0_8px_24px_rgb(15_15_15/0.25)]"
              loading="eager"
            />
            {/* Phone labels overlap the card edge; tablets and 1536px+ get angled lines; hidden 1024-1535px, where the side space is too narrow. */}
            <Callouts phone className="sm:hidden" />
            <Callouts className="hidden sm:block lg:hidden 2xl:block" />
          </div>
        </div>
      </section>
      <section id="features" className="mt-10 py-14 text-brand-onyx">
        <h2 className="text-center text-3xl font-extrabold uppercase sm:text-4xl">The offer that does the selling for you</h2>
        <p className="mx-auto mt-4 max-w-4xl text-center text-lg text-brand-onyx/80">
          Look like the best agency in the market, close faster, skip the designer, and make every client feel like you
          built their offer just for them... all in under 5 seconds.
        </p>
        <div className="mt-12 grid auto-rows-fr justify-items-center gap-8 md:grid-cols-2 min-[115rem]:grid-cols-4">
          {benefits.map((b) => (
            <AnimatedFeatureCard key={b.index} {...b} />
          ))}
        </div>
      </section>
      <section id="how-it-works" className="py-14 text-brand-onyx">
        <h2 className="text-center text-3xl uppercase sm:text-4xl">Up and running in 3&nbsp;steps</h2>
        <p className="mx-auto mt-4 max-w-4xl text-center text-lg text-brand-onyx/80">
          No setup headaches. No designer. No waiting weeks to send your first branded offer.
        </p>
        {/* A journey: numbers sit outside the cards on one dashed path (across on desktop, down the left on phones) */}
        <ol className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          <span aria-hidden className="absolute top-7 right-[16.67%] left-[16.67%] hidden border-t-4 border-dashed border-brand-blue/30 md:block" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex gap-5 md:flex-col md:items-center md:gap-6">
              {/* Phones: a dash from this circle down to the next one (gap-10 = 2.5rem), none after the last step */}
              {i < steps.length - 1 && (
                <span aria-hidden className="absolute top-7 left-[26px] h-[calc(100%+2.5rem)] border-l-4 border-dashed border-brand-blue/30 md:hidden" />
              )}
              <span className="relative flex size-14 shrink-0 items-center justify-center rounded-full bg-brand-lime font-[family-name:var(--font-titan)] text-2xl text-brand-onyx ring-8 ring-background">
                {i + 1}
              </span>
              <div className="flex-1 rounded-2xl bg-brand-blue p-8 text-brand-white md:w-full">
                <h3 className="text-2xl">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-brand-white/85">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
