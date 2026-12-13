import Link from "next/link";
import Footer from "./Footer";
import Navbar from "./Navbar";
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
      <Navbar sourcePage={sourcePage} />
      <main>{children}</main>
      <Footer />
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
