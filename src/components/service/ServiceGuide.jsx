import { sendIntent } from "../../lib/intent";
import Heading from "../Heading";
import Prose from "../Prose";
import ServiceDemo from "./ServiceDemo";

const headings = {
  nl: {
    webapp: ["Een webapplicatie ", "op maat"],
    portal: ["Jouw portaal, ", "jouw keuzes"],
    maintenance: ["Hosting ", "inbegrepen"],
  },
  en: {
    webapp: ["A custom ", "web application"],
    portal: ["Your portal, ", "your choices"],
    maintenance: ["Hosting ", "included"],
  },
};

export default function ServiceGuide({ page, lang, ui }) {
  const [intro, ...topics] = page.sections;
  const cost = topics.pop();
  const hosting = page.icon === "maintenance";

  return (
    <>
      <section className="section ed-case" id="demo">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[6fr_5fr] lg:gap-20">
          <div>
            <Heading parts={intro.title} className="mb-6" />
            <Prose body={intro.body} dark />
          </div>
          <ServiceDemo key={page.slug} kind={page.icon} lang={lang} />
        </div>
      </section>

      <section className={hosting ? "section" : "section band"} id={hosting ? "hosting" : "maatwerk"}>
        <div className="wrap grid items-start gap-10 lg:grid-cols-[6fr_5fr] lg:gap-20">
          <div>
            <Heading parts={headings[lang][page.icon]} className="mb-8" />
            {hosting ? <Prose body={topics[0].body} /> : (
              <div className="divide-y divide-line border-y border-line">
                {topics.map(topic => (
                  <details key={topic.heading} className="service-topic">
                    <summary>{topic.heading}</summary>
                    <div className="pb-6"><Prose body={topic.body} plain /></div>
                  </details>
                ))}
              </div>
            )}
          </div>
          <article className="ed-panel ed-panel--brand service-quote" id="kosten">
            <h2>{cost.heading}</h2>
            <Prose body={cost.body} dark />
            <a href="#contact" className="btn btn-light self-start" onClick={() => sendIntent(page.intent)}>
              {ui.cta}
            </a>
          </article>
        </div>
      </section>
    </>
  );
}
