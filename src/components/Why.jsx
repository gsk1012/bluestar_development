import { useEffect, useRef } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import Heading from "./Heading";

/**
 * "Waarom BlueStar?": kop links, korte intro rechts, daaronder drie bone
 * kaarten. Elke kaart draagt één vaste afspraak en onderin een klein, in
 * HTML/CSS gebouwd bewijsje in plaats van een icoon: een planning die in de
 * merkpijl eindigt, de scorering van de site en een strook van 30 dagen
 * vanaf de livegang. De bewijsjes zijn
 * aria-hidden; de tekst draagt de inhoud.
 *
 * Eén beweging: de scorering vult als de kaarten in beeld komen. Zonder JS of
 * met reduced motion staat de ring meteen op zijn eindstand.
 */
export default function Why() {
  const { t } = useLanguage();
  const w = t.why;
  const c = w.cards;
  const gridRef = useRef(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Al in beeld bij het laden: niets verbergen.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;
    el.dataset.reveal = "ready";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.reveal = "in";
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="waarom" className="section">
      <div className="wrap">
        <div className="why-head">
          <Heading parts={w.heading} />
          <p className="lead">{w.body}</p>
        </div>

        <ul ref={gridRef} className="why-cards">
          <li className="why-card">
            <h3 className="why-card__title">{c.time.title}</h3>
            <p className="why-card__text">{c.time.text}</p>
            <div className="why-card__visual" aria-hidden="true">
              <div className="why-plan">
                <span className="why-plan__weeks">
                  {Array.from({ length: 8 }, (_, i) => (
                    <i key={i} />
                  ))}
                </span>
                <span className="why-plan__design">{c.time.phases[0]}</span>
                <span className="why-plan__build">{c.time.phases[1]}</span>
                <span className="why-plan__launch">{c.time.phases[2]}</span>
              </div>
            </div>
          </li>

          <li className="why-card">
            <h3 className="why-card__title">{c.score.title}</h3>
            <p className="why-card__text">{c.score.text}</p>
            <div className="why-card__visual" aria-hidden="true">
              <div className="why-score">
                <svg viewBox="0 0 44 44">
                  <circle cx="22" cy="22" r="19" className="why-score__track" />
                  <circle cx="22" cy="22" r="19" className="why-score__ring" pathLength="100" />
                </svg>
                <span className="why-score__num tabular">90+</span>
                <span className="why-score__cap">{c.score.cap}</span>
              </div>
            </div>
          </li>

          <li className="why-card">
            <h3 className="why-card__title">{c.support.title}</h3>
            <p className="why-card__text">{c.support.text}</p>
            <div className="why-card__visual" aria-hidden="true">
              <div className="why-days">
                <div className="why-days__grid">
                  {Array.from({ length: 30 }, (_, i) => (
                    <i key={i} className={i === 0 ? "is-launch" : undefined} />
                  ))}
                </div>
                <div className="why-days__legend">
                  <span>{c.support.start}</span>
                  <span>{c.support.end}</span>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
