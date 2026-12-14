import { Clock, Envelope, MapPin, Phone } from "@phosphor-icons/react";
import { getContactPage } from "../data/sitePages";
import { useLanguage } from "../i18n/LanguageContext";
import usePageMeta from "../lib/usePageMeta";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageIntro from "../components/PageIntro";
import ContactForm from "../components/ContactForm";

const ICONS = { mail: Envelope, phone: Phone, clock: Clock, map: MapPin };

/**
 * /contact: één scherm op de nachtlucht. Links de kop, de inleiding en de
 * directe contactgegevens, rechts het formulier in zijn witte kaart. Op mobiel
 * staat het formulier direct na de inleiding, de gegevens eronder.
 */
export default function ContactPage() {
  const { lang } = useLanguage();
  const page = getContactPage(lang);
  usePageMeta(page.path, page.metaTitle, page.metaDescription);

  return (
    <>
      <Navbar />
      <main>
        <PageIntro
          current={page.breadcrumb}
          heading={page.heading}
          lead={page.lead}
          arrow={false}
          aside={
            <div id="contact" className="contact-form-slot lg:col-start-2 lg:row-start-1 lg:row-span-2">
              <ContactForm className="shadow-lift" />
            </div>
          }
          details={
            <>
              <h2 className="sr-only">{page.panelTitle}</h2>
              <ul className="contact-details grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {page.rows.map((row) => {
                  const Icon = ICONS[row.icon];
                  return (
                    <li key={row.label} className="flex items-start gap-3">
                      <Icon size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <span className="flex min-w-0 flex-col">
                        <span className="contact-details__label text-sm">{row.label}</span>
                        {row.href ? (
                          <a href={row.href} className="contact-details__link break-words font-semibold">
                            {row.value}
                          </a>
                        ) : (
                          <span className="font-semibold">{row.value}</span>
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <p className="contact-details__note mt-6 max-w-[34rem] text-[0.9375rem]">{page.note}</p>
            </>
          }
        />
      </main>
      <Footer />
    </>
  );
}
