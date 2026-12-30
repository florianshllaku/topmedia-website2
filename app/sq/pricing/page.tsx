import type { Metadata } from "next";
import { Pricing } from "@/components/pricing";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Çmimet | TopMedia",
  description: "Pakot e TopMedia nga 79 euro në muaj: Start, Pro dhe Unlimited. Oferta hotelesh të brenduara për agjencione turistike, gati për WhatsApp dhe Instagram.",
  alternates: alternates("/pricing", "sq"),
};

export default function Page() {
  return <Pricing lang="sq" />;
}
