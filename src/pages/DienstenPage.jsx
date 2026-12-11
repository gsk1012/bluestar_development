import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  Browser,
  Check,
  Clock,
  Code,
  CloudCheck,
  Devices,
  Handshake,
  Key,
  Lightning,
  LockSimple,
  Tag,
  UserCircle,
  Wrench,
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
import Process from "../components/Process";
import Contact from "../components/Contact";

const ICONS = { website: Browser, webapplicatie: Code, klantportaal: UserCircle, onderhoud: Wrench };
const ALWAYS_ICONS = [Tag, Handshake, CloudCheck, Key, Devices, Lightning];

/*
 * /diensten in losse secties, elk met een eigen vorm:
 * 1. Kop: de standaard bone band met chevron; het paneel ernaast is een index
 *    van de vier diensten met prijs, die naar de rijen hieronder springt.
 * 2. De vier diensten als rijen, om en om links en rechts, elk met een eigen
 *    illustratie uit code die tekent als de rij in beeld komt.
 * 3. Keuzehulp op een bone band: kies je situatie, zie welk advies erbij hoort.
 * 4. Wat bij elke dienst hoort, als bon uit een terracotta printer.
 * 5. Werkwijze en gesprek.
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
        <Always always={page.always} />
        <Process numbered={false} />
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

function ServiceIndex({ index, services }) {
  return (
    <aside className="rounded-card bg-ground p-[clamp(1.5rem,3vw,2.25rem)] shadow-lift">
      <h2 className="text-xl font-bold tracking-[-0.012em]">{index.title}</h2>
      <ul className="register mt-4">
        {services.map((s) => {
          const Icon = ICONS[s.id];
          return (
            <li key={s.id}>
              <a href={`#${s.id}`} className="svc-index__row group">
                <Icon size={20} aria-hidden="true" className="shrink-0 text-brand" />
                <span className="font-semibold transition-colors duration-150 group-hover:text-brand">{s.title}</span>
                <span className="ml-auto whitespace-nowrap text-sm text-ink-soft">{priceText(s.price, index.from)}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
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
  const Icon = ICONS[s.id];
  const Art = ART[s.id];

  return (
    <article id={s.id} ref={ref} className={`svc-row${inView ? " is-in" : ""}`} aria-labelledby={`${s.id}-title`}>
      <div className={`svc-art-frame ${flip ? "lg:order-2" : ""}`} aria-hidden="true">
        <Art v={visuals} />
      </div>

      <div>
        <span className="flex h-11 w-11 items-center justify-center rounded-inner bg-brand text-white">
          <Icon size={22} aria-hidden="true" />
        </span>
        <h3 id={`${s.id}-title`} className="mt-4 text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] font-normal leading-[1.1] tracking-[-0.02em]">
          <Link to={`/${s.slug}`} className="accent transition-colors duration-150 hover:text-brand-deep">
            {s.title}
          </Link>
        </h3>
        <p className="lead mt-4">{s.tagline}</p>

        <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {s.points.map((p) => (
            <li key={p} className="flex items-start gap-2.5 text-[0.9375rem]">
              <Check size={16} weight="bold" aria-hidden="true" className="mt-1 shrink-0 text-brand" />
              {p}
            </li>
          ))}
        </ul>

        <dl className="svc-facts mt-8">
          <div>
            <dt>{c.priceLabel}</dt>
            <dd>
              {s.price.from && <span className="font-normal text-ink-soft">{from} </span>}
              {s.price.value}
              <span className="block text-sm font-normal text-ink-soft">{s.price.unit}</span>
            </dd>
          </div>
          <div>
            <dt>{c.termLabel}</dt>
            <dd className="flex items-start gap-2">
              <Clock size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
              {s.term}
            </dd>
          </div>
        </dl>

        {s.note && (
          <p className="mt-5 text-[0.9375rem] text-ink-soft">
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
      </div>
    </article>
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
        <span className="art-score__num tabular">100</span>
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
  const Icon = ICONS[service.id];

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
                <p className="mt-4 flex items-center gap-3 text-[clamp(1.5rem,1.2rem+1vw,2rem)] font-bold leading-tight tracking-[-0.015em]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-inner bg-white text-brand">
                    <Icon size={22} aria-hidden="true" />
                  </span>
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

/* ── 4. Bij elke dienst: de bon ──────────────────────────────────────────── */

/**
 * Wat bij elke dienst hoort, als bon die uit een terracotta printer komt:
 * elke post "inbegrepen", onderaan een meerprijs van nul. De bon schuift
 * één keer naar buiten als hij in beeld komt; zonder animatie staat hij er direct.
 */
function Always({ always }) {
  const [ref, inView] = useInView(0.15);
  const r = always.receipt;

  return (
    <section className="section" aria-labelledby="always-title">
      <div className="wrap grid items-start gap-[clamp(3rem,6vw,6rem)] lg:grid-cols-[5fr_6fr]">
        <div className="max-w-[34rem]">
          <Heading id="always-title" parts={always.heading} />
          <p className="lead mt-4">{always.lead}</p>
          {always.body.map((text) => (
            <p key={text} className="mt-5 text-ink-soft">
              {text}
            </p>
          ))}
          <Link to={always.link.href} className="text-link mt-8 inline-flex items-center gap-1.5">
            {always.link.label}
            <ArrowRight size={15} weight="bold" aria-hidden="true" />
          </Link>
        </div>

        <div ref={ref} className={`receipt${inView ? " is-in" : ""}`}>
          <div className="receipt__slot" aria-hidden="true" />
          <div className="receipt__feed">
            <div className="receipt__paper">
              <p className="receipt__head">
                <span>{r.title}</span>
                <span className="tabular">
                  {always.items.length} {r.lines}
                </span>
              </p>
              <ul>
                {always.items.map((item, i) => {
                  const Icon = ALWAYS_ICONS[i];
                  return (
                    <li key={item.title} className="receipt__row" style={{ "--i": i }}>
                      <Icon size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
                      <div>
                        <h3 className="text-[1.0625rem]">{item.title}</h3>
                        <p className="mt-1 text-[0.9375rem] leading-snug text-ink-soft">{item.text}</p>
                      </div>
                      <span className="receipt__incl">{r.included}</span>
                    </li>
                  );
                })}
              </ul>
              <p className="receipt__total">
                <span>{r.total}</span>
                <strong>{r.amount}</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
