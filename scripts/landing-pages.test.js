// Controleert dat elke lokale/branche-landingspagina overal geregistreerd is
// en echt eigen inhoud heeft (geen doorway-pagina met alleen een andere plaatsnaam).
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { getServicePages, getServicePage, buildServicePageJsonLd } from "../src/data/servicePages.js";
import { markdownFor } from "../src/lib/agentMarkdown.js";
import { ogImageName } from "./og-name.js";

const NEW_SLUGS = [
  "website-laten-maken-utrecht",
  "website-laten-maken-rotterdam",
  "website-laten-maken-den-haag",
  "website-laten-maken-kapper",
  "website-laten-maken-restaurant",
  "website-laten-maken-schilder",
];
const CITIES = { "website-laten-maken-utrecht": "Utrecht", "website-laten-maken-rotterdam": "Rotterdam", "website-laten-maken-den-haag": "Den Haag" };
const LOCAL = ["website-laten-maken-amsterdam", ...NEW_SLUGS];

const vercel = JSON.parse(fs.readFileSync("vercel.json", "utf8"));
const sitemap = fs.readFileSync("public/sitemap.xml", "utf8");
const llms = fs.readFileSync("public/llms.txt", "utf8");
const textOf = (page) => JSON.stringify(page);

describe.each(NEW_SLUGS)("landingspagina %s", (slug) => {
  const nl = getServicePage(slug, "nl");
  const en = getServicePage(slug, "en");

  it("bestaat in NL en EN en is lokaal (niet in Related van andere pagina's)", () => {
    expect(nl, "nl").toBeTruthy();
    expect(en, "en").toBeTruthy();
    expect(nl.local).toBe(true);
    // Steden hebben een fotohero (bestand moet bestaan); branches een eigen kaart.
    if (/-(utrecht|rotterdam|den-haag)$/.test(slug)) {
      expect(nl.heroImage, "heroImage").toBeTruthy();
      for (const src of [nl.heroImage.src, ...nl.heroImage.srcSet.map((s) => s.src)]) {
        expect(fs.existsSync(`public${src}`), src).toBe(true);
      }
    } else {
      expect(nl.heroImage).toBeUndefined();
      expect(nl.heroArt, "heroArt").toBeTruthy();
    }
  });

  it("staat in vercel.json, sitemap, llms.txt en heeft een og-afbeelding", () => {
    expect(vercel.rewrites).toContainEqual({ source: `/${slug}`, destination: `/${slug}/index.html` });
    // noindex-pagina's horen juist niet in de sitemap
    if (nl.noindex) expect(sitemap).not.toContain(`https://bluestardevelopment.nl/${slug}</loc>`);
    else expect(sitemap).toContain(`https://bluestardevelopment.nl/${slug}</loc>`);
    expect(llms).toContain(`https://bluestardevelopment.nl/${slug})`);
    expect(fs.existsSync(`public/og/${ogImageName(`/${slug}`)}.jpg`)).toBe(true);
  });

  it("heeft een eigen titel, beschrijving en FAQ, apart van de andere lokale pagina's", () => {
    const others = LOCAL.filter((s) => s !== slug).map((s) => getServicePage(s, "nl"));
    for (const o of others) {
      expect(nl.metaTitle).not.toBe(o.metaTitle);
      expect(nl.metaDescription).not.toBe(o.metaDescription);
      const shared = nl.faq.items.filter((i) => o.faq.items.some((j) => j.question === i.question));
      expect(shared, `gedeelde FAQ-vragen met ${o.slug}`).toHaveLength(0);
    }
    expect(nl.faq.items.length).toBeGreaterThanOrEqual(5);
    expect(nl.metaTitle.length).toBeLessThanOrEqual(65);
    for (const page of [nl, en]) expect(page.metaDescription.length, page.metaDescription).toBeLessThanOrEqual(155);
  });

  it("linkt terug naar hoofdpagina, prijzen en contact", () => {
    for (const page of [nl, en]) {
      const t = textOf(page);
      expect(t).toContain("](/prijzen)");
      // Branchepagina's houden de prijstekst bij één link; contact en de hoofdpagina
      // staan al in de knoppen en de footer.
      if (/kapper|restaurant|schilder/.test(slug)) continue;
      expect(t).toContain("](/website-laten-maken)");
      expect(t).toContain("](/contact)");
    }
  });

  it("gebruikt geen em-dashes en verzint geen kantoor, reviews of klanten", () => {
    for (const page of [nl, en]) {
      const t = textOf(page);
      expect(t).not.toMatch(/—/);
      expect(t).not.toMatch(/(ons|onze|ons eigen) (kantoor|vestiging) in (Utrecht|Rotterdam|Den Haag|The Hague)/i);
      expect(t).not.toMatch(/(our|our own) (office|branch) in (Utrecht|Rotterdam|Den Haag|The Hague)/i);
    }
  });

  it("levert Markdown en JSON-LD met kruimelpad, FAQ en Service", () => {
    expect(markdownFor(`/${slug}`).status).toBe(200);
    const graph = buildServicePageJsonLd(nl)["@graph"];
    expect(graph.map((n) => n["@type"])).toEqual(["WebPage", "FAQPage", "Service"]);
    expect(graph[0].breadcrumb.itemListElement).toHaveLength(3);
  });

  it("staat in de lijst op /website-laten-maken (behalve noindex-pagina's)", () => {
    const link = `](/${slug})`;
    for (const lang of ["nl", "en"]) {
      const main = textOf(getServicePage("website-laten-maken", lang));
      if (nl.noindex) expect(main).not.toContain(link);
      else expect(main).toContain(link);
    }
  });

  it("linkt niet kruislings naar andere lokale pagina's of dienstpagina's", () => {
    for (const page of [nl, en]) {
      const links = [...textOf(page).matchAll(/\]\((\/[^)]*)\)/g)].map((m) => m[1]);
      for (const href of links) {
        const ok =
          ["/website-laten-maken", "/prijzen", "/contact"].includes(href) ||
          href.startsWith("/blog/") ||
          // De schilderspagina verwijst naar zijn praktijkvoorbeeld.
          (slug.endsWith("schilder") && href === "/portfolio/prince-schilder") ||
          // Het reserveringssysteem van een restaurant is een webapplicatie op maat.
          (slug.endsWith("restaurant") && href === "/webapplicatie-laten-maken");
        expect(ok, `${slug} linkt naar ${href}`).toBe(true);
      }
    }
  });

  it("gebruikt in titel, kruimelpad en H1 dezelfde branchenaam (kappers/restaurants/schilders)", () => {
    if (!/kapper|restaurant|schilder/.test(slug)) return;
    const noun = `${slug.split("-").pop()}s`;
    expect(nl.metaTitle).toContain(noun);
    expect(nl.breadcrumb).toContain(noun);
    expect(nl.heading[1]).toContain(noun);
  });

  it("noemt geen zijn/hij-aanduiding voor de klant (genderneutraal)", () => {
    expect(textOf(nl)).not.toMatch(/zijn telefoon|Dit zoekt hij|voordat hij een afspraak/);
  });
});

describe.each(Object.entries(CITIES))("stadpagina %s", (slug, city) => {
  const nl = getServicePage(slug, "nl");
  it("noemt de stad als areaServed en is eerlijk over de vestiging", () => {
    const graph = buildServicePageJsonLd(nl)["@graph"];
    const service = graph.find((n) => n["@type"] === "Service");
    expect(service.areaServed).toContainEqual({ "@type": "City", name: city });
    expect(textOf(nl)).toContain("Amsterdam");
    expect(textOf(nl)).toMatch(/op afstand/);
    expect(textOf(nl)).toMatch(/online of in Amsterdam/);
  });
});

describe("interne links", () => {
  // /diensten toont bewust geen stad- en branchelinks meer (2026-12-19);
  // de pagina's moeten wel vanaf een andere pagina bereikbaar blijven.
  it("alle nieuwe pagina's blijven intern gelinkt", () => {
    const text = fs.readFileSync("src/data/servicePages.js", "utf8");
    const footer = fs.readFileSync("src/data/siteLinks.js", "utf8");
    for (const slug of NEW_SLUGS) {
      // noindex-pagina's alleen nog via de footer, de rest ook vanuit de tekst
      if (getServicePage(slug, "nl").noindex) expect(footer).toContain(`"${slug}"`);
      else expect(text).toContain(`](/${slug})`);
    }
  });
});

describe("lokale pagina's in het geheel", () => {
  it("elke pagina met local:true staat in de lijst van deze test", () => {
    const local = getServicePages("nl").filter((p) => p.local).map((p) => p.slug);
    expect(local.sort()).toEqual([...LOCAL].sort());
  });
});
