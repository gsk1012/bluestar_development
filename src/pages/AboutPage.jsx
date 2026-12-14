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

/*
 * /over-ons in losse secties, elk met een eigen vorm:
 * 1. Kop: dezelfde bone band met chevron als de andere subpagina's. Het paneel
 *    ernaast beantwoordt de drie vragen uit de inleiding als een klein
 *    sterrenbeeld op de nachtlucht, zonder kaart en zonder animatie.
 * 2. Het verhaal, met de enige foto: Gurpreet in de chevron-uitsnede.
 * 3. Het citaat als manifest, het enige terracotta vlak.
 * 4. Vijf momenten achter één schakelaar "zo gaat het vaak / bij BlueStar",
 *    elk met een eigen illustratie uit code (AboutMoments.jsx).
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
              <a
                href="#verschil"
                className="text-link inline-flex items-center gap-1.5"
              >
                {page.seeDifference}
                <ArrowDown size={15} weight="bold" aria-hidden="true" />
              </a>
            </>
          }
          aside={<Upfront upfront={page.upfront} />}
        />

        <Story story={story} founder={founder} />
        <Manifest story={story} />
        <AboutMoments compare={compare} />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

/* ── 1. Voordat we beginnen ──────────────────────────────────────────────── */

/**
 * De drie vragen uit de inleiding, beantwoord als een klein sterrenbeeld op de
 * nachtlucht. De sterren liggen op een vast raster (SKY_W × SKY_H) dat de SVG
 * met de lijnen en de HTML-labels delen, zodat ze altijd op elkaar passen. De
 * lijnen lopen links van de tekst en stoppen net voor elke ster. Statisch; op
 * mobiel een rij onder elkaar, zonder lijnen.
 */
const STAR_PATH =
  "M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z";
// Moet gelijk blijven aan de verhouding in .constellation__sky::before (index.css).
const SKY_W = 440;
const SKY_H = 340;
const STARS = [
  { x: 92, y: 22 },
  { x: 20, y: 150 },
  { x: 64, y: 276 },
];
// Twee korte zijtakken naar kleine sterren, zodat het een sterrenbeeld is en
// geen tijdlijn. Ze lopen naar links, weg van de tekst.
const BRANCHES = [
  [0, { x: 26, y: 4 }],
  [2, { x: 12, y: 334 }],
];
// Zwakke achtergrondsterren, buiten de tekstvlakken.
const DUST = [
  [210, 120, 1.4],
  [428, 6, 1.2],
  [140, 112, 1.1],
  [330, 118, 1.8],
  [432, 104, 1.2],
  [270, 242, 1.6],
  [420, 246, 1.2],
  [430, 334, 1.4],
  [30, 236, 1.1],
  [380, 186, 1],
];
const GAP = 18; // zoveel eenheden blijft elke lijn van een ster af

function segment(a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  const ux = (dx / len) * GAP;
  const uy = (dy / len) * GAP;
  return { x1: a.x + ux, y1: a.y + uy, x2: b.x - ux, y2: b.y - uy };
}

function Upfront({ upfront }) {
  return (
    <div className="constellation">
      <h2 className="sky-panel__title">{upfront.title}</h2>
      <div className="constellation__sky">
        <svg
          className="constellation__lines"
          viewBox={`0 0 ${SKY_W} ${SKY_H}`}
          aria-hidden="true"
        >
          {DUST.map(([cx, cy, r]) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r={r}
              className="constellation__dust"
            />
          ))}
          {STARS.slice(1).map((star, i) => (
            <line
              key={i}
              {...segment(STARS[i], star)}
              className="constellation__line"
            />
          ))}
          {BRANCHES.map(([from, end]) => (
            <g key={from}>
              <line
                {...segment(STARS[from], end)}
                className="constellation__line constellation__line--faint"
              />
              <circle
                cx={end.x}
                cy={end.y}
                r={2.2}
                className="constellation__minor"
              />
            </g>
          ))}
        </svg>
        <dl className="constellation__stars">
          {upfront.rows.map((row, i) => (
            <div
              key={row.q}
              className="constellation__star"
              style={{
                "--x": `${(STARS[i].x / SKY_W) * 100}%`,
                "--y": `${(STARS[i].y / SKY_H) * 100}%`,
              }}
            >
              <svg
                className="constellation__icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path fill="currentColor" d={STAR_PATH} />
              </svg>
              <dt className="sr-only">{row.q}</dt>
              <dd>
                <span className="constellation__label">{row.label}</span>
                <span className="constellation__note">{row.a}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/* ── 3. Manifest: het enige terracotta vlak ──────────────────────────────── */

function Manifest({ story }) {
  return (
    <div className="manifest-shell">
      <div className="manifest">
        <div className="wrap">
          <figure className="manifest__figure">
            <blockquote className="manifest__quote">
              <p>
                {story.quote.map((part, i) =>
                  i % 2 === 1 ? (
                    <strong key={i}>{part}</strong>
                  ) : (
                    <span key={i}>{part}</span>
                  ),
                )}
              </p>
            </blockquote>
            <figcaption className="manifest__by">{story.signature}</figcaption>
          </figure>
        </div>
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
              <span className="block font-bold leading-tight">
                {founder.name}
              </span>
              <span className="mt-0.5 block text-[0.9375rem] leading-snug text-ink-soft">
                {founder.role}
              </span>
            </figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
