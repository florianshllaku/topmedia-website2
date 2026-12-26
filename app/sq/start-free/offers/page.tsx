import type { Metadata } from "next";
import { OfferStudio } from "@/components/offer-studio";

export const metadata: Metadata = {
  title: "6 Ofertat Tuaja Falas | TopMedia",
  description: "Krijoni 6 oferta falas për klientët tuaj me TopMedia.",
  // Only useful after the Start For Free form, so search engines skip it.
  robots: { index: false },
};

export default function Page() {
  return <OfferStudio lang="sq" />;
}
