import Link from "next/link";
import Charm, { type CharmKind } from "./home/Charm";
// Match HomePage's client import order so the shared navigation ships in one chunk.
import Navbar from "./Navbar";
import Footer from "./Footer";
import HomeCtas from "./home/client/HomeCtas";
import "./site.css";

type Props = {
  sourcePage: string;
  className?: string;
  trail?: React.ReactNode;
  children: React.ReactNode;
};

/** The shared reader layout. Only the navigation and footer use the homepage's board zoom. */
export default function SitePage({ sourcePage, className = "", trail, children }: Props) {
  return (
    <div className={`site-page ${className}`}>
      {trail}
      <Navbar />
      <main>{children}</main>
      <Footer />
      <HomeCtas sourcePage={sourcePage} />
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href: string }[] }) {
  return (
    <nav className="site-trail" aria-label="Breadcrumbs">
      {items.map(({ href, label }, i) => (
        <Link key={href} href={href}>
          <span aria-hidden="true">{i ? "/" : "←"}</span>
          {label}
        </Link>
      ))}
    </nav>
  );
}

/** Keep the section name with a small piece of home artwork beside the title. */
export function PageTitle({ label, charm, children }: { label: React.ReactNode; charm: CharmKind; children: React.ReactNode }) {
  return (
    <div className="page-title">
      <p>
        <Charm kind={charm} w={64} h={64} narrow="52px" />
        {label}
      </p>
      <h1>{children}</h1>
    </div>
  );
}
