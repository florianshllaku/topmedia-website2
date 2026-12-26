import type { Metadata } from "next";
import { StartFree } from "@/components/start-free";

export const metadata: Metadata = {
  title: "Fillo Falas | TopMedia",
  description: "Provoni TopMedia me 6 oferta falas për agjencionin tuaj.",
};

export default function Page() {
  return <StartFree lang="sq" />;
}
