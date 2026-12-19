"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/i18n";

// Header bits that depend on the current URL, so they can't live in the server layout.

// Desktop nav: underline the link of the page you're on (hash links are sections of Home, never underlined).
export function NavLinks({ links }: { links: { label: string; href: string }[] }) {
  const path = usePathname();
  return (
    <nav className="hidden gap-6 text-lg lg:flex">
      {links.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          aria-current={link.href === path ? "page" : undefined}
          className={link.href === path ? "border-b-2 border-brand-blue pb-1 font-semibold" : "pb-1 hover:text-brand-blue"}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

const langs = [
  { code: "en", label: "English", flag: "/flags/gb.svg" },
  { code: "sq", label: "Shqip", flag: "/flags/al.svg" },
] as const;

// Same page in the other language: English lives at /x, Albanian at /sq/x.
const pathFor = (path: string, code: Lang) => {
  const en = path.replace(/^\/sq(?=\/|$)/, "") || "/";
  return code === "en" ? en : en === "/" ? "/sq" : `/sq${en}`;
};

// Flag toggle; the active language sits in a blue ring.
export function LangToggle({ lang }: { lang: Lang }) {
  const path = usePathname();
  return (
    <nav aria-label={lang === "sq" ? "Gjuha" : "Language"} className="flex shrink-0 items-center gap-2 rounded-full border-2 border-brand-onyx/15 p-1">
      {langs.map((o) => (
        <a
          key={o.code}
          href={pathFor(path, o.code)}
          hrefLang={o.code}
          title={o.label}
          aria-label={o.label}
          aria-current={o.code === lang ? "page" : undefined}
          className={`rounded-full p-0.5 transition ${o.code === lang ? "bg-brand-blue" : "opacity-50 grayscale-[40%] hover:opacity-100 hover:grayscale-0"}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny static SVG, next/image adds nothing */}
          <img src={o.flag} alt="" className="size-7 rounded-full object-cover" />
        </a>
      ))}
    </nav>
  );
}
