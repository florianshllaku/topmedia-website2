import type { Metadata } from "next";
import { Pricing } from "@/components/pricing";

export const metadata: Metadata = { title: "Çmimet | TopMedia" };

export default function Page() {
  return <Pricing lang="sq" />;
}
