// Kleine kopie van de links die de navbar, footer en het berichttabblad op elke
// pagina nodig hebben. De volledige data (servicePages.js, posts.js, sitePages.js)
// is groot en hoort alleen in de bundel van de pagina's die haar tonen; siteLinks.test.js
// bewaakt dat deze lijst gelijk blijft. Wijzig je een dienst of artikel, draai dan
// `npx vitest run src/data/siteLinks.test.js` en werk deze lijst bij.

export const EMAIL = "info@bluestardevelopment.nl";
export const PHONE = { label: "06 8647 7249", tel: "0686477249" };

export const SERVICE_SLUGS = ["website-laten-maken","website-laten-maken-amsterdam","website-laten-maken-utrecht","website-laten-maken-rotterdam","website-laten-maken-den-haag","website-laten-maken-kapper","website-laten-maken-restaurant","website-laten-maken-schilder","webapplicatie-laten-maken","klantportaal-laten-maken","website-onderhoud","prijzen"];

const SERVICES = [
  { slug: "website-laten-maken", kind: "service", title: { nl: "Website op maat", en: "Custom website" } },
  { slug: "website-laten-maken-amsterdam", kind: "area", title: { nl: "Website in Amsterdam", en: "Website in Amsterdam" } },
  { slug: "website-laten-maken-utrecht", kind: "area", title: { nl: "Website in Utrecht", en: "Website in Utrecht" } },
  { slug: "website-laten-maken-rotterdam", kind: "area", title: { nl: "Website in Rotterdam", en: "Website in Rotterdam" } },
  { slug: "website-laten-maken-den-haag", kind: "area", title: { nl: "Website in Den Haag", en: "Website in The Hague" } },
  { slug: "website-laten-maken-kapper", kind: "niche", title: { nl: "Website voor kappers", en: "Website for hairdressers" } },
  { slug: "website-laten-maken-restaurant", kind: "niche", title: { nl: "Website voor restaurants", en: "Website for restaurants" } },
  { slug: "website-laten-maken-schilder", kind: "niche", title: { nl: "Website voor schilders", en: "Website for painters" } },
  { slug: "webapplicatie-laten-maken", kind: "service", title: { nl: "Web-applicatie", en: "Web application" } },
  { slug: "klantportaal-laten-maken", kind: "service", title: { nl: "Klantportaal", en: "Client portal" } },
  { slug: "website-onderhoud", kind: "service", title: { nl: "Onderhoud & hosting", en: "Maintenance & hosting" } },
  { slug: "prijzen", kind: "service", title: { nl: "Prijzen", en: "Pricing" } },
];

const POSTS = [
  { slug: "wat-kost-een-website-per-jaar", title: { nl: "Wat kost een website per jaar? Alle vaste kosten op een rij", en: "What does a website cost per year? All recurring costs listed" } },
  { slug: "website-vindbaar-maken-in-google", title: { nl: "Website vindbaar maken in Google: een stappenplan", en: "Making your website findable in Google: a step-by-step plan" } },
  { slug: "website-laten-maken-met-ai", title: { nl: "Website laten maken met AI: slim of niet?", en: "Having a website built with AI: smart or not?" } },
  { slug: "website-laten-maken-zzp", title: { nl: "Website laten maken als zzp'er: wat heb je nodig?", en: "Having a website built as a freelancer: what do you need?" } },
  { slug: "wat-is-een-webapplicatie", title: { nl: "Wat is een webapplicatie? Betekenis en voorbeelden", en: "What is a web application? Meaning and examples" } },
];

/** Dienstpagina's voor de footerkolommen: { slug, kind: "service" | "area" | "niche", title }. */
export const getFooterServices = (lang = "nl") =>
  SERVICES.map(({ slug, kind, title }) => ({ slug, kind, title: title[lang] ?? title.nl }));

/** De vijf nieuwste artikelen voor de footer: { slug, title }. */
export const getFooterPosts = (lang = "nl") =>
  POSTS.map(({ slug, title }) => ({ slug, title: title[lang] ?? title.nl }));
