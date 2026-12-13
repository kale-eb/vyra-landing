import Reveal from "./Reveal";
import MobileAppButton from "./MobileAppButton";
import SitePlate from "./SitePlate";

export default function FinalCTA({ showMobileDownload = true }: { showMobileDownload?: boolean }) {
  return (
    <section className="relative overflow-hidden py-24 px-6 md:py-36">
      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal y={24} duration={0.7} className="web-closing mb-6">
          <span className="font-display block">
            Your next video is
          </span>
          <span className="font-display block">
            a conversation away.
          </span>
        </Reveal>

        <Reveal
          y={20}
          duration={0.6}
          delay={0.15}
          className="mb-12 text-[17px] leading-relaxed text-[var(--foreground-muted)]"
        >
          Go from footage to finished in minutes.
        </Reveal>

        <Reveal y={20} duration={0.6} delay={0.3} className="relative z-30 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <SitePlate label="Get started on web" placement="footer" />
          {showMobileDownload && <MobileAppButton />}
        </Reveal>
      </div>
    </section>
  );
}
