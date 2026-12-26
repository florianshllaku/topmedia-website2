import type { Metadata } from "next";
import { StartPage } from "@/components/start";

export const metadata: Metadata = { title: "Start For Free | TopMedia" };

export default function Page() {
  return <StartPage lang="en" />;
}
