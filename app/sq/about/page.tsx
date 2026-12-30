import type { Metadata } from "next";
import { About } from "@/components/about";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Për Ne | TopMedia",
  description: "TopMedia u ndërtua në Kosovë për agjencionet turistike që nuk duan më të dërgojnë oferta me tekst. Agjencioni që shfaq fiton. Ai që tregon humb.",
  alternates: alternates("/about", "sq"),
};

export default function Page() {
  return <About lang="sq" />;
}
