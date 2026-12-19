import type { Metadata } from "next";
import { HowItWorks } from "@/components/how-it-works";

export const metadata: Metadata = { title: "How it works | TopMedia" };

export default function Page() {
  return <HowItWorks lang="en" />;
}
