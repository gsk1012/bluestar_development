import { Envelope, Phone } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import Heading from "./Heading";
import ContactForm from "./ContactForm";

const EMAIL = "info@bluestardevelopment.nl";
const PHONES = [{ label: "06 8647 7249", tel: "0686477249" }];

/**
 * Het slotblok van de pagina: een antraciet vlak met de buitenmaatse hoek
 * linksboven, met links de uitnodiging en rechts het formulier op wit.
 *
 * @param {"white"|"bone"} [above] - kleur van de sectie erboven; die kleur
 *   vult de grond achter de ronde hoek, zodat de naad onzichtbaar is.
 */
export default function Contact({ above = "white" }) {
  const { t } = useLanguage();
  const c = t.contact;

  return (
    <section id="contact" className={above === "bone" ? "bg-bone" : "bg-ground"}>
      <div className="rounded-tl-[var(--radius-big)] bg-dark py-[var(--section-gap)] text-white">
        <div className="wrap grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div className="lg:pt-6">
            <Heading
              parts={c.heading}
              className="text-white [&_.accent]:text-on-dark-soft"
            />
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/80">{c.body}</p>

            <p className="mt-10 text-[0.9375rem] font-semibold text-white/80">{c.directLabel}</p>
            <ul className="mt-3 border-t border-white/20">
              <li className="border-b border-white/20">
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex min-h-[3.5rem] items-center gap-3 font-semibold transition-colors duration-150 hover:text-on-dark-soft"
                >
                  <Envelope size={20} aria-hidden="true" />
                  {EMAIL}
                </a>
              </li>
              {PHONES.map((phone) => (
                <li key={phone.tel} className="border-b border-white/20">
                  <a
                    href={`tel:${phone.tel}`}
                    className="tabular flex min-h-[3.5rem] items-center gap-3 font-semibold transition-colors duration-150 hover:text-on-dark-soft"
                  >
                    <Phone size={20} aria-hidden="true" />
                    {phone.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
