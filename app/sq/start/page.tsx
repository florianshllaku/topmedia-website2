import type { Metadata } from "next";
import { StartPage } from "@/components/start";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Fillo Falas | TopMedia",
  description: "Filloni TopMedia falas dhe dërgoni ofertën e parë të brenduar sot. Foto reale, vlerësime live dhe logoja e agjencionit tuaj, për më pak se 5 sekonda.",
  alternates: alternates("/start", "sq"),
};

export default function Page() {
  return <StartPage lang="sq" />;
}
