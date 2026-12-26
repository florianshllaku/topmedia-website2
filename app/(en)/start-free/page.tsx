import type { Metadata } from "next";
import { StartFree } from "@/components/start-free";

export const metadata: Metadata = {
  title: "Start For Free | TopMedia",
  description: "Try TopMedia with 6 free offers for your travel agency.",
};

export default function Page() {
  return <StartFree lang="en" />;
}
