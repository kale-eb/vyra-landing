import { reelEmbedUrl, reelUrl, type Reel } from "@/lib/reels";
import ReelPlayer from "./ReelPlayer";

/* Keep each title and direct link in the article even before the player loads. */
export default function ReelStrip({ reels, heading }: { reels: Reel[]; heading?: string }) {
  if (!reels.length) return null;
  return (
    <section className="my-10">
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2>
          {heading ?? "Real examples from @sulansart"}
        </h2>
        <a
          href="https://www.instagram.com/sulansart"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[13px] text-[var(--foreground-subtle)] underline underline-offset-2 hover:text-[var(--foreground)]"
        >
          More on Instagram
        </a>
      </div>
      <div className={`grid gap-4 ${reels.length > 1 ? "sm:grid-cols-2" : "sm:max-w-sm"}`}>
        {reels.map((r) => (
          <figure key={r.id} className="m-0 min-w-0">
            <ReelPlayer src={reelEmbedUrl(r.id)} title={r.title} />
            <figcaption className="mt-2 text-[13px] leading-snug text-[var(--foreground-muted)]">
              <a href={reelUrl(r.id)} target="_blank" rel="noopener noreferrer" className="font-medium text-[var(--foreground)] hover:underline">
                {r.title}
              </a>
              <span className="text-[var(--foreground-subtle)]"> · {r.views} views</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
