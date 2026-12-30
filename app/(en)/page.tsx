import type { Metadata } from "next";
import { Home } from "@/components/home";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "TopMedia | Branded hotel offers for travel agencies",
  description: "Turn a plain-text hotel offer into a branded visual with real photos, live ratings and your logo in under 5 seconds. Ready for WhatsApp and Instagram.",
  alternates: alternates("/", "en"),
};

export default function Page() {
  return <Home lang="en" />;
}
