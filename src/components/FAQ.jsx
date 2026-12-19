import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CaretDown } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import Heading from "./Heading";
import { inline } from "./inline";

/**
 * Eén vraag met uitklapbaar antwoord. `id` moet uniek zijn op de pagina; de
 * FAQ-pagina heeft meerdere lijsten onder elkaar.
 */
export function FAQItem({ item, id, open, onToggle }) {
  return (
    <div
      // Altijd een wit vlak, ook dicht: op een bone sectie (dienstpagina's)
      // zouden de gesloten vragen anders grijs ogen.
      className={`rounded-card border bg-ground transition-colors duration-200 ${
        open ? "border-line-strong" : "border-line hover:border-line-strong"
      }`}
    >
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-answer`}
          id={`${id}-question`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 rounded-card px-6 py-5 text-left text-[1.0625rem] font-semibold sm:px-7"
        >
          {item.question}
          <CaretDown
            size={20}
            aria-hidden="true"
            className={`shrink-0 text-brand transition-transform duration-300 ease-out motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
          />
        </button>
      </h3>

      <div
        id={`${id}-answer`}
        role="region"
        aria-labelledby={`${id}-question`}
        className="grid transition-[grid-template-rows] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        // Dicht: links in het antwoord niet bereikbaar met Tab.
        inert={!open}
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="min-h-0 overflow-hidden">
          <p
            className={`max-w-[60ch] px-6 pb-6 text-ink-soft transition-opacity duration-200 motion-reduce:transition-none sm:px-7 ${
              open ? "opacity-100 delay-75" : "opacity-0"
            }`}
          >
            {inline(item.answer)}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Zonder props de algemene FAQ van de homepage; een dienstpagina geeft eigen
 * `heading` en `items` mee (de rest valt terug op i18n).
 */
export default function FAQ({ heading, subheading, items }) {
  const { t } = useLanguage();
  const faq = { ...t.faq, ...(heading && { heading }), ...(subheading && { subheading }), ...(items && { items }) };
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section bg-ground">
      <div className="wrap grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        {/* De vraag blijft in beeld terwijl de antwoorden langslopen. */}
        <div className="lg:sticky lg:top-[calc(var(--header-height)+2rem)] lg:self-start">
          <Heading parts={faq.heading} />
          <p className="lead mt-4">{faq.subheading}</p>
          <p className="mt-6 text-ink-soft">
            {faq.notFound}{" "}
            <a href="#contact" className="text-link">
              {faq.notFoundLink}
            </a>
            .
          </p>
          {/* Alleen de algemene FAQ (homepage) verwijst naar de volledige pagina. */}
          {!items && (
            <Link to="/veelgestelde-vragen" className="text-link mt-4 inline-flex items-center gap-1.5">
              {faq.allLink}
              <ArrowRight size={15} weight="bold" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="flex flex-col gap-3">
          {faq.items.map((item, i) => (
            <FAQItem
              key={item.question}
              item={item}
              id={`faq-${i}`}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
