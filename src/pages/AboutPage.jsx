import StudioDesk from "../components/StudioDesk";
import { ArrowDown } from "@phosphor-icons/react";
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
              <a
                href="#verschil"
                className="text-link inline-flex items-center gap-1.5"
              >
                {page.seeDifference}
                <ArrowDown size={15} weight="bold" aria-hidden="true" />
              </a>
            </>
          }
          aside={<Agreement upfront={page.upfront} />}
        />

        <Story story={story} founder={founder} />
        <Manifest story={story} />
        <AboutMoments compare={compare} />
        <div className="band"><Process /></div>
        <Contact above="bone" />
      </main>
      <Footer />
    </>
  );
}

/* ── 1. Hero-tekening ───────────────────────────────────────────────────── */

/**
 * Een getekend afsprakenblad naast de kop: wat je vooraf weet (prijs, planning,
 * aanspreekpunt), ondertekend, met de pen er schuin overheen. Lijnstijl als de
 * lamp (Blog) en het potlood (Werk). Alleen vanaf lg.
 */
function Agreement({ upfront }) {
  return (
    <div className="deal">
      <div className="deal__sheet">
        <p className="deal__title">{upfront.title}</p>
        <dl className="deal__rows">
          {upfront.rows.map((r) => (
            <div key={r.label} className="deal__row">
              <dt>{r.q}</dt>
              <dd>{r.label}</dd>
            </div>
          ))}
        </dl>
        <div className="deal__sign" aria-hidden="true">
          <svg viewBox="0 0 160 44" className="deal__scribble">
            <path d="M6 30c10-22 18-24 16-8-2 14-10 14-6 2 4-10 12-12 14-2 1 6 6 6 10-2 3-6 6-6 6 2s5 6 10-4c4-8 8-6 8 2 0 6 6 4 10-4s10-6 12 2c2 6 10 4 18-2 6-5 14-6 24-4" />
          </svg>
          <span>Gurpreet Singh</span>
        </div>
      </div>
      <svg viewBox="0 0 200 60" className="deal__pen" aria-hidden="true">
        <g transform="translate(14 40) rotate(-22)">
          <path d="M0 0l16 -6v12z" className="deal__line" />
          <path d="M0 0l6 -2.2v4.4z" className="deal__nib" />
          <rect x="16" y="-7" width="120" height="14" rx="7" className="deal__line" />
          <path d="M40 -7v14" className="deal__faint" />
          <path d="M96 -7h30v-5h-30z" className="deal__line" />
        </g>
      </svg>
    </div>
  );
}

function Story({ story, founder }) {
  return (
    <section className="section" id="gurpreet-singh" aria-labelledby="story-title">
      <div className="wrap about-story">
        <div>
          <Heading id="story-title" parts={story.heading} />
          <div className="mt-6"><Prose body={story.body} /></div>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {story.facts.map(({ label, value }) => (
              <div key={label} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3">
                <dt className="text-ink-soft">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="about-photo">
          <img src={founder.photo} alt={founder.photoAlt} width="800" height="1000" loading="lazy" decoding="async" />
          <figcaption>{founder.name}<span>{founder.role}</span></figcaption>
        </figure>
      </div>
    </section>
  );
}

function Manifest({ story }) {
  return (
    <section className="ed-case about-quote">
      <div className="wrap">
        <figure>
          <blockquote>
            <p>“{story.quote.map((part, i) => i % 2 ? <strong key={i}>{part}</strong> : part)}”</p>
          </blockquote>
          <figcaption>{story.signature}</figcaption>
        </figure>
        <StudioDesk />
      </div>
    </section>
  );
}
