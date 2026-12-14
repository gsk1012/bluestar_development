import { Link } from "react-router-dom";
import { CaretRight } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import Heading from "./Heading";

const SKY_SRCSET = [960, 1600, 2560].map((w) => `/hero/sky-${w}.webp ${w}w`).join(", ");

/**
 * De kop van elke subpagina: de nachtlucht van de homepage (dezelfde foto, dus
 * al in de cache) met de BlueStar-ster, kruimelpad, h1 en inleiding, en onderaan
 * de merkpijl naar de eerste sectie (één keer per pagina). Geen beweging.
 *
 * @param {{label: string, href?: string}[]} crumbs - tussen Home en de huidige pagina
 * @param {string} current - naam van de huidige pagina in het kruimelpad
 * @param {string[]} heading - h1 in Heading-delen
 * @param {React.ReactNode} [actions] - knoppen onder de inleiding
 * @param {React.ReactNode} [aside] - vlak rechts naast de tekst (desktop)
 *   Let op: de witte kaart moet een <aside> (of .contact-form-slot) zijn; alleen dan
 *   krijgt hij de gewone tekstkleur in plaats van wit op de nachtlucht.
 * @param {React.ReactNode} [details] - blok onder de tekst in de linkerkolom (desktop); op
 *   mobiel volgt het pas na `aside`, zodat een formulier in `aside` vroeg in beeld komt.
 *   Het element in `aside` moet dan zelf `lg:col-start-2 lg:row-start-1 lg:row-span-2` dragen.
 * @param {boolean} [arrow] - merkpijl onderaan; uit als er direct een donker blok volgt
 * @param {string} [updated] - ISO-datum van de laatste inhoudelijke wijziging; zichtbaar voor
 *   bezoekers en AI-zoekmachines, die versheid meewegen
 */
export default function PageIntro({
  crumbs = [],
  current,
  heading,
  lead,
  actions,
  aside,
  details,
  arrow = true,
  updated,
  children,
}) {
  const { lang, t } = useLanguage();
  const ui = t.servicePage;

  return (
    <header className={`sky-intro pt-[var(--header-height)] ${arrow ? "sky-intro--arrow" : ""}`}>
      <img
        className="sky-intro__img"
        src="/hero/sky-1600.webp"
        srcSet={SKY_SRCSET}
        sizes="100vw"
        width="3200"
        height="2133"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
      />
      <span className="sky-intro__veil" aria-hidden="true" />
      <svg className="sky-intro__star" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z"
        />
      </svg>

      <div className="wrap relative pb-[clamp(3.5rem,7vw,6rem)] pt-[clamp(1.75rem,4vw,3rem)]">
        <nav aria-label={ui.breadcrumbLabel}>
          <ol className="sky-intro__crumbs flex flex-wrap items-center gap-1.5 text-[0.9375rem]">
            {[{ label: ui.home, href: "/" }, ...crumbs].map((crumb) => (
              <li key={crumb.label} className="flex items-center gap-1.5">
                {/* Ankers als /#contact zijn een gewone link; paginalinks gaan via de router. */}
                {crumb.href.includes("#") ? (
                  <a href={crumb.href} className="transition-colors duration-150">
                    {crumb.label}
                  </a>
                ) : (
                  <Link to={crumb.href} className="transition-colors duration-150">
                    {crumb.label}
                  </Link>
                )}
                <CaretRight size={13} weight="bold" aria-hidden="true" />
              </li>
            ))}
            <li aria-current="page" className="sky-intro__current font-semibold">
              {current}
            </li>
          </ol>
        </nav>

        <div
          className={`mt-8 grid gap-10 lg:mt-10 ${
            aside ? "lg:grid-cols-[7fr_4.5fr] lg:items-center lg:gap-16" : ""
          } ${details ? "lg:gap-y-0" : ""}`}
        >
          <div className={details ? "lg:col-start-1 lg:row-start-1 lg:self-end" : undefined}>
            <Heading as="h1" parts={heading} className="sky-intro__title max-w-[52rem] text-[clamp(2.375rem,1.5rem+3vw,4rem)]" />
            {lead && <p className="lead sky-intro__lead mt-6 max-w-[42rem]">{lead}</p>}
            {actions && <div className="sky-intro__actions mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">{actions}</div>}
            {updated && (
              <p className="sky-intro__updated mt-6 text-sm">
                {ui.updated}{" "}
                <time dateTime={updated}>
                  {new Date(updated).toLocaleDateString(lang === "en" ? "en-GB" : "nl-NL", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                </time>
              </p>
            )}
            {children}
          </div>
          {aside}
          {details && <div className="lg:col-start-1 lg:row-start-2 lg:mt-9 lg:self-start">{details}</div>}
        </div>
      </div>
    </header>
  );
}
