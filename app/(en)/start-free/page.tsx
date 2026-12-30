import type { Metadata } from "next";
import { StartFree } from "@/components/start-free";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Start For Free | TopMedia",
  description: "Make 6 free hotel offers with your agency logo. Real hotel photos, live ratings and an AI description. No credit card needed.",
  alternates: alternates("/start-free", "en"),
};

export default function Page() {
  return <StartFree lang="en" />;
}
