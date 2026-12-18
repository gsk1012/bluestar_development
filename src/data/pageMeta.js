// Meta en JSON-LD voor de overige subpagina's (contact, diensten, over ons, portfolio,
// cases en juridisch), voor scripts/prerender.js. De dienstpagina's hebben hun
// eigen builder in servicePages.js.

import { aboutPage, contactPage, getCases, pageJsonLd, portfolioPage, servicesPage } from "./sitePages.js";
import { getLegalPages } from "./legalPages.js";
import { getFaqPage } from "./faqPage.js";

const plain = (text) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");

const BASE = "https://bluestardevelopment.nl";

// Laatste inhoudelijke wijziging van de homepage, voor de sitemap.
export const HOME_UPDATED = "2026-11-05";

export function getExtraPages() {
  const nl = (page) => ({ ...page, ...page.nl });
  const contact = nl(contactPage);
  const about = nl(aboutPage);
  const portfolio = nl(portfolioPage);
  const services = nl(servicesPage);
  const cases = getCases("nl");
  const faq = getFaqPage("nl");

  const page = (path, p, type, crumbs, extra) => ({
    path,
    updatedAt: p.updatedAt,
    title: p.metaTitle,
    description: p.metaDescription,
    jsonLd: pageJsonLd({ path, type, name: p.metaTitle, description: p.metaDescription, crumbs, extra, updatedAt: p.updatedAt }),
  });

  return [
    page("/contact", contact, "ContactPage", [{ name: contact.breadcrumb, path: "/contact" }]),
    // FAQPage is zelf een WebPage-subtype: één knoop met kruimelpad én vragen.
    (() => {
      const p = page(faq.path, faq, "FAQPage", [{ name: faq.breadcrumb, path: faq.path }]);
      p.jsonLd["@graph"][0].mainEntity = faq.topics.flatMap((topic) =>
        topic.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: plain(item.answer) },
        }))
      );
      return p;
    })(),
    page("/diensten", services, "CollectionPage", [{ name: services.breadcrumb, path: "/diensten" }], [
      {
        "@type": "ItemList",
        "@id": `${BASE}/diensten#diensten`,
        itemListElement: services.services.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: s.title,
          url: `${BASE}/${s.slug}`,
        })),
      },
    ]),
    page("/over-ons", about, "AboutPage", [{ name: about.breadcrumb, path: "/over-ons" }], [
      {
        "@type": "Person",
        "@id": `${BASE}/over-ons#gurpreet-singh`,
        name: about.founder.name,
        jobTitle: "Oprichter",
        image: `${BASE}${about.founder.photo}`,
        worksFor: { "@id": `${BASE}/#organization` },
        affiliation: { "@type": "CollegeOrUniversity", name: "Hogeschool van Amsterdam" },
        homeLocation: { "@type": "Place", name: "Amsterdam" },
      },
    ]),
    page("/portfolio", portfolio, "CollectionPage", [{ name: portfolio.breadcrumb, path: "/portfolio" }], [
      {
        "@type": "ItemList",
        "@id": `${BASE}/portfolio#cases`,
        itemListElement: cases.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.breadcrumb,
          url: `${BASE}/portfolio/${c.slug}`,
        })),
      },
    ]),
    ...cases.map((c) =>
      page(
        `/portfolio/${c.slug}`,
        c,
        "WebPage",
        [
          { name: portfolio.breadcrumb, path: "/portfolio" },
          { name: c.breadcrumb, path: `/portfolio/${c.slug}` },
        ],
        [
          {
            "@type": "CreativeWork",
            "@id": `${BASE}/portfolio/${c.slug}#work`,
            name: c.breadcrumb,
            description: c.metaDescription,
            url: c.project.url,
            image: `${BASE}${c.project.image}`,
            creator: { "@id": `${BASE}/#organization` },
          },
        ]
      )
    ),
    page("/sitemap", { updatedAt: "2026-12-18", metaTitle: "Sitemap | BlueStar", metaDescription: "Alle pagina's van BlueStar Development op een rij: diensten, werkgebieden, branches, portfolio, blog en juridische pagina's." }, "WebPage", [{ name: "Sitemap", path: "/sitemap" }]),
    ...getLegalPages().map((p) => page(`/${p.slug}`, p, "WebPage", [{ name: p.title, path: `/${p.slug}` }])),
  ];
}
