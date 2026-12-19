import { Link } from "react-router-dom";
import { getSitemapGroups } from "../data/sitemap";
import { useLanguage } from "../i18n/LanguageContext";
import usePageMeta from "../lib/usePageMeta";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageIntro from "../components/PageIntro";

/**
 * Leesbare sitemap voor bezoekers (de XML-versie voor zoekmachines is
 * /sitemap.xml). Alles komt uit dezelfde data als de rest van de site, dus een
 * nieuwe dienst, stad of blogpost staat hier vanzelf bij.
 */
export default function SitemapPage() {
  const { lang, t } = useLanguage();
  const s = t.sitemapPage;
  usePageMeta("/sitemap", s.metaTitle, s.metaDescription);

  const groups = getSitemapGroups(lang, t);

  return (
    <>
      <Navbar />
      <main>
        <PageIntro current={s.title} heading={["", s.title]} lead={s.lead} />
        <section className="section">
          <div className="wrap grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {groups.map((g) => (
              <nav key={g.title} aria-label={g.title}>
                <h2 className="text-[0.9375rem] font-normal text-ink-soft">{g.title}</h2>
                <ul className="mt-3 flex flex-col border-t border-line">
                  {g.links.map(([href, label]) => (
                    <li key={href} className="border-b border-line">
                      <Link
                        to={href}
                        className="inline-flex min-h-[44px] w-full items-center font-medium text-ink transition-colors duration-150 hover:text-brand"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
