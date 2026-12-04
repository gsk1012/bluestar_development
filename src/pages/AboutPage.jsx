import { ArrowDown, Check, Question } from "@phosphor-icons/react";
import { getAboutPage } from "../data/sitePages";
import { useLanguage } from "../i18n/LanguageContext";
import usePageMeta from "../lib/usePageMeta";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Heading from "../components/Heading";
import PageIntro from "../components/PageIntro";
import Prose from "../components/Prose";
import Process from "../components/Process";
import Contact from "../components/Contact";
import AboutMoments from "../components/AboutMoments";

/*
 * /over-ons in losse secties, elk met een eigen vorm:
 * 1. Kop: dezelfde bone band met chevron als de andere subpagina's. Het paneel
 *    ernaast beantwoordt de drie vragen uit de inleiding; bij het laden wordt
 *    elk vraagteken een vinkje (van gok naar zekerheid).
 * 2. Vijf momenten achter één schakelaar "zo gaat het vaak / bij BlueStar",
 *    elk met een eigen illustratie uit code (AboutMoments.jsx).
 * 3. Het citaat als manifest, het enige terracotta vlak.
 * 4. Het verhaal, met de enige foto: Gurpreet in de chevron-uitsnede.
 * 5. Werkwijze en gesprek.
 */
export default function AboutPage() {
  const { lang, t } = useLanguage();
  const page = getAboutPage(lang);
  usePageMeta(page.path, page.metaTitle, page.metaDescription);
  const { founder, compare, story } = page;

  return (
    <>
      <Navbar />
      <main>
        <PageIntro
          current={page.breadcrumb}
          heading={page.heading}
          lead={page.lead}
          chevron
          actions={
            <>
              <a href="#contact" className="btn btn-primary btn-large">
                {t.nav.cta}
              </a>
              <a href="#verschil" className="text-link inline-flex items-center gap-1.5">
                {page.seeDifference}
                <ArrowDown size={15} weight="bold" aria-hidden="true" />
              </a>
            </>
          }
          aside={<Upfront upfront={page.upfront} />}
        />

        <AboutMoments compare={compare} />
        <Manifest story={story} />
        <Story story={story} founder={founder} />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

/* ── 1. Voordat we beginnen ──────────────────────────────────────────────── */

/**
 * De drie vragen uit de inleiding, beantwoord. Elke rij begint als vraagteken
 * en wordt bij het laden een vinkje, één voor één. Zonder animatie (reduced
 * motion) staan de vinkjes er direct.
 */
function Upfront({ upfront }) {
  return (
    <aside className="upfront rounded-card bg-ground p-[clamp(1.5rem,3vw,2.25rem)] shadow-lift">
      <h2 className="text-xl font-bold tracking-[-0.012em]">{upfront.title}</h2>
      <dl className="register mt-5">
        {upfront.rows.map((row, i) => (
          <div key={row.q} className="upfront__row" style={{ "--i": i }}>
            <dt className="text-sm text-ink-soft">
              <span className="upfront__badge" aria-hidden="true">
                <Question size={16} weight="bold" className="upfront__q" />
                <Check size={16} weight="bold" className="upfront__check" />
              </span>
              {row.q}
            </dt>
            <dd className="mt-0.5 font-semibold leading-snug text-ink">{row.a}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

/* ── 3. Manifest: het enige terracotta vlak ──────────────────────────────── */

function Manifest({ story }) {
  return (
    <div className="manifest">
      <div className="wrap">
        <figure className="manifest__figure">
          <blockquote className="manifest__quote">
            <p>
              {story.quote.map((part, i) =>
                i % 2 === 1 ? <strong key={i}>{part}</strong> : <span key={i}>{part}</span>
              )}
            </p>
          </blockquote>
          <figcaption className="manifest__by">{story.signature}</figcaption>
        </figure>
      </div>
    </div>
  );
}

/* ── 4. Het verhaal, met de enige foto ───────────────────────────────────── */

/**
 * Links het verhaal, rechts Gurpreet in de chevron-uitsnede van het merk, met een indigo rand
 * die als tweede chevron achter de foto uitsteekt, en een naambordje.
 */
function Story({ story, founder }) {
  return (
    <div className="band">
      <div className="band__lanes" aria-hidden="true">
        <span className="band__lane band__lane--two" />
      </div>
      <section className="section relative" aria-labelledby="story-title">
        <div className="wrap story-grid">
          <div className="max-w-[40rem]">
            <Heading id="story-title" parts={story.heading} />
            <div className="mt-8">
              <Prose body={story.body} />
            </div>
          </div>

          <figure className="portrait">
            <img
              src={founder.photo}
              alt={founder.photoAlt}
              width="800"
              height="1000"
              loading="lazy"
              decoding="async"
              className="portrait__photo"
            />
            <figcaption className="portrait__plate">
              <span className="block font-bold leading-tight">{founder.name}</span>
              <span className="mt-0.5 block text-[0.9375rem] leading-snug text-ink-soft">{founder.role}</span>
            </figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
