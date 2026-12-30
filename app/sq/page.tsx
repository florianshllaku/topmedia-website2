import type { Metadata } from "next";
import { Home } from "@/components/home";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "TopMedia | Oferta hotelesh të brenduara për agjencione turistike",
  description: "Ktheni ofertën me tekst në një vizual të brenduar me foto reale, vlerësime live dhe logon tuaj, për më pak se 5 sekonda. Gati për WhatsApp dhe Instagram.",
  alternates: alternates("/", "sq"),
};

export default function Page() {
  return <Home lang="sq" />;
}
