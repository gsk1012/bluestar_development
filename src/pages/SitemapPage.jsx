import { Link } from "react-router-dom";
import { getServicePages } from "../data/servicePages";
import { getCases } from "../data/sitePages";
import { getLocalizedPosts } from "../data/posts";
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
  const f = t.footer;
  usePageMeta("/sitemap", s.metaTitle, s.metaDescription);

  const services = getServicePages(lang);
  const isRoute = (p) => p.scene?.startsWith("route-");
  const groups = [
    {
      title: s.main,
      links: [
        ["/", s.home],
        ["/diensten", f.navLinks[0].label],
        ["/portfolio", f.navLinks[1].label],
        ["/over-ons", f.navLinks[5].label],
        ["/veelgestelde-vragen", f.navLinks[3].label],
        ["/contact", f.navLinks[6].label],
      ],
    },
    { title: f.services, links: services.filter((p) => !p.local).map((p) => [`/${p.slug}`, p.card.title]) },
    { title: f.areas, links: services.filter((p) => p.local && isRoute(p)).map((p) => [`/${p.slug}`, p.card.title]) },
    { title: f.niches, links: services.filter((p) => p.local && !isRoute(p)).map((p) => [`/${p.slug}`, p.card.title]) },
    { title: s.work, links: getCases(lang).map((c) => [`/portfolio/${c.slug}`, c.breadcrumb]) },
    {
      title: f.blog,
      links: [["/blog", f.allPosts], ...getLocalizedPosts(lang).map((p) => [`/blog/${p.slug}`, p.title])],
    },
    {
      title: s.legal,
      links: [
        ["/algemene-voorwaarden", f.terms],
        ["/privacybeleid", f.privacy],
        ["/disclaimer", f.disclaimer],
      ],
    },
  ];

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
