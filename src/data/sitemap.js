import { getServicePages } from "./servicePages.js";
import { getCases } from "./sitePages.js";
import { getLocalizedPosts } from "./posts.js";

export function getSitemapGroups(lang, { sitemapPage: s, footer: f }) {
  const services = getServicePages(lang);
  const isRoute = (p) => p.scene?.startsWith("route-");
  const nav = (href) => [href, f.navLinks.find((l) => l.href === href).label];
  return [
    {
      title: s.main,
      links: [
        ["/", s.home],
        nav("/diensten"),
        nav("/portfolio"),
        nav("/over-ons"),
        nav("/veelgestelde-vragen"),
        nav("/contact"),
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
}
