import Gap from "../Gap";
import Lines from "../Lines";
import Plate from "../Plate";
import Charm from "../Charm";
import HomeImg from "../HomeImg";
import { phoneZoom } from "@/lib/home-media";
import { FollowersIcon, PlatformIcon, RoleIcon } from "../icons";
import { PHONE_REVIEWS, REVIEW_COLUMNS, REVIEW_FACES, TINTS, type Review } from "../content";
import ReviewsMore from "../phone/ReviewsMore";

/** The board's other reviews, in its order: on a phone, folded under "See more" (ReviewsMore). */
const MORE = REVIEW_COLUMNS.flat().filter((r) => !(PHONE_REVIEWS as readonly string[]).includes(r.name)).map((r) => r.name);

function ReviewCard({ r }: { r: Review }) {
  const t = TINTS[r.tint];
  const one = r.links.length === 1;
  // the phone shows its five, stacked in their own order (home-phone.css .rv[data-ph]), and the rest under "See more" (--more)
  const ph = (PHONE_REVIEWS as readonly string[]).indexOf(r.name);
  const more = MORE.indexOf(r.name);
  const who = (
    <>
      <HomeImg k={r.avatar} w={56} h={56} className="rv-avatar" layer="Avatar" narrow="48px" />
      <span className="rv-name" data-layer="Name">
        <span className="sans b24 ink w500">{r.name}</span>
        <span className="sans b22 muted" data-layer="Handle">
          {r.handle}
        </span>
      </span>
    </>
  );
  return (
    <article
      className="rv"
      data-layer={`Review: ${r.name}`}
      data-ph={ph >= 0 ? ph : undefined}
      style={{ "--base": t.base, "--top": t.top, "--line": t.line, "--follow": t.follow, "--ph": ph >= 0 ? ph : undefined, "--more": more >= 0 ? more : undefined } as React.CSSProperties}
    >
      <div className="rv-face" data-layer="Face">
        {one ? (
          <a className="rv-head" data-layer="Header" href={r.links[0].href} target="_blank" rel="noopener">
            <span className="rv-who" data-layer="Who">
              {who}
            </span>
            <span className="rv-follow" data-layer="Follow">
              <PlatformIcon platform={r.links[0].platform} />
            </span>
          </a>
        ) : (
          <div className="rv-head rv-head-many" data-layer="Header">
            <a className="rv-who" data-layer="Who" href={r.links[0].href} target="_blank" rel="noopener">
              {who}
            </a>
            <span className="rv-follows" data-layer="Follow buttons">
              {r.links.map((l) => (
                <a key={l.href} className="rv-follow" data-layer="Follow" href={l.href} aria-label={l.label} target="_blank" rel="noopener">
                  <PlatformIcon platform={l.platform} />
                </a>
              ))}
            </span>
          </div>
        )}
        <Gap h={24} />
        <blockquote className="rv-quote" style={{ height: r.quoteHeight }}>
          <Lines as="p" lines={r.quote} className="sans b24 ink" layer="Quote" />
        </blockquote>
        <Gap h={24} />
        <ul className="rv-details" data-layer="Details">
          <li className="rv-detail" data-layer="Detail">
            <span className="rv-ico">
              <RoleIcon />
            </span>
            <span className="sans b22 muted">{r.role}</span>
          </li>
          <li className="rv-detail" data-layer="Detail">
            <span className="rv-ico">
              <FollowersIcon />
            </span>
            <span className="sans b22 muted">{r.followers}</span>
          </li>
        </ul>
      </div>
    </article>
  );
}

/** 6 · What creators say: nine cards in three columns, with a charm on two corners; on a phone the best five, stacked, and the other four under a small "See more". */
export default function Reviews({ creatorsK }: { creatorsK: string }) {
  return (
    <section className="vs vs-reviews" data-layer="6 Reviews">
      <div className="rv-wall" data-layer="Reviews A">
        <div className="rv-top" data-layer="Heading">
          <h2 className="lines serif s60" data-layer="Heading">
            <span className="ln">What creators say about Vyra</span>
          </h2>
          <Gap h={16} />
          <div className="rv-proof" data-layer="Creators and rating">
            <div className="faces" data-layer="Faces" aria-hidden="true">
              {REVIEW_FACES.map((k, i) => (
                <span key={k} className="face-at" style={{ left: i * 30 }}>
                  <HomeImg k={k} w={44} h={44} className="face-pic" narrow={phoneZoom(44, 0.7)} />
                </span>
              ))}
            </div>
            <Gap w={16} />
            <span className="sans b24 ink w500">
              <span className="live-k">{creatorsK}</span> creators
            </span>
            <span className="sans b24 muted dot" aria-hidden="true">
              ·
            </span>
            <span className="rv-rating" data-layer="Rating">
              <span className="sans b24 muted">4.8</span>
              <HomeImg k="star-ink" w={24} h={24} className="star" alt="stars" narrow="16px" />
              <span className="sans b24 muted">on the App Store</span>
            </span>
          </div>
        </div>
        <Gap h={72} />
        <div className="rv-board" id="rv-board" data-layer="Reviews">
          <div className="rv-cols" data-layer="Blocks">
            {REVIEW_COLUMNS.map((col, i) => (
              <div key={i} className="rv-col" data-layer="Column">
                {col.map((r) => (
                  <ReviewCard key={r.name} r={r} />
                ))}
              </div>
            ))}
          </div>
          <span className="rv-corner rv-corner-a" data-layer="Charm on a corner">
            <Charm kind="heart" w={96} h={95} pic="rot-c-heart" narrow={phoneZoom(96, 0.4)} />
          </span>
          <span className="rv-corner rv-corner-b" data-layer="Charm on a corner">
            <Charm kind="plane" w={112} h={78} pic="rot-c-plane" />
          </span>
        </div>
        <ReviewsMore />
      </div>
      <Gap h={96} />
      <div className="cta" data-layer="Call to action">
        <div className="cta-row" data-layer="Buttons">
          <Plate
            label={`Join ${creatorsK} creators`}
            words={<>Join <span className="live-k">{creatorsK}</span> creators</>}
            plate="pl-join-115k-creators-blue-h72"
            w={289}
            h={72}
            tone="blue"
            action={{ kind: "web" }}
            layer="Button: Join creators"
          />
        </div>
      </div>
    </section>
  );
}
