import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { getCases, getPortfolioPage } from "../data/sitePages";
import { useLanguage } from "../i18n/LanguageContext";
import usePageMeta from "../lib/usePageMeta";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageIntro from "../components/PageIntro";
import { fullShotSrcSet, FULL_SHOT_SIZES } from "../lib/fullShot";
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

function ProjectPreview({ item, alt }) {
  const { scrollImage, image } = item.project;
  const preview = useRef(null);

  useEffect(() => {
    const el = preview.current;
    if (!scrollImage || !el || typeof IntersectionObserver === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = window.matchMedia("(hover: hover)");
    let frame;
    let visible = false;
    let direction = 1;
    let position = el.scrollTop;
    let previous = 0;
    let resumeAt = 0;

    function tick(now) {
      const elapsed = Math.min(now - previous, 50);
      previous = now;
      const limit = el.scrollHeight - el.clientHeight;
      if (limit > 0 && now >= resumeAt) {
        position = Math.max(0, Math.min(limit, position + direction * limit * elapsed / 45000));
        el.scrollTop = position;
        if (position === limit || position === 0) {
          direction = -direction;
          resumeAt = now + 1800;
        }
      }
      frame = requestAnimationFrame(tick);
    }

    function update() {
      cancelAnimationFrame(frame);
      if (!visible || reduced.matches || el.matches(":focus-visible") ||
          (mouse.matches && el.matches(":hover"))) return;
      previous = performance.now();
      resumeAt = previous + 1500;
      frame = requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.25;
      update();
    }, { threshold: 0.25 });
    observer.observe(el);
    const events = ["mouseenter", "mouseleave", "focus", "blur"];
    events.forEach(event => el.addEventListener(event, update));
    reduced.addEventListener("change", update);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      events.forEach(event => el.removeEventListener(event, update));
      reduced.removeEventListener("change", update);
    };
  }, [scrollImage]);

  return (
    <div ref={preview} className="work-preview" role="region" aria-label={item.breadcrumb} tabIndex={scrollImage ? 0 : undefined}>
      <img
        src={scrollImage || image}
        srcSet={fullShotSrcSet(scrollImage)}
        sizes={scrollImage ? FULL_SHOT_SIZES : undefined}
        alt={`${alt} ${item.breadcrumb}`}
        decoding="async"
      />
    </div>
  );
}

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
            {cases.map((item) => {
              const review = t.testimonials.items.find((entry) => entry.project === item.slug);
              const path = `/portfolio/${item.slug}`;
              return (
                <article key={item.slug} className="work-project" aria-labelledby={item.slug}>
                  <div className="work-project__title">
                    <p className="mb-3 font-semibold text-ink-soft">{item.kind}</p>
                    <h2 id={item.slug}>
                      <Link to={path} className="accent hover:text-brand-deep">{item.breadcrumb}</Link>
                    </h2>
                  </div>
                  <ProjectPreview item={item} alt={t.portfolio.screenshotAlt} />
                  <div className="work-project__copy">
                    <p className="lead">{item.summary ?? item.lead}</p>
                    {review && (
                      <figure className="my-7 border-y border-line py-6">
                        <blockquote className="text-lg leading-relaxed">“{review.quote}”</blockquote>
                        <figcaption className="mt-3 text-sm text-ink-soft">
                          <strong className="text-ink">{review.name}</strong> · {review.role}
                        </figcaption>
                      </figure>
                    )}
                    <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
                      <Link to={path} className="btn btn-primary">
                        {page.viewCase}
                        <ArrowRight size={16} weight="bold" aria-hidden="true" />
                      </Link>
                      <a href={item.project.url} target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center gap-1">
                        {t.servicePage.caseVisit}
                        <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
