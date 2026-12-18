import { Link, useLocation } from "react-router-dom";
import { getServicePages } from "../data/servicePages";
import { getLatestLocalizedPosts } from "../data/posts";
import { useLanguage } from "../i18n/LanguageContext";
import { EnvelopeSimple, Phone } from "@phosphor-icons/react";
import BrandMark from "./BrandMark";

const EMAIL = "info@bluestardevelopment.nl";
const PHONES = [{ label: "06 8647 7249", tel: "0686477249" }];

// In de footer alleen het eerste deel van de blogtitel: alles vóór de dubbele punt
// of het vraagteken ("Wat kost een website per jaar?" i.p.v. de hele titel).
const shortTitle = (title) => {
  const m = title.match(/^[^:?]*\?|^[^:]*(?=:)/);
  return m ? m[0].trim() : title;
};

const linkCls =
  "inline-flex min-h-[36px] items-center font-medium text-ink transition-colors duration-150 hover:text-brand md:min-h-0 md:py-[0.3rem]";
const headCls = "text-[0.9375rem] font-normal tracking-normal text-ink-soft";

// Onder "Werkgebied" en "Branches" zegt de kolomkop al genoeg: alleen de stad of branche.
const shortName = (title) => {
  const name = title.replace(/^.*?\b(?:in|voor|for) /i, "");
  return name.charAt(0).toUpperCase() + name.slice(1);
};

// Een witte footer over de volle breedte, met onderin het woordmerk op ware grootte,
// afgesneden door de onderrand van de kaart.
export default function Footer() {
  const { lang, t } = useLanguage();
  const { pathname } = useLocation();
  const f = t.footer;
  // Ankers als #faq bestaan alleen op de homepage.
  const anchor = (href) => (pathname === "/" ? href : `/${href}`);
  // Diensten, werkgebieden (stadpagina's) en branches elk in een eigen kolom.
  const pages = getServicePages(lang);
  const columns = [
    [f.services, pages.filter((p) => !p.local), (title) => title],
    [f.areas, pages.filter((p) => p.local && p.scene?.startsWith("route-")), shortName],
    [f.niches, pages.filter((p) => p.local && !p.scene?.startsWith("route-")), shortName],
  ];

  return (
    <footer className="site-footer">
      <div>
        <div className="site-footer__card">
          <div className="wrap">
            {/* Merk en contact, dan de linkkolommen; stad en branche zijn smal, blog is breder voor de titels. */}
            <div className="grid grid-cols-2 gap-x-5 gap-y-8 text-[0.9375rem] sm:gap-10 lg:grid-cols-[1.7fr_1.2fr_0.8fr_0.8fr_0.7fr_1.4fr] lg:gap-6">
              <div className="col-span-2 lg:col-span-1">
                <BrandMark ariaLabel={t.nav.logoAria} />
                <p className="mt-5 max-w-xs text-[1.0625rem] leading-relaxed text-ink">{f.tagline}</p>
                <ul className="mt-5 flex flex-col">
                  <li>
                    <a href={`mailto:${EMAIL}`} className={`${linkCls} gap-2.5`}>
                      <EnvelopeSimple size={18} className="text-brand" aria-hidden="true" />
                      {EMAIL}
                    </a>
                  </li>
                  {PHONES.map((phone) => (
                    <li key={phone.tel}>
                      <a href={`tel:${phone.tel}`} className={`tabular ${linkCls} gap-2.5`}>
                        <Phone size={18} className="text-brand" aria-hidden="true" />
                        {phone.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {columns.map(([title, list, label]) => (
                <nav key={title} aria-label={title}>
                  <h2 className={headCls}>{title}</h2>
                  <ul className="mt-3 flex flex-col">
                    {list.map((page) => (
                      <li key={page.slug}>
                        <Link to={`/${page.slug}`} className={linkCls}>
                          {label(page.card.title)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}

              <nav aria-label={f.navigation}>
                <h2 className={headCls}>{f.navigation}</h2>
                <ul className="mt-3 flex flex-col">
                  {f.navLinks.map((link) => (
                    <li key={link.href}>
                      {link.external ? (
                        <Link to={link.href} className={linkCls}>
                          {link.label}
                        </Link>
                      ) : (
                        <a href={anchor(link.href)} className={linkCls}>
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label={f.blog} className="col-span-2 lg:col-span-1">
                <h2 className={headCls}>{f.blog}</h2>
                <ul className="mt-3 flex flex-col">
                  {getLatestLocalizedPosts(5, lang).map((post) => (
                    <li key={post.slug} className="max-sm:[&:nth-child(n+4)]:hidden">
                      <Link to={`/blog/${post.slug}`} className={`${linkCls} footer-post`}>
                        {shortTitle(post.title)}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link to="/blog" className="text-link mt-2 inline-flex min-h-[44px] items-center md:min-h-0">
                      {f.allPosts}
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>

            <div className="mt-12 flex flex-col gap-6 text-[0.9375rem] sm:flex-row sm:items-center sm:justify-between">
              <p className="text-ink-soft">
                &copy; {new Date().getFullYear()} BlueStar Development.{" "}
                {f.copyright} KvK 42253151
              </p>
              <div className="flex flex-wrap gap-x-7 gap-y-2">
                {[
                  ["/algemene-voorwaarden", f.terms],
                  ["/privacybeleid", f.privacy],
                  ["/disclaimer", f.disclaimer],
                  ["/sitemap", f.sitemap],
                ].map(([href, label]) => (
                  <Link
                    key={href}
                    to={href}
                    className="text-ink-soft transition-colors duration-150 hover:text-brand"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <p className="site-footer__wordmark" aria-hidden="true">
            BlueStar
          </p>
        </div>
      </div>
    </footer>
  );
}
