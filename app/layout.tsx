import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";

// Brand fonts (see bnsn_topmedia/topmedia.md): Bw Modelica for text, Titan One for headlines.
const modelica = localFont({
  variable: "--font-modelica",
  src: [
    { path: "../bnsn_topmedia/BwModelica-Regular.otf", weight: "400" },
    { path: "../bnsn_topmedia/BwModelica-Medium.otf", weight: "500" },
    { path: "../bnsn_topmedia/BwModelica-Bold.otf", weight: "700" },
    { path: "../bnsn_topmedia/BwModelica-Black.otf", weight: "900" },
  ],
});

const titan = localFont({ variable: "--font-titan", src: "../bnsn_topmedia/TitanOne-Regular.ttf" });

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TopMedia",
  description: "TopMedia",
};

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "How it works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${modelica.variable} ${titan.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="mx-auto flex w-full items-center justify-between gap-6 px-4 py-2 lg:w-4/5 lg:px-0">
          <Link href="/">
            <Image src="/images/logo.png" alt="TopMedia" width={92} height={92} loading="eager" className="size-16 lg:size-[92px]" />
          </Link>
          <nav className="hidden gap-6 text-lg lg:flex">
            {navLinks.map((link, i) => (
              <Link
                key={link.label}
                href={link.href}
                className={i === 0 ? "border-b-2 border-brand-blue pb-1 font-semibold" : "pb-1 hover:text-brand-blue"}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href="#contact" className="hidden rounded-full bg-brand-red px-8 py-3 font-semibold text-brand-white transition-shadow hover:shadow-[0_0_30px_#db162fcc] focus-visible:shadow-[0_0_30px_#db162fcc] active:shadow-[0_0_40px_#db162f] whitespace-nowrap sm:block">
              Start For Free
            </a>
            <a href="#login" className="whitespace-nowrap rounded-full border-2 border-brand-onyx px-5 py-2 font-semibold sm:px-8 sm:py-2.5">
              Login
            </a>
            {/* Mobile menu below lg. shortcut: <details> stays open after tapping an in-page link; make it a client component if that bothers. */}
            <details className="group relative lg:hidden">
              <summary aria-label="Menu" className="flex size-11 cursor-pointer list-none items-center justify-center rounded-full border-2 border-brand-onyx text-xl [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">☰</span>
                <span className="hidden group-open:inline">✕</span>
              </summary>
              <nav className="absolute right-0 z-20 mt-2 flex w-56 flex-col gap-1 rounded-2xl bg-brand-white p-3 shadow-xl ring-1 ring-brand-onyx/10">
                {navLinks.map((link) => (
                  <Link key={link.label} href={link.href} className="rounded-lg px-3 py-2 font-medium hover:bg-brand-blue/10 hover:text-brand-blue">
                    {link.label}
                  </Link>
                ))}
                <a href="#contact" className="mt-2 rounded-full bg-brand-red px-4 py-2.5 text-center font-semibold text-brand-white sm:hidden">
                  Start For Free
                </a>
              </nav>
            </details>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
