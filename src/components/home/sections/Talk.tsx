import Gap from "../Gap";
import Plate from "../Plate";
import Charm from "../Charm";
import { homeMedia, phoneZoom, HOME_FADES } from "@/lib/home-media";
import { TALK } from "../content";

/** A reply with each hyphenated word kept whole, so a narrow line never breaks one at its hyphen ("52-" / "second"). */
const whole = (s: string) => s.split(/(\S+-\S+)/).map((part, i) => (i % 2 ? <span key={i} style={{ whiteSpace: "nowrap" }}>{part}</span> : part));

/** 2 · You talk to it: four asks and Vyra's replies, each with its charm. */
export default function Talk() {
  return (
    <section className="vs vs-talk" data-layer="2 You talk to it">
      <div className="bleed bleed-talk" aria-hidden="true" style={{ "--bg": `url(${homeMedia(HOME_FADES["dz-talk-r9m"])})` } as React.CSSProperties} data-layer="Dither ground" />
      <div className="talk-body" data-layer="Over the mist">
        <div className="talk-head" data-layer="Heading">
          <span className="charm-slot talk-charm" data-layer="Charm: bubble">
            <Charm kind="bubble" w={127} h={120} narrow={phoneZoom(127, 0.47)} />
          </span>
          <Gap h={28} />
          <h2 className="lines serif s60" data-layer="Heading">
            <span className="ln">You talk to it</span>
          </h2>
        </div>
        <Gap h={56} />
        <div className="exchanges" data-layer="Exchanges">
          {TALK.map((x) => (
            <div key={x.charm} className="exchange" data-layer={`Exchange: ${x.charm}`}>
              <div className="you" data-layer="You">
                <p className="ask sans b24 white" data-layer="You asked">
                  <span className="ln">{x.ask}</span>
                </p>
              </div>
              <Gap h={22} />
              <div className="vyra" data-layer="Vyra">
                <span className="charm-slot reply-charm" data-layer="Charm">
                  <Charm kind={x.charm} w={x.size[0]} h={x.size[1]} narrow={phoneZoom(x.size[0], 0.69)} />
                </span>
                <Gap w={20} />
                <p className="serif s36 reply" data-layer="Reply">
                  {whole(x.reply)}
                </p>
              </div>
            </div>
          ))}
        </div>
        <Gap h={80} />
        <div className="cta" data-layer="Call to action">
          <div className="cta-row" data-layer="Buttons">
            <Plate label="Start a chat" plate="pl-start-a-chat-blue-h72" w={212} h={72} tone="blue" action={{ kind: "web" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
