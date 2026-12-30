import type { Metadata } from "next";
import { FaqPage } from "@/components/faq";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "FAQ | TopMedia",
  description: "Answers about TopMedia: how offers are made, where the photos and ratings come from, the plans, and sending offers on WhatsApp and Instagram.",
  alternates: alternates("/faq", "en"),
};

export default function Page() {
  return <FaqPage lang="en" />;
}
