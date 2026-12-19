import Neighbourhood from "./Neighbourhood";
import { getAboutPage } from "../../data/sitePages";
import { projects } from "../../data/projects";
import { sendIntent } from "../../lib/intent";
import FounderPortrait from "../FounderPortrait";
import Heading from "../Heading";
import Laptop from "../Laptop";
import FAQ from "../FAQ";
import Contact from "../Contact";

export default function Amsterdam({ page, lang, ui, t }) {
  const { story, faq } = page;
  const { tip, more } = story;
  const project = projects[0];
  const copy = t.portfolio.projects[0];

  return (
    <>
      <section className="section">
        <div className="wrap story-grid">
          <div>
            <Heading parts={story.heading} />
            <p className="lead mt-6">{story.intro}</p>
            <h3 className="mt-8 text-xl font-semibold">{more.title}</h3>
            <p className="mt-3 text-lg leading-relaxed text-ink-soft">{more.text}</p>
            <a href="#contact" className="text-link mt-7 inline-block" onClick={() => sendIntent(page.intent)}>
              {ui.cta}
            </a>
          </div>
          <FounderPortrait founder={getAboutPage(lang).founder} />
        </div>
      </section>

      <section className="ed-case section">
        <div className="wrap ed-case__grid">
          <div className="ed-case__shot">
            <Laptop src={project.image} fullSrc={project.scrollImage} alt={`${t.portfolio.screenshotAlt} ${copy.title}`} />
          </div>
          <div>
            <Heading className="ed-case__title" parts={copy.title.split(/(\S+)$/)} />
            <p className="ed-case__desc">{copy.description}</p>
            <ul className="mt-6 divide-y divide-white/20 border-y border-white/20">
              {copy.highlights.map((item) => <li className="py-3" key={item}>{item}</li>)}
            </ul>
            <div className="ed-case__links">
              <a className="btn btn-light" href={project.url} target="_blank" rel="noopener noreferrer">{ui.caseVisit}</a>
              <a className="text-link !text-white" href="/portfolio">{ui.caseMore}</a>
            </div>
          </div>
        </div>
      </section>

      <Neighbourhood tip={tip} />
      <FAQ heading={faq.heading} items={faq.items} />
      <Contact />
    </>
  );
}
