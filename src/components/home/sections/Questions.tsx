import Gap from "../Gap";
import Lines from "../Lines";
import QuestionsChat from "../client/QuestionsChat";
import { QUESTIONS, QUESTION_OPEN } from "../content";

/** 8 · Questions: tap one and Vyra answers it in the chat window (QuestionsChat; the FAQPage schema holds every answer). */
export default function Questions() {
  return (
    <section className="vs vs-questions" data-layer="8 Questions">
      <QuestionsChat
        items={QUESTIONS}
        open={QUESTION_OPEN}
        intro={
          <>
            <h2 className="lines serif s60" data-layer="Heading">
              <span className="ln">Questions</span>
            </h2>
            <Gap h={16} />
            <Lines as="p" lines={["Tap one and Vyra answers the", "way it does in the app"]} className="sans b24 muted" layer="One sentence" />
          </>
        }
      />
    </section>
  );
}
