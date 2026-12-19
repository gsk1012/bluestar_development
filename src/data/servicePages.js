// Dienstpagina's — hardcoded, NL+EN, net als posts.js. Elke pagina richt zich
// op één zoekvraag; de homepage blijft de algemene ingang die hiernaar linkt.
// Voeg je hier een pagina toe, dan wordt die vanzelf voorgerenderd en in de
// sitemap gezet (scripts/prerender.js).
//
// `sectionIcons` geeft elk onderwerp in `sections` een icoon, in dezelfde volgorde.
//
// Lokale en branchepagina's (local: true) hebben geen `included`/`sections` maar een
// gepinde scène onder de kop (components/local) en weinig tekst:
//   scene      route-amsterdam | route-utrecht | route-rotterdam | route-den-haag (de route, RouteScene)
//              of salon | painter | restaurant (de site in actie op een telefoon, PhoneScene)
//   story      werkgebied: { heading, intro, tip, more: { title, text } }
//              branche:    { heading, steps: [4 korte zinnen] }
//   price      { label, text, links }  de prijszin; **vet** en [link](/pad) werken
//
// Een branchepagina met bewijs uit de praktijk (website-laten-maken-schilder) mag naast
// scene/price/faq ook `sections` (+ `sectionIcons`) en het `case`-blok hebben.
//
// Tekst in `sections[].body`: alinea's gescheiden door een lege regel, regels
// die met "- " beginnen worden een lijst, **vet** en [link](/pad) werken inline.
// Houd prijzen en termijnen gelijk aan i18n/pricing en public/pricing.md.
//
// Optionele velden voor een lokale landingspagina (zie website-laten-maken-amsterdam; zonder
// heroImage, zoals website-laten-maken-utrecht, krijgt hij de gewone nachtlucht-kop):
//   heroImage  fotohero i.p.v. de bone kop: { src, srcSet: [{src, width}], width, height,
//              position, og, alt: { nl, en } }; ServicePage rendert dan PhotoHero
//   areaServed schema.org-gebied voor het Service-blok (standaard heel Nederland)
//   local      true = niet tonen in het Related-blok van andere dienstpagina's
//   related    slugs voor het Related-blok van déze pagina (standaard alle andere)
//   articles   slugs van blogartikelen (posts.js) voor "Lees ook" onder het Related-blok

const BASE = "https://bluestardevelopment.nl";

const pageData = [
  {
    slug: "website-laten-maken",
    updatedAt: "2026-12-15", // voor de sitemap; pas aan als de inhoud wijzigt
    icon: "website",
    serviceType: "Website laten maken",
    blocks: ["included", "case", "sections", "process", "faq", "related"],
    // Blogartikelen onder "Lees ook" (slugs uit posts.js), naast de dienstkaarten.
    articles: ["hoe-lang-duurt-website-laten-maken", "website-laten-maken-of-zelf-bouwen", "waarom-levert-mijn-website-geen-aanvragen-op"],
    sectionIcons: ["users", "gauge", "tag", "lifebuoy"],
    nl: {
      breadcrumb: "Website laten maken",
      metaTitle: "Website laten maken op maat | BlueStar",
      metaDescription:
        "Website laten maken die snel laadt, goed vindbaar is in Google en klanten oplevert. Eigen ontwerp, prijs in overleg en meestal binnen 4 tot 8 weken live.",
      heading: ["", "Website laten maken", " die klanten oplevert"],
      lead:
        "Wij ontwerpen en bouwen bedrijfswebsites op maat voor zzp'ers en het mkb: snel, vindbaar in Google en gemaakt om bezoekers te laten bellen, mailen of een offerte aanvragen.",
      intent: "Ik wil graag een website laten maken.",
      secondary: { label: "Bekijk de prijzen", href: "/prijzen" },
      panel: {
        price: { from: false, value: "In overleg", unit: "offerte op maat" },
        facts: ["Binnen 4 tot 8 weken live", "Eén vast aanspreekpunt", "30 dagen support na de lancering", "Hosting altijd inbegrepen"],
      },
      card: { title: "Website op maat", desc: "Een snelle, vindbare bedrijfswebsite met een eigen ontwerp." },
      included: {
        heading: ["Wat je ", "krijgt"],
        lead:
          "Bij een website op maat zit dit standaard in de prijs: je hoeft er niet apart om te vragen en er komt achteraf niets bij.",
        items: [
          {
            title: "Een eigen ontwerp",
            text: "Geen template, maar een ontwerp rond jouw merk, je klanten en wat zij op je site moeten kunnen doen.",
          },
          {
            title: "Snel op elk scherm",
            text: "Responsief gebouwd, met groene Lighthouse-scores (we streven naar 90+) op mobiel en desktop.",
          },
          {
            title: "Vindbaar in Google en AI",
            text: "Snelle pagina's, logische koppen, metadata en gestructureerde gegevens die Google én AI-assistenten als ChatGPT goed kunnen lezen, zodat ze je bedrijf kunnen noemen.",
          },
          {
            title: "Toegankelijk voor iedereen",
            text: "Gebouwd volgens WCAG AA, zodat je site ook werkt met een schermlezer of alleen een toetsenbord.",
          },
          {
            title: "Veilig online",
            text: "Een SSL-certificaat, hosting op een snel CDN en dagelijkse back-ups zijn standaard inbegrepen.",
          },
          {
            title: "Alles is van jou",
            text: "Na de oplevering dragen we alle bestanden aan je over. Je site is en blijft van jou.",
          },
        ],
      },
      sections: [
        {
          heading: "Voor wie bouwen we websites?",
          body: `We werken voor zzp'ers, kleine bedrijven en groeiende mkb-bedrijven door heel Nederland, met lokale pagina's voor [Amsterdam](/website-laten-maken-amsterdam), [Utrecht](/website-laten-maken-utrecht), [Rotterdam](/website-laten-maken-rotterdam) en [Den Haag](/website-laten-maken-den-haag), en voor [kappers](/website-laten-maken-kapper), [restaurants](/website-laten-maken-restaurant) en [schilders](/website-laten-maken-schilder). Denk aan een schilder of installateur die vaker gevonden wil worden in de regio, een adviesbureau dat professioneler wil overkomen, of een bedrijf waarvan de huidige site traag en verouderd is.\n\nWat ze gemeen hebben: de website moet iets opleveren. Meer aanvragen, betere klanten of minder tijd kwijt aan steeds dezelfde vragen. Daar ontwerpen we de site omheen.`,
        },
        {
          heading: "Waarom snelheid en vindbaarheid zo belangrijk zijn",
          body: `Google kijkt niet alleen naar wat er op je site staat, maar ook naar hoe snel en stabiel hij laadt. Die meetwaarden heten [Core Web Vitals](/blog/core-web-vitals-uitgelegd) en tellen mee voor je positie in de zoekresultaten. Een trage site staat daardoor op achterstand, ook als de inhoud goed is.\n\nBezoekers haken bovendien sneller af als een pagina lang laadt, zeker op mobiel. Daarom bouwen we met React en vooraf opgebouwde pagina's: de browser krijgt direct een complete pagina en hoeft weinig code te laden. Het resultaat is een site die op elk apparaat vlot aanvoelt.`,
        },
        {
          heading: "Wat kost een website laten maken?",
          body: `Wil je snel en eenvoudig online, dan begint een **basiswebsite bij €495 excl. btw**: één pagina met een contactformulier, hosting en SSL. Een **website op maat** prijzen we in overleg. Die prijs hangt af van het aantal pagina's, de functies die je nodig hebt en of je teksten en beelden al klaar zijn, zodat je alleen betaalt voor wat je gebruikt.\n\nVoor de start weet je precies wat je krijgt en wat het kost. Op de [prijzenpagina](/prijzen) lees je meer over de pakketten en wat de prijs bepaalt.`,
        },
        {
          heading: "Na de lancering",
          body: `Na de livegang krijg je 30 dagen gratis support. Daarna kun je kiezen voor [onderhoud en support](/website-onderhoud), vanaf €49 per maand: we houden de software up-to-date, installeren beveiligingspatches, controleren de back-ups en helpen bij technische vragen.`,
        },
      ],
      faq: {
        heading: ["Vragen over ", "websites"],
        items: [
          {
            question: "Hoe lang duurt het om een website te laten maken?",
            answer:
              "Een website op maat staat meestal binnen 4 tot 8 weken live. De exacte planning spreken we samen af; die hangt af van de omvang en van hoe snel teksten en beelden beschikbaar zijn. Na het eerste gesprek krijg je een concrete planning.",
          },
          {
            question: "Wat heb ik nodig om te beginnen?",
            answer:
              "Een idee van wat je site moet opleveren is genoeg om te starten. Heb je al een logo, huisstijl, teksten of foto's, dan nemen we die mee. Ontbreekt er nog iets, dan bespreken we hoe we dat invullen.",
          },
          {
            question: "Bouwen jullie met WordPress?",
            answer:
              "Nee. We bouwen met React en vooraf opgebouwde, statische pagina's. Daardoor laadt je site sneller en zijn er geen plug-ins die je steeds moet bijwerken en beveiligen.",
          },
          {
            question: "Kunnen AI-assistenten zoals ChatGPT mijn bedrijf noemen?",
            answer:
              "Steeds meer mensen vragen een AI-assistent als ChatGPT, Perplexity of Google AI om een aanrader. Daar letten we bij het bouwen op: met gestructureerde gegevens (schema), duidelijke antwoorden op de vragen van je klanten en schone HTML die een AI goed kan lezen. Garanderen dat je genoemd wordt kan niemand, maar zo vergroot je de kans.",
          },
          {
            question: "Is hosting inbegrepen?",
            answer:
              "Ja. Elke website draait op een snel CDN met een SSL-certificaat. Bij een website op maat horen daar ook dagelijkse back-ups bij.",
          },
          {
            question: "In welke regio werken jullie?",
            answer:
              "We werken voor ondernemers door heel Nederland. Projecten begeleiden we grotendeels op afstand, maar een persoonlijk gesprek is altijd mogelijk. Zit je in Amsterdam? Lees dan [website laten maken in Amsterdam](/website-laten-maken-amsterdam).",
          },
        ],
      },
    },
    en: {
      breadcrumb: "Website design",
      metaTitle: "Custom website design | BlueStar",
      metaDescription:
        "A website that loads fast, ranks well in Google and brings in customers. A design of your own, price by arrangement and usually live within 4 to 8 weeks.",
      heading: ["A ", "custom website", " that brings in customers"],
      lead:
        "We design and build custom business websites for freelancers and SMEs: fast, findable in Google and made to get visitors to call, email or request a quote.",
      intent: "I would like to have a website built.",
      secondary: { label: "View pricing", href: "/prijzen" },
      panel: {
        price: { from: false, value: "By arrangement", unit: "custom quote" },
        facts: ["Live within 4 to 8 weeks", "One fixed point of contact", "30 days of support after launch", "Hosting always included"],
      },
      card: { title: "Custom website", desc: "A fast, findable business website with its own design." },
      included: {
        heading: ["What you ", "get"],
        lead:
          "With a custom website this is included in the price as standard: you don't have to ask for it and nothing is added afterwards.",
        items: [
          { title: "A design of your own", text: "No template, but a design built around your brand, your customers and what they need to do on your site." },
          { title: "Fast on every screen", text: "Responsive, with green Lighthouse scores (we aim for 90+) on mobile and desktop." },
          { title: "Findable in Google and AI", text: "Fast pages, logical headings, metadata and structured data that Google and AI assistants like ChatGPT can read well, so they can mention your business." },
          { title: "Accessible to everyone", text: "Built to WCAG AA, so your site also works with a screen reader or just a keyboard." },
          { title: "Secure online", text: "An SSL certificate, hosting on a fast CDN and daily backups are included as standard." },
          { title: "It's all yours", text: "After delivery we hand over all files. Your site is and stays yours." },
        ],
      },
      sections: [
        {
          heading: "Who do we build websites for?",
          body: `We work for freelancers, small businesses and growing SMEs across the Netherlands, with local pages for [Amsterdam](/website-laten-maken-amsterdam), [Utrecht](/website-laten-maken-utrecht), [Rotterdam](/website-laten-maken-rotterdam) and [The Hague](/website-laten-maken-den-haag), and for [hairdressers](/website-laten-maken-kapper), [restaurants](/website-laten-maken-restaurant) and [painters](/website-laten-maken-schilder). Think of a painter or installer who wants to be found more often in their area, a consultancy that wants to come across more professionally, or a business whose current site is slow and outdated.\n\nWhat they have in common: the website has to deliver. More enquiries, better customers or less time spent answering the same questions. We design the site around that.`,
        },
        {
          heading: "Why speed and findability matter",
          body: `Google looks not only at what is on your site, but also at how fast and stable it loads. These measurements are called [Core Web Vitals](/blog/core-web-vitals-uitgelegd) and count towards your position in the search results. A slow site starts at a disadvantage, even when the content is good.\n\nVisitors also leave sooner when a page takes long to load, especially on mobile. That's why we build with React and prebuilt pages: the browser receives a complete page straight away and has little code to load. The result is a site that feels quick on every device.`,
        },
        {
          heading: "What does a website cost?",
          body: `If you want to get online quickly and simply, a **basic website starts at €495 excl. VAT**: one page with a contact form, hosting and SSL. A **custom website** is priced by arrangement. That price depends on the number of pages, the features you need and whether your copy and images are ready, so you only pay for what you use.\n\nBefore we start, you know exactly what you get and what it costs. The [pricing page](/prijzen) explains the packages and what determines the price.`,
        },
        {
          heading: "After launch",
          body: `After going live you get 30 days of free support. After that you can choose [maintenance and support](/website-onderhoud), from €49 per month: we keep the software up to date, install security patches, check the backups and help with technical questions.`,
        },
      ],
      faq: {
        heading: ["Questions about ", "websites"],
        items: [
          { question: "How long does it take to build a website?", answer: "A custom website is usually live within 4 to 8 weeks. We agree on the exact schedule together; the schedule depends on the scope and on how quickly copy and images are available. After the first conversation you get a concrete planning." },
          { question: "What do I need to get started?", answer: "An idea of what your site should achieve is enough to start. If you already have a logo, brand style, copy or photos, we'll use them. If something is missing, we'll discuss how to fill it in." },
          { question: "Do you build with WordPress?", answer: "No. We build with React and prebuilt, static pages. That makes your site faster and there are no plugins you constantly have to update and secure." },
          { question: "Can AI assistants like ChatGPT mention my business?", answer: "More and more people ask an AI assistant such as ChatGPT, Perplexity or Google AI for a recommendation. We take that into account when we build: with structured data (schema), clear answers to your customers' questions and clean HTML an AI can read well. Nobody can guarantee you'll be mentioned, but this improves your chances." },
          { question: "Is hosting included?", answer: "Yes. Every website runs on a fast CDN with an SSL certificate. A custom website also comes with daily backups." },
          { question: "Which region do you work in?", answer: "We work for businesses across the Netherlands. Projects are mostly guided remotely, but a face-to-face meeting is always possible. Based in Amsterdam? Read about [website design in Amsterdam](/website-laten-maken-amsterdam)." },
        ],
      },
    },
  },
  {
    slug: "website-laten-maken-amsterdam",
    updatedAt: "2026-12-15", // voor de sitemap; pas aan als de inhoud wijzigt
    icon: "website",
    serviceType: "Website laten maken in Amsterdam",
    // Lokale landingspagina: eigen stad in de Service-schema en een fotohero
    // (zie PhotoHero). `local` houdt hem uit het Related-blok van andere
    // dienstpagina's; `related` bepaalt de vier kaarten onderaan deze pagina.
    local: true,
    areaServed: [
      { "@type": "City", name: "Amsterdam" },
      { "@type": "Country", name: "Nederland" },
    ],
    related: ["website-laten-maken", "prijzen", "webapplicatie-laten-maken", "website-onderhoud"],
    // Foto (CC0, geen naamsvermelding nodig): Herengracht bij schemering.
    // `og` is de deelafbeelding van 1200×630 (scripts/og-images.mjs).
    heroImage: {
      src: "/amsterdam/herengracht-1600.webp",
      srcSet: [
        { src: "/amsterdam/herengracht-960.webp", width: 960 },
        { src: "/amsterdam/herengracht-1600.webp", width: 1600 },
        { src: "/amsterdam/herengracht-2560.webp", width: 2560 },
      ],
      width: 2560,
      height: 1917,
      position: "50% 42%",
      og: "/og/website-laten-maken-amsterdam.jpg",
      alt: {
        nl: "Grachtenpanden aan de Herengracht in Amsterdam bij schemering, met een sloep op het water",
        en: "Canal houses on the Herengracht in Amsterdam at dusk, with a small boat on the water",
      },
    },
    // Scène onder de kop (zie components/local): route-<stad> of een telefoon (salon, painter, restaurant).
    scene: "route-amsterdam",
    blocks: ["scene", "case", "faq"],
    // Blogartikelen onder "Lees ook" (slugs uit posts.js), naast de dienstkaarten.
    articles: ["website-vindbaar-maken-in-google", "hoe-lang-duurt-website-laten-maken", "website-laten-maken-zzp"],
    nl: {
      breadcrumb: "Website laten maken Amsterdam",
      metaTitle: "Website laten maken Amsterdam | BlueStar",
      metaDescription:
        "Website laten maken in Amsterdam? Lokaal webbureau voor webdesign en website bouwen op maat. Persoonlijk contact, meestal 4 tot 8 weken live.",
      heading: ["", "Website laten maken in Amsterdam", " bij een lokaal webbureau"],
      lead:
        "BlueStar Development zit in Amsterdam en bouwt snelle, goed vindbare websites op maat voor horeca, winkels, zzp'ers en creatieve bedrijven. Persoonlijk, met één vast aanspreekpunt.",
      intent: "Ik wil graag een website laten maken in Amsterdam.",
      secondary: { label: "Bekijk de prijzen", href: "/prijzen" },
      panel: {
        price: { from: false, value: "In overleg", unit: "offerte op maat" },
        facts: ["Gevestigd in Amsterdam", "Binnen 4 tot 8 weken live", "Eén vast aanspreekpunt", "Hosting altijd inbegrepen"],
      },
      card: { title: "Website in Amsterdam", desc: "Webdesign en website bouwen door een lokaal webbureau." },
      story: {"heading": ["Vanuit de grachten, ", "door heel Nederland"], "intro": "BlueStar zit in Amsterdam, dus je zit aan tafel met degene die je site bouwt, of je spreekt ons online. Nederlands en Engels naast elkaar kan als optionele aanvulling.", "tip": {"title": "Beter gevonden worden in Amsterdam", "text": "Google kijkt bij lokale zoekopdrachten naar relevantie, afstand en bekendheid. Afstand kun je niet veranderen, de andere twee wel. Maak een gratis Google Bedrijfsprofiel aan, vraag tevreden klanten om een review en noem je eigen buurt, zoals De Pijp, Noord of Nieuw-West."}, "more": {"title": "Zo werken we samen", "text": "We beginnen met een gesprek over je bedrijf, je klanten en wat de site moet doen. Daarna zie je de site tijdens het bouwen en kun je reageren voordat hij live gaat. De site is gemaakt om ook op een telefoon snel en prettig te werken."}},
      price: {"label": "Wat het kost", "text": "Een basiswebsite begint bij **€495** excl. btw, onderhoud vanaf **€49** per maand.", "links": "[Alle prijzen](/prijzen) · [Website laten maken](/website-laten-maken) · [Contact](/contact)"},
      faq: {
        heading: ["Vragen over een website in ", "Amsterdam"],
        items: [
          {
            question: "Kunnen we afspreken in Amsterdam?",
            answer:
              "Ja. BlueStar Development is gevestigd in Amsterdam, dus een persoonlijk gesprek is altijd mogelijk. Liever online of telefonisch? Dat kan ook. Het eerste gesprek is een kennismaking, waarin we je doelen en wensen doornemen.",
          },
          {
            question: "Werken jullie ook voor bedrijven buiten Amsterdam?",
            answer:
              "Ja. BlueStar Development is gevestigd in Amsterdam en werkt voor ondernemers in heel Nederland.",
          },
          {
            question: "Wat kost een website laten maken in Amsterdam?",
            answer:
              "Een basiswebsite begint bij €495 excl. btw. Een website op maat prijzen we in overleg, omdat de prijs afhangt van het aantal pagina's, de functies en of je teksten en beelden klaar zijn. Alle prijzen staan op de [prijzenpagina](/prijzen).",
          },
          {
            question: "Hoe lang duurt het om een website te laten bouwen?",
            answer:
              "Een website op maat staat meestal binnen 4 tot 8 weken live. De exacte planning spreken we samen af en hangt af van de omvang en van hoe snel teksten en beelden beschikbaar zijn.",
          },
          {
            question: "Bouwen jullie ook webshops?",
            answer:
              "Nee. We bouwen bedrijfswebsites en webapplicaties, geen webshops. Voor een winkel maken we wel een digitale etalage met assortiment, adres en openingstijden.",
          },
          {
            question: "Kan mijn website ook in het Engels?",
            answer:
              "Ja, een tweede taal (Nederlands en Engels) is een optionele aanvulling die we vooraf met je afspreken. Handig als je Amsterdamse bezoekers uit het buitenland hebt.",
          },
          {
            question: "Hoe word ik beter gevonden door klanten in Amsterdam?",
            answer:
              "Dat begint bij een snelle, mobielvriendelijke site waarop duidelijk staat waar je zit en wie je helpt. Wij bouwen dat in, inclusief goede koppen, metadata en schone HTML. Lees meer in [je website vindbaar maken in Google](/blog/website-vindbaar-maken-in-google).",
          },
        ],
      },
    },
    en: {
      breadcrumb: "Website design Amsterdam",
      metaTitle: "Website design in Amsterdam | BlueStar",
      metaDescription:
        "Website design in Amsterdam by a local web agency. Custom websites, meet in person, price by arrangement and usually live within 4 to 8 weeks.",
      heading: ["", "Website design in Amsterdam", " from a local web agency"],
      lead:
        "BlueStar Development is based in Amsterdam and builds fast, easy-to-find custom websites for restaurants, shops, freelancers and creative businesses. In person, with one fixed point of contact.",
      intent: "I would like to have a website built in Amsterdam.",
      secondary: { label: "View pricing", href: "/prijzen" },
      panel: {
        price: { from: false, value: "By arrangement", unit: "custom quote" },
        facts: ["Based in Amsterdam", "Live within 4 to 8 weeks", "One fixed point of contact", "Hosting always included"],
      },
      card: { title: "Website in Amsterdam", desc: "Web design and website development by a local web agency." },
      story: {"heading": ["From the canals, ", "across the Netherlands"], "intro": "BlueStar is based in Amsterdam, so you sit down with the person who builds your site, or meet us online. Dutch and English side by side is possible as an optional extra.", "tip": {"title": "Getting found in Amsterdam", "text": "For local searches Google looks at relevance, distance and prominence. You can't change the distance, but you can change the other two. Set up a free Google Business Profile, ask happy customers for a review and name your own area, such as De Pijp, Noord or Nieuw-West."}, "more": {"title": "How we work together", "text": "We start with a conversation about your business, your customers and what the site needs to do. You then see the site while it's being built and can respond before it goes live. It's made to work quickly and comfortably on a phone too."}},
      price: {"label": "What it costs", "text": "A basic website starts at **€495** excl. VAT, maintenance from **€49** per month.", "links": "[All prices](/prijzen) · [Website design](/website-laten-maken) · [Contact](/contact)"},
      faq: {
        heading: ["Questions about a website in ", "Amsterdam"],
        items: [
          { question: "Can we meet in Amsterdam?", answer: "Yes. BlueStar Development is based in Amsterdam, so a face-to-face meeting is always possible. Prefer online or by phone? That works too. The first conversation is an introduction, where we go through your goals and wishes." },
          { question: "Do you also work for businesses outside Amsterdam?", answer: "Yes. BlueStar Development is based in Amsterdam and works for businesses across the Netherlands." },
          { question: "What does a website in Amsterdam cost?", answer: "A basic website starts at €495 excl. VAT. A custom website is priced by arrangement, because the price depends on the number of pages, the features and whether your copy and images are ready. All prices are on the [pricing page](/prijzen)." },
          { question: "How long does it take to build a website?", answer: "A custom website is usually live within 4 to 8 weeks. We agree on the exact schedule together; it depends on the scope and on how quickly copy and images are available." },
          { question: "Do you also build web shops?", answer: "No. We build business websites and web applications, not web shops. For a shop we can make a digital shop window with your range, address and opening hours." },
          { question: "Can my website be in English too?", answer: "Yes, a second language (Dutch and English) is an optional extra that we agree on up front. Handy if you have visitors from abroad in Amsterdam." },
          { question: "How do I get found by customers in Amsterdam?", answer: "It starts with a fast, mobile-friendly site that makes clear where you are and who you help. We build that in, including good headings, metadata and clean HTML. Read more in [making your website findable in Google](/blog/website-vindbaar-maken-in-google)." },
        ],
      },
    },
  },
  {
    slug: "website-laten-maken-utrecht",
    updatedAt: "2026-12-15", // voor de sitemap; pas aan als de inhoud wijzigt
    icon: "website",
    serviceType: "Website laten maken in Utrecht",
    // Lokale landingspagina met fotohero (zie PhotoHero). BlueStar zit in
    // Amsterdam, dus de pagina zegt eerlijk dat we voor Utrecht op afstand werken.
    local: true,
    // Niet indexeren (2026-12-19): te veel overlap met de andere stadpagina's,
    // Google liet ze liggen. Blijft bereikbaar op de site, niet in de sitemap.
    noindex: true,
    areaServed: [
      { "@type": "City", name: "Utrecht" },
      { "@type": "Country", name: "Nederland" },
    ],
    related: ["website-laten-maken", "prijzen", "webapplicatie-laten-maken", "website-onderhoud"],
    // Foto (CC0, geen naamsvermelding nodig): Oudegracht met de Bakkersbrug.
    heroImage: {
      src: "/utrecht/oudegracht-1600.webp",
      srcSet: [
        { src: "/utrecht/oudegracht-960.webp", width: 960 },
        { src: "/utrecht/oudegracht-1600.webp", width: 1600 },
        { src: "/utrecht/oudegracht-2560.webp", width: 2560 },
      ],
      width: 2560,
      height: 1711,
      position: "50% 45%",
      og: "/og/website-laten-maken-utrecht.jpg",
      alt: {
        nl: "De Oudegracht in Utrecht op een zonnige dag, met werfkelders, rode parasols en gevels langs het water",
        en: "The Oudegracht canal in Utrecht on a sunny day, with wharf cellars, red parasols and facades along the water",
      },
    },
    // Scène onder de kop (zie components/local): route-<stad> of een telefoon (salon, painter, restaurant).
    scene: "route-utrecht",
    blocks: ["scene", "faq"],
    articles: ["website-vindbaar-maken-in-google", "hoe-lang-duurt-website-laten-maken", "website-laten-maken-zzp"],
    nl: {
      breadcrumb: "Website laten maken Utrecht",
      metaTitle: "Website laten maken Utrecht | BlueStar",
      metaDescription:
        "Website laten maken in Utrecht? BlueStar werkt vanuit Amsterdam op afstand voor Utrechtse ondernemers. Op maat en lokaal vindbaar.",
      heading: ["", "Website laten maken in Utrecht", " voor lokale ondernemers"],
      lead:
        "Je klanten zoeken in Utrecht, vaak in je eigen buurt. Wij bouwen websites op maat die dat laten zien en werken vanuit Amsterdam op afstand. Een gesprek kan online of in Amsterdam.",
      intent: "Ik wil graag een website laten maken in Utrecht.",
      secondary: { label: "Bekijk de prijzen", href: "/prijzen" },
      panel: {
        price: { from: false, value: "In overleg", unit: "offerte op maat" },
        facts: ["Werkt op afstand vanuit Amsterdam", "Gesprek online of in Amsterdam", "Vooraf duidelijke afspraken", "Hosting altijd inbegrepen"],
      },
      card: { title: "Website in Utrecht", desc: "Een website voor ondernemers in Utrecht, gebouwd op afstand." },
      story: {"heading": ["Van Amsterdam ", "naar de Dom"], "intro": "We werken op afstand vanuit Amsterdam en hebben geen kantoor in Utrecht. Kennismaken doen we online of in Amsterdam, je hebt één vast aanspreekpunt en je site staat meestal binnen 4 tot 8 weken live.", "tip": {"title": "Beter gevonden worden in Utrecht", "text": "Google kijkt bij lokale zoekopdrachten naar relevantie, afstand en bekendheid. Afstand kun je niet veranderen, de andere twee wel. Maak een gratis Google Bedrijfsprofiel aan, vraag tevreden klanten om een review en noem de wijken waar je echt werkt, zoals Lombok, Wittevrouwen of Leidsche Rijn."}, "more": {"title": "Zo werken we samen", "text": "We beginnen met een gesprek over je bedrijf, je klanten en wat de site moet doen. Daarna zie je de site tijdens het bouwen en kun je reageren voordat hij live gaat. De site is gemaakt om ook op een telefoon snel en prettig te werken."}},
      price: {"label": "Wat het kost", "text": "Een basiswebsite begint bij **€495** excl. btw, onderhoud vanaf **€49** per maand.", "links": "[Alle prijzen](/prijzen) · [Website laten maken](/website-laten-maken) · [Contact](/contact)"},
      faq: {
        heading: ["Vragen over een website in ", "Utrecht"],
        items: [
          {
            question: "Hebben jullie een kantoor in Utrecht?",
            answer:
              "Nee. BlueStar Development is gevestigd in Amsterdam en werkt voor Utrechtse ondernemers op afstand. Een gesprek kan online of in Amsterdam.",
          },
          {
            question: "Heb ik teksten en foto's nodig om te beginnen?",
            answer:
              "Niet vooraf. Heb je ze al, dan gebruiken we ze. Ontbreekt er iets, dan bespreken we hoe we dat invullen. Eigen foto's van je zaak, team of werk maken een site persoonlijker dan stockfoto's.",
          },
          {
            question: "Hoe word ik beter gevonden in Utrecht?",
            answer:
              "Begin met een compleet Google Bedrijfsprofiel en een snelle, mobielvriendelijke site waarop duidelijk staat waar je zit en wie je helpt. Lees meer in [je website vindbaar maken in Google](/blog/website-vindbaar-maken-in-google).",
          },
          {
            question: "Heb ik een Google Bedrijfsprofiel nodig?",
            answer:
              "Voor een bedrijf met lokale klanten is het naast je website de belangrijkste plek om gevonden te worden. Het is gratis. Gebruik dezelfde naam, hetzelfde adres en telefoonnummer en de link naar je site.",
          },
          {
            question: "Kan ik klein beginnen en later uitbreiden?",
            answer:
              "Ja. Wat past bij een eerste site en wat bij een uitgebreidere, zie je op de [prijzenpagina](/prijzen).",
          },
        ],
      },
    },
    en: {
      breadcrumb: "Website design Utrecht",
      metaTitle: "Website design in Utrecht | BlueStar",
      metaDescription:
        "Website design in Utrecht? BlueStar works remotely from Amsterdam for Utrecht businesses. Custom built and easy to find locally.",
      heading: ["", "Website design in Utrecht", " for local businesses"],
      lead:
        "Your customers search in Utrecht, often in your own neighbourhood. We build custom websites that show that and work remotely from Amsterdam. A meeting can be online or in Amsterdam.",
      intent: "I would like to have a website built in Utrecht.",
      secondary: { label: "View pricing", href: "/prijzen" },
      panel: {
        price: { from: false, value: "By arrangement", unit: "custom quote" },
        facts: ["Works remotely from Amsterdam", "Meeting online or in Amsterdam", "Clear agreements up front", "Hosting always included"],
      },
      card: { title: "Website in Utrecht", desc: "A website for businesses in Utrecht, built remotely." },
      story: {"heading": ["From Amsterdam ", "to the Dom"], "intro": "We work remotely from Amsterdam and don't have an office in Utrecht. We meet online or in Amsterdam, you have one fixed point of contact and your site is usually live within 4 to 8 weeks.", "tip": {"title": "Getting found in Utrecht", "text": "For local searches Google looks at relevance, distance and prominence. You can't change the distance, but you can change the other two. Set up a free Google Business Profile, ask happy customers for a review and name the areas you really work in, such as Lombok, Wittevrouwen or Leidsche Rijn."}, "more": {"title": "How we work together", "text": "We start with a conversation about your business, your customers and what the site needs to do. You then see the site while it's being built and can respond before it goes live. It's made to work quickly and comfortably on a phone too."}},
      price: {"label": "What it costs", "text": "A basic website starts at **€495** excl. VAT, maintenance from **€49** per month.", "links": "[All prices](/prijzen) · [Website design](/website-laten-maken) · [Contact](/contact)"},
      faq: {
        heading: ["Questions about a website in ", "Utrecht"],
        items: [
          { question: "Do you have an office in Utrecht?", answer: "No. BlueStar Development is based in Amsterdam and works remotely for Utrecht businesses. A meeting can be online or in Amsterdam." },
          { question: "Do I need copy and photos to get started?", answer: "Not up front. If you have them, we'll use them. If something is missing, we'll discuss how to fill it in. Your own photos of your business, team or work make a site more personal than stock photos." },
          { question: "How do I get found better in Utrecht?", answer: "Start with a complete Google Business Profile and a fast, mobile-friendly site that makes clear where you are and who you help. Read more in [making your website findable in Google](/blog/website-vindbaar-maken-in-google)." },
          { question: "Do I need a Google Business Profile?", answer: "For a business with local customers it is, next to your website, the most important place to be found. It's free. Use the same name, address and phone number and a link to your site." },
          { question: "Can I start small and expand later?", answer: "Yes. What fits a first site and what fits a larger one is on the [pricing page](/prijzen)." },
        ],
      },
    },
  },
  {
    slug: "website-laten-maken-rotterdam",
    updatedAt: "2026-12-15", // voor de sitemap; pas aan als de inhoud wijzigt
    icon: "website",
    serviceType: "Website laten maken in Rotterdam",
    // Lokale landingspagina met fotohero (zie PhotoHero) (zie website-laten-maken-utrecht).
    local: true,
    // Niet indexeren (2026-12-19): te veel overlap met de andere stadpagina's,
    // Google liet ze liggen. Blijft bereikbaar op de site, niet in de sitemap.
    noindex: true,
    areaServed: [
      { "@type": "City", name: "Rotterdam" },
      { "@type": "Country", name: "Nederland" },
    ],
    related: ["website-laten-maken", "prijzen", "webapplicatie-laten-maken", "website-onderhoud"],
    // Foto (CC0, geen naamsvermelding nodig): de Erasmusbrug in de schemering.
    heroImage: {
      src: "/rotterdam/erasmusbrug-1600.webp",
      srcSet: [
        { src: "/rotterdam/erasmusbrug-960.webp", width: 960 },
        { src: "/rotterdam/erasmusbrug-1600.webp", width: 1600 },
        { src: "/rotterdam/erasmusbrug-2560.webp", width: 2560 },
      ],
      width: 2560,
      height: 1707,
      position: "50% 50%",
      og: "/og/website-laten-maken-rotterdam.jpg",
      alt: {
        nl: "De Erasmusbrug en de torens van Rotterdam aan de Nieuwe Maas in de schemering",
        en: "The Erasmus Bridge and the Rotterdam towers on the Nieuwe Maas at dusk",
      },
    },
    // Scène onder de kop (zie components/local): route-<stad> of een telefoon (salon, painter, restaurant).
    scene: "route-rotterdam",
    blocks: ["scene", "faq"],
    articles: ["website-vindbaar-maken-in-google", "website-laten-maken-zzp", "waarom-levert-mijn-website-geen-aanvragen-op"],
    nl: {
      breadcrumb: "Website laten maken Rotterdam",
      metaTitle: "Website laten maken Rotterdam | BlueStar",
      metaDescription:
        "Website laten maken in Rotterdam? BlueStar werkt vanuit Amsterdam op afstand voor Rotterdamse ondernemers en vakbedrijven. Op maat en lokaal vindbaar.",
      heading: ["", "Website laten maken in Rotterdam", " voor vakmensen en bedrijven"],
      lead:
        "Veel Rotterdamse bedrijven werken bij hun klanten, verspreid over de stad en de regio. Wij bouwen websites op maat die dat duidelijk maken en werken vanuit Amsterdam op afstand. Een gesprek kan online of in Amsterdam.",
      intent: "Ik wil graag een website laten maken in Rotterdam.",
      secondary: { label: "Bekijk de prijzen", href: "/prijzen" },
      panel: {
        price: { from: false, value: "In overleg", unit: "offerte op maat" },
        facts: ["Werkt op afstand vanuit Amsterdam", "Gesprek online of in Amsterdam", "Eén vast aanspreekpunt", "Hosting altijd inbegrepen"],
      },
      card: { title: "Website in Rotterdam", desc: "Een website voor ondernemers in Rotterdam, gebouwd op afstand." },
      story: {"heading": ["Van Amsterdam ", "naar de Maas"], "intro": "BlueStar zit in Amsterdam en werkt op afstand; het gesprek is online of in Amsterdam. Je hebt één aanspreekpunt en je site staat meestal binnen 4 tot 8 weken live.", "tip": {"title": "Meer aanvragen uit Rotterdam", "text": "Geef elke soort klus een eigen pagina en houd het offerteformulier kort, zodat het ook op een telefoon snel klaar is. Noem de wijken en plaatsen waar je echt komt, zoals Kralingen, Delfshaven of Schiedam, en zet je Google Bedrijfsprofiel aan."}, "more": {"title": "Zo werken we samen", "text": "We beginnen met een gesprek over je werk, je regio en welke klussen je vaker wilt doen. Daarna zie je de site tijdens het bouwen en kun je reageren voordat hij live gaat. Na de kennismaking loopt alles via mail en telefoon."}},
      price: {"label": "Wat het kost", "text": "Een basiswebsite begint bij **€495** excl. btw, onderhoud vanaf **€49** per maand.", "links": "[Alle prijzen](/prijzen) · [Website laten maken](/website-laten-maken) · [Contact](/contact)"},
      faq: {
        heading: ["Vragen over een website in ", "Rotterdam"],
        items: [
          {
            question: "Zitten jullie in Rotterdam?",
            answer:
              "Nee, BlueStar Development is gevestigd in Amsterdam. We werken voor Rotterdamse ondernemers op afstand. Een gesprek kan online of in Amsterdam.",
          },
          {
            question: "Ik werk bij klanten in heel de regio. Wat zet ik op mijn site?",
            answer:
              "Noem de wijken en plaatsen waar je echt komt en voor welke klussen. In je Google Bedrijfsprofiel stel je dan een werkgebied in in plaats van een adres, zodat site en profiel hetzelfde zeggen.",
          },
          {
            question: "Is een tweetalige website mogelijk?",
            answer:
              "Ja, Nederlands en Engels naast elkaar is een optionele aanvulling die we vooraf met je afspreken.",
          },
          {
            question: "Hoe verloopt de samenwerking op afstand?",
            answer:
              "Na een kennismaking online of in Amsterdam loopt alles via mail en telefoon, met één vast aanspreekpunt en een reactie binnen 24 uur. Je ziet de site tijdens het bouwen en reageert voordat hij live gaat.",
          },
          {
            question: "Hoe krijg ik meer offerteaanvragen via mijn site?",
            answer:
              "Met een duidelijke pagina per soort klus, een korte aanvraagroute en een site die snel laadt op mobiel. Lees meer in [waarom je website geen aanvragen oplevert](/blog/waarom-levert-mijn-website-geen-aanvragen-op).",
          },
        ],
      },
    },
    en: {
      breadcrumb: "Website design Rotterdam",
      metaTitle: "Website design in Rotterdam | BlueStar",
      metaDescription:
        "Website design in Rotterdam? BlueStar works remotely from Amsterdam for Rotterdam businesses and trades. Custom built and easy to find locally.",
      heading: ["", "Website design in Rotterdam", " for tradespeople and businesses"],
      lead:
        "Many Rotterdam businesses work at their customers' sites, spread across the city and the region. We build custom websites that make that clear and work remotely from Amsterdam. A meeting can be online or in Amsterdam.",
      intent: "I would like to have a website built in Rotterdam.",
      secondary: { label: "View pricing", href: "/prijzen" },
      panel: {
        price: { from: false, value: "By arrangement", unit: "custom quote" },
        facts: ["Works remotely from Amsterdam", "Meeting online or in Amsterdam", "One fixed point of contact", "Hosting always included"],
      },
      card: { title: "Website in Rotterdam", desc: "A website for businesses in Rotterdam, built remotely." },
      story: {"heading": ["From Amsterdam ", "to the Maas"], "intro": "BlueStar is based in Amsterdam and works remotely; we meet online or in Amsterdam. You have one point of contact and your site is usually live within 4 to 8 weeks.", "tip": {"title": "More enquiries from Rotterdam", "text": "Give each type of job its own page and keep the quote form short, so it's quick to send on a phone. Name the districts and towns where you really work, such as Kralingen, Delfshaven or Schiedam, and set up your Google Business Profile."}, "more": {"title": "How we work together", "text": "We start with a conversation about your work, your region and which jobs you'd like more of. You then see the site while it's being built and can respond before it goes live. After the introduction everything runs by email and phone."}},
      price: {"label": "What it costs", "text": "A basic website starts at **€495** excl. VAT, maintenance from **€49** per month.", "links": "[All prices](/prijzen) · [Website design](/website-laten-maken) · [Contact](/contact)"},
      faq: {
        heading: ["Questions about a website in ", "Rotterdam"],
        items: [
          { question: "Are you based in Rotterdam?", answer: "No, BlueStar Development is based in Amsterdam. We work remotely for Rotterdam businesses. A meeting can be online or in Amsterdam." },
          { question: "I work at customers' sites across the region. What do I put on my site?", answer: "Name the districts and towns where you really go and for which jobs. In your Google Business Profile you then set a service area instead of an address, so site and profile say the same thing." },
          { question: "Is a bilingual website possible?", answer: "Yes, Dutch and English side by side is an optional extra that we agree on up front." },
          { question: "How does working remotely go?", answer: "After an introduction online or in Amsterdam, everything runs by email and phone, with one fixed point of contact and a reply within 24 hours. You see the site while it's being built and respond before it goes live." },
          { question: "How do I get more quote requests through my site?", answer: "With a clear page per type of job, a short request route and a site that loads fast on mobile. Read more in [why your website doesn't bring in enquiries](/blog/waarom-levert-mijn-website-geen-aanvragen-op)." },
        ],
      },
    },
  },
  {
    slug: "website-laten-maken-den-haag",
    updatedAt: "2026-12-15", // voor de sitemap; pas aan als de inhoud wijzigt
    icon: "website",
    serviceType: "Website laten maken in Den Haag",
    local: true,
    // Niet indexeren (2026-12-19): te veel overlap met de andere stadpagina's,
    // Google liet ze liggen. Blijft bereikbaar op de site, niet in de sitemap.
    noindex: true,
    areaServed: [
      { "@type": "City", name: "Den Haag" },
      { "@type": "Country", name: "Nederland" },
    ],
    related: ["website-laten-maken", "prijzen", "webapplicatie-laten-maken", "website-onderhoud"],
    // Foto (CC0, geen naamsvermelding nodig): het Binnenhof aan de Hofvijver.
    heroImage: {
      src: "/den-haag/hofvijver-1600.webp",
      srcSet: [
        { src: "/den-haag/hofvijver-960.webp", width: 960 },
        { src: "/den-haag/hofvijver-1600.webp", width: 1600 },
        { src: "/den-haag/hofvijver-2560.webp", width: 2560 },
      ],
      width: 2560,
      height: 1826,
      position: "50% 45%",
      og: "/og/website-laten-maken-den-haag.jpg",
      alt: {
        nl: "Het Binnenhof aan de Hofvijver in Den Haag, met een gans op de kade",
        en: "The Binnenhof on the Hofvijver pond in The Hague, with a goose on the quay",
      },
    },
    scene: "route-den-haag",
    blocks: ["scene", "faq"],
    articles: ["website-vindbaar-maken-in-google", "hoe-lang-duurt-website-laten-maken", "website-laten-maken-zzp"],
    nl: {
      breadcrumb: "Website laten maken Den Haag",
      metaTitle: "Website laten maken Den Haag | BlueStar",
      metaDescription: "Website laten maken in Den Haag? BlueStar werkt vanuit Amsterdam op afstand voor Haagse ondernemers en praktijken. Op maat en lokaal vindbaar.",
      heading: ["", "Website laten maken in Den Haag", " voor ondernemers en praktijken"],
      lead: "Je klanten willen snel zien wat je doet, waar je werkt en hoe ze een afspraak maken. Wij bouwen websites op maat die dat duidelijk maken en werken vanuit Amsterdam op afstand. Een gesprek kan online of in Amsterdam.",
      intent: "Ik wil graag een website laten maken in Den Haag.",
      secondary: {"label": "Bekijk de prijzen", "href": "/prijzen"},
      panel: {"price": {"from": false, "value": "In overleg", "unit": "offerte op maat"}, "facts": ["Werkt op afstand vanuit Amsterdam", "Gesprek online of in Amsterdam", "Eén vast aanspreekpunt", "Hosting altijd inbegrepen"]},
      card: {"title": "Website in Den Haag", "desc": "Een website voor ondernemers in Den Haag, gebouwd op afstand."},
      story: {"heading": ["Van Amsterdam ", "naar de Hofvijver"], "intro": "We werken op afstand vanuit Amsterdam en hebben geen kantoor in Den Haag. Kennismaken doen we online of in Amsterdam, je hebt één vast aanspreekpunt en je site staat meestal binnen 4 tot 8 weken live.", "tip": {"title": "Duidelijk voor je Haagse klanten", "text": "Zet bovenaan wat je doet, in welke wijken je werkt, zoals het Zeeheldenkwartier, Loosduinen of Ypenburg, en hoe iemand je bereikt. Komen er ook klanten die geen Nederlands spreken, dan kan een Engelse versie naast de Nederlandse als optionele aanvulling."}, "more": {"title": "Zo werken we samen", "text": "We beginnen met een gesprek over je bedrijf, je klanten en wat de site moet doen. Daarna zie je de site tijdens het bouwen en kun je reageren voordat hij live gaat. De site is gemaakt om ook op een telefoon snel en prettig te werken."}},
      faq: {
        heading: ["Vragen over een website in ", "Den Haag"],
        items: [
          {"question": "Is BlueStar in Den Haag gevestigd?", "answer": "Nee, BlueStar Development is gevestigd in Amsterdam. We werken voor Haagse ondernemers op afstand. Een gesprek kan online of in Amsterdam."},
          {"question": "Kan mijn site ook in het Engels?", "answer": "Ja. Nederlands en Engels naast elkaar is een optionele aanvulling die we vooraf met je afspreken."},
          {"question": "Wat zet ik op de site van een praktijk of dienstverlener?", "answer": "Wat je doet en voor wie, waar je zit, wanneer je bereikbaar bent en hoe iemand een afspraak maakt. Houd medische of andere gevoelige gegevens uit een gewoon contactformulier."},
          {"question": "Werkt mijn site ook goed op een telefoon?", "answer": "Ja. We bouwen eerst voor het kleine scherm, zodat adres, openingstijden en de contactknop snel te vinden zijn."},
          {"question": "Hoe word ik gevonden in mijn eigen wijk?", "answer": "Noem de wijken waar je echt werkt en vul je Google Bedrijfsprofiel compleet in. Lees meer in [je website vindbaar maken in Google](/blog/website-vindbaar-maken-in-google)."},
        ],
      },
      price: {"label": "Wat het kost", "text": "Een basiswebsite begint bij **€495** excl. btw, onderhoud vanaf **€49** per maand.", "links": "[Alle prijzen](/prijzen) · [Website laten maken](/website-laten-maken) · [Contact](/contact)"},
    },
    en: {
      breadcrumb: "Website design The Hague",
      metaTitle: "Website design in The Hague | BlueStar",
      metaDescription: "Website design in The Hague? BlueStar works remotely from Amsterdam for businesses and practices in The Hague. Custom built and easy to find.",
      heading: ["", "Website design in The Hague", " for businesses and practices"],
      lead: "Your customers want to see quickly what you do, where you work and how to book. We build custom websites that make that clear and work remotely from Amsterdam. A meeting can be online or in Amsterdam.",
      intent: "I would like to have a website built in The Hague.",
      secondary: {"label": "View pricing", "href": "/prijzen"},
      panel: {"price": {"from": false, "value": "By arrangement", "unit": "custom quote"}, "facts": ["Works remotely from Amsterdam", "Meeting online or in Amsterdam", "One fixed point of contact", "Hosting always included"]},
      card: {"title": "Website in The Hague", "desc": "A website for businesses in The Hague, built remotely."},
      story: {"heading": ["From Amsterdam ", "to the Hofvijver"], "intro": "We work remotely from Amsterdam and don't have an office in The Hague. We meet online or in Amsterdam, you have one fixed point of contact and your site is usually live within 4 to 8 weeks.", "tip": {"title": "Clear for your customers in The Hague", "text": "Put what you do at the top, the areas you work in, such as Zeeheldenkwartier, Loosduinen or Ypenburg, and how to reach you. If you also serve people who don't speak Dutch, an English version next to the Dutch one is an optional extra."}, "more": {"title": "How we work together", "text": "We start with a conversation about your business, your customers and what the site needs to do. You then see the site while it's being built and can respond before it goes live. It's made to work quickly and comfortably on a phone too."}},
      faq: {
        heading: ["Questions about a website in ", "The Hague"],
        items: [
          {"question": "Is BlueStar based in The Hague?", "answer": "No, BlueStar Development is based in Amsterdam. We work remotely for businesses in The Hague. A meeting can be online or in Amsterdam."},
          {"question": "Can my site be in English too?", "answer": "Yes. Dutch and English side by side is an optional extra that we agree on up front."},
          {"question": "What goes on the site of a practice or service provider?", "answer": "What you do and for whom, where you are, when you can be reached and how to book. Keep medical or other sensitive details out of an ordinary contact form."},
          {"question": "Will my site work well on a phone?", "answer": "Yes. We build for the small screen first, so address, opening hours and the contact button are quick to find."},
          {"question": "How do I get found in my own area?", "answer": "Name the areas where you really work and complete your Google Business Profile. Read more in [making your website findable in Google](/blog/website-vindbaar-maken-in-google)."},
        ],
      },
      price: {"label": "What it costs", "text": "A basic website starts at **€495** excl. VAT, maintenance from **€49** per month.", "links": "[All prices](/prijzen) · [Website design](/website-laten-maken) · [Contact](/contact)"},
    },
  },
  {
    slug: "website-laten-maken-kapper",
    updatedAt: "2026-12-15", // voor de sitemap; pas aan als de inhoud wijzigt
    icon: "website",
    serviceType: "Website laten maken voor kappers",
    // Branchepagina zonder foto (nachtlucht-kop). Geen areaServed: de pagina geldt voor heel Nederland.
    local: true,
    // Lijntekening naast de kop (zie NicheArt in ServicePage): geen foto, wel een eigen gezicht.
    heroArt: "barberpole",
    related: ["website-laten-maken", "prijzen", "webapplicatie-laten-maken", "website-onderhoud"],
    // Scène onder de kop (zie components/local): route-<stad> of een telefoon (salon, painter, restaurant).
    scene: "salon",
    blocks: ["scene", "price", "faq"],
    articles: ["website-vindbaar-maken-in-google", "wat-kost-een-website-per-jaar", "website-laten-maken-zzp"],
    nl: {
      breadcrumb: "Website laten maken kappers",
      metaTitle: "Website laten maken voor kappers | BlueStar",
      metaDescription:
        "Website laten maken voor je kapperszaak? Met prijslijst, openingstijden, je werk en een link om af te spreken. Snel op mobiel, vanaf €495.",
      heading: ["Website laten maken voor ", "kappers"],
      lead:
        "Een kapperswebsite hoeft niet groot te zijn, maar moet drie dingen doen: laten zien wat je kunt, duidelijk maken wat het kost en een klant in een paar tikken laten afspreken.",
      intent: "Ik wil graag een website laten maken voor mijn kapperszaak.",
      secondary: { label: "Bekijk de prijzen", href: "/prijzen" },
      panel: {
        price: { from: true, value: "€495", unit: "basiswebsite, excl. btw" },
        facts: ["Prijslijst en openingstijden direct zichtbaar", "Knop of link naar je afspraaksysteem", "Je beste werk als snelle foto's", "Hosting altijd inbegrepen"],
      },
      card: { title: "Website voor kappers", desc: "Een snelle site met prijslijst, werk en afspraak voor je kapperszaak." },
      story: {"heading": ["Wat een klant ", "op de telefoon ziet"], "steps": ["Bovenaan: tot hoe laat je open bent en één knop om af te spreken.", "De prijslijst als tekst, leesbaar zonder in te zoomen.", "De knop opent het afspraaksysteem dat je al gebruikt.", "Je werk in beeld, snel geladen, met een link naar Instagram."]},
      price: {"label": "Wat het kost", "text": "Voor een zelfstandige kapper is een basiswebsite vaak genoeg: vanaf **€495** excl. btw. Een salon met team krijgt een website op maat, in overleg geprijsd. Onderhoud kost vanaf **€49** per maand, hosting inbegrepen.", "links": "Alles staat op de [prijzenpagina](/prijzen)."},
      faq: {
        heading: ["Vragen van ", "kappers"],
        items: [
          {
            question: "Kunnen klanten via mijn website een afspraak boeken?",
            answer:
              "Ja, via een duidelijke knop of link naar je bestaande afspraaksysteem. Heb je er nog geen, dan kunnen klanten bellen of mailen. Een eigen boekingssysteem is maatwerk.",
          },
          {
            question: "Kan ik mijn Instagram op de website tonen?",
            answer:
              "Ja, maar liever niet als live feed: dat vertraagt de site. We zetten een selectie van je beste foto's als gewone afbeeldingen op de pagina en linken naar je Instagram-account.",
          },
          {
            question: "Is een basiswebsite genoeg voor een kapper?",
            answer:
              "Voor een zelfstandige kapper vaak wel: één pagina met prijslijst, werk, openingstijden, adres en contactformulier. Extra pagina's, zoekmachine-optimalisatie en support na de lancering zitten er niet in. Daarvoor is de website op maat.",
          },
          {
            question: "Wat moet er in de prijslijst op mijn website?",
            answer:
              "De behandelingen die klanten het vaakst boeken, met een prijs of een eerlijke 'vanaf'-prijs en een globale duur. Zet het als tekst op de pagina, niet als plaatje, zodat het snel laadt en op mobiel leesbaar blijft.",
          },
          {
            question: "Hoe word ik gevonden als kapper in mijn buurt?",
            answer:
              "Met een compleet Google Bedrijfsprofiel en een snelle, mobielvriendelijke site waarop je wijk en je adres duidelijk staan. Garanderen dat je bovenaan komt kan niemand. Lees meer in [je website vindbaar maken in Google](/blog/website-vindbaar-maken-in-google).",
          },
          {
            question: "Bouwen jullie ook een webshop voor haarproducten?",
            answer:
              "Nee. We bouwen bedrijfswebsites en webapplicaties, geen webshops. Je kunt wel de producten die je verkoopt op je site laten zien, met de uitnodiging om in de zaak langs te komen.",
          },
        ],
      },
    },
    en: {
      breadcrumb: "Website design hairdressers",
      metaTitle: "Website design for hairdressers | BlueStar",
      metaDescription:
        "A website for your hair salon with price list, opening hours, your work and a link to book. Fast on mobile, from €495.",
      heading: ["Website design for ", "hairdressers"],
      lead:
        "A hairdresser's website doesn't have to be big, but it has to do three things: show what you can do, make clear what it costs and let a customer book in a few taps.",
      intent: "I would like to have a website built for my hair salon.",
      secondary: { label: "View pricing", href: "/prijzen" },
      panel: {
        price: { from: true, value: "€495", unit: "basic website, excl. VAT" },
        facts: ["Price list and opening hours up front", "Button or link to your booking system", "Your best work as fast photos", "Hosting always included"],
      },
      card: { title: "Website for hairdressers", desc: "A fast site with price list, work and booking for your salon." },
      story: {"heading": ["What a customer sees ", "on their phone"], "steps": ["At the top: how late you're open and one button to book.", "The price list as text, readable without zooming in.", "The button opens the booking system you already use.", "Your work in view, quick to load, with a link to Instagram."]},
      price: {"label": "What it costs", "text": "For an independent hairdresser a basic website is often enough: from **€495** excl. VAT. A salon with a team gets a custom website, priced by arrangement. Maintenance costs from **€49** per month, hosting included.", "links": "Everything is on the [pricing page](/prijzen)."},
      faq: {
        heading: ["Questions from ", "hairdressers"],
        items: [
          { question: "Can customers book through my website?", answer: "Yes, through a clear button or link to your existing booking system. If you don't have one yet, customers can call or email. A booking system of your own is custom work." },
          { question: "Can I show my Instagram on the website?", answer: "Yes, but preferably not as a live feed: it slows the site down. We put a selection of your best photos on the page as plain images and link to your Instagram account." },
          { question: "Is a basic website enough for a hairdresser?", answer: "For an independent hairdresser often yes: one page with price list, work, opening hours, address and contact form. Extra pages, search engine optimisation and support after launch are not included. That's what the custom website is for." },
          { question: "What should be in the price list on my website?", answer: "The treatments customers book most often, with a price or an honest 'from' price and a rough duration. Put it on the page as text, not as a picture, so it loads fast and stays readable on mobile." },
          { question: "How do I get found as a hairdresser in my area?", answer: "With a complete Google Business Profile and a fast, mobile-friendly site that clearly shows your district and address. Nobody can guarantee you'll rank first. Read more in [making your website findable in Google](/blog/website-vindbaar-maken-in-google)." },
          { question: "Do you also build a web shop for hair products?", answer: "No. We build business websites and web applications, not web shops. You can show the products you sell on your site, with an invitation to visit the salon." },
        ],
      },
    },
  },
  {
    slug: "website-laten-maken-restaurant",
    updatedAt: "2026-12-15", // voor de sitemap; pas aan als de inhoud wijzigt
    icon: "website",
    serviceType: "Website laten maken voor restaurants",
    // Branchepagina zonder foto (nachtlucht-kop). Geen areaServed: de pagina geldt voor heel Nederland.
    local: true,
    // Lijntekening naast de kop (zie NicheArt in ServicePage): geen foto, wel een eigen gezicht.
    heroArt: "cloche",
    related: ["website-laten-maken", "prijzen", "webapplicatie-laten-maken", "website-onderhoud"],
    // Scène onder de kop (zie components/local): route-<stad> of een telefoon (salon, painter, restaurant).
    scene: "restaurant",
    blocks: ["scene", "price", "faq"],
    articles: ["website-vindbaar-maken-in-google", "wat-is-een-lighthouse-score", "wcag-toegankelijkheid-website"],
    nl: {
      breadcrumb: "Website laten maken restaurants",
      metaTitle: "Website laten maken voor restaurants | BlueStar",
      metaDescription:
        "Website en reserveringssysteem op maat voor je restaurant: menukaart als tekst, tafels reserveren, openingstijden en route. Snel op mobiel.",
      heading: ["Website laten maken voor ", "restaurants"],
      lead:
        "Gasten kijken eerst op hun telefoon: wat staat er op de kaart, tot hoe laat zijn jullie open en kan ik een tafel reserveren? Wij bouwen een snelle website waarop ze dat in een paar seconden vinden, en een reserveringssysteem dat we vanaf nul voor jouw restaurant maken.",
      intent: "Ik wil graag een website laten maken voor mijn restaurant.",
      secondary: { label: "Bekijk de prijzen", href: "/prijzen" },
      panel: {
        price: { from: false, value: "In overleg", unit: "offerte op maat" },
        facts: ["Reserveringssysteem op maat, vanaf nul gebouwd", "Menukaart als tekst, geen zware pdf", "Route en allergenen duidelijk vermeld", "Hosting altijd inbegrepen"],
      },
      card: { title: "Website voor restaurants", desc: "Menukaart, reserveren en openingstijden op een snelle site." },
      story: {"heading": ["Van menukaart ", "tot gereserveerde tafel"], "steps": ["Gasten zien meteen tot hoe laat de keuken open is.", "De kaart als tekst, met allergenen bij elk gerecht.", "Reserveren in een systeem dat we vanaf nul voor jouw zaak bouwen.", "De gast krijgt een bevestiging, jij ziet de avond in één overzicht."]},
      price: {"label": "Wat het kost", "text": "Een website op maat prijzen we in overleg. Het reserveringssysteem krijgt een eigen offerte, want we bouwen het als [webapplicatie op maat](/webapplicatie-laten-maken). Alleen de basis nodig? Een basiswebsite begint bij **€495** excl. btw, onderhoud bij **€49** per maand.", "links": "Alles staat op de [prijzenpagina](/prijzen)."},
      faq: {
        heading: ["Vragen van ", "restaurants"],
        items: [
          {
            question: "Kunnen gasten via de website reserveren?",
            answer:
              "Ja. We bouwen een reserveringssysteem op maat voor je restaurant, met jouw tafels en tijden. Wil je het simpel houden, dan kan ook een telefoonnummer dat op mobiel direct belt.",
          },
          {
            question: "Waarom een eigen reserveringssysteem in plaats van een bestaand pakket?",
            answer:
              "Omdat het precies werkt zoals jouw restaurant en de gegevens van je gasten bij jou blijven. Een eigen systeem is wel maatwerk: het wordt apart geprijsd en heeft onderhoud nodig. Lees meer bij [webapplicatie laten maken](/webapplicatie-laten-maken).",
          },
          {
            question: "Waarom geen pdf als menukaart?",
            answer:
              "Een pdf is vaak zwaar, opent traag op een telefoon en is lastig te lezen. Gewone tekst op de pagina laadt direct en past zich aan het scherm aan.",
          },
          {
            question: "Hoe zet ik allergenen op de website?",
            answer:
              "Per gerecht, of met een duidelijke verwijzing naar waar gasten die informatie vinden en wie ze erover kunnen spreken. Gasten moeten het kunnen vinden zonder te hoeven vragen.",
          },
          {
            question: "Kan de menukaart ook in het Engels?",
            answer:
              "Ja, een tweede taal (Nederlands en Engels) is een optionele aanvulling die we vooraf met je afspreken. Handig voor toeristen en internationale gasten.",
          },
          {
            question: "Bouwen jullie ook een bestelmodule of webshop voor afhalen?",
            answer:
              "Nee. We bouwen bedrijfswebsites en webapplicaties, geen webshops. Wel linken we duidelijk naar het platform dat je zelf gebruikt voor bestellen, afhalen of bezorgen.",
          },
          {
            question: "Wat kost een website voor mijn restaurant?",
            answer:
              "Een website op maat prijzen we in overleg, omdat de prijs afhangt van het aantal pagina's, de functies en of je teksten en foto's klaar zijn. Een reserveringssysteem op maat krijgt een eigen offerte. Een basiswebsite begint bij €495 excl. btw. Zie de [prijzenpagina](/prijzen).",
          },
        ],
      },
    },
    en: {
      breadcrumb: "Website design restaurants",
      metaTitle: "Website design for restaurants | BlueStar",
      metaDescription:
        "A custom website and booking system for your restaurant: menu as text, table reservations, opening hours and directions. Fast on mobile.",
      heading: ["Website design for ", "restaurants"],
      lead:
        "Guests look on their phone first: what's on the menu, how late are you open and can I book a table? We build a fast website where they find that in a few seconds, and a booking system we make from scratch for your restaurant.",
      intent: "I would like to have a website built for my restaurant.",
      secondary: { label: "View pricing", href: "/prijzen" },
      panel: {
        price: { from: false, value: "By arrangement", unit: "custom quote" },
        facts: ["Custom booking system, built from scratch", "Menu as text, no heavy PDF", "Directions and allergens clearly stated", "Hosting always included"],
      },
      card: { title: "Website for restaurants", desc: "Menu, booking and opening hours on a fast site." },
      story: {"heading": ["From menu ", "to booked table"], "steps": ["Guests see straight away how late the kitchen is open.", "The menu as text, with allergens next to every dish.", "Booking in a system we build from scratch for your place.", "The guest gets a confirmation, you see the evening in one overview."]},
      price: {"label": "What it costs", "text": "A custom website is priced by arrangement. The booking system gets its own quote, because we build it as a [custom web application](/webapplicatie-laten-maken). Only need the basics? A basic website starts at **€495** excl. VAT, maintenance at **€49** per month.", "links": "Everything is on the [pricing page](/prijzen)."},
      faq: {
        heading: ["Questions from ", "restaurants"],
        items: [
          { question: "Can guests book through the website?", answer: "Yes. We build a booking system to measure for your restaurant, with your tables and times. If you want to keep it simple, a phone number that calls directly on mobile also works." },
          { question: "Why your own booking system instead of an existing package?", answer: "Because it works exactly like your restaurant and your guests' details stay with you. A system of your own is custom work though: it is priced separately and needs maintenance. Read more at [web application development](/webapplicatie-laten-maken)." },
          { question: "Why not a PDF as the menu?", answer: "A PDF is often heavy, opens slowly on a phone and is hard to read. Plain text on the page loads instantly and adapts to the screen." },
          { question: "How do I put allergens on the website?", answer: "Per dish, or with a clear pointer to where guests find that information and who they can ask. Guests should be able to find it without having to ask." },
          { question: "Can the menu be in English too?", answer: "Yes, a second language (Dutch and English) is an optional extra that we agree on up front. Handy for tourists and international guests." },
          { question: "Do you also build an ordering module or web shop for takeaway?", answer: "No. We build business websites and web applications, not web shops. We do link clearly to the platform you use for ordering, takeaway or delivery." },
          { question: "What does a website for my restaurant cost?", answer: "A custom website is priced by arrangement, because the price depends on the number of pages, the features and whether your copy and photos are ready. A booking system made to measure gets its own quote. A basic website starts at €495 excl. VAT. See the [pricing page](/prijzen)." },
        ],
      },
    },
  },
  {
    slug: "website-laten-maken-schilder",
    updatedAt: "2026-12-19", // voor de sitemap; pas aan als de inhoud wijzigt
    icon: "website",
    serviceType: "Website laten maken voor schilders",
    local: true,
    heroArt: "roller",
    related: ["website-laten-maken", "prijzen", "webapplicatie-laten-maken", "website-onderhoud"],
    scene: "painter",
    // Met praktijkvoorbeeld (case) en korte onderwerpen, uitgewerkt aan Prince Schilder.
    // Alleen feiten die in de site van de klant en de case staan; geen cijfers.
    blocks: ["scene", "sections", "case", "price", "faq"],
    sectionIcons: ["signpost", "sliders", "shield", "gauge"],
    articles: ["website-vindbaar-maken-in-google", "wat-kost-een-website-per-jaar", "website-laten-maken-zzp"],
    nl: {
      breadcrumb: "Website laten maken schilders",
      metaTitle: "Website laten maken voor schilders | BlueStar",
      metaDescription:
        "Wat de website van een schildersbedrijf nodig heeft, uitgewerkt aan Prince Schilder in Amsterdam: werkgebied, offerteformulier en snelheid op mobiel.",
      heading: ["Website laten maken voor ", "schilders"],
      lead:
        "Wie een schilder zoekt, doet dat meestal op de telefoon, met een klus die nu speelt. Hier lees je wat de site van een schildersbedrijf daarvoor nodig heeft, met Prince Schilder uit Amsterdam als voorbeeld uit de praktijk.",
      intent: "Ik wil graag een website laten maken voor mijn schildersbedrijf.",
      secondary: { label: "Bekijk de case", href: "/portfolio/prince-schilder" },
      panel: {
        price: { from: true, value: "€495", unit: "basiswebsite, excl. btw" },
        facts: [
          "Diensten en werkgebied direct zichtbaar",
          "Offerteformulier voor de klus",
          "Voorbeeld uit de praktijk: Prince Schilder",
          "Hosting altijd inbegrepen",
        ],
      },
      card: {
        title: "Website voor schilders",
        desc: "Een snelle site met je diensten, je werkgebied en een offerteformulier.",
      },
      story: {
        heading: ["Zo ziet de site van ", "Prince Schilder", " eruit"],
        steps: [
          "Bovenaan staat wat het bedrijf is: schilder- en klusbedrijf.",
          "Vijf diensten als aparte tegels, van binnenwerk tot kleine klussen.",
          "Amsterdam en omgeving als werkgebied, zonder zoeken.",
          "Een kort formulier: naam, e-mail, soort klus en bericht.",
        ],
      },
      sections: [
        {
          heading: "Werkgebied en diensten: laat zien waar en wat",
          body: `Een klant zoekt eerst een schilder in de buurt. Zet daarom op het eerste scherm wat voor bedrijf je bent en waar je werkt, en laat je diensten als aparte blokken zien in plaats van één lange alinea. Dan weet iemand binnen een paar seconden of hij goed zit.\n\n**Bij Prince Schilder:** de kop zegt direct dat het een schilder- en klusbedrijf is. Daaronder staan vijf diensten als tegels: binnenschilderwerk, buitenschilderwerk, behangen, stucwerk en afwerking, en kleine klussen. Als werkgebied staat Amsterdam en omgeving bij het contact. Voor Google staat hetzelfde in de gestructureerde gegevens van de site, met Amsterdam en Noord-Holland als gebied.`,
        },
        {
          heading: "Offerte aanvragen zonder drempel",
          body: `Wie een klus heeft, wil geen lange vragenlijst. Vraag alleen wat je nodig hebt om te reageren, en laat de klant ook gewoon kunnen bellen.\n\n**Bij Prince Schilder:** de knop "Gratis offerte" staat bovenaan in het menu, met "Bel ons" ernaast. Het formulier vraagt naam, e-mailadres, de dienst (een keuzelijst met de vijf diensten) en een bericht. Onder "Hoe het werkt" staan de drie stappen die daarna volgen: offerte aanvragen met reactie binnen één werkdag, een afspraak aan huis, en de oplevering. De klant weet dus vooraf wat er gebeurt.`,
        },
        {
          heading: "Vertrouwen: een gezicht en duidelijke afspraken",
          body: `Je laat een schilder in je huis. Dat vraagt vertrouwen, en dat bouw je met herkenbare dingen: wie het bedrijf runt, wat je van de afspraken mag verwachten en wat anderen ervan vonden. Echte foto's van opgeleverd werk helpen daarbij, voor en na naast elkaar. Vraag bewoners altijd eerst toestemming.\n\n**Bij Prince Schilder:** het bedrijf stelt zich voor met de eigenaar bij naam, en werkt voor particulieren, VvE's en bedrijven. Er staat een klantreview met naam en stadsdeel op de site. Hoe de site is opgebouwd lees je in de [case Prince Schilder](/portfolio/prince-schilder).`,
        },
        {
          heading: "Snel op mobiel, zodat niemand wegklikt",
          body: `Een schilderszoeker zit vaak op de bank of onderweg, op een telefoon met wisselend bereik. Zware foto's maken een site traag, en een trage site wordt weggeklikt. Ontwerp daarom eerst voor de telefoon, laad grote beelden pas als ze in beeld komen en meet de snelheid bij echte bezoekers.\n\n**Bij Prince Schilder:** het ontwerp is eerst voor de telefoon gemaakt en daarna voor grotere schermen. De beelden in het werkenoverzicht laden pas bij het scrollen, en de snelheid wordt gemeten met Vercel Speed Insights. Meer over snelheid en vindbaarheid: [je website vindbaar maken in Google](/blog/website-vindbaar-maken-in-google).`,
        },
      ],
      price: {
        label: "Wat het kost",
        text: "Voor een zelfstandige schilder is een basiswebsite vaak genoeg: vanaf **€495** excl. btw. Een bedrijf met meerdere diensten, zoals bij Prince Schilder, krijgt een website op maat, in overleg geprijsd. Onderhoud kost vanaf **€49** per maand, hosting inbegrepen.",
        links: "Alles staat op de [prijzenpagina](/prijzen). Het voorbeeld zie je in de [case Prince Schilder](/portfolio/prince-schilder).",
      },
      faq: {
        heading: ["Vragen van ", "schilders"],
        items: [
          {
            question: "Wat moet er minimaal op de website van een schilder staan?",
            answer:
              "Je bedrijfsnaam, je diensten, je werkgebied en een manier om contact op te nemen: een telefoonnummer dat je kunt aantikken en een offerteformulier. Daarna helpen een paar echte foto's van opgeleverd werk en een ervaring van een klant. Meer is zelden nodig om te beginnen.",
          },
          {
            question: "Hoe vraagt een klant bij Prince Schilder een offerte aan?",
            answer:
              "Via de knop Gratis offerte bovenaan of via het formulier onderaan de pagina. Daar vult de klant naam, e-mailadres, de gewenste dienst en een bericht in. Het bedrijf geeft aan binnen één werkdag te reageren. Zo ziet een offerteformulier eruit dat niet te veel vraagt.",
          },
          {
            question: "Hoe zet ik meerdere diensten, zoals schilderen, behangen en stucwerk, overzichtelijk neer?",
            answer:
              "Geef elke dienst een eigen blok met een korte zin over wat het inhoudt, en laat de klant in het formulier dezelfde dienst kiezen. Prince Schilder doet het zo met vijf diensten. Dan krijg je aanvragen waarbij meteen duidelijk is om welke klus het gaat.",
          },
          {
            question: "Mag ik foto's van het huis van een klant op mijn site zetten?",
            answer:
              "Vraag eerst toestemming van de bewoner. Foto's waarop mensen, kentekens of een herkenbaar adres te zien zijn, kun je beter niet gebruiken zonder die toestemming. Een foto van alleen de muur of het kozijn is meestal geen probleem.",
          },
          {
            question: "Hoe laat ik Google zien in welke plaatsen ik werk?",
            answer:
              "Noem je werkgebied in gewone tekst op de site, en zet het ook in de gestructureerde gegevens (schema) van je bedrijf. Bij Prince Schilder zijn dat Amsterdam en Noord-Holland. Een compleet Google Bedrijfsprofiel hoort erbij. Een hoge positie kan niemand garanderen.",
          },
          {
            question: "Waar let ik op bij mijn telefoonnummer en e-mailadres?",
            answer:
              "Controleer dat ze overal hetzelfde zijn: in de knoppen op de site, in de footer en in de gegevens die Google leest. Een nummer dat op één plek afwijkt, kost je aanvragen en wekt wantrouwen.",
          },
        ],
      },
    },
    en: {
      breadcrumb: "Website design painters",
      metaTitle: "Website for a painter | BlueStar",
      metaDescription:
        "What a painting company's website needs, worked out through Prince Schilder in Amsterdam: work area, quote form and speed on mobile.",
      heading: ["Website design for ", "painters"],
      lead:
        "People looking for a painter usually do it on their phone, with a job that needs doing now. Here is what a painting company's site needs for that, with Prince Schilder from Amsterdam as a real example.",
      intent: "I would like to have a website built for my painting business.",
      secondary: { label: "View the case", href: "/portfolio/prince-schilder" },
      panel: {
        price: { from: true, value: "€495", unit: "basic website, excl. VAT" },
        facts: [
          "Services and work area up front",
          "Quote form for the job",
          "A real example: Prince Schilder",
          "Hosting always included",
        ],
      },
      card: {
        title: "Website for painters",
        desc: "A fast site with your services, your work area and a quote form.",
      },
      story: {
        heading: ["What the ", "Prince Schilder", " site looks like"],
        steps: [
          "At the top it says what the business is: a painting and handyman company.",
          "Five services as separate tiles, from interior work to small jobs.",
          "Amsterdam and surroundings as the work area, no searching.",
          "A short form: name, email, type of job and message.",
        ],
      },
      sections: [
        {
          heading: "Work area and services: show where and what",
          body: `A customer first looks for a painter nearby. So put on the first screen what kind of business you are and where you work, and show your services as separate blocks instead of one long paragraph. Then someone knows within seconds whether they are in the right place.\n\n**At Prince Schilder:** the heading says straight away that it is a painting and handyman company. Below it are five services as tiles: interior painting, exterior painting, wallpapering, plastering and finishing, and small jobs. The work area, Amsterdam and surroundings, is shown with the contact details. For Google the same is in the site's structured data, with Amsterdam and North Holland as the area.`,
        },
        {
          heading: "Requesting a quote without hurdles",
          body: `Someone with a job does not want a long questionnaire. Ask only what you need to reply, and let the customer simply call as well.\n\n**At Prince Schilder:** the "Gratis offerte" (free quote) button is at the top of the menu, with "Bel ons" (call us) next to it. The form asks for name, email address, the service (a list of the five services) and a message. Under "Hoe het werkt" (how it works) are the three steps that follow: request a quote with a reply within one working day, a visit at home, and the handover. So the customer knows in advance what happens.`,
        },
        {
          heading: "Trust: a face and clear agreements",
          body: `You let a painter into your home. That takes trust, and you build it with recognisable things: who runs the business, what you can expect and what others thought. Real photos of finished work help, before and after side by side. Always ask residents for permission first.\n\n**At Prince Schilder:** the business introduces itself with the owner by name and works for private customers, owners' associations and companies. The site shows a customer review with name and district. How the site is built is described in the [Prince Schilder case](/portfolio/prince-schilder).`,
        },
        {
          heading: "Fast on mobile, so nobody clicks away",
          body: `Someone searching for a painter is often on the sofa or on the move, on a phone with patchy signal. Heavy photos make a site slow, and a slow site gets closed. So design for the phone first, load large images only when they come into view and measure speed with real visitors.\n\n**At Prince Schilder:** the design was made for the phone first and then for larger screens. The images in the work overview load only when you scroll, and speed is measured with Vercel Speed Insights. More on speed and findability: [making your website findable in Google](/blog/website-vindbaar-maken-in-google).`,
        },
      ],
      price: {
        label: "What it costs",
        text: "For an independent painter a basic website is often enough: from **€495** excl. VAT. A business with several services, like Prince Schilder, gets a custom website, priced by arrangement. Maintenance costs from **€49** per month, hosting included.",
        links: "Everything is on the [pricing page](/prijzen). You can see the example in the [Prince Schilder case](/portfolio/prince-schilder).",
      },
      faq: {
        heading: ["Questions from ", "painters"],
        items: [
          {
            question: "What is the minimum a painter's website should show?",
            answer:
              "Your business name, your services, your work area and a way to get in touch: a phone number people can tap and a quote form. After that, a few real photos of finished work and a customer's experience help. You rarely need more to start.",
          },
          {
            question: "How does a customer request a quote at Prince Schilder?",
            answer:
              "Through the Gratis offerte button at the top or the form at the bottom of the page. There the customer fills in name, email address, the service they want and a message. The business says it replies within one working day. That is what a quote form looks like when it does not ask too much.",
          },
          {
            question: "How do I present several services, such as painting, wallpapering and plastering, clearly?",
            answer:
              "Give each service its own block with one short sentence on what it covers, and let the customer pick the same service in the form. Prince Schilder does it this way with five services. Then every request makes clear straight away which job it is about.",
          },
          {
            question: "May I put photos of a customer's home on my site?",
            answer:
              "Ask the resident for permission first. Photos that show people, number plates or a recognisable address are best left out without it. A photo of just the wall or the window frame is usually fine.",
          },
          {
            question: "How do I show Google which places I work in?",
            answer:
              "Name your work area in plain text on the site, and also put it in your business's structured data (schema). At Prince Schilder that is Amsterdam and North Holland. A complete Google Business Profile belongs with it. Nobody can guarantee a high position.",
          },
          {
            question: "What should I watch for with my phone number and email address?",
            answer:
              "Check that they are the same everywhere: in the buttons on the site, in the footer and in the data Google reads. A number that differs in one place costs you enquiries and creates distrust.",
          },
        ],
      },
    },
  },
  {
    slug: "webapplicatie-laten-maken",
    updatedAt: "2026-12-11", // voor de sitemap; pas aan als de inhoud wijzigt
    icon: "webapp",
    serviceType: "Webapplicatie laten maken",
    blocks: ["included", "sections", "process", "faq", "related"],
    // Blogartikelen onder "Lees ook" (slugs uit posts.js), naast de dienstkaarten.
    articles: ["wat-is-een-webapplicatie", "app-laten-maken-of-webapplicatie", "waarom-wij-react-gebruiken"],
    sectionIcons: ["signpost", "compare", "sliders", "shield", "calculator"],
    nl: {
      breadcrumb: "Webapplicatie laten maken",
      metaTitle: "Webapplicatie laten maken op maat | BlueStar",
      metaDescription:
        "Webapplicatie laten maken die past bij jouw werkproces: klantportalen, planningstools en interne dashboards. Maatwerk in de browser, offerte op maat.",
      heading: ["", "Webapplicatie laten maken", " rond jouw werkproces"],
      lead:
        "Loopt je bedrijf vast in spreadsheets, losse mails en handwerk? Een webapplicatie op maat brengt dat samen in één overzichtelijk systeem in de browser, zonder overbodige functies.",
      intent: "Ik wil graag een webapplicatie laten maken.",
      secondary: { label: "Bekijk de prijzen", href: "/prijzen" },
      panel: {
        price: { from: false, value: "Op aanvraag", unit: "offerte op maat" },
        facts: ["Gebouwd rond jouw werkproces", "Werkt op computer, tablet en telefoon", "Hosting en onderhoud mogelijk"],
      },
      card: { title: "Web-applicatie", desc: "Maatwerk software in de browser, van klantportaal tot dashboard." },
      included: {
        heading: ["Wat we ", "bouwen"],
        lead:
          "Een webapplicatie is gereedschap voor je team of je klanten. Dit zijn de toepassingen waar ondernemers het vaakst mee komen, en de uitgangspunten waarmee we elke applicatie bouwen.",
        items: [
          {
            title: "Klantportalen",
            text: "Een beveiligde omgeving waar klanten zelf hun gegevens, documenten of status bekijken, zonder te mailen of te bellen.",
          },
          {
            title: "Planningstools",
            text: "Afspraken, roosters of projecten op één plek, zodat iedereen ziet wat er wanneer moet gebeuren.",
          },
          {
            title: "Interne dashboards",
            text: "De cijfers die ertoe doen in één overzicht, in plaats van verspreid over losse bestanden.",
          },
          {
            title: "Op maat van je proces",
            text: "We beginnen bij hoe jullie nu werken en bouwen de software daaromheen, niet andersom.",
          },
          {
            title: "Snel en toegankelijk",
            text: "Dezelfde standaard als onze websites: vlot op elk apparaat en bruikbaar voor iedereen.",
          },
          {
            title: "Klein beginnen, later uitbreiden",
            text: "Start met wat nu het meeste oplevert. De applicatie groeit mee als je bedrijf groeit.",
          },
        ],
      },
      sections: [
        {
          heading: "Wanneer is een webapplicatie de juiste keuze?",
          body: `Standaardsoftware is prima zolang die past bij hoe je werkt. Het wordt lastig als je team om het pakket heen moet werken: gegevens dubbel invoeren, exports heen en weer mailen of betalen voor functies die niemand gebruikt.\n\nEen webapplicatie op maat is dan vaak de betere keuze. Signalen dat het tijd is:\n\n- Je team is veel tijd kwijt aan handmatig overtypen en controleren\n- Klanten mailen of bellen voor informatie die ze ook zelf zouden kunnen inzien\n- Belangrijke gegevens staan verspreid over spreadsheets en mailboxen\n- Een standaardpakket past maar half bij je werkproces`,
        },
        {
          heading: "Website of webapplicatie: wat is het verschil?",
          body: `Een website vertelt bezoekers wie je bent en wat je doet; meestal is het doel dat ze contact opnemen. Een webapplicatie is gereedschap: gebruikers loggen in, voeren gegevens in en halen informatie op. Denk aan een klantportaal, een boekingssysteem of een intern dashboard. Meer voorbeelden lees je in [wat is een webapplicatie?](/blog/wat-is-een-webapplicatie)\n\nDe twee gaan goed samen. Veel bedrijven beginnen met een [website op maat](/website-laten-maken) en voegen later een portaal of tool toe voor hun klanten of hun eigen team.\n\nTwijfel je tussen een app uit de App Store en een webapplicatie? Lees [app laten maken: native app, web-app of PWA?](/blog/app-laten-maken-of-webapplicatie)`,
        },
        {
          heading: "Welke webapplicaties laten ondernemers maken?",
          body: `De meeste webapplicaties die we bouwen, vallen in een van deze groepen:\n\n- **Klantportalen**: klanten loggen in en vinden zelf hun documenten, facturen en de status van hun opdracht. Lees meer bij [klantportaal laten maken](/klantportaal-laten-maken)\n- **Planning en roosters**: afspraken, diensten of projecten op één plek, met meldingen als er iets verandert\n- **Bestel- en aanvraagomgevingen**: zakelijke klanten bestellen opnieuw of vragen een offerte aan, met hun eigen prijsafspraken\n- **Interne dashboards**: de cijfers uit verschillende systemen samen in één overzicht\n- **Gastenapps**: voor een vakantiepark, hotel of evenement, met informatie en reserveringen\n\nWat ze gemeen hebben: ze vervangen losse spreadsheets, mails en handwerk door één systeem dat iedereen gebruikt.`,
        },
        {
          heading: "Waar let je op bij een webapplicatie-ontwikkelaar?",
          body: `Een webapplicatie gebruik je jaren. Kijk daarom verder dan de prijs van de eerste versie:\n\n- **Begrijpt de ontwikkelaar je proces?** Goede software begint bij vragen over hoe je nu werkt, niet bij een lijst met functies\n- **Kun je klein beginnen?** Een eerste versie met de kernfuncties is sneller in gebruik en voorkomt dat je betaalt voor wat niemand gebruikt\n- **Hoe zit het met veiligheid en de AVG?** Vraag hoe inloggen, rechten en opslag van gegevens geregeld zijn\n- **Wie onderhoudt de applicatie?** Na de lancering zijn updates en beveiliging nodig. Spreek vooraf af wie dat doet\n- **Werkt het op elk apparaat en voor iedereen?** Ook op een telefoon, en toegankelijk volgens [WCAG](/blog/wcag-toegankelijkheid-website)\n\nBij ons heb je één aanspreekpunt, van het eerste gesprek tot het onderhoud na de lancering.`,
        },
        {
          heading: "Hoe komt de prijs tot stand?",
          body: `Geen twee webapplicaties zijn hetzelfde, daarom werken we hier niet met vaste pakketprijzen. In een scopinggesprek brengen we in kaart wat de applicatie moet kunnen, wie hem gaat gebruiken en welke koppelingen nodig zijn. Daarna krijg je een offerte op maat met een duidelijke planning.\n\nZo weet je vooraf waar je aan toe bent en betaal je niet voor functies die je niet gebruikt. Wil je klein beginnen? Dan bouwen we eerst de onderdelen die direct het meeste opleveren.`,
        },
      ],
      faq: {
        heading: ["Vragen over ", "webapplicaties"],
        items: [
          {
            question: "Wat kost een webapplicatie laten maken?",
            answer:
              "Dat hangt af van de functies, het aantal soorten gebruikers en eventuele koppelingen met andere systemen. Daarom maken we de prijs pas na een kort scopinggesprek. Je krijgt dan een offerte op maat, zonder verrassingen achteraf.",
          },
          {
            question: "Hoe lang duurt de ontwikkeling?",
            answer:
              "Dat verschilt per project. Na het scopinggesprek krijg je een concrete planning, zodat je weet wanneer de eerste versie klaarstaat.",
          },
          {
            question: "Werkt een webapplicatie ook op mobiel?",
            answer:
              "Ja. Een webapplicatie draait in de browser, dus je gebruikt hem op een computer, tablet of telefoon zonder iets te installeren. We bouwen de schermen zo dat ze op elk formaat goed werken.",
          },
          {
            question: "Kan de applicatie koppelen met andere software?",
            answer:
              "Vaak wel, maar dat hangt af van de software die je gebruikt. Of en hoe een koppeling mogelijk is, zoeken we uit in het scopinggesprek.",
          },
          {
            question: "Wie host en onderhoudt de applicatie?",
            answer:
              "Dat kunnen wij voor je regelen, zodat de applicatie snel, veilig en up-to-date blijft. Je hebt dan één aanspreekpunt voor de bouw en het beheer.",
          },
          {
            question: "Is een webapplicatie hetzelfde als een app?",
            answer:
              "Bijna. Een webapplicatie werkt in de browser en hoeft niet uit een app store te komen. Gebruikers kunnen hem wel als app op hun beginscherm zetten. Alleen als je diep in de hardware van een telefoon moet, is een native app nodig. Lees meer in [app laten maken: native app, web-app of PWA?](/blog/app-laten-maken-of-webapplicatie)",
          },
          {
            question: "Werken jullie ook voor bedrijven buiten Amsterdam?",
            answer:
              "Ja. BlueStar Development is gevestigd in Amsterdam en werkt voor ondernemers in heel Nederland.",
          },
        ],
      },
    },
    en: {
      breadcrumb: "Web application development",
      metaTitle: "Custom web application development | BlueStar",
      metaDescription:
        "A custom web application that fits your workflow: client portals, planning tools and internal dashboards. Built for the browser, quoted after a call.",
      heading: ["A ", "custom web application", " built around your workflow"],
      lead:
        "Is your business stuck in spreadsheets, scattered emails and manual work? A custom web application brings it together in one clear system in the browser, without unnecessary features.",
      intent: "I would like to have a web application built.",
      secondary: { label: "View pricing", href: "/prijzen" },
      panel: {
        price: { from: false, value: "On request", unit: "custom quote" },
        facts: ["Built around your workflow", "Works on computer, tablet and phone", "Hosting and maintenance available"],
      },
      card: { title: "Web application", desc: "Custom software in the browser, from client portal to dashboard." },
      included: {
        heading: ["What we ", "build"],
        lead:
          "A web application is a tool for your team or your customers. These are the applications businesses ask for most, and the principles we build every application on.",
        items: [
          { title: "Client portals", text: "A secure environment where customers view their own details, documents or status, without emailing or calling." },
          { title: "Planning tools", text: "Appointments, schedules or projects in one place, so everyone sees what needs to happen when." },
          { title: "Internal dashboards", text: "The numbers that matter in one overview, instead of spread across separate files." },
          { title: "Fitted to your process", text: "We start from how you work today and build the software around it, not the other way round." },
          { title: "Fast and accessible", text: "The same standard as our websites: quick on every device and usable for everyone." },
          { title: "Start small, expand later", text: "Begin with what delivers the most right now. The application grows as your business grows." },
        ],
      },
      sections: [
        {
          heading: "When is a web application the right choice?",
          body: `Off-the-shelf software is fine as long as it fits the way you work. It gets difficult when your team has to work around the package: entering data twice, emailing exports back and forth or paying for features nobody uses.\n\nA custom web application is often the better choice then. Signs that it's time:\n\n- Your team spends a lot of time retyping and checking data by hand\n- Customers email or call for information they could look up themselves\n- Important data is scattered across spreadsheets and inboxes\n- An off-the-shelf package only half fits your workflow`,
        },
        {
          heading: "Website or web application: what's the difference?",
          body: `A website tells visitors who you are and what you do; usually the goal is for them to get in touch. A web application is a tool: users log in, enter data and retrieve information. Think of a client portal, a booking system or an internal dashboard. More examples in [what is a web application?](/blog/wat-is-een-webapplicatie)\n\nThe two work well together. Many businesses start with a [custom website](/website-laten-maken) and later add a portal or tool for their customers or their own team.\n\nTorn between an App Store app and a web application? Read [Building an app: native app, web app or PWA?](/blog/app-laten-maken-of-webapplicatie)`,
        },
        {
          heading: "Which web applications do businesses have built?",
          body: `Most web applications we build fall into one of these groups:\n\n- **Client portals**: customers log in and find their own documents, invoices and job status. Read more on [client portal development](/klantportaal-laten-maken)\n- **Planning and scheduling**: appointments, shifts or projects in one place, with notifications when something changes\n- **Ordering and request environments**: business customers reorder or request a quote, with their own price agreements\n- **Internal dashboards**: numbers from different systems together in one overview\n- **Guest apps**: for a holiday park, hotel or event, with information and bookings\n\nWhat they have in common: they replace separate spreadsheets, emails and manual work with one system everyone uses.`,
        },
        {
          heading: "What to look for in a web application developer",
          body: `You'll use a web application for years. So look beyond the price of the first version:\n\n- **Does the developer understand your process?** Good software starts with questions about how you work today, not with a list of features\n- **Can you start small?** A first version with the core features is in use sooner and keeps you from paying for what nobody uses\n- **What about security and the GDPR?** Ask how login, permissions and data storage are handled\n- **Who maintains the application?** After launch, updates and security are needed. Agree up front who does that\n- **Does it work on every device and for everyone?** On a phone too, and accessible according to [WCAG](/blog/wcag-toegankelijkheid-website)\n\nWith us you have one point of contact, from the first call to maintenance after launch.`,
        },
        {
          heading: "How is the price determined?",
          body: `No two web applications are the same, so we don't use fixed package prices here. In a scoping call we map out what the application needs to do, who will use it and which integrations are needed. You then get a custom quote with a clear planning.\n\nThat way you know where you stand in advance and you don't pay for features you won't use. Want to start small? Then we build the parts that deliver the most first.`,
        },
      ],
      faq: {
        heading: ["Questions about ", "web apps"],
        items: [
          { question: "What does a custom web application cost?", answer: "That depends on the features, the number of user types and any integrations with other systems. That's why we only price it after a short scoping call. You then get a custom quote, without surprises afterwards." },
          { question: "How long does development take?", answer: "That differs per project. After the scoping call you get a concrete planning, so you know when the first version will be ready." },
          { question: "Does a web application work on mobile too?", answer: "Yes. A web application runs in the browser, so you use it on a computer, tablet or phone without installing anything. We build the screens to work well at every size." },
          { question: "Can the application connect to other software?", answer: "Often yes, but it depends on the software you use. Whether and how an integration is possible is something we figure out in the scoping call." },
          { question: "Who hosts and maintains the application?", answer: "We can arrange that for you, so the application stays fast, secure and up to date. You then have one point of contact for both development and management." },
          { question: "Is a web application the same as an app?", answer: "Almost. A web application works in the browser and doesn't need to come from an app store. Users can still add it to their home screen as an app. Only if you need deep access to a phone's hardware is a native app required. Read more in [Building an app: native app, web app or PWA?](/blog/app-laten-maken-of-webapplicatie)" },
          { question: "Do you work for businesses outside Amsterdam?", answer: "Yes. BlueStar Development is based in Amsterdam and works for businesses across the Netherlands." },
        ],
      },
    },
  },
  {
    slug: "klantportaal-laten-maken",
    updatedAt: "2026-12-11", // voor de sitemap; pas aan als de inhoud wijzigt
    icon: "portal",
    serviceType: "Klantportaal laten maken",
    blocks: ["included", "sections", "process", "faq", "related"],
    // Blogartikelen onder "Lees ook" (slugs uit posts.js), naast de dienstkaarten.
    articles: ["wat-is-een-klantportaal", "wat-is-een-webapplicatie", "app-laten-maken-of-webapplicatie"],
    sectionIcons: ["signpost", "shield", "compare", "calculator"],
    nl: {
      breadcrumb: "Klantportaal laten maken",
      metaTitle: "Klantportaal laten maken op maat | BlueStar",
      metaDescription:
        "Klantportaal laten maken? Een veilig klantenportaal op maat waar klanten zelf documenten, facturen en status bekijken. Gebouwd rond jouw proces.",
      heading: ["", "Klantportaal laten maken", " waar je klanten zelf alles vinden"],
      lead:
        "Beantwoord je steeds dezelfde vragen over een opdracht, factuur of document? Met een klantportaal op maat loggen klanten in en vinden ze het zelf, op elk moment.",
      intent: "Ik wil graag een klantportaal laten maken.",
      secondary: { label: "Wat is een klantportaal?", href: "/blog/wat-is-een-klantportaal" },
      panel: {
        price: { from: false, value: "Op aanvraag", unit: "offerte op maat" },
        facts: ["In je eigen huisstijl", "Veilig inloggen, ook met tweestapsverificatie", "Werkt op computer, tablet en telefoon"],
      },
      card: { title: "Klantportaal", desc: "Een beveiligde omgeving waar klanten zelf hun gegevens en documenten vinden." },
      included: {
        heading: ["Wat een klantportaal ", "kan doen"],
        lead:
          "Elk portaal is anders, omdat elk bedrijf anders werkt. Dit zijn de onderdelen waar ondernemers het vaakst om vragen. We beginnen met wat jou nu de meeste tijd kost.",
        items: [
          {
            title: "Documenten delen",
            text: "Offertes, contracten, rapporten en tekeningen per klant op één plek, in plaats van als bijlage in de mail.",
          },
          {
            title: "Status en voortgang",
            text: "Klanten zien hoe ver hun opdracht, aanvraag of levering is, zonder te hoeven bellen.",
          },
          {
            title: "Facturen en betalingen",
            text: "Openstaande en betaalde facturen inzien, en waar dat past direct online betalen.",
          },
          {
            title: "Afspraken en meldingen",
            text: "Zelf een afspraak inplannen of een storing, vraag of wijziging doorgeven, met foto's of bijlagen.",
          },
          {
            title: "Rollen en rechten",
            text: "Meerdere mensen per klant, elk met hun eigen rechten. En een beheeromgeving voor jouw team.",
          },
          {
            title: "Koppelingen",
            text: "Waar het kan koppelen we met je boekhouding, CRM of planning, zodat gegevens vanzelf kloppen.",
          },
        ],
      },
      sections: [
        {
          heading: "Wanneer loont een klantportaal?",
          body: `Een klantportaal betaalt zich terug als er veel informatie heen en weer gaat tussen jou en je klanten. Herken je een of meer van deze situaties, dan is het de moeite waard:\n\n- Je team beantwoordt dagelijks vragen over de status van een opdracht of een factuur\n- Je mailt steeds documenten rond, en klanten kunnen ze later niet meer vinden\n- Klantinformatie staat verspreid over mailboxen, mappen en spreadsheets\n- Klanten willen meer inzicht in wat je voor ze doet\n\nTwijfel je of een portaal iets voor jou is? Lees eerst [wat een klantportaal is en wat het oplevert](/blog/wat-is-een-klantportaal).`,
        },
        {
          heading: "Veilig en volgens de AVG",
          body: `In een klantportaal staan persoonsgegevens en vertrouwelijke documenten. Daarom bouwen we elk portaal met dezelfde uitgangspunten:\n\n- Elke klant ziet alleen zijn eigen gegevens, gecontroleerd op de server\n- Veilig inloggen, met tweestapsverificatie of een inloglink per mail\n- Al het verkeer versleuteld via HTTPS\n- Niet meer gegevens bewaren dan nodig\n\nHosten wij het portaal, dan sluiten we een verwerkersovereenkomst met je af.`,
        },
        {
          heading: "Standaardportaal of maatwerk?",
          body: `Veel CRM- en boekhoudpakketten hebben een ingebouwd portaal. Werk je precies zoals dat pakket het bedoelt, dan kan dat volstaan.\n\nMaatwerk is de betere keuze als je om het pakket heen werkt, als je gegevens uit meerdere systemen wilt samenbrengen, of als het portaal in je eigen huisstijl moet passen. Je betaalt dan geen licentie per gebruiker, en het portaal groeit mee met je bedrijf.`,
        },
        {
          heading: "Hoe komt de prijs tot stand?",
          body: `De prijs hangt af van het aantal functies, de koppelingen en het aantal soorten gebruikers. Daarom beginnen we met een kort scopinggesprek. Daarna krijg je een offerte op maat met een duidelijke planning.\n\nWe raden aan klein te beginnen: eerst het onderdeel dat direct de meeste vragen wegneemt, daarna uitbreiden op basis van wat je klanten echt gebruiken. Een klantportaal is een vorm van een [webapplicatie op maat](/webapplicatie-laten-maken).`,
        },
      ],
      faq: {
        heading: ["Vragen over ", "klantportalen"],
        items: [
          {
            question: "Wat kost een klantportaal laten maken?",
            answer:
              "Dat hangt af van de functies, de koppelingen met andere systemen en het aantal soorten gebruikers. Na een kort scopinggesprek krijg je een offerte op maat, zonder verrassingen achteraf. Wil je klein beginnen, dan bouwen we eerst de onderdelen die direct het meeste opleveren.",
          },
          {
            question: "Hoe lang duurt het om een klantportaal te ontwikkelen?",
            answer:
              "Dat verschilt per project. Na het scopinggesprek krijg je een concrete planning. Een eerste versie met een paar kernfuncties is veel sneller klaar dan een compleet portaal.",
          },
          {
            question: "Moeten mijn klanten een app installeren?",
            answer:
              "Nee. Het portaal werkt in de browser, op computer, tablet en telefoon. Klanten kunnen het wel als app op hun beginscherm zetten.",
          },
          {
            question: "Kan het portaal koppelen met mijn boekhouding of CRM?",
            answer:
              "Vaak wel, maar dat hangt af van de software die je gebruikt. Of en hoe een koppeling mogelijk is, zoeken we uit in het scopinggesprek.",
          },
          {
            question: "Is een klantportaal veilig?",
            answer:
              "Ja, als het goed gebouwd is. Klanten zien alleen hun eigen gegevens, inloggen kan met tweestapsverificatie, en alle verkeer is versleuteld. We houden ons aan de AVG.",
          },
          {
            question: "Wie host en onderhoudt het portaal?",
            answer:
              "Dat kunnen wij voor je regelen, zodat het portaal snel, veilig en up-to-date blijft. Je hebt dan één aanspreekpunt voor de bouw en het beheer.",
          },
        ],
      },
    },
    en: {
      breadcrumb: "Client portal development",
      metaTitle: "Custom client portal development | BlueStar",
      metaDescription:
        "A secure custom client portal where customers view their own documents, invoices and status. Built around your process, in your own branding.",
      heading: ["", "Client portal development", " where customers find everything themselves"],
      lead:
        "Do you keep answering the same questions about a job, an invoice or a document? With a custom client portal, customers log in and find it themselves, at any time.",
      intent: "I'd like to have a client portal built.",
      secondary: { label: "What is a client portal?", href: "/blog/wat-is-een-klantportaal" },
      panel: {
        price: { from: false, value: "On request", unit: "custom quote" },
        facts: ["In your own branding", "Secure login, including two-factor authentication", "Works on computer, tablet and phone"],
      },
      card: { title: "Client portal", desc: "A secure environment where customers find their own details and documents." },
      included: {
        heading: ["What a client portal ", "can do"],
        lead:
          "Every portal is different, because every business works differently. These are the parts business owners ask for most. We start with what costs you the most time today.",
        items: [
          { title: "Sharing documents", text: "Quotes, contracts, reports and drawings per customer in one place, instead of as email attachments." },
          { title: "Status and progress", text: "Customers see how far along their job, request or delivery is, without calling." },
          { title: "Invoices and payments", text: "View open and paid invoices, and pay online where that fits." },
          { title: "Appointments and requests", text: "Book an appointment or report a fault, question or change, with photos or attachments." },
          { title: "Roles and permissions", text: "Several people per customer, each with their own rights. And an admin area for your team." },
          { title: "Integrations", text: "Where possible we connect to your accounting, CRM or planning, so data stays correct by itself." },
        ],
      },
      sections: [
        {
          heading: "When does a client portal pay off?",
          body: `A client portal pays for itself when a lot of information goes back and forth between you and your customers. If you recognise one or more of these situations, it's worth it:\n\n- Your team answers questions about the status of a job or invoice every day\n- You keep emailing documents around, and customers can't find them later\n- Customer information is scattered across inboxes, folders and spreadsheets\n- Customers want more insight into what you do for them\n\nNot sure whether a portal is for you? First read [what a client portal is and what it delivers](/blog/wat-is-een-klantportaal).`,
        },
        {
          heading: "Secure and GDPR-compliant",
          body: `A client portal holds personal data and confidential documents. That's why we build every portal on the same principles:\n\n- Every customer only sees their own data, checked on the server\n- Secure login, with two-factor authentication or a login link by email\n- All traffic encrypted via HTTPS\n- No more data stored than needed\n\nIf we host the portal, we sign a data processing agreement with you.`,
        },
        {
          heading: "Off-the-shelf or custom?",
          body: `Many CRM and accounting packages include a portal. If you work exactly the way that package intends, it may be enough.\n\nCustom is the better choice if you work around the package, want to bring data from several systems together, or need the portal to match your own branding. You don't pay a licence per user, and the portal grows with your business.`,
        },
        {
          heading: "How is the price determined?",
          body: `The price depends on the number of features, the integrations and the kinds of users. That's why we start with a short scoping call. After that you get a custom quote with a clear schedule.\n\nWe recommend starting small: first the part that removes the most questions right away, then expanding based on what your customers actually use. A client portal is a kind of [custom web application](/webapplicatie-laten-maken).`,
        },
      ],
      faq: {
        heading: ["Questions about ", "client portals"],
        items: [
          { question: "What does a client portal cost?", answer: "That depends on the features, integrations with other systems and the kinds of users. After a short scoping call you get a custom quote, with no surprises afterwards. If you want to start small, we first build the parts that deliver the most right away." },
          { question: "How long does it take to build a client portal?", answer: "That varies per project. After the scoping call you get a concrete schedule. A first version with a few core features is ready much sooner than a complete portal." },
          { question: "Do my customers need to install an app?", answer: "No. The portal works in the browser, on computer, tablet and phone. Customers can add it to their home screen as an app if they like." },
          { question: "Can the portal connect to my accounting or CRM?", answer: "Often, yes, but it depends on the software you use. Whether and how an integration is possible is something we work out in the scoping call." },
          { question: "Is a client portal secure?", answer: "Yes, if it's built well. Customers only see their own data, login can use two-factor authentication, and all traffic is encrypted. We comply with the GDPR." },
          { question: "Who hosts and maintains the portal?", answer: "We can arrange that for you, so the portal stays fast, secure and up to date. You then have one point of contact for both the build and the management." },
        ],
      },
    },
  },
  {
    slug: "website-onderhoud",
    updatedAt: "2026-11-05", // voor de sitemap; pas aan als de inhoud wijzigt
    icon: "maintenance",
    serviceType: "Website onderhoud en hosting",
    price: "49",
    priceUnit: "MON",
    blocks: ["included", "sections", "faq", "related"],
    // Blogartikelen onder "Lees ook" (slugs uit posts.js), naast de dienstkaarten.
    articles: ["wat-kost-een-website-per-jaar", "core-web-vitals-uitgelegd", "wcag-toegankelijkheid-website"],
    sectionIcons: ["shield", "cloud", "calculator"],
    nl: {
      breadcrumb: "Website onderhoud en hosting",
      metaTitle: "Website onderhoud en hosting | BlueStar",
      metaDescription:
        "Website onderhoud vanaf €49 per maand: updates, beveiliging, back-ups en technische hulp. Hosting met SSL en dagelijkse back-ups inbegrepen.",
      heading: ["", "Website onderhoud", " en hosting"],
      lead:
        "Een website is nooit helemaal af. Met ons onderhoud blijft je site veilig, snel en actueel, en heb je één vast aanspreekpunt als je een vraag hebt.",
      intent: "Ik wil graag meer weten over onderhoud en hosting.",
      secondary: { label: "Bekijk de prijzen", href: "/prijzen" },
      panel: {
        price: { from: true, value: "€49", unit: "per maand, excl. btw" },
        facts: ["Doorlopend, per maand", "Hosting met SSL inbegrepen", "Dagelijkse back-ups", "Eén vast aanspreekpunt"],
      },
      card: { title: "Onderhoud & hosting", desc: "Updates, back-ups en hulp, op snelle hosting met SSL." },
      included: {
        heading: ["Wat er in het ", "onderhoud", " zit"],
        lead:
          "Onderhoud en hosting horen bij elkaar: de een houdt je site gezond, de ander zorgt dat hij snel en veilig bereikbaar is. Dit regelen we voor je.",
        items: [
          {
            title: "Software-updates",
            text: "We houden de onderdelen waarop je site draait up-to-date, zodat alles blijft werken zoals het hoort.",
          },
          {
            title: "Beveiligingspatches",
            text: "Komt er een beveiligingslek aan het licht, dan installeren we de patch. Zo blijven je site en de gegevens van je bezoekers veilig.",
          },
          {
            title: "Controle van de back-ups",
            text: "Er worden dagelijks back-ups gemaakt en wij controleren ze, zodat er bij een probleem altijd een werkende versie klaarstaat.",
          },
          {
            title: "Technische hulp",
            text: "Werkt er iets niet of heb je een technische vraag? Je hebt één vast aanspreekpunt dat je site kent.",
          },
          {
            title: "Hosting op een snel CDN",
            text: "Je site wordt geleverd vanaf een wereldwijd netwerk van servers, zodat hij overal snel laadt.",
          },
          {
            title: "SSL-certificaat",
            text: "Een versleutelde verbinding (https) is standaard. Bezoekers zien het slotje en Google weegt het mee.",
          },
        ],
      },
      sections: [
        {
          heading: "Waarom onderhoud nodig is",
          body: `Ook een website die perfect is opgeleverd, veroudert. De software waarop hij draait krijgt updates, browsers veranderen en er worden regelmatig nieuwe beveiligingslekken gevonden. Wie daar niets mee doet, loopt het risico op een trage, kapotte of zelfs gehackte site.\n\nOnderhoud voorkomt dat. Kleine problemen worden opgelost voordat bezoekers er last van hebben, en je hoeft er zelf niet aan te denken.`,
        },
        {
          id: "hosting",
          heading: "Hosting is altijd inbegrepen",
          body: `Bij elke website die we bouwen is hosting standaard inbegrepen. Je site draait op een snel CDN met een SSL-certificaat en dagelijkse back-ups. Je hoeft dus geen apart hostingpakket af te sluiten of zelf servers te beheren.\n\nHeb je al een website en zoek je alleen hosting? Ook dat kan, op aanvraag. [Neem contact op](#contact), dan bekijken we wat er nodig is.`,
        },
        {
          heading: "Wat kost website onderhoud?",
          body: `Onderhoud en support begint bij **€49 per maand excl. btw** en loopt per maand door. Na de lancering van een nieuwe website krijg je eerst 30 dagen gratis support, zodat je rustig kunt kiezen of je onderhoud wilt.\n\nAlle pakketten staan op de [prijzenpagina](/prijzen).`,
        },
      ],
      faq: {
        heading: ["Vragen over ", "onderhoud"],
        items: [
          {
            question: "Wat kost website onderhoud per maand?",
            answer:
              "Onderhoud en support begint bij €49 per maand (excl. btw). Wat je precies nodig hebt hangt af van je website; dat bespreken we vooraf.",
          },
          {
            question: "Is hosting inbegrepen?",
            answer:
              "Ja. Bij websites die wij bouwen is hosting met SSL en dagelijkse back-ups altijd inbegrepen. Alleen hosting afnemen kan ook, op aanvraag.",
          },
          {
            question: "Wat gebeurt er als mijn website niet werkt?",
            answer:
              "Neem contact met ons op. Je hebt één vast aanspreekpunt dat je site kent, en dankzij de dagelijkse back-ups staat er altijd een werkende versie klaar om terug te zetten.",
          },
          {
            question: "Heb ik onderhoud nodig als mijn site net nieuw is?",
            answer:
              "De eerste 30 dagen na de lancering is support gratis. Daarna raden we onderhoud aan, omdat software en beveiliging blijven veranderen, ook als je site er hetzelfde uitziet.",
          },
        ],
      },
    },
    en: {
      breadcrumb: "Website maintenance and hosting",
      metaTitle: "Website maintenance and hosting | BlueStar",
      metaDescription:
        "Website maintenance from €49 per month: software updates, security patches, backup checks and technical help. Hosting with SSL and daily backups included.",
      heading: ["", "Website maintenance", " and hosting"],
      lead:
        "A website is never quite finished. With our maintenance your site stays secure, fast and up to date, and you have one fixed point of contact when you have a question.",
      intent: "I would like to know more about maintenance and hosting.",
      secondary: { label: "View pricing", href: "/prijzen" },
      panel: {
        price: { from: true, value: "€49", unit: "per month, excl. VAT" },
        facts: ["Ongoing, per month", "Hosting with SSL included", "Daily backups", "One fixed point of contact"],
      },
      card: { title: "Maintenance & hosting", desc: "Updates, backups and help, on fast hosting with SSL." },
      included: {
        heading: ["What ", "maintenance", " includes"],
        lead:
          "Maintenance and hosting belong together: one keeps your site healthy, the other makes sure it's fast and securely reachable. We take care of this for you.",
        items: [
          { title: "Software updates", text: "We keep the components your site runs on up to date, so everything keeps working as it should." },
          { title: "Security patches", text: "When a security hole comes to light, we install the patch. That keeps your site and your visitors' data safe." },
          { title: "Backup checks", text: "Backups are made daily and we check them, so a working version is always ready if something goes wrong." },
          { title: "Technical help", text: "Something not working, or a technical question? You have one fixed point of contact who knows your site." },
          { title: "Hosting on a fast CDN", text: "Your site is served from a worldwide network of servers, so it loads fast everywhere." },
          { title: "SSL certificate", text: "An encrypted connection (https) is standard. Visitors see the padlock and Google takes it into account." },
        ],
      },
      sections: [
        {
          heading: "Why maintenance is needed",
          body: `Even a website that was delivered perfectly ages. The software it runs on gets updates, browsers change and new security holes are found regularly. Doing nothing about that risks a slow, broken or even hacked site.\n\nMaintenance prevents that. Small problems are fixed before visitors notice them, and you don't have to think about it yourself.`,
        },
        {
          id: "hosting",
          heading: "Hosting is always included",
          body: `Hosting is included as standard with every website we build. Your site runs on a fast CDN with an SSL certificate and daily backups. So you don't need a separate hosting plan or manage servers yourself.\n\nAlready have a website and only looking for hosting? That's possible too, on request. [Get in touch](#contact) and we'll look at what's needed.`,
        },
        {
          heading: "What does website maintenance cost?",
          body: `Maintenance and support starts at **€49 per month excl. VAT** and runs month by month. After a new website launches you first get 30 days of free support, so you can decide calmly whether you want maintenance.\n\nAll packages are on the [pricing page](/prijzen).`,
        },
      ],
      faq: {
        heading: ["Questions about ", "maintenance"],
        items: [
          { question: "What does website maintenance cost per month?", answer: "Maintenance and support starts at €49 per month (excl. VAT). What exactly you need depends on your website; we discuss that in advance." },
          { question: "Is hosting included?", answer: "Yes. For websites we build, hosting with SSL and daily backups is always included. Hosting on its own is also possible, on request." },
          { question: "What happens if my website stops working?", answer: "Get in touch with us. You have one fixed point of contact who knows your site, and thanks to the daily backups there is always a working version ready to restore." },
          { question: "Do I need maintenance if my site is brand new?", answer: "Support is free for the first 30 days after launch. After that we recommend maintenance, because software and security keep changing, even when your site looks the same." },
        ],
      },
    },
  },
  {
    slug: "prijzen",
    updatedAt: "2026-12-11", // voor de sitemap; pas aan als de inhoud wijzigt
    icon: "pricing",
    blocks: ["pricing", "faq"],
    nl: {
      breadcrumb: "Prijzen",
      metaTitle: "Wat kost een website laten maken? | BlueStar",
      metaDescription:
        "Wat kost een website laten maken? Basiswebsite vanaf €495, op maat in overleg, onderhoud vanaf €49 per maand. Webapplicaties op aanvraag. Excl. btw.",
      heading: ["Wat kost een ", "website laten maken", "?"],
      lead:
        "Je weet vooraf waar je aan toe bent: een basiswebsite vanaf €495, onderhoud vanaf €49 per maand en maatwerk op offerte.",
      intent: "Ik wil graag een offerte.",
      secondary: { label: "Bekijk wat je krijgt", href: "/website-laten-maken" },
      panel: {
        price: { from: true, value: "€495", unit: "basiswebsite, excl. btw" },
        facts: ["Website op maat in overleg", "Geen verborgen kosten", "Hosting altijd inbegrepen", "Vooraf duidelijke afspraken"],
      },
      card: { title: "Prijzen", desc: "Alle pakketten en wat de prijs van een website bepaalt." },
      pricing: {
        heading: ["Onze ", "pakketten"],
        lead:
          "Een basiswebsite om snel online te zijn, een website op maat voor bedrijven die meer willen, en maatwerk software. Bij elk pakket weet je vooraf wat je krijgt en wat het kost.",
      },
      sections: [],
      faq: {
        heading: ["Vragen over ", "prijzen"],
        items: [
          {
            question: "Wat zit er in de basiswebsite van €495?",
            answer:
              "Eén pagina (one-pager) in een eenvoudig ontwerp in je huisstijl, responsief op elk scherm, met één contactformulier, hosting en een SSL-certificaat. Extra pagina's, zoekmachine-optimalisatie en support na de lancering zitten er niet in; daarvoor is er de website op maat.",
          },
          {
            question: "Wat kost een website op maat?",
            answer:
              "Dat bespreken we in een kort gesprek, omdat de prijs afhangt van het aantal pagina's, de functies en of je teksten en beelden al klaar zijn. Je krijgt daarna een offerte op maat, zonder verrassingen achteraf.",
          },
          {
            question: "Zijn de prijzen inclusief btw?",
            answer: "Nee, alle prijzen zijn exclusief btw.",
          },
          {
            question: "Zijn er verborgen kosten?",
            answer:
              "Nee. Je weet vooraf wat je krijgt en wat het kost. Extra's, zoals een tweede taal of een blog, spreken we vooraf met je af.",
          },
          {
            question: "Wat kost een webapplicatie?",
            answer:
              "Dat hangt af van de functies, de gebruikers en eventuele koppelingen. Na een kort scopinggesprek krijg je een offerte op maat.",
          },
          {
            question: "Kan ik alleen hosting afnemen?",
            answer:
              "Ja, op aanvraag. Bij websites die wij bouwen is hosting altijd inbegrepen.",
          },
        ],
      },
    },
    en: {
      breadcrumb: "Pricing",
      metaTitle: "What does a website cost? | BlueStar",
      metaDescription:
        "What does a website cost? A basic website from €495, custom by arrangement, maintenance from €49 per month, web apps on request. Excl. VAT.",
      heading: ["What does a ", "website", " cost?"],
      lead:
        "You know where you stand in advance: a basic website from €495, maintenance from €49 per month and custom work on quote.",
      intent: "I would like a quote.",
      secondary: { label: "See what you get", href: "/website-laten-maken" },
      panel: {
        price: { from: true, value: "€495", unit: "basic website, excl. VAT" },
        facts: ["Custom website by arrangement", "No hidden costs", "Hosting always included", "Clear agreements up front"],
      },
      card: { title: "Pricing", desc: "All packages and what determines the price of a website." },
      pricing: {
        heading: ["Our ", "packages"],
        lead:
          "A basic website to get online quickly, a custom website for businesses that want more, and custom software. With every package you know in advance what you get and what it costs.",
      },
      sections: [],
      faq: {
        heading: ["Questions about ", "pricing"],
        items: [
          { question: "What is included in the €495 basic website?", answer: "One page (one-pager) in a simple design in your brand style, responsive on every screen, with one contact form, hosting and an SSL certificate. Extra pages, search engine optimisation and support after launch are not included; that's what the custom website is for." },
          { question: "What does a custom website cost?", answer: "We discuss that in a short conversation, because the price depends on the number of pages, the features and whether your copy and images are ready. You then get a custom quote, without surprises afterwards." },
          { question: "Are prices including VAT?", answer: "No, all prices are excluding VAT." },
          { question: "Are there hidden costs?", answer: "No. You know in advance what you get and what it costs. Extras, such as a second language or a blog, are agreed with you up front." },
          { question: "What does a web application cost?", answer: "That depends on the features, the users and any integrations. After a short scoping call you get a custom quote." },
          { question: "Can I buy hosting only?", answer: "Yes, on request. For websites we build, hosting is always included." },
        ],
      },
    },
  },
];

function localize(page, lang) {
  const { nl, en, ...meta } = page;
  return { ...meta, ...(lang === "en" ? en : nl) };
}

export const SERVICE_SLUGS = pageData.map((p) => p.slug);

export function getServicePage(slug, lang = "nl") {
  const page = pageData.find((p) => p.slug === slug);
  return page ? localize(page, lang) : null;
}

export function getServicePages(lang = "nl") {
  return pageData.map((p) => localize(p, lang));
}

// Markdown-links eruit voor JSON-LD, dat platte tekst verwacht.
const plain = (text) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");

/** Structured data voor één dienstpagina: Service (of WebPage), kruimelpad en FAQ. */
export function buildServicePageJsonLd(page) {
  const url = `${BASE}/${page.slug}`;
  const org = { "@id": `${BASE}/#organization` };
  const graph = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.metaTitle,
      description: page.metaDescription,
      inLanguage: "nl-NL",
      dateModified: page.updatedAt,
      isPartOf: { "@id": `${BASE}/#website` },
      ...(page.heroImage && {
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${BASE}${page.heroImage.src}`,
          width: page.heroImage.width,
          height: page.heroImage.height,
          caption: page.heroImage.alt.nl,
        },
      }),
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
          ...(page.serviceType ? [{ "@type": "ListItem", position: 2, name: "Diensten", item: `${BASE}/diensten` }] : []),
          { "@type": "ListItem", position: page.serviceType ? 3 : 2, name: page.breadcrumb, item: url },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: page.faq.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: plain(item.answer) },
      })),
    },
  ];

  if (page.serviceType) {
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name: page.breadcrumb,
      serviceType: page.serviceType,
      description: page.metaDescription,
      url,
      provider: org,
      areaServed: page.areaServed ?? { "@type": "Country", name: "Nederland" },
      ...(page.price && {
        offers: {
          "@type": "Offer",
          priceCurrency: "EUR",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            minPrice: page.price,
            priceCurrency: "EUR",
            valueAddedTaxIncluded: false,
            ...(page.priceUnit && { unitCode: page.priceUnit }),
          },
        },
      }),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
