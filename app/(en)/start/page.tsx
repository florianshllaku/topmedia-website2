import type { Metadata } from "next";
import { StartPage } from "@/components/start";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Start For Free | TopMedia",
  description: "Start TopMedia for free and send your first branded hotel offer today. Real photos, live ratings and your agency logo in under 5 seconds.",
  alternates: alternates("/start", "en"),
};

export default function Page() {
  return <StartPage lang="en" />;
}
