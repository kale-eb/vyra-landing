import SitePage from "@/components/SitePage";
import Plate from "@/components/home/Plate";

export default function NotFound() {
  return (
    <SitePage sourcePage="/404" className="missing">
      <h1 className="mb-3">404</h1>
      <p className="mb-8 text-[var(--foreground-muted)]">This page doesn&apos;t exist.</p>
      <Plate label="Back to home" plate="pl-start-a-chat-blue-h72" w={212} h={72} tone="blue" action={{ kind: "link", href: "/" }} />
    </SitePage>
  );
}
