import Gap from "../Gap";
import Charm from "../Charm";
import Lines from "../Lines";
import Plate from "../Plate";
import HomeImg from "../HomeImg";
import { phoneZoom } from "@/lib/home-media";
import LiveCard from "../client/LiveCard";
import { PhoneCtas } from "../phone/parts";
import { LIBRARY } from "../content";

/** 4 · It learns your style: the library card of Sulan's own reels. */
export default function Library() {
  return (
    <section className="vs vs-library" data-layer="4 It learns your style">
      <div className="lib-head" data-layer="Heading and sentence">
        <div className="lib-title" data-layer="Heading">
          <span className="charm-slot lib-charm" data-layer="Charm: tile">
            <Charm kind="tile" w={87} h={96} narrow={phoneZoom(87, 0.625)} />
          </span>
          <Gap h={28} />
          <h2 className="lines serif s60" data-layer="Heading">
            <span className="ln">{LIBRARY.heading}</span>
          </h2>
        </div>
        <Lines as="p" lines={LIBRARY.sentence} className="sans b24 muted" layer="One sentence" />
      </div>
      <Gap h={56} />
      <div className="card lib-card" data-layer="Card">
        <HomeImg k="card-r4-light-dither-learn" w={1200} h={680} alt="A shelf of six of Sulan’s own reels with their views" className="card-pic" layer="Story card: learn" narrow="(min-width: 640px) 706px, 529px" />
        <LiveCard beat="learn" title="Your own reels on a shelf, last week’s a little higher" />
      </div>
      <Gap h={96} />
      <div className="cta" data-layer="Call to action">
        <div className="cta-row" data-layer="Buttons">
          <Plate label="Make videos on desktop" plate="pl-make-videos-on-desktop-blue-h72" w={410} h={72} tone="blue" icon="desktop" action={{ kind: "web" }} className="dt-only" />
          <Plate label="Make videos on your phone" plate="pl-make-videos-on-your-phone-pearl-h72" w={436} h={72} tone="pearl" icon="phone" action={{ kind: "app" }} className="dt-only" />
          <PhoneCtas />
        </div>
      </div>
    </section>
  );
}
