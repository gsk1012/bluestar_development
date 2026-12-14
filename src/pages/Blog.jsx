import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@phosphor-icons/react";
import { getLocalizedPosts } from "../data/posts";
import PageIntro from "../components/PageIntro";
import BlogCover from "../components/BlogCover";
import { useLanguage } from "../i18n/LanguageContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

/**
 * Een hangend lampje naast de kop: dunne witte lijnen zoals de grachtenpanden
 * op /diensten, met een gloeidraad in perzik. Een idee,
 * een tip. Puur decoratief en statisch; alleen vanaf lg.
 */
// Korte stralen rondom de bol (graden; 0 = rechts, 90 = onder). Niet recht
// omhoog, daar hangt het snoer.
const RAYS = [-150, -120, -60, -30, 0, 180, 30, 150, 60, 120];
const BULB = { x: 100, y: 204 };

function ray(deg, inner, outer) {
  const r = (deg * Math.PI) / 180;
  return {
    x1: BULB.x + Math.cos(r) * inner,
    y1: BULB.y + Math.sin(r) * inner,
    x2: BULB.x + Math.cos(r) * outer,
    y2: BULB.y + Math.sin(r) * outer,
  };
}

function Lamp() {
  return (
    <div className="lamp" aria-hidden="true">
      <svg viewBox="0 0 200 300" className="lamp__art">
        <defs>
          {/* userSpaceOnUse: een verloop op een rechte lijn heeft geen breedte om op te schalen. */}
          <linearGradient id="lamp-cord" gradientUnits="userSpaceOnUse" x1="0" y1="-140" x2="0" y2="100">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <line x1="100" y1="-140" x2="100" y2="100" stroke="url(#lamp-cord)" strokeWidth="1.5" />
        <rect className="lamp__line" x="88" y="100" width="24" height="28" rx="3" />
        <path className="lamp__line" d="M88 110h24M88 119h24" />
        <path
          className="lamp__line"
          d="M91 128v16c0 12-35 20-35 60 0 28 20 48 44 48s44-20 44-48c0-40-35-48-35-60v-16"
        />
        <path className="lamp__filament" d="M95 128v60M105 128v60M95 188c1.7-7 3.3-7 5 0s3.3 7 5 0" />
        {/* Glans in het glas en het contactpunt onder de fitting. */}
        <path className="lamp__shine" d="M72 196c0-14 6-24 14-30" />
        <path className="lamp__line" d="M94 132h12" />
        {/* De stralen: lang en kort om en om, zodat het licht trilt. */}
        {RAYS.map((deg, i) => (
          <line key={deg} className="lamp__ray" {...ray(deg, 64, i % 2 ? 76 : 84)} />
        ))}
      </svg>
    </div>
  );
}

function PostCard({ post, featured = false, lang = "nl", b }) {
  return (
    <article
      className={`group overflow-hidden rounded-card border border-line bg-ground shadow-soft ${
        featured ? "lg:col-span-3 lg:grid lg:grid-cols-2" : "flex flex-col"
      }`}
    >
      <Link to={`/blog/${post.slug}`} tabIndex={-1} aria-hidden="true" className="block overflow-hidden">
        <BlogCover
          post={post}
          className={`w-full ${featured ? "aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[320px]" : "aspect-[16/9]"}`}
        />
      </Link>

      <div className={`flex flex-1 flex-col gap-3 p-6 ${featured ? "lg:justify-center lg:p-12" : "lg:p-8"}`}>
        <h2
          className={`font-bold leading-snug tracking-[-0.012em] ${
            featured ? "text-[clamp(1.5rem,1.2rem+1vw,2.25rem)]" : "text-xl"
          }`}
        >
          <Link to={`/blog/${post.slug}`} className="transition-colors duration-150 hover:text-brand">
            {post.title}
          </Link>
        </h2>
        <p className="text-[0.9375rem] text-ink-soft">
          <span className="font-semibold text-brand">{post.category}</span> ·{" "}
          <time dateTime={post.publishedAt}>
            {new Date(post.publishedAt).toLocaleDateString(lang === "en" ? "en-GB" : "nl-NL", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>{" "}
          · {post.readingTime} {b.readingTime}
        </p>
        <p className={`text-ink-soft ${featured ? "" : "line-clamp-2"}`}>{post.excerpt}</p>
        <Link to={`/blog/${post.slug}`} className="text-link mt-auto inline-flex items-center gap-1.5 self-start pt-2">
          {b.readMore}
          <ArrowRight size={16} weight="bold" />
        </Link>
      </div>
    </article>
  );
}

export default function Blog() {
  const { lang, t } = useLanguage();
  const b = t.blog;
  const posts = getLocalizedPosts(lang);
  const [category, setCategory] = useState(null);

  const categories = useMemo(() => {
    const counts = new Map();
    posts.forEach((post) => counts.set(post.category, (counts.get(post.category) ?? 0) + 1));
    return [...counts];
  }, [posts]);

  // Wisselt de taal, dan bestaat de gekozen categorie niet meer: terug naar alles.
  const active = categories.some(([name]) => name === category) ? category : null;
  const visible = active ? posts.filter((post) => post.category === active) : posts;
  const [featured, ...rest] = visible;

  const pill = (selected) =>
    `inline-flex min-h-[2.5rem] items-center gap-2 rounded-full border px-4 text-[0.9375rem] font-semibold transition-colors duration-150 ${
      selected
        ? "border-brand bg-brand text-white"
        : "border-line-strong bg-ground text-ink hover:border-brand hover:text-brand"
    }`;

  useEffect(() => {
    const prevTitle = document.title;
    const prevDesc = document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
    document.title = lang === 'en'
      ? 'Web development tips for entrepreneurs | BlueStar'
      : 'Webdevelopment tips voor ondernemers | BlueStar';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', lang === 'en'
        ? 'Technical insights on how modern websites are built, how Google evaluates them, and why that matters for your business.'
        : 'Technische inzichten over hoe moderne websites worden gebouwd, hoe Google ze beoordeelt en waarom dat voor jou als ondernemer uitmaakt.');
    }
    return () => {
      document.title = prevTitle;
      if (metaDesc) metaDesc.setAttribute('content', prevDesc);
    };
  }, [lang]);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-ground">
        <PageIntro current="Blog" heading={b.pageHeading} lead={b.pageSubheading} aside={<Lamp />} />
        <div className="wrap section">
          <div role="group" aria-label={b.filterLabel} className="flex flex-wrap gap-2">
            <button type="button" aria-pressed={active === null} onClick={() => setCategory(null)} className={pill(active === null)}>
              {b.filterAll}
              <span className="opacity-70">{posts.length}</span>
            </button>
            {categories.map(([name, count]) => (
              <button key={name} type="button" aria-pressed={active === name} onClick={() => setCategory(name)} className={pill(active === name)}>
                {name}
                <span className="opacity-70">{count}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <PostCard key={featured.slug} post={featured} featured lang={lang} b={b} />
            {rest.map((post) => (
              <PostCard key={post.slug} post={post} lang={lang} b={b} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
