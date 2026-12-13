import SitePage from "@/components/SitePage";
import SitePlate from "@/components/SitePlate";

export default function NotFound() {
  return (
    <SitePage sourcePage="/404" className="missing">
      <h1 className="mb-3">404</h1>
      <p className="mb-8 text-[var(--foreground-muted)]">This page doesn&apos;t exist.</p>
      <SitePlate label="Back to home" size="short" action={{ kind: "link", href: "/" }} />
    </SitePage>
  );
}
