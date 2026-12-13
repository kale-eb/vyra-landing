import IntentLink from "../IntentLink";
import IosAppButton from "@/components/IosAppButton";
import WebSignupButton from "@/components/WebSignupButton";

export type Crumb = { label: string; href: string };

type Props = {
  crumbs: Crumb[];
  support?: boolean;
  cta?: { href: string; label: string };
  iphone?: boolean;
  sourcePage: string;
};

/** The entry's own path and destination, separate from the fixed site navigation. */
export default function DirectoryNav({ crumbs, support, cta, iphone, sourcePage }: Props) {
  return (
    <nav aria-label="Page navigation" className="site-trail">
      {crumbs.map(({ label, href }, i) => (
        <IntentLink key={href} href={href}>
          <span aria-hidden="true">{i ? "/" : "←"}</span>
          {label}
        </IntentLink>
      ))}
      {cta || support ? (
        <a href={cta?.href ?? "/app-support"} className="trail-action">{cta?.label ?? "Get help"}</a>
      ) : iphone ? (
        <IosAppButton compact sourcePage={sourcePage} placement="navigation" />
      ) : (
        <WebSignupButton compact sourcePage={sourcePage} placement="navigation">Try on web</WebSignupButton>
      )}
    </nav>
  );
}
