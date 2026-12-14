import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, Check } from "@phosphor-icons/react";
import { getCases, getPortfolioPage } from "../data/sitePages";
import { useLanguage } from "../i18n/LanguageContext";
import usePageMeta from "../lib/usePageMeta";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageIntro from "../components/PageIntro";
import Laptop from "../components/Laptop";
import Contact from "../components/Contact";

/**
 * Een potlood dat een lijn met één lus trekt, die begint bij een browservenster:
 * altijd een eigen ontwerp. Dunne witte lijnen zoals de lamp op /blog en de
 * grachtenpanden op /diensten; de knop in het venster in perzik. Het potlood is getekend
 * langs de x-as met de punt in (0, 0) en daarna op zijn plek gedraaid.
 * Puur decoratief; alleen vanaf lg.
 */
function PencilWindow() {
  return (
    <div className="pencil" aria-hidden="true">
      <svg viewBox="0 0 380 260" className="pencil__svg">
        {/* De getekende lijn, van het venster naar de punt van het potlood */}
        <path
          className="pencil__stroke"
          d="M82 90c40 30-14 76 52 88 66 12 62-70 22-62-40 8 10 100 100 86"
        />

        {/* Het browservenster: balk, twee tekstregels en een knop */}
        <g className="pencil__line">
          <rect x="30" y="24" width="104" height="66" rx="6" />
          <path d="M30 39h104" />
          <path d="M38 31.5h.01M45 31.5h.01M52 31.5h.01" />
          <path d="M42 52h60M42 62h42" className="pencil__faint" />
          <rect x="42" y="71" width="30" height="10" rx="5" className="pencil__button" />
        </g>

        {/* Het potlood */}
        <g transform="translate(256 202) rotate(-40)" className="pencil__line">
          <path d="M22 -10L0 0l22 10" />
          <path d="M7 -3.2L0 0l7 3.2z" className="pencil__lead" />
          <rect x="22" y="-10" width="88" height="20" rx="1" />
          <path d="M22 -3.4h88M22 3.4h88" className="pencil__faint" />
          <rect x="110" y="-10" width="14" height="20" />
          <path d="M114.5 -10v20M119.5 -10v20" className="pencil__faint" />
          <path d="M124 -10h10a8 8 0 0 1 8 8v4a8 8 0 0 1-8 8h-10" />
        </g>
      </svg>
    </div>
  );
}

/** /portfolio: elk project als rij met de site in een MacBook, om en om links en rechts. */
export default function PortfolioPage() {
  const { lang, t } = useLanguage();
  const page = getPortfolioPage(lang);
  const cases = getCases(lang);
  usePageMeta(page.path, page.metaTitle, page.metaDescription);

  return (
    <>
      <Navbar />
      <main>
        <PageIntro
          current={page.breadcrumb}
          heading={page.heading}
          lead={page.lead}
          chevron
          aside={<PencilWindow />}
          actions={
            <>
              <a href="#contact" className="btn btn-primary btn-large">
                {t.nav.cta}
              </a>
              <a href="#projecten" className="text-link inline-flex items-center gap-1.5">
                {page.seeWork}
                <ArrowDown size={15} weight="bold" aria-hidden="true" />
              </a>
            </>
          }
        />

        <section id="projecten" className="section">
          <div className="wrap flex flex-col gap-[clamp(4rem,8vw,7rem)]">
            {cases.map((c, i) => (
              <article key={c.slug} className="grid items-center gap-[clamp(2.5rem,5vw,5rem)] lg:grid-cols-2">
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <Laptop src={c.project.image} fullSrc={c.project.scrollImage} alt={`${t.portfolio.screenshotAlt} ${c.breadcrumb}`} />
                </div>
                <div>
                  <p className="text-[0.9375rem] font-semibold text-accent-text">{c.kind}</p>
                  <h2 className="mt-3">
                    <Link to={`/portfolio/${c.slug}`} className="transition-colors duration-150 hover:text-brand">
                      <span className="accent">{c.breadcrumb}</span>
                    </Link>
                  </h2>
                  <p className="lead mt-4">{c.lead}</p>
                  {/* Het doel van het project: eigen tekst per case, ook voor Google. */}
                  <p className="mt-4 text-ink-soft">{c.sections[0].body}</p>
                  <ul className="register mt-7">
                    {c.project.highlights.map((h, j) => (
                      <li key={h} className="flex items-center gap-3 py-3">
                        <Check size={16} weight="bold" aria-hidden="true" className="shrink-0 text-brand" />
                        {t.portfolio.projects[i]?.highlights[j] ?? h}
                      </li>
                    ))}
                  </ul>
                  <Link to={`/portfolio/${c.slug}`} className="btn btn-primary mt-8">
                    {page.viewCase}
                    <ArrowRight size={16} weight="bold" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
