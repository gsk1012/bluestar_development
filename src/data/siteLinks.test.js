import { describe, expect, it } from "vitest";
import { SERVICE_SLUGS as fullSlugs, getServicePages } from "./servicePages.js";
import { getLatestLocalizedPosts } from "./posts.js";
import { EMAIL as fullEmail, PHONE as fullPhone } from "./sitePages.js";
import { EMAIL, PHONE, SERVICE_SLUGS, getFooterPosts, getFooterServices } from "./siteLinks.js";

// siteLinks.js is een kleine kopie van wat de navbar, footer en het berichttabblad
// op elke pagina nodig hebben, zodat de grote datamodules (servicePages, posts,
// sitePages) niet in de hoofdbundel belanden. Deze test bewaakt dat ze gelijk blijven.
describe("siteLinks blijft gelijk aan de volledige data", () => {
  it("heeft dezelfde dienst-slugs", () => {
    expect(SERVICE_SLUGS).toEqual(fullSlugs);
  });

  it("heeft hetzelfde contactadres en telefoonnummer", () => {
    expect(EMAIL).toBe(fullEmail);
    expect(PHONE).toEqual(fullPhone);
  });

  it.each(["nl", "en"])("geeft de footer dezelfde dienstkolommen (%s)", (lang) => {
    const pages = getServicePages(lang);
    const expected = pages.map((p) => ({
      slug: p.slug,
      kind: !p.local ? "service" : p.scene?.startsWith("route-") ? "area" : "niche",
      title: p.card.title,
    }));
    expect(getFooterServices(lang)).toEqual(expected);
  });

  it.each(["nl", "en"])("geeft de footer dezelfde laatste artikelen (%s)", (lang) => {
    const expected = getLatestLocalizedPosts(5, lang).map((p) => ({ slug: p.slug, title: p.title }));
    expect(getFooterPosts(lang)).toEqual(expected);
  });
});
