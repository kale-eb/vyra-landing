import NavPill from "./home/NavPill";
import HomeCtas from "./home/client/HomeCtas";

/** Share the homepage's fixed pills and one delegated CTA listener per page. */
export default function Navbar({ sourcePage }: { sourcePage: string }) {
  return (
    <>
      <NavPill />
      <HomeCtas sourcePage={sourcePage} />
    </>
  );
}
