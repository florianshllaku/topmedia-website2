import type { Metadata } from "next";
import { HowItWorks } from "@/components/how-it-works";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "How it works | TopMedia",
  description: "Type the hotel name and your client's name. TopMedia adds Booking.com photos, ratings from 3 platforms and an AI description in under 5 seconds.",
  alternates: alternates("/how-it-works", "en"),
};

export default function Page() {
  return <HowItWorks lang="en" />;
}
