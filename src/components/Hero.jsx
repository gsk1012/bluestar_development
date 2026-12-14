import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "../i18n/LanguageContext";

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
 * Eén ster valt op: rechtsboven staat een ster die helderder is dan de rest,
 * blauwwit (de blue star uit de naam). De ster is decoratief (aria-hidden).
 *
 * De opening (GSAP-tijdlijn, één keer): het logo vliegt van het midden naar de
 * navbar, de wolken liggen eerst dicht voor de lucht en drijven uit elkaar
 * terwijl de lucht uitzoomt; daarna komt de tekst op en gloeit de ster aan.
 * Daarna staat alles stil: de wolken bewegen alleen als de bezoeker scrolt (ze
 * schuiven verder open en de wolkenbank zakt), en dan vervagt de tekst; de ster zelf blijft, net als de lucht. Bij verminderde beweging
 * staat alles meteen in de eindstand.
 *
 * Zonder script staat alles gewoon in de eindstand. Het inline script in
 * index.html zet `hero-intro` op <html> zodat de voorgerenderde eindstand niet
 * eerst even zichtbaar is; na 6 s haalt het die klasse hoe dan ook weg.
 */
export default function Hero() {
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
        // Alleen openen als je bovenaan de hero staat: niet bij een anker
        // (/#faq) of als de browser de pagina al naar beneden heeft gescrold.
        const offTop = window.scrollY > 40 || location.hash.length > 1;
        let cleanup;
        if (window.__heroIntroExpired || offTop) done();
        else {
          // Het logo uit de navbar begint groot in het midden van het scherm
          // en glijdt dan naar zijn plek; de rest van de balk komt daarna op.
          const brand = document.querySelector(".site-header .brand");
          const barRest = document.querySelectorAll(".site-nav__bar > :not(.brand)");
          const r = brand?.getBoundingClientRect();
          const big = window.innerWidth < 640 ? 1.7 : 2.4;
          const tl = gsap.timeline({ defaults: { ease: "power3.out" }, onStart: done });

          if (brand && r) {
            tl.fromTo(
              brand,
              {
                x: window.innerWidth / 2 - (r.left + r.width / 2),
                y: window.innerHeight * 0.44 - (r.top + r.height / 2),
                scale: big * 0.85,
                autoAlpha: 0,
                transformOrigin: "50% 50%",
              },
              { scale: big, autoAlpha: 1, duration: 0.6, ease: "power2.out" },
              0,
            )
              .to(brand, { x: 0, y: 0, scale: 1, duration: 1.1, ease: "power3.inOut" }, 0.85)
              .set(brand, { clearProps: "transform,opacity,visibility" })
              .fromTo(
                barRest,
                { y: -8, autoAlpha: 0 },
                { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.08, clearProps: "transform,opacity,visibility" },
                1.75,
              );
          }

          // De wolken gaan open terwijl het logo naar boven vliegt.
          const o = brand ? 0.7 : 0;
          tl
            .fromTo(
              ".home-hero__sky",
              { scale: 1.14 },
              { scale: 1, duration: 3.2, ease: "power2.out" },
              o,
            )
            .fromTo(
              ".home-hero__cloud--left",
              { xPercent: 38, scale: 1.25, autoAlpha: 0.95 },
              { xPercent: 0, scale: 1, autoAlpha: 1, duration: 2.8 },
              o,
            )
            .fromTo(
              ".home-hero__cloud--right",
              { xPercent: -38, scale: 1.25, autoAlpha: 0.95 },
              { xPercent: 0, scale: 1, autoAlpha: 1, duration: 2.8 },
              o,
            )
            .fromTo(
              ".home-hero__bank",
              { yPercent: 18 },
              { yPercent: 0, duration: 2.6 },
              o + 0.2,
            )
            .fromTo(
              ".home-hero__content > *",
              { y: 28, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 1, stagger: 0.12 },
              o + 1.1,
            )
            // De ster gloeit rustig aan, zoals een ster die helderder wordt.
            .fromTo(
              ".home-hero__star",
              { scale: 0.5, autoAlpha: 0 },
              {
                scale: 1,
                autoAlpha: 1,
                duration: 1.4,
                ease: "power2.out",
                clearProps: "transform,opacity,visibility",
              },
              o + 1.6,
            );

          // Scrolt de bezoeker tijdens de opening (of zet de browser de
          // scrollpositie later terug), dan meteen naar de eindstand.
          const skip = () => {
            if (window.scrollY > 40) {
              tl.progress(1);
              window.removeEventListener("scroll", skip);
            }
          };
          window.addEventListener("scroll", skip, { passive: true });
          tl.eventCallback("onComplete", () => window.removeEventListener("scroll", skip));
          cleanup = () => window.removeEventListener("scroll", skip);
        }

        // Bij scrollen: de wolken schuiven verder open, de bank zakt, de lucht
        // blijft staan. De tekst vervaagt; de ster hoort
        // bij de lucht en blijft.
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

        return () => cleanup?.();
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
            srcSet={set("clouds-left", [600, 800, 1200])}
            sizes={CLOUD_SIZES}
            width="1200"
            height="574"
            alt=""
            decoding="async"
          />
        </div>
        <div className="home-hero__clouds-scroll home-hero__clouds-scroll--right">
          <img
            className="home-hero__cloud home-hero__cloud--right"
            src="/hero/clouds-right-1200.webp"
            srcSet={set("clouds-right", [600, 800, 1200])}
            sizes={CLOUD_SIZES}
            width="1200"
            height="481"
            alt=""
            fetchPriority="low"
            decoding="async"
          />
        </div>
      </div>

      {/* De ster in de lucht. Het anker is het midden van de ster. */}
      <div className="home-hero__mark" aria-hidden="true">
        <span className="home-hero__star" />
      </div>

      <div className="home-hero__content wrap">
        {/* Twee vaste regels; de spatie ertussen houdt de voorgelezen zin heel. */}
        <h1 id="hero-title" className="home-hero__title">
          <span className="home-hero__line">{h.titleLine1}</span>{" "}
          <span className="home-hero__line">
            {h.titleLine2}
            <span className="accent">{h.titleAccent}</span>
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
            className="btn btn-glass home-hero__secondary max-sm:px-5 sm:min-h-[3.625rem] sm:px-[1.875rem]"
          >
            {h.secondary}
          </a>
        </div>
      </div>
    </section>
  );
}
