import type { Metadata } from "next";
import { StartFree } from "@/components/start-free";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Fillo Falas | TopMedia",
  description: "Krijoni 6 oferta hotelesh falas me logon e agjencionit tuaj. Foto reale, vlerësime live dhe përshkrim me AI. Pa kartelë krediti.",
  alternates: alternates("/start-free", "sq"),
};

export default function Page() {
  return <StartFree lang="sq" />;
}
