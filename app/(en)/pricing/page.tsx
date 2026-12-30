import type { Metadata } from "next";
import { Pricing } from "@/components/pricing";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Pricing | TopMedia",
  description: "TopMedia plans from 79 euros a month: Start, Pro and Unlimited. Branded hotel offers for travel agencies, ready for WhatsApp and Instagram.",
  alternates: alternates("/pricing", "en"),
};

export default function Page() {
  return <Pricing lang="en" />;
}
