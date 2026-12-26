import type { Metadata } from "next";
import { OfferStudio } from "@/components/offer-studio";

export const metadata: Metadata = {
  title: "Your 6 Free Offers | TopMedia",
  description: "Make 6 free hotel offers for your clients with TopMedia.",
  // Only useful after the Start For Free form, so search engines skip it.
  robots: { index: false },
};

export default function Page() {
  return <OfferStudio lang="en" />;
}
