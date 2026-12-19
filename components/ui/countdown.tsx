"use client";

import { useEffect, useState } from "react";

const HOUR = 3_600_000;
const START = 72 * HOUR; // a fresh window is 3 days
const RESET_AT = 5 * HOUR; // at 5 hours left it starts over at 72
const KEY = "tm-bonus-deadline";

// Pure so it can be checked: keeps the saved deadline, or starts a new 72-hour one when there is none or 5 hours or less are left.
export function nextDeadline(now: number, saved: number | null) {
  return saved && saved - now > RESET_AT ? saved : now + START;
}

// Evergreen countdown for the bonus: each visitor gets their own 72-hour window (saved in their browser).
export function Countdown({ labels }: { labels: [string, string, string, string] }) {
  const [left, setLeft] = useState(START); // server render and first paint show 72:00:00, no hydration mismatch

  useEffect(() => {
    const tick = () => {
      const now = Date.now();
      const saved = Number(localStorage.getItem(KEY)) || null;
      const deadline = nextDeadline(now, saved);
      if (deadline !== saved) localStorage.setItem(KEY, String(deadline));
      setLeft(deadline - now);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const s = Math.floor(left / 1000);
  const parts = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
  return (
    <div role="timer" aria-live="off" className="flex justify-center gap-2 md:justify-start sm:gap-3">
      {parts.map((n, i) => (
        <div key={labels[i]} className="flex flex-col items-center">
          <span className="flex size-14 items-center justify-center rounded-xl bg-brand-onyx font-[family-name:var(--font-titan)] text-2xl tabular-nums text-brand-lime shadow-[4px_4px_0_#0f0f0f] sm:size-16 sm:text-3xl">
            {String(n).padStart(2, "0")}
          </span>
          <span className="mt-2 text-xs font-bold uppercase tracking-widest text-brand-white/70">{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}
