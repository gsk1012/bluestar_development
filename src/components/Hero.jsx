import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "motion/react";
import { useLanguage } from "../i18n/LanguageContext";
import HeroWordRotator from "./HeroWordRotator";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SKY_SRCSET = [960, 1600, 2560, 3200]
  .map((w) => `/hero/sky-${w}.webp ${w}w`)
  .join(", ");
const set = (name, widths) =>
  widths.map((w) => `/hero/${name}-${w}.webp ${w}w`).join(", ");
const CLOUD_SIZES = "(max-width: 640px) 96vw, min(42vw, 42rem)";

/**
 * Het eerste scherm: boven de wolken, bij de sterren. Een diepblauwe
 * sterrenhemel met losse wolkenlagen ervoor, als een foto in lagen.
 *
 * De opening (GSAP-tijdlijn, één keer): de wolken liggen eerst dicht voor de
 * lucht en drijven naar links en rechts uit elkaar terwijl de lucht uitzoomt;
 * daarna komt de tekst op en verschijnt de ster. Daarna staat alles stil:
 * de wolken bewegen alleen als de bezoeker scrolt (ze schuiven verder open en
 * de wolkenbank zakt). Bij verminderde beweging staat alles meteen in de
 * eindstand.
 *
 * Zonder script staat alles gewoon in de eindstand. Het inline script in
 * index.html zet `hero-intro` op <html> zodat de voorgerenderde eindstand niet
 * eerst even zichtbaar is; na 4 s haalt het die klasse hoe dan ook weg.
 */
export default function Hero() {
  const reduce = useReducedMotion();
  const { t } = useLanguage();
  const h = t.hero;

  const root = useRef(null);

  useGSAP(
    () => {
      const done = () =>
        document.documentElement.classList.remove("hero-intro");
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Kwam de bundle pas na het vangnet uit index.html binnen, dan staat de
        // eindstand al in beeld: de opening dan overslaan in plaats van alles
        // weer te verbergen en opnieuw te tonen.
        if (window.__heroIntroExpired) done();
        else
          gsap
            .timeline({ defaults: { ease: "power3.out" }, onStart: done })
            .fromTo(
              ".home-hero__sky",
              { scale: 1.14 },
              { scale: 1, duration: 3.2, ease: "power2.out" },
              0,
            )
            .fromTo(
              ".home-hero__cloud--left",
              { xPercent: 38, scale: 1.25, autoAlpha: 0.95 },
              { xPercent: 0, scale: 1, autoAlpha: 1, duration: 2.8 },
              0,
            )
            .fromTo(
              ".home-hero__cloud--right",
              { xPercent: -38, scale: 1.25, autoAlpha: 0.95 },
              { xPercent: 0, scale: 1, autoAlpha: 1, duration: 2.8 },
              0,
            )
            .fromTo(
              ".home-hero__bank",
              { yPercent: 18 },
              { yPercent: 0, duration: 2.6 },
              0.2,
            )
            .fromTo(
              ".home-hero__content > *",
              { y: 28, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 1, stagger: 0.12 },
              1.1,
            )
            .fromTo(
              ".home-hero__star",
              { scale: 0.3, rotation: -90, autoAlpha: 0 },
              {
                scale: 1,
                rotation: 0,
                autoAlpha: 1,
                duration: 0.9,
                ease: "back.out(2)",
              },
              1.9,
            );

        // Bij scrollen: de wolken schuiven verder open, de bank zakt, de lucht blijft staan.
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          })
          .to(
            ".home-hero__clouds-scroll--left",
            { xPercent: -30, yPercent: 10 },
            0,
          )
          .to(
            ".home-hero__clouds-scroll--right",
            { xPercent: 30, yPercent: 10 },
            0,
          )
          .to(".home-hero__bank-scroll", { yPercent: 25 }, 0)
          .to(".home-hero__content", { yPercent: -12, autoAlpha: 0.2 }, 0);
      });

      mm.add("(prefers-reduced-motion: reduce)", done);
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="home"
      className="home-hero"
      aria-labelledby="hero-title"
    >
      <div className="home-hero__layers" aria-hidden="true">
        <img
          className="home-hero__sky"
          src="/hero/sky-1600.webp"
          srcSet={SKY_SRCSET}
          sizes="100vw"
          width="3200"
          height="2133"
          alt=""
          fetchPriority="high"
          decoding="async"
        />
        <div className="home-hero__bank-scroll">
          <img
            className="home-hero__bank"
            src="/hero/clouds-bank-1800.webp"
            srcSet={set("clouds-bank", [900, 1800])}
            sizes="112vw"
            width="1800"
            height="260"
            alt=""
            fetchPriority="low"
            decoding="async"
          />
        </div>
        <div className="home-hero__clouds-scroll home-hero__clouds-scroll--left">
          <img
            className="home-hero__cloud home-hero__cloud--left"
            src="/hero/clouds-left-1200.webp"
            srcSet={set("clouds-left", [600, 1200])}
            sizes={CLOUD_SIZES}
            width="1200"
            height="574"
            alt=""
            fetchPriority="low"
            decoding="async"
          />
        </div>
        <div className="home-hero__clouds-scroll home-hero__clouds-scroll--right">
          <img
            className="home-hero__cloud home-hero__cloud--right"
            src="/hero/clouds-right-1200.webp"
            srcSet={set("clouds-right", [600, 1200])}
            sizes={CLOUD_SIZES}
            width="1200"
            height="481"
            alt=""
            fetchPriority="low"
            decoding="async"
          />
        </div>
      </div>

      <div className="home-hero__content wrap">
        <h1 id="hero-title" className="home-hero__title">
          <span className="block">
            {h.line1} {h.line2}
          </span>
          {/* De clip houdt het wisselende woord binnen zijn eigen regel. */}
          <span className="-mb-[0.08em] block overflow-hidden pb-[0.08em]">
            {h.line3prefix}
            <HeroWordRotator words={h.line3words} reduce={reduce} />
          </span>
        </h1>

        <p className="home-hero__lead">{h.lead}</p>

        <div className="home-hero__actions">
          <a
            href="#contact"
            className="btn btn-light sm:min-h-[3.625rem] sm:px-[1.875rem]"
          >
            {h.cta}
          </a>
          <a
            href="#portfolio"
            className="btn home-hero__secondary max-sm:px-5 sm:min-h-[3.625rem] sm:px-[1.875rem]"
          >
            {h.secondary}
          </a>
        </div>
      </div>

      <svg className="home-hero__star" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z"
        />
      </svg>
    </section>
  );
}
