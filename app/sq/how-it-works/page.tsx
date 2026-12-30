import type { Metadata } from "next";
import { HowItWorks } from "@/components/how-it-works";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Si funksionon | TopMedia",
  description: "Shkruani emrin e hotelit dhe të klientit. TopMedia shton foto nga Booking.com, vlerësime nga 3 platforma dhe një përshkrim me AI, për më pak se 5 sekonda.",
  alternates: alternates("/how-it-works", "sq"),
};

export default function Page() {
  return <HowItWorks lang="sq" />;
}
