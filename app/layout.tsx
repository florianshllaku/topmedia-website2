import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="mx-auto flex w-full items-center justify-between gap-6 px-4 py-2 lg:w-4/5 lg:px-0">
          <Link href="/">
            <Image src="/images/logo.png" alt="TopMedia" width={92} height={92} loading="eager" />
          </Link>
          <nav className="hidden gap-6 text-lg md:flex">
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
            <a href="#contact" className="hidden rounded-full bg-brand-red px-8 py-3 font-semibold text-brand-white shadow-lg shadow-brand-red/40 transition-shadow hover:shadow-[0_0_30px_#db162fcc] focus-visible:shadow-[0_0_30px_#db162fcc] active:shadow-[0_0_40px_#db162f] sm:block">
              Start For Free
            </a>
            <a href="#login" className="rounded-full border-2 border-brand-onyx px-8 py-2.5 font-semibold">
              Login
            </a>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
