import Gap from "../Gap";
import Charm from "../Charm";
import Lines from "../Lines";
import HomeImg from "../HomeImg";
import { phoneZoom } from "@/lib/home-media";
import LiveCard from "../client/LiveCard";
import { JOBS } from "../content";

/** 3 · What it does: four jobs, each a card beside its words, alternating sides. */
export default function Jobs() {
  return (
    <section className="vs vs-jobs" data-layer="3 What it does" id="how">
      <div className="jobs" data-layer="Jobs">
        {JOBS.map((job, i) => {
          const card = (
            <div className="card job-card" data-layer="Card">
              <HomeImg k={job.card} w={736} h={540} alt={job.cardAlt} className="card-pic" layer={`Story card: ${job.id}`} narrow="(min-width: 640px) 678px, calc(100vw - 34px)" />
              {job.live && <LiveCard beat="edit" title="Vyra edits a night of clips into a finished reel" />}
            </div>
          );
          const words = (
            <div className="job-words" data-layer="Words">
              <span className="charm-slot job-charm" data-layer={`Charm: ${job.charm}`}>
                <Charm kind={job.charm} w={job.charmSize[0]} h={job.charmSize[1]} narrow={phoneZoom(job.charmSize[0], 0.625)} />
              </span>
              <Gap h={28} />
              <Lines as="h2" lines={job.heading} className="serif s60" layer="Heading" />
              <Gap h={20} />
              <Lines as="p" lines={job.sentence} className="sans b24 muted" layer="One sentence" />
            </div>
          );
          return (
            <div key={job.id} className={`job job-${i % 2 ? "right" : "left"}`} data-layer={`Job: ${job.id}`}>
              {i % 2 ? words : card}
              {i % 2 ? card : words}
            </div>
          );
        })}
      </div>
    </section>
  );
}
