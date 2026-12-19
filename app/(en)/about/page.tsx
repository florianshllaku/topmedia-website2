import type { Metadata } from "next";
import { About } from "@/components/about";

export const metadata: Metadata = { title: "About | TopMedia" };

export default function Page() {
  return <About lang="en" />;
}
