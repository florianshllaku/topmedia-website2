import Image from "next/image";

const checks = [
  "Look more professional than every competitor instantly",
  "Close bookings before the client even calls",
  "Stand out in every client's Instagram DM",
  "No designer needed, ever",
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
  { text: "Offer Price", box: [92, 852, 153, 153], at: [215, 885], labelY: 80, side: "right" }, // lime area above the €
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

export default function Home() {
  return (
    <main className="mx-auto w-full px-4 pb-10 lg:w-4/5 lg:px-0">
      {/* shortcut: 8rem ≈ header height (92px logo + padding) + bottom gap; update if the header size changes */}
      <section className="relative isolate grid min-h-[calc(100svh-8rem)] text-brand-white lg:grid-cols-[3fr_2fr]">
        {/* Blue panel with a thin bezel behind the whole hero (the dark box covers its left part); from 1536px it reaches past the right-hand labels (they stick out ~8rem). */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 rounded-3xl border-2 border-brand-onyx bg-brand-blue min-[1536px]:-right-36" />
        <div
          className="flex flex-col justify-center gap-6 rounded-3xl bg-brand-onyx p-8 sm:p-14 lg:rounded-r-none lg:[clip-path:var(--slant)]"
          style={{ "--slant": SLANT } as React.CSSProperties}
        >
          <span className="flex w-fit items-center gap-2 rounded-full border border-brand-lime px-3 py-1 text-xs font-semibold">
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
          <p className="max-w-2xl text-justify text-brand-white/80">
            Most agencies tell. They type a hotel name, a price, and hit send. They have been doing it that way for
            years and they think that is enough. TopMedia makes you the agency that shows... with real hotel photos,
            live ratings, and an offer built for that one client... and showing is what closes bookings before the
            competitor even replies.
          </p>
          <div className="flex flex-wrap items-center gap-8">
            <a href="#contact" className="rounded-full bg-brand-red px-8 py-3 font-semibold text-brand-white shadow-lg shadow-brand-red/40 transition-shadow hover:shadow-[0_0_30px_#db162fcc] focus-visible:shadow-[0_0_30px_#db162fcc] active:shadow-[0_0_40px_#db162f]">
              Start For Free
            </a>
            <a href="#features" className="font-semibold">
              Discover Features
            </a>
          </div>
          <ul className="flex flex-col gap-2 pl-10">
            {checks.map((c) => (
              <li key={c} className="flex items-center gap-3">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-brand-lime text-xs text-brand-lime">
                  ✓
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-center justify-center py-8 lg:py-0 min-[1536px]:justify-end">
          <div className="relative w-3/4 max-w-sm lg:w-[66%] lg:max-w-none min-[1536px]:w-[calc(100%-13.5rem)]">
            <Image
              src="/images/offer-card-2.png"
              alt="A branded TopMedia hotel offer with photos, ratings and price"
              width={737}
              height={1305}
              sizes="(min-width: 1024px) 20vw, 75vw"
              className="block h-auto w-full drop-shadow-[0_8px_24px_rgb(15_15_15/0.25)]"
              loading="eager"
            />
            {/* Labels only from 1536px up (the card leaves 13.5rem on its left for them): narrower screens lack the side space, and right labels would cause sideways scrolling. */}
            <div aria-hidden className="hidden min-[1536px]:block">
              <svg className="absolute inset-0 size-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
                {labels.map((l) => {
                  const x2 = l.side === "left" ? -GAP : 100 + GAP;
                  return (
                    <g key={l.text} vectorEffect="non-scaling-stroke">
                      <line x1={l.x} y1={l.y} x2={x2} y2={l.labelY} className="stroke-brand-white" strokeWidth={2} vectorEffect="non-scaling-stroke" />
                    </g>
                  );
                })}
              </svg>
              {labels.map((l) => (
                <div key={l.text}>
                  <span className="absolute size-2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${l.x}%`, top: `${l.y}%` }}>
                    <span className="absolute inset-0 rounded-full bg-brand-white motion-safe:animate-ping" />
                    <span className="absolute inset-0 rounded-full bg-brand-white ring-2 ring-brand-blue" />
                  </span>
                  <span
                    className="absolute flex -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-brand-white px-2.5 py-1 text-[11px] font-semibold text-brand-white"
                    style={l.side === "left" ? { top: `${l.labelY}%`, right: `${100 + GAP}%` } : { top: `${l.labelY}%`, left: `${100 + GAP}%` }}
                  >
                    {l.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
