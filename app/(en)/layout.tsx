import { SiteLayout } from "@/components/site";

export { metadata } from "@/components/site";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="en">{children}</SiteLayout>;
}
