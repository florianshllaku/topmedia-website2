import type { Metadata } from "next";
import { FaqPage } from "@/components/faq";

export const metadata: Metadata = { title: "FAQ | TopMedia" };

export default function Page() {
  return <FaqPage lang="en" />;
}
