import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { CaretDown, Check, Globe } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import { useMenu } from "../lib/menu";
import BrandMark from "./BrandMark";
import { isDarkAt } from "../lib/isDarkAt";
import { SERVICE_SLUGS } from "../data/servicePages";

function NavItem({ link, className, onClick, style, active }) {
  const current = active ? "page" : undefined;
  return link.external ? (
    <Link to={link.href} onClick={onClick} className={className} style={style} aria-current={current}>
      {link.label}
    </Link>
  ) : (
    <a href={link.href} onClick={onClick} className={className} style={style} aria-current={current}>
      {link.label}
    </a>
  );
}

// Welke link hoort bij de pagina waar de bezoeker nu is? Home alleen op "/",
// de rest ook op onderliggende pagina's (/blog/…, /portfolio/…). Een
// dienstpagina valt onder "Diensten" (net als /diensten zelf), behalve /prijzen:
// die heeft een eigen link.
const SERVICE_PATHS = ["/diensten", ...SERVICE_SLUGS.filter((slug) => slug !== "prijzen").map((slug) => `/${slug}`)];

function isActive(link, pathname) {
  if (link.key === "home") return pathname === "/";
  if (link.key === "services") return SERVICE_PATHS.includes(pathname);
  if (!link.external) return false;
  return pathname === link.href || pathname.startsWith(`${link.href}/`);
}

function LangToggle({ lang, setLang, label, onDark = false }) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`flex items-center rounded-full border p-0.5 text-sm font-semibold ${
        onDark ? "border-white/40" : "border-line-strong"
      }`}
    >
      {["nl", "en"].map((l) => {
        const active = lang === l;
        return (
          <button
            key={l}
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={active}
            className={`h-[2.375rem] w-11 rounded-full uppercase transition-colors duration-150 ${
              active
                ? onDark
                  ? "bg-white text-brand"
                  : "bg-brand text-white"
                : onDark
                ? "text-white hover:bg-white/15"
                : "text-ink hover:text-brand"
            }`}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}

const LANGUAGES = [
  { code: "nl", name: "Nederlands" },
  { code: "en", name: "English" },
];

// Compacte taalkeuze voor de balk: een knop met wereldbol die een klein
// menu opent. Menu-patroon (menuitemradio): pijltjes bewegen, Enter kiest,
// Escape sluit en geeft de focus terug aan de knop. Het volschermmenu op
// mobiel houdt de grote schakelaar.
function LangMenu({ lang, setLang, label }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const itemRefs = useRef([]);

  // Klik buiten het menu of focus die eruit gaat (Tab): sluiten.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  // Bij openen staat de focus op de huidige taal.
  useEffect(() => {
    if (!open) return;
    const i = LANGUAGES.findIndex((l) => l.code === lang);
    itemRefs.current[i]?.focus();
  }, [open, lang]);

  const close = (refocus) => {
    setOpen(false);
    if (refocus) buttonRef.current?.focus();
  };

  const onButtonKey = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setOpen(true);
    }
  };

  const onMenuKey = (e) => {
    const items = itemRefs.current;
    const i = items.indexOf(document.activeElement);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      items[(i + step + items.length) % items.length]?.focus();
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      items[e.key === "Home" ? 0 : items.length - 1]?.focus();
    } else if (e.key === "Escape") {
      e.preventDefault();
      close(true);
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div
      ref={rootRef}
      className={`lang-menu${open ? " is-open" : ""}`}
      onBlur={(e) => {
        if (open && !rootRef.current?.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="lang-menu__button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${label}: ${LANGUAGES.find((l) => l.code === lang)?.name}`}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={onButtonKey}
      >
        <Globe size={18} aria-hidden="true" />
        <span className="uppercase">{lang}</span>
        <CaretDown size={13} weight="bold" aria-hidden="true" className="lang-menu__caret" />
      </button>

      <div role="menu" aria-label={label} className="lang-menu__panel" onKeyDown={onMenuKey} inert={!open ? true : undefined}>
        {LANGUAGES.map((l, i) => {
          const active = l.code === lang;
          return (
            <button
              key={l.code}
              ref={(el) => (itemRefs.current[i] = el)}
              type="button"
              role="menuitemradio"
              aria-checked={active}
              lang={l.code}
              className="lang-menu__item"
              onClick={() => {
                setLang(l.code);
                close(true);
              }}
            >
              <span>{l.name}</span>
              <span className="lang-menu__code">{l.code}</span>
              <Check size={16} weight="bold" aria-hidden="true" className="lang-menu__check" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const { menuOpen: open, setMenuOpen: setOpen } = useMenu();

  // Het volschermmenu bedekt de pagina; die scrolt er dan niet onder mee.
  useEffect(() => {
    document.documentElement.classList.toggle("has-open-menu", open);
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  // Bovenaan is de balk transparant; zodra de bezoeker scrolt wordt hij wit.
  // Transparant op een donker vlak (de indigo hero) is de tekst wit.
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(false);
  // De knop rechts kan los daarvan op een indigo vlak vallen (de chevron in
  // subpagina-koppen); dan wordt alleen hij wit.
  const [ctaOverDark, setCtaOverDark] = useState(false);
  const ctaRef = useRef(null);
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      setOverDark(isDarkAt(window.innerWidth / 2, 40, ".site-header"));
      const cta = ctaRef.current?.getBoundingClientRect();
      setCtaOverDark(!!cta?.width && isDarkAt(cta.left + cta.width / 2, cta.top + cta.height / 2, ".site-header"));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    // De pagina eronder laadt soms lazy: kijk na het renderen nog een keer.
    const late = setTimeout(check, 250);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(late);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);
  // Open menu: de balk staat transparant op het indigo menuvlak.
  const solid = scrolled && !open;
  const dark = open || (!scrolled && overDark);

  const closeMenu = () => setOpen(false);
  const anchor = (hash) => (onHome ? hash : `/${hash}`);
  // Het contactformulier staat onder bijna elke pagina; alleen de blog en de
  // juridische pagina's hebben het niet.
  const noContact =
    pathname.startsWith("/blog") || ["/privacybeleid", "/algemene-voorwaarden", "/disclaimer"].includes(pathname);
  const contactHref = noContact ? "/#contact" : "#contact";
  const navLinks = [
    // Het logo leidt ook naar home; op smallere desktops wijkt deze link.
    { key: "home", label: t.nav.home, href: "/", external: true, wideOnly: true },
    { key: "services", label: t.nav.services, href: "/diensten", external: true },
    { label: t.nav.work, href: "/portfolio", external: true },
    { label: t.nav.about, href: "/over-ons", external: true },
    { label: t.nav.pricing, href: "/prijzen", external: true },
    // Op smallere desktops past de balk niet met alle links; FAQ wijkt dan.
    { label: t.nav.faq, href: anchor("#faq"), wideOnly: true },
    { label: t.nav.blog, href: "/blog", external: true },
    { label: t.nav.contact, href: "/contact", external: true },
  ];

  return (
    // Balk over de volle breedte: transparant bovenaan, wit zodra je scrolt.
    <header className={`site-header${solid ? " is-solid" : ""}${dark ? " is-dark" : ""}`}>
      <nav className="site-nav wrap relative z-[2]">
        <div className="site-nav__bar">
          <BrandMark onClick={closeMenu} ariaLabel={t.nav.logoAria} inverse={dark} />

          <div className="hidden h-full items-stretch lg:flex">
            {navLinks.map((link) => (
              <NavItem
                key={link.href}
                link={link}
                active={isActive(link, pathname)}
                className={`nav-link ${link.wideOnly ? "!hidden xl:!inline-flex" : ""}`}
              />
            ))}
          </div>

          <div className="hidden items-center justify-end gap-3 lg:flex">
            <LangMenu lang={lang} setLang={setLang} label={t.nav.langLabel} />
            <a
              ref={ctaRef}
              href={contactHref}
              className={`btn ${dark || (!scrolled && ctaOverDark) ? "btn-light" : "btn-primary"}`}
            >
              {t.nav.cta}
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full transition-opacity duration-150 hover:opacity-70 lg:hidden ${
              dark ? "text-white" : "text-ink"
            }`}
          >
            <span className={`burger${open ? " is-open" : ""}`} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </nav>

      {/* Volschermmenu: een indigo vlak over de hele pagina. De balk met logo
          en kruisje blijft erboven staan dankzij de hogere z-index. */}
      <div
        id="mobile-menu"
        inert={!open ? true : undefined}
        className={`mobile-nav fixed inset-0 z-[1] flex flex-col items-center justify-center gap-10 overflow-y-auto bg-brand px-[var(--gutter)] pb-12 pt-28 lg:hidden ${
          open ? "is-open" : ""
        }`}
      >
        <ul className="flex flex-col items-center gap-1">
          {navLinks.map((link, i) => (
            <li key={link.href}>
              <NavItem
                link={link}
                active={isActive(link, pathname)}
                onClick={closeMenu}
                style={{ animationDelay: `${80 + i * 45}ms` }}
                className="mobile-nav__item block px-5 py-2 text-[1.75rem] font-semibold text-white underline-offset-8 hover:underline aria-[current=page]:underline"
              />
            </li>
          ))}
        </ul>
        <div className="flex w-full max-w-xs flex-col items-center gap-6 border-t border-white/30 pt-8">
          <a href={contactHref} onClick={closeMenu} className="btn btn-light w-full">
            {t.nav.cta}
          </a>
          <LangToggle lang={lang} setLang={setLang} label={t.nav.langLabel} onDark />
        </div>
      </div>
    </header>
  );
}
