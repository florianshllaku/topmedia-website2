import type { Metadata } from "next";
import { StartPage } from "@/components/start";

export const metadata: Metadata = { title: "Fillo Falas | TopMedia" };

export default function Page() {
  return <StartPage lang="sq" />;
}
