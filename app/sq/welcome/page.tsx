import type { Metadata } from "next";
import { WelcomePage } from "@/components/start";

export const metadata: Metadata = { title: "Mirë se vini | TopMedia", robots: { index: false } };

export default function Page() {
  return <WelcomePage lang="sq" />;
}
