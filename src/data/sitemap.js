import { getServicePages } from "./servicePages.js";
import { getCases } from "./sitePages.js";
import { getLocalizedPosts } from "./posts.js";

export function getSitemapGroups(lang, { sitemapPage: s, footer: f }) {
  const services = getServicePages(lang);
  const isRoute = (p) => p.scene?.startsWith("route-");
  return [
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
}
