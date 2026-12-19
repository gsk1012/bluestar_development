import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  Check,
  Clock,
  LockSimple,
  Tag,
  X,
} from "@phosphor-icons/react";
import { getServicesPage } from "../data/sitePages";
import { getServicePage } from "../data/servicePages";
import { useLanguage } from "../i18n/LanguageContext";
import { sendIntent } from "../lib/intent";
import usePageMeta from "../lib/usePageMeta";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Heading from "../components/Heading";
import PageIntro from "../components/PageIntro";
import Contact from "../components/Contact";


/*
 * /diensten in losse secties, elk met een eigen vorm:
 * 1. Kop: de standaard bone band met chevron; ernaast staan op de nachtlucht
 *    vier grachtenpanden als lijntekening, één per dienst, met naam en prijs.
 *    Elk pand springt naar zijn rij hieronder.
 * 2. De vier diensten als rijen (voor wie, wanneer wel en niet, prijsindicatie), om en om links en rechts, elk met een eigen
 *    illustratie uit code die tekent als de rij in beeld komt.
 * 3. Keuzehulp op een bone band: kies je situatie, zie welk advies erbij hoort.
 * 4. Gesprek.
 *
 * Prijzen en links komen uit servicePages.js, de rest uit sitePages.js.
 */
export default function DienstenPage() {
  const { lang, t } = useLanguage();
  const page = getServicesPage(lang);
  usePageMeta(page.path, page.metaTitle, page.metaDescription);

  // Elke dienst met de prijs en het contactbericht van zijn eigen pagina erbij.
  const services = page.services.map((s) => {
    const sp = getServicePage(s.slug, lang);
    return { ...s, price: sp.panel.price, intent: sp.intent };
  });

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
              <a href="#keuzehulp" className="text-link inline-flex items-center gap-1.5">
                {page.chooserLink}
                <ArrowDown size={15} weight="bold" aria-hidden="true" />
              </a>
            </>
          }
          aside={<ServiceIndex index={page.index} services={services} />}
        />

        <Catalog page={page} services={services} />
        <Chooser chooser={page.chooser} services={services} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

/** Prijs als korte tekst: "vanaf €49" of "In overleg". */
function priceText(price, from) {
  return price.from ? `${from} ${price.value}` : price.value;
}

/* ── 1. Index naast de kop ───────────────────────────────────────────────── */

/*
 * Vier grachtenpanden, één per dienst, elk met een eigen gevel: trapgevel,
 * halsgevel, klokgevel en puntgevel. Raster per pand: 110 × 220, grond op 218.
 * In elk pand brandt één raam (LIT), steeds op een andere plek.
 */
const GABLES = [
  "M8 218V110h12V92h12V74h12V56h22v18h12v18h12v18h12v108",
  "M8 218V120q0-16 16-16h12V62l19-14 19 14v42h12q16 0 16 16v98",
  "M8 218V130c0-20 22-20 26-38s0-32 21-48c21 16 17 30 21 48s26 18 26 38v88",
  "M8 218V98l47-56 47 56v120",
];
const WINDOWS = [
  [30, 126], [66, 126], [30, 158], [66, 158], [30, 190], [66, 190],
];
const LIT = [1, 2, 5, 0];

// Lange samenstellingen mogen alleen op de naad afbreken (Web-applicatie,
// Klant-portaal), en alleen als het pand te smal is.
const softBreak = (title) =>
  title.replace("Webapplicatie", "Web\u00ADapplicatie").replace("Klantportaal", "Klant\u00ADportaal");

function ServiceIndex({ index, services }) {
  return (
    <div className="canal">
      <h2 className="sr-only">{index.title}</h2>
      <ul className="canal__row">
        {services.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className="canal__house">
              <svg className="canal__art" viewBox="0 0 110 220" aria-hidden="true">
                <path className="canal__gable" d={GABLES[i]} />
                <rect className="canal__attic" x="49" y="80" width="12" height="14" rx="1" />
                {WINDOWS.map(([x, y], w) => (
                  <rect
                    key={w}
                    className={w === LIT[i] ? "canal__window is-lit" : "canal__window"}
                    x={x}
                    y={y}
                    width="14"
                    height="20"
                    rx="1"
                  />
                ))}
                <line className="canal__ground" x1="0" y1="218" x2="110" y2="218" />
              </svg>
              <span className="canal__name">{softBreak(s.title)}</span>
              <span className="canal__price">{priceText(s.price, index.from)}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── 2. De vier diensten ─────────────────────────────────────────────────── */

/** Zet `is-in` zodra het element voor het eerst in beeld is (voor de illustraties). */
function useInView(threshold = 0.3) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function Catalog({ page, services }) {
  const c = page.catalog;
  return (
    <section className="section" aria-labelledby="catalog-title">
      <div className="wrap">
        <div className="max-w-[54rem]">
          <Heading id="catalog-title" parts={c.heading} />
          <p className="lead mt-4">{c.lead}</p>
        </div>
        <p className="mt-6 max-w-[54rem] text-[1.0625rem]">
          {c.pricing.text}{" "}
          <Link to={c.pricing.href} className="text-link">
            {c.pricing.link}
          </Link>
        </p>
        <div className="mt-[clamp(3rem,6vw,5rem)] flex flex-col gap-[clamp(4rem,8vw,7rem)]">
          {services.map((s, i) => (
            <ServiceRow key={s.id} service={s} flip={i % 2 === 1} c={c} visuals={page.visuals[s.id]} from={page.index.from} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceRow({ service: s, flip, c, visuals, from }) {
  const [ref, inView] = useInView();
  const Art = ART[s.id];

  return (
    <article id={s.id} ref={ref} className={`svc-row${inView ? " is-in" : ""}`} aria-labelledby={`${s.id}-title`}>
      <div className={`svc-art-frame ${flip ? "lg:order-2" : ""}`} aria-hidden="true">
        <Art v={visuals} />
      </div>

      <div>
        <h3 id={`${s.id}-title`} className="text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] font-normal leading-[1.1] tracking-[-0.02em]">
          <Link to={`/${s.slug}`} className="accent transition-colors duration-150 hover:text-brand-deep">
            {s.title}
          </Link>
        </h3>
        <p className="lead mt-4">{s.tagline}</p>
        <p className="mt-4 font-semibold">{s.fit.who}</p>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <FitList title={c.fitYes} items={s.fit.yes} Icon={Check} yes />
          <FitList title={c.fitNo} items={s.fit.no} Icon={X} />
        </div>

        <p className="svc-meta mt-5">
          <span className="sr-only">{c.priceLabel}: </span>
          {s.price.from && `${from} `}
          {s.price.value}
          <span aria-hidden="true"> · </span>
          <span className="sr-only">{c.termLabel}: </span>
          {s.term}
        </p>

        {s.note && (
          <p className="mt-4 text-[0.9375rem] text-ink-soft">
            {s.note.text}{" "}
            <Link to={s.note.href} className="text-link">
              {s.note.link}
            </Link>
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link to={`/${s.slug}`} className="btn btn-primary">
            {c.more} {s.title.toLowerCase()}
            <ArrowRight size={16} weight="bold" aria-hidden="true" />
          </Link>
          <a href="#contact" onClick={() => sendIntent(s.intent)} className="text-link">
            {c.discuss}
          </a>
        </div>

        {s.local && (
          <p className="mt-6 text-[0.9375rem] text-ink-soft">
            {s.local.label}{" "}
            {s.local.links.map((link, i) => (
              <span key={link.href}>
                {i > 0 && ", "}
                <Link to={link.href} className="text-link">
                  {link.label}
                </Link>
              </span>
            ))}
          </p>
        )}
      </div>
    </article>
  );
}

/** Korte lijst "past wel" of "past minder" bij een dienst. */
function FitList({ title, items, Icon, yes }) {
  return (
    <div>
      <h4 className="text-[0.9375rem] font-semibold text-ink-soft">{title}</h4>
      <ul className="mt-2 space-y-2 text-[0.9375rem]">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <Icon
              size={15}
              weight="bold"
              aria-hidden="true"
              className={`mt-1 shrink-0 ${yes ? "text-brand" : "text-ink-soft"}`}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Illustraties uit code ───────────────────────────────────────────────── */

function ArtWebsite({ v }) {
  return (
    <div className="art-browser">
      <div className="art-browser__bar">
        <span />
        <span />
        <span />
        <em>{v.url}</em>
      </div>
      <div className="art-site">
        <div className="art-site__nav">
          <b />
          <i />
          <i />
          <i />
        </div>
        <div className="art-site__hero">
          <div className="art-site__copy">
            <i className="art-line art-line--l" />
            <i className="art-line art-line--m" />
            <i className="art-line art-line--s art-line--soft" />
            <span className="art-site__cta">{v.cta}</span>
          </div>
          <span className="art-site__chevron" />
        </div>
        <div className="art-site__cards">
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className="art-score">
        <svg viewBox="0 0 44 44">
          <circle cx="22" cy="22" r="19" className="art-score__track" />
          <circle cx="22" cy="22" r="19" className="art-score__ring" pathLength="100" />
        </svg>
        <span className="art-score__num tabular">90+</span>
        <span className="art-score__cap">{v.score}</span>
      </div>
    </div>
  );
}

function ArtWebapp({ v }) {
  const bars = [46, 72, 58, 88, 64, 94, 78];
  return (
    <div className="art-browser art-app">
      <div className="art-app__side">
        <b />
        <i className="is-on" />
        <i />
        <i />
        <i />
      </div>
      <div className="art-app__main">
        <p className="art-app__title">{v.title}</p>
        <div className="art-app__stats">
          {v.stats.map((label, i) => (
            <div key={label} className="art-app__stat">
              <span>{label}</span>
              <strong className="tabular">{[12, 5, 38][i]}</strong>
            </div>
          ))}
        </div>
        <div className="art-app__chart">
          {bars.map((h, i) => (
            <i key={i} style={{ "--h": `${h}%`, "--i": i }} />
          ))}
        </div>
        <div className="art-app__rows">
          {[0, 1, 2].map((i) => (
            <div key={i} className="art-app__row">
              <i className="art-line art-line--m" />
              <span className={`art-pill ${i === 0 ? "art-pill--done" : ""}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ArtPortal({ v }) {
  return (
    <div className="art-browser art-portal">
      <div className="art-portal__head">
        <span className="art-portal__avatar" />
        <div>
          <p className="art-portal__hello">{v.hello}</p>
          <i className="art-line art-line--s art-line--soft" />
        </div>
        <span className="art-portal__lock">
          <LockSimple size={14} weight="bold" />
        </span>
      </div>
      <ul className="art-portal__docs">
        {v.docs.map((doc, i) => (
          <li key={doc} style={{ "--i": i }}>
            <span className="art-portal__file" />
            <span className="art-portal__name">{doc}</span>
            <span className={`art-portal__status ${i === 2 ? "is-busy" : ""}`}>
              {i < 2 && <Check size={11} weight="bold" />}
              {v.status[i]}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ArtMaintenance({ v }) {
  return (
    <div className="art-browser art-care">
      <p className="art-care__title">{v.title}</p>
      <ul className="art-care__rows">
        {v.rows.map((row, i) => (
          <li key={row} style={{ "--i": i }}>
            <span className="art-care__check">
              <Check size={12} weight="bold" />
            </span>
            <span className="art-care__label">{row}</span>
            <span className="art-care__value">{v.values[i]}</span>
          </li>
        ))}
      </ul>
      <svg className="art-care__pulse" viewBox="0 0 240 40" preserveAspectRatio="none">
        <path d="M0 22 H70 L80 22 L88 8 L98 34 L106 16 L112 22 H240" pathLength="100" />
      </svg>
    </div>
  );
}

const ART = { website: ArtWebsite, webapplicatie: ArtWebapp, klantportaal: ArtPortal, onderhoud: ArtMaintenance };

/* ── 3. Keuzehulp ────────────────────────────────────────────────────────── */

/**
 * Situaties als radioknoppen (één keuze), het advies ernaast. Een gewone
 * radiogroep: pijltjes wisselen, en schermlezers lezen het advies voor
 * doordat het paneel aria-live is.
 */
function Chooser({ chooser, services }) {
  const { t } = useLanguage();
  const [picked, setPicked] = useState(0);
  const option = chooser.options[picked];
  const service = services.find((s) => s.id === option.service);

  return (
    <div id="keuzehulp" className="band">
      <div className="band__lanes" aria-hidden="true">
        <span className="band__lane band__lane--two" />
      </div>
      <section className="section relative" aria-labelledby="chooser-title">
        <div className="wrap">
          <div className="max-w-[54rem]">
            <Heading id="chooser-title" parts={chooser.heading} />
            <p className="lead mt-4">{chooser.lead}</p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[5fr_6fr] lg:gap-10">
            <fieldset className="chooser__options">
              <legend className="mb-4 text-[0.9375rem] font-semibold text-ink-soft">{chooser.groupLabel}</legend>
              {chooser.options.map((o, i) => (
                <label key={o.service} className="chooser__option">
                  <input
                    type="radio"
                    name="situatie"
                    value={o.service}
                    checked={picked === i}
                    onChange={() => setPicked(i)}
                    className="sr-only"
                  />
                  <span className="chooser__dot" aria-hidden="true" />
                  <span>{o.situation}</span>
                </label>
              ))}
            </fieldset>

            <div className="chooser__result" aria-live="polite">
              <div key={option.service} className="chooser__body">
                <p className="text-[0.9375rem] font-semibold text-on-dark-soft">{chooser.resultLabel}</p>
                <p className="mt-4 text-[clamp(1.5rem,1.2rem+1vw,2rem)] font-bold leading-tight tracking-[-0.015em]">
                  {service.title}
                </p>
                <p className="mt-5 text-[1.0625rem] leading-relaxed text-white/90">{option.why}</p>
                <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem] text-on-dark-soft">
                  <span className="inline-flex items-center gap-2">
                    <Tag size={16} aria-hidden="true" />
                    {priceText(service.price, t.pricing.from)}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Clock size={16} aria-hidden="true" />
                    {service.term}
                  </span>
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                  <a href="#contact" onClick={() => sendIntent(service.intent)} className="btn btn-light">
                    {t.nav.cta}
                  </a>
                  <a href={`#${service.id}`} className="chooser__link">
                    {chooser.view}
                    <ArrowRight size={15} weight="bold" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
