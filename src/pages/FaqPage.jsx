import { useState } from "react";
import { getFaqPage } from "../data/faqPage";
import { useLanguage } from "../i18n/LanguageContext";
import usePageMeta from "../lib/usePageMeta";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageIntro from "../components/PageIntro";
import Contact from "../components/Contact";
import { FAQItem } from "../components/FAQ";

/**
 * Rechts in de hero: de onderwerpen als ankerlinks op de nachtlucht, in de
 * stijl van de prijsfeiten op de dienstpagina's. Alleen vanaf lg; op mobiel
 * staan de onderwerpen direct onder elkaar en is een inhoudsopgave overbodig.
 */
function TopicIndex({ label, topics }) {
  return (
    <nav className="faq-index" aria-label={label}>
      <h2 className="sky-panel__title">{label}</h2>
      <ul className="faq-index__list">
        {topics.map((topic) => (
          <li key={topic.id}>
            <a href={`#${topic.id}`}>{topic.title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Eén onderwerp: de titel links (blijft staan tijdens het lezen), de vragen rechts. */
function Topic({ topic }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id={topic.id} className="faq-topic" aria-labelledby={`${topic.id}-title`}>
      <h2 id={`${topic.id}-title`} className="faq-topic__title">
        {topic.title}
      </h2>
      <div className="flex flex-col gap-3">
        {topic.items.map((item, i) => (
          <FAQItem
            key={item.question}
            item={item}
            id={`${topic.id}-${i}`}
            open={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? null : i)}
          />
        ))}
      </div>
    </section>
  );
}

/**
 * /veelgestelde-vragen: alle vragen, gegroepeerd per onderwerp. Hero met de
 * onderwerpen als inhoudsopgave, daarna per onderwerp een blok, en tot slot
 * het contactblok voor wie zijn vraag niet vond.
 */
export default function FaqPage() {
  const { lang, t } = useLanguage();
  const page = getFaqPage(lang);
  usePageMeta(page.path, page.metaTitle, page.metaDescription);

  return (
    <>
      <Navbar />
      <main>
        <PageIntro
          current={page.breadcrumb}
          heading={page.heading}
          lead={page.lead}
          actions={
            <a href="#contact" className="btn btn-primary btn-large">
              {t.nav.cta}
            </a>
          }
          aside={<TopicIndex label={page.topicsLabel} topics={page.topics} />}
        />

        <div className="section bg-ground">
          <div className="wrap">
            {page.topics.map((topic) => (
              <Topic key={topic.id} topic={topic} />
            ))}

            <p className="faq-closer">
              {page.notFound}{" "}
              <a href="#contact" className="text-link">
                {page.notFoundLink}
              </a>
              . {page.notFoundBody}
            </p>
          </div>
        </div>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
