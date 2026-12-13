import Reveal from "./Reveal";

import { HOME_FAQS as faqs } from "./faq-data";

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details name="home-faq">
      <summary><h3>{question}</h3></summary>
      <p>{answer}</p>
    </details>
  );
}

export default function FAQ() {
  return (
    <section className="relative py-20 px-6 md:py-28">
      <div className="relative mx-auto max-w-5xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column - heading */}
          <Reveal
            y={24}
            className="lg:col-span-4"
          >
            <h2 className="text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
              Frequently asked questions
            </h2>
          </Reveal>

          {/* Right column - accordion */}
          <div className="questions lg:col-span-8">
            {faqs.map((faq, i) => (
              <Reveal key={i} y={20} duration={0.5} delay={i * 0.06}>
                <FAQItem
                  question={faq.question}
                  answer={faq.answer}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
