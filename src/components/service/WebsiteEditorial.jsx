import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import { projects } from "../../data/projects";
import Included from "./Included";
import Street from "./Street";
import Heading from "../Heading";
import Laptop from "../Laptop";
import Process from "../Process";
import Contact from "../Contact";
import FAQ from "../FAQ";

/*
 * Redactionele variant van de dienstpagina, alleen voor /website-laten-maken
 * (data: layout: "editorial"). Geen iconen en geen nummering of decoratieve
 * cijfers (wens van de eigenaar): spanning komt van de echte case, typografie,
 * kleurvlakken en een donkere band in de nachtlucht van de hero. Elke sectie
 * heeft een eigen opbouw, zodat de pagina niet in één ritme blijft hangen.
 * Alle inhoud staat in de voorgerenderde HTML; de FAQ is hetzelfde component
 * als op de rest van de site.
 */

// Eén zachte onthulling per groep: alleen wat bij het laden nog onder de vouw
// staat wordt verborgen, en alleen als JS draait en beweging mag.
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    el.dataset.reveal = "ready";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.reveal = "in";
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

// 2. De case op de nachtlucht: de laptop, een korte omschrijving, de review en één knop.
function CaseStudy({ ui, t }) {
  const project = projects[0];
  const copy = t.portfolio.projects[0];
  const review = t.testimonials?.items?.find((r) => r.project === project.slug);
  return (
    <section className="ed-case section">
      <div className="wrap">
        <div className="ed-case__grid">
          <div className="ed-case__shot">
            <Laptop src={project.image} fullSrc={project.scrollImage} alt={`${t.portfolio.screenshotAlt} ${copy.title}`} />
          </div>
          <div className="ed-case__copy">
            <Heading className="ed-case__title" parts={copy.title.split(/(\S+)$/)} />
            <p className="ed-case__desc">{copy.description}</p>
            {review && (
              <figure className="ed-quote">
                <blockquote>
                  <p>
                    “{review.quote}”
                  </p>
                </blockquote>
                <figcaption>
                  <span className="ed-quote__name">{review.name}</span>
                  <span className="ed-quote__role">{review.role}</span>
                </figcaption>
              </figure>
            )}
            <div className="ed-case__links">
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                {ui.caseVisit}
              </a>
              <a href="/portfolio" className="text-link !text-white">
                {ui.caseMore}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// 3. Voor wie: de gevels linken naar de lokale en branchepagina's.
function Audience({ topic }) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="ed-audience">
          <Heading parts={topic.title} />
          <p className="lead">{topic.intro}</p>
        </div>
        <Street links={topic.links} />
        <p className="mt-16 md:mt-24 flex flex-wrap justify-center gap-x-2 gap-y-1 text-center text-lg">
          <span>{topic.contact[0]}</span>
          <a className="text-link" href="#contact">{topic.contact[1]}</a>
        </p>
      </div>
    </section>
  );
}

// 4. Snelheid: de echte site als lange strook naast de uitleg.
function Speed({ topic }) {
  const ref = useReveal();
  const project = projects[0];
  return (
    <section id="snelheid" className="band section">
      <div ref={ref} className="wrap ed-speed">
        <div className="ed-speed__strip ed-rv" aria-hidden="true">
          <img src={project.scrollImage.replace(".webp", "-720.webp")} alt="" width="720" height="3034" loading="lazy" decoding="async" />
        </div>
        <div className="ed-rv" style={{ "--i": 1 }}>
          <Heading parts={topic.title} className="ed-speed__title" />
          <p className="mt-6 max-w-[42ch] text-xl leading-normal sm:text-2xl sm:leading-snug">{topic.intro}</p>
          <p className="mt-5 max-w-[56ch] text-[1.0625rem] leading-relaxed text-ink-soft">{topic.details}</p>
          <Link to={topic.href} className="text-link mt-6 inline-block">{topic.link}</Link>
        </div>
      </div>
    </section>
  );
}

// 5. Kosten en de tijd na de lancering: twee kleurvlakken naast elkaar.
function Money({ cost, care }) {
  const ref = useReveal();
  return (
    <section id="kosten" className="section ed-money-section">
      <div ref={ref} className="wrap ed-money">
        {[cost, care].map((item, i) => (
          <article key={item.href} className={`ed-panel ed-rv ${i ? "ed-panel--brand" : "ed-panel--bone"}`} style={{ "--i": i }}>
            <h2>{item.heading}</h2>
            <p className="ed-panel__value">
              {item.prefix && <span>{item.prefix} </span>}
              <strong>{item.value}</strong>
              {item.suffix && <span> {item.suffix}</span>}
            </p>
            <p className="ed-panel__description">{item.description}</p>
            <Link className="text-link" to={item.href}>{item.label}</Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function WebsiteEditorial({ page, ui, t }) {
  const [audience, speed, cost, care] = page.sections;
  return (
    <>
      <Included page={page} />
      <CaseStudy ui={ui} t={t} />
      <Audience topic={audience} />
      <Speed topic={speed} />
      <Money cost={cost} care={care} />
      <Process />
      <FAQ heading={page.faq.heading} items={page.faq.items} />
      <Contact above="white" />
    </>
  );
}
