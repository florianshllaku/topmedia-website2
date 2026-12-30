import type { Metadata } from "next";
import { About } from "@/components/about";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About | TopMedia",
  description: "TopMedia was built in Kosovo for travel agencies that are done sending plain-text offers. The agency that shows wins. The agency that tells loses.",
  alternates: alternates("/about", "en"),
};

export default function Page() {
  return <About lang="en" />;
}
