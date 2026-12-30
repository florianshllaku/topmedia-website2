import type { Metadata } from "next";
import { FaqPage } from "@/components/faq";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Pyetje të shpeshta | TopMedia",
  description: "Përgjigje për TopMedia: si krijohen ofertat, nga vijnë fotot dhe vlerësimet, pakot, dhe si dërgohen ofertat në WhatsApp dhe Instagram.",
  alternates: alternates("/faq", "sq"),
};

export default function Page() {
  return <FaqPage lang="sq" />;
}
