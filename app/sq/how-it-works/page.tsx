import type { Metadata } from "next";
import { HowItWorks } from "@/components/how-it-works";

export const metadata: Metadata = { title: "Si funksionon | TopMedia" };

export default function Page() {
  return <HowItWorks lang="sq" />;
}
