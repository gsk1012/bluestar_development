import { useEffect, useRef } from "react";
import { useLanguage } from "../i18n/LanguageContext";

const loadHeroAnimation = () => import("../lib/heroAnimation");
// Op de homepage meteen ophalen, naast de rest van de bundel, zodat de opening
// niet op een extra rondreis hoeft te wachten zodra de hero rendert.
const heroAnimation =
  typeof window !== "undefined" && location.pathname === "/" ? loadHeroAnimation() : null;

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

  // GSAP laadt los van de hoofdbundel (alleen de homepage heeft het nodig). Bij
  // verminderde beweging is er geen animatie en hoeft het helemaal niet.
  useEffect(() => {
    const done = () => document.documentElement.classList.remove("hero-intro");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      done();
      return;
    }
    let cancelled = false;
    let cleanup;
    (heroAnimation ?? loadHeroAnimation())
      .then((mod) => {
        if (!cancelled) cleanup = mod.runHeroAnimation(root.current, done);
      })
      .catch(done); // laden mislukt: de hero staat al in de eindstand, laat die zien
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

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
