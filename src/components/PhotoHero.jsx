import { Link } from "react-router-dom";
import { CaretRight, Check } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import Heading from "./Heading";

/**
 * Kop met een volle foto erachter, voor lokale landingspagina's
 * (`heroImage` in data/servicePages.js). Zelfde inhoud als PageIntro:
 * kruimelpad, h1, inleiding en knoppen. De sluier (`.photo-hero__veil`) houdt
 * de tekst leesbaar; de balk erboven wordt wit omdat de band een donkere
 * achtergrondkleur heeft (zie isDarkAt in Navbar).
 *
 * @param {{src: string, srcSet: {src: string, width: number}[], width: number, height: number,
 *   position?: string, alt: {nl: string, en: string}}} image
 * @param {string[]} facts - korte feiten onder de knoppen (vanaf md)
 */
export default function PhotoHero({ image, crumbs = [], current, heading, lead, actions, facts = [], updated }) {
  const { lang, t } = useLanguage();
  const ui = t.servicePage;

  return (
    <header className="photo-hero">
      {/* De LCP-afbeelding: direct ophalen, geen lazy loading. */}
      <img
        className="photo-hero__img"
        src={image.src}
        srcSet={image.srcSet.map((s) => `${s.src} ${s.width}w`).join(", ")}
        sizes="100vw"
        width={image.width}
        height={image.height}
        alt={image.alt[lang] ?? image.alt.nl}
        fetchPriority="high"
        decoding="async"
        style={image.position ? { objectPosition: image.position } : undefined}
      />
      <div className="photo-hero__veil" aria-hidden="true" />

      <div className="wrap photo-hero__inner">
        <nav aria-label={ui.breadcrumbLabel}>
          <ol className="photo-hero__crumbs">
            {[{ label: ui.home, href: "/" }, ...crumbs].map((crumb) => (
              <li key={crumb.label}>
                <Link to={crumb.href}>{crumb.label}</Link>
                <CaretRight size={13} weight="bold" aria-hidden="true" />
              </li>
            ))}
            <li aria-current="page" className="photo-hero__current">
              {current}
            </li>
          </ol>
        </nav>

        <Heading as="h1" parts={heading} className="photo-hero__title" />
        {lead && <p className="photo-hero__lead">{lead}</p>}
        {actions && <div className="photo-hero__actions">{actions}</div>}

        {facts.length > 0 && (
          <ul className="photo-hero__facts">
            {facts.map((fact) => (
              <li key={fact}>
                <Check size={16} weight="bold" aria-hidden="true" />
                {fact}
              </li>
            ))}
          </ul>
        )}

        {updated && (
          <p className="photo-hero__updated">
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
      </div>
    </header>
  );
}
