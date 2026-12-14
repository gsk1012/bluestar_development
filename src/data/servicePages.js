// Dienstpagina's — hardcoded, NL+EN, net als posts.js. Elke pagina richt zich
// op één zoekvraag; de homepage blijft de algemene ingang die hiernaar linkt.
// Voeg je hier een pagina toe, dan wordt die vanzelf voorgerenderd en in de
// sitemap gezet (scripts/prerender.js).
//
// `sectionIcons` geeft elk onderwerp in `sections` een icoon, in dezelfde volgorde.
//
// Tekst in `sections[].body`: alinea's gescheiden door een lege regel, regels
// die met "- " beginnen worden een lijst, **vet** en [link](/pad) werken inline.
// Houd prijzen en termijnen gelijk aan i18n/pricing en public/pricing.md.
//
// Optionele velden voor een lokale landingspagina (zie website-laten-maken-amsterdam):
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
    updatedAt: "2026-11-05", // voor de sitemap; pas aan als de inhoud wijzigt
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
        "Je website is vaak de eerste kennismaking met je bedrijf. Wij ontwerpen en bouwen bedrijfswebsites op maat voor zzp'ers, kleine bedrijven en het mkb: snel, vindbaar in Google en gemaakt om bezoekers te laten bellen, mailen of een offerte aanvragen. Je hebt één aanspreekpunt, van het eerste gesprek tot ver na de lancering.",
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
            title: "Vindbaar in Google",
            text: "Een technisch nette basis: snelle pagina's, logische koppen, metadata en HTML die Google direct kan lezen.",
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
          body: `We werken voor zzp'ers, kleine bedrijven en groeiende mkb-bedrijven door heel Nederland, met een lokale ingang in Amsterdam: lees [website laten maken in Amsterdam](/website-laten-maken-amsterdam). Denk aan een schilder of installateur die vaker gevonden wil worden in de regio, een adviesbureau dat professioneler wil overkomen, of een bedrijf waarvan de huidige site traag en verouderd is.\n\nWat ze gemeen hebben: de website moet iets opleveren. Meer aanvragen, betere klanten of minder tijd kwijt aan steeds dezelfde vragen. Daar ontwerpen we de site omheen.`,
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
        "Your website is often the first introduction to your business. We design and build custom business websites for freelancers, small businesses and SMEs: fast, findable in Google and made to get visitors to call, email or request a quote. You have one point of contact, from the first conversation until well after launch.",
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
          { title: "Findable in Google", text: "A clean technical foundation: fast pages, logical headings, metadata and HTML Google can read right away." },
          { title: "Accessible to everyone", text: "Built to WCAG AA, so your site also works with a screen reader or just a keyboard." },
          { title: "Secure online", text: "An SSL certificate, hosting on a fast CDN and daily backups are included as standard." },
          { title: "It's all yours", text: "After delivery we hand over all files. Your site is and stays yours." },
        ],
      },
      sections: [
        {
          heading: "Who do we build websites for?",
          body: `We work for freelancers, small businesses and growing SMEs across the Netherlands, with a local focus on Amsterdam: read about [website design in Amsterdam](/website-laten-maken-amsterdam). Think of a painter or installer who wants to be found more often in their area, a consultancy that wants to come across more professionally, or a business whose current site is slow and outdated.\n\nWhat they have in common: the website has to deliver. More enquiries, better customers or less time spent answering the same questions. We design the site around that.`,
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
          { question: "Is hosting included?", answer: "Yes. Every website runs on a fast CDN with an SSL certificate. A custom website also comes with daily backups." },
          { question: "Which region do you work in?", answer: "We work for businesses across the Netherlands. Projects are mostly guided remotely, but a face-to-face meeting is always possible. Based in Amsterdam? Read about [website design in Amsterdam](/website-laten-maken-amsterdam)." },
        ],
      },
    },
  },
  {
    slug: "website-laten-maken-amsterdam",
    updatedAt: "2026-12-14", // voor de sitemap; pas aan als de inhoud wijzigt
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
    blocks: ["included", "sections", "case", "process", "faq", "related"],
    // Blogartikelen onder "Lees ook" (slugs uit posts.js), naast de dienstkaarten.
    articles: ["website-vindbaar-maken-in-google", "hoe-lang-duurt-website-laten-maken", "website-laten-maken-zzp"],
    sectionIcons: ["users", "signpost", "gauge", "tag"],
    nl: {
      breadcrumb: "Website laten maken Amsterdam",
      metaTitle: "Website laten maken Amsterdam | BlueStar",
      metaDescription:
        "Website laten maken in Amsterdam? Lokaal webbureau voor webdesign en website bouwen op maat. Persoonlijk contact, meestal 4 tot 8 weken live.",
      heading: ["", "Website laten maken in Amsterdam", " bij een lokaal webbureau"],
      lead:
        "BlueStar Development zit in Amsterdam en bouwt snelle, goed vindbare websites op maat voor horeca, winkels, zzp'ers en creatieve bedrijven. Je maakt persoonlijk kennis en houdt één vast aanspreekpunt, van het eerste gesprek tot na de lancering.",
      intent: "Ik wil graag een website laten maken in Amsterdam.",
      secondary: { label: "Bekijk de prijzen", href: "/prijzen" },
      panel: {
        price: { from: false, value: "In overleg", unit: "offerte op maat" },
        facts: ["Gevestigd in Amsterdam", "Binnen 4 tot 8 weken live", "Eén vast aanspreekpunt", "Hosting altijd inbegrepen"],
      },
      card: { title: "Website in Amsterdam", desc: "Webdesign en website bouwen door een lokaal webbureau." },
      included: {
        heading: ["Webdesign in Amsterdam: ", "wat je krijgt"],
        lead:
          "Bij een website op maat zit dit standaard in de prijs. Je bouwpartner zit gewoon in de stad, dus afstemmen is makkelijk.",
        items: [
          {
            title: "Persoonlijk kennismaken",
            text: "We spreken af in Amsterdam of bellen online, net wat jou uitkomt. Je praat met de maker van je website, niet met een tussenpersoon.",
          },
          {
            title: "Zelfde taal, zelfde tijdzone",
            text: "Geen tijdsverschil en geen taalbarrière. Je mail of telefoontje wordt binnen 24 uur beantwoord.",
          },
          {
            title: "Een eigen ontwerp",
            text: "Geen template, maar een ontwerp rond jouw merk en jouw klanten in de stad.",
          },
          {
            title: "Snel op elk scherm",
            text: "Veel Amsterdammers zoeken onderweg. We bouwen mobiel eerst en streven naar een Lighthouse-score van 90+.",
          },
          {
            title: "Vindbaar in Google",
            text: "Een technisch nette basis, met in je teksten en metadata duidelijk waar je zit en wie je helpt.",
          },
          {
            title: "Alles is van jou",
            text: "Hosting, SSL en dagelijkse back-ups zijn inbegrepen. Na de oplevering dragen we alle bestanden aan je over.",
          },
        ],
      },
      sections: [
        {
          heading: "Waarom een webbouwer uit Amsterdam?",
          body: `Een website laten maken werkt het best als je de maker kunt spreken. BlueStar Development is gevestigd in Amsterdam, dus je eerste kennismaking is een afspraak in de stad of een belletje, wat jou het beste uitkomt.\n\nWat dat je oplevert:\n\n- **Persoonlijk contact**: je praat met dezelfde persoon, van het eerste gesprek tot na de lancering\n- **Dezelfde taal en tijdzone**: geen gedoe met tijdsverschil, en we reageren binnen 24 uur\n- **Gebouwd voor de stad**: in Amsterdam is veel concurrentie, zoeken veel mensen onderweg op hun telefoon en komen veel internationale bezoekers. Daar houden we rekening mee: snel op mobiel en met je adres en openingstijden direct in beeld\n- **Duidelijke afspraken**: je weet vooraf wat je krijgt en wat het kost\n\nZit je buiten de stad? Dat kan ook. We werken voor ondernemers in heel Nederland, zoals je leest bij [website laten maken](/website-laten-maken).`,
        },
        {
          heading: "Voor welke Amsterdamse ondernemers bouwen we websites?",
          body: `We bouwen voor ondernemers die in Amsterdam gevonden willen worden. Bijvoorbeeld voor:\n\n- **Horeca**: restaurants, cafés en koffiebars met menukaart, openingstijden, route en een link naar reserveren of bestellen\n- **Winkels en retail**: een digitale etalage met assortiment, adres en openingstijden. Een webshop bouwen we niet\n- **Zzp'ers en freelancers**: een professionele site die laat zien wie je bent en hoe klanten contact opnemen\n- **Creatieve bureaus en studio's**: een snel portfolio dat laat zien wat je kunt\n- **Ambachtelijke en lokale dienstverleners**: schilders, installateurs en klusbedrijven die offerteaanvragen willen binnenhalen\n- **Zakelijke dienstverleners**: advies, juridisch en financieel, waar vertrouwen telt\n\nZie je jezelf er niet tussen? [Neem contact op](/contact), dan kijken we samen wat past.`,
        },
        {
          heading: "Online gevonden worden in Amsterdam",
          body: `Wie "schilder Amsterdam" of "restaurant Amsterdam" intikt, zoekt iemand dichtbij. Je website moet Google en bezoekers dan snel duidelijk maken waar je zit en wie je helpt. Dat regelen we zo:\n\n- Je stad of stadsdeel staat in koppen, teksten en metadata, zonder te stapelen\n- Adres, telefoonnummer en openingstijden staan op een vaste, leesbare plek\n- Een snelle site, want [Core Web Vitals](/blog/core-web-vitals-uitgelegd) tellen mee voor je positie in Google\n- Mobiel eerst, omdat veel lokale zoekopdrachten onderweg gebeuren\n- Schone HTML die Google direct kan lezen\n\nEen tip: een compleet Google Bedrijfsprofiel werkt goed samen met je website. Meer lees je in [je website vindbaar maken in Google](/blog/website-vindbaar-maken-in-google).`,
        },
        {
          heading: "Wat kost een website laten maken in Amsterdam?",
          body: `De prijzen zijn in Amsterdam dezelfde als in de rest van Nederland. Een **basiswebsite begint bij €495 excl. btw**: één pagina met een contactformulier, hosting en SSL. Een **website op maat** prijzen we in overleg, afhankelijk van het aantal pagina's, de functies en of je teksten en beelden klaar zijn. Die staat meestal binnen 4 tot 8 weken live. Onderhoud en support begint bij €49 per maand excl. btw.\n\nAlle pakketten en wat de prijs bepaalt staan op de [prijzenpagina](/prijzen). Hoe een website op maat in elkaar zit, lees je bij [website laten maken](/website-laten-maken). Een opgeleverd voorbeeld, voor een schildersbedrijf in Amsterdam, vind je in ons [portfolio](/portfolio).`,
        },
      ],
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
        "BlueStar Development is based in Amsterdam and builds fast, easy-to-find custom websites for restaurants, shops, freelancers and creative businesses. You meet us in person and keep one fixed point of contact, from the first conversation until after launch.",
      intent: "I would like to have a website built in Amsterdam.",
      secondary: { label: "View pricing", href: "/prijzen" },
      panel: {
        price: { from: false, value: "By arrangement", unit: "custom quote" },
        facts: ["Based in Amsterdam", "Live within 4 to 8 weeks", "One fixed point of contact", "Hosting always included"],
      },
      card: { title: "Website in Amsterdam", desc: "Web design and website development by a local web agency." },
      included: {
        heading: ["Web design in Amsterdam: ", "what you get"],
        lead:
          "With a custom website this is included in the price as standard. Your builder is based in the city, so coordinating is easy.",
        items: [
          { title: "Meet in person", text: "We meet in Amsterdam or call online, whatever suits you. You talk to the person who builds your website, not an intermediary." },
          { title: "Same language, same time zone", text: "No time difference and no language barrier. Your email or call is answered within 24 hours." },
          { title: "A design of your own", text: "No template, but a design built around your brand and your customers in the city." },
          { title: "Fast on every screen", text: "Many people in Amsterdam search on the go. We build mobile first and aim for a Lighthouse score of 90+." },
          { title: "Findable in Google", text: "A clean technical foundation, with your copy and metadata making clear where you are and who you help." },
          { title: "It's all yours", text: "Hosting, SSL and daily backups are included. After delivery we hand over all files." },
        ],
      },
      sections: [
        {
          heading: "Why a web builder from Amsterdam?",
          body: `Having a website built works best when you can talk to the maker. BlueStar Development is based in Amsterdam, so your first meeting is an appointment in the city or a call, whichever suits you best.\n\nWhat that gets you:\n\n- **Personal contact**: you talk to the same person, from the first conversation until after launch\n- **Same language and time zone**: no hassle with time differences, and we reply within 24 hours\n- **Built for the city**: Amsterdam has a lot of competition, many people searching on their phone on the go and many international visitors. We take that into account: fast on mobile, with your address and opening hours right in view\n- **Clear agreements**: you know in advance what you get and what it costs\n\nBased outside the city? That works too. We work for businesses across the Netherlands, as you can read at [website design](/website-laten-maken).`,
        },
        {
          heading: "Which Amsterdam businesses do we build websites for?",
          body: `We build for businesses that want to be found in Amsterdam. For example:\n\n- **Hospitality**: restaurants, cafés and coffee bars with a menu, opening hours, directions and a link to book or order\n- **Shops and retail**: a digital shop window with your range, address and opening hours. We don't build web shops\n- **Freelancers**: a professional site that shows who you are and how customers get in touch\n- **Creative agencies and studios**: a fast portfolio that shows what you can do\n- **Craft and local service businesses**: painters, installers and handymen who want to bring in quote requests\n- **Professional services**: consulting, legal and financial, where trust counts\n\nDon't see yourself here? [Get in touch](/contact) and we'll look at what fits.`,
        },
        {
          heading: "Being found online in Amsterdam",
          body: `Someone searching "painter Amsterdam" or "restaurant Amsterdam" wants someone nearby. Your website has to make clear to Google and visitors quickly where you are and who you help. This is how we handle it:\n\n- Your city or district appears in headings, copy and metadata, without stuffing\n- Address, phone number and opening hours sit in a fixed, readable place\n- A fast site, because [Core Web Vitals](/blog/core-web-vitals-uitgelegd) count towards your position in Google\n- Mobile first, since many local searches happen on the go\n- Clean HTML that Google can read right away\n\nA tip: a complete Google Business Profile works well alongside your website. Read more in [making your website findable in Google](/blog/website-vindbaar-maken-in-google).`,
        },
        {
          heading: "What does a website in Amsterdam cost?",
          body: `Prices in Amsterdam are the same as in the rest of the Netherlands. A **basic website starts at €495 excl. VAT**: one page with a contact form, hosting and SSL. A **custom website** is priced by arrangement, depending on the number of pages, the features and whether your copy and images are ready. It is usually live within 4 to 8 weeks. Maintenance and support starts at €49 per month excl. VAT.\n\nAll packages and what determines the price are on the [pricing page](/prijzen). How a custom website works is explained at [website design](/website-laten-maken). A delivered example, for a painting company in Amsterdam, is in our [portfolio](/portfolio).`,
        },
      ],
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
        "Loopt je bedrijf vast in spreadsheets, losse mails en handwerk? Een webapplicatie op maat brengt dat samen in één overzichtelijk systeem dat je team en je klanten gewoon in de browser gebruiken. We bouwen wat jouw proces nodig heeft, zonder overbodige functies, voor ondernemers in Amsterdam en de rest van Nederland.",
      intent: "Ik wil graag een webapplicatie laten maken.",
      secondary: { label: "Bekijk de prijzen", href: "/prijzen" },
      panel: {
        price: { from: false, value: "Op aanvraag", unit: "offerte op maat" },
        facts: ["Offerte op maat", "Gebouwd rond jouw werkproces", "Werkt op computer, tablet en telefoon", "Hosting en onderhoud mogelijk"],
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
        "Is your business stuck in spreadsheets, scattered emails and manual work? A custom web application brings it together in one clear system that your team and customers simply use in the browser. We build what your process needs, without unnecessary features.",
      intent: "I would like to have a web application built.",
      secondary: { label: "View pricing", href: "/prijzen" },
      panel: {
        price: { from: false, value: "On request", unit: "custom quote" },
        facts: ["Tailored quote", "Built around your workflow", "Works on computer, tablet and phone", "Hosting and maintenance available"],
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
        "Beantwoord je steeds dezelfde vragen over de status van een opdracht, een factuur of een document? Met een klantportaal op maat loggen klanten in en vinden ze het zelf, op elk moment en op elk apparaat. Jij houdt tijd over voor het echte werk.",
      intent: "Ik wil graag een klantportaal laten maken.",
      secondary: { label: "Wat is een klantportaal?", href: "/blog/wat-is-een-klantportaal" },
      panel: {
        price: { from: false, value: "Op aanvraag", unit: "offerte op maat" },
        facts: ["Offerte na een scopinggesprek", "In je eigen huisstijl", "Veilig inloggen, ook met tweestapsverificatie", "Werkt op computer, tablet en telefoon"],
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
        "Do you keep answering the same questions about the status of a job, an invoice or a document? With a custom client portal, customers log in and find it themselves, at any time and on any device. You keep time for the real work.",
      intent: "I'd like to have a client portal built.",
      secondary: { label: "What is a client portal?", href: "/blog/wat-is-een-klantportaal" },
      panel: {
        price: { from: false, value: "On request", unit: "custom quote" },
        facts: ["Quote after a scoping call", "In your own branding", "Secure login, including two-factor authentication", "Works on computer, tablet and phone"],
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
        "Een website is nooit helemaal af. Software veroudert, er komen beveiligingslekken aan het licht en soms gaat er iets mis. Met ons onderhoud blijft je site veilig, snel en actueel, en heb je één vast aanspreekpunt als je een vraag hebt.",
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
        "A website is never quite finished. Software ages, security holes come to light and sometimes something breaks. With our maintenance your site stays secure, fast and up to date, and you have one fixed point of contact when you have a question.",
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
    blocks: ["pricing", "sections", "faq", "related"],
    // Blogartikelen onder "Lees ook" (slugs uit posts.js), naast de dienstkaarten.
    articles: ["wat-kost-een-website-per-jaar", "website-laten-maken-of-zelf-bouwen", "website-laten-maken-zzp"],
    sectionIcons: ["compare", "calculator", "sliders", "cycle", "scales"],
    nl: {
      breadcrumb: "Prijzen",
      metaTitle: "Wat kost een website laten maken? | BlueStar",
      metaDescription:
        "Wat kost een website laten maken? Basiswebsite vanaf €495, op maat in overleg, onderhoud vanaf €49 per maand. Webapplicaties op aanvraag. Excl. btw.",
      heading: ["Wat kost een ", "website laten maken", "?"],
      lead:
        "Een website laten maken kan een paar honderd euro kosten, maar ook tienduizenden. Het verschil zit in wat er gebouwd wordt en wat er in de prijs zit. Bij ons weet je vooraf waar je aan toe bent: een basiswebsite begint bij €495, onderhoud bij €49 per maand, en voor een website op maat of een webapplicatie krijg je een offerte op maat.",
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
      sections: [
        {
          heading: "Basiswebsite of website op maat?",
          body: `Het verschil zit in wat je website moet doen. Wil je vooral online te vinden zijn met je gegevens, dan volstaat een basiswebsite. Moet je site klanten binnenhalen, dan kies je een website op maat.\n\n| | Basiswebsite | Website op maat |\n|---|---|---|\n| Prijs | Vanaf €495, eenmalig | In overleg, offerte op maat |\n| Pagina's | Eén pagina (one-pager) | Zoveel als je nodig hebt |\n| Ontwerp | Eenvoudig, in je huisstijl | Uniek ontwerp rond jouw merk |\n| Vindbaar in Google | Niet geoptimaliseerd | Geoptimaliseerd voor zoekmachines |\n| Support na lancering | Niet inbegrepen | 30 dagen inbegrepen |\n| Doorlooptijd | Kort traject | 4 tot 8 weken |`,
        },
        {
          heading: "Wat kost een website gemiddeld?",
          body: `Wat je betaalt, hangt vooral af van wie de site bouwt. Ruwe indicaties van gangbare prijzen in Nederland, exclusief btw:\n\n| Aanbieder | Eenmalig | Past bij |\n|---|---|---|\n| Websitebouwer, zelf bouwen | Geen bouwkosten, wel een abonnement van ongeveer €10 tot €35 per maand | Een eenvoudige site, als je zelf tijd hebt |\n| Freelancer met een template | Ongeveer €500 tot €2.500 | Een eenvoudige site met een paar pagina's |\n| Webbureau, maatwerk | Ongeveer €3.000 tot €15.000 of meer | Een site met eigen ontwerp, meer pagina's en functies |\n\nBij ons begint een basiswebsite bij €495. Voor een website op maat krijg je na een kort gesprek een offerte. Naast de bouw betaal je doorlopende kosten voor domein, hosting en onderhoud. Die staan op een rij in [wat kost een website per jaar](/blog/wat-kost-een-website-per-jaar).`,
        },
        {
          heading: "Wat bepaalt de prijs van een website?",
          body: `De prijs van een website hangt vooral af van vier dingen:\n\n- **Omvang**: een site met vijf pagina's vraagt minder werk dan een site met twintig.\n- **Functies**: een tweede taal, een blog of animaties op maat komen erbij.\n- **Inhoud**: zijn de teksten en beelden klaar, of moeten ze nog gemaakt worden?\n- **Ontwerp**: een eenvoudig ontwerp is goedkoper, maar een eigen ontwerp maakt je site herkenbaar. Bij een website op maat ontwerpen we alles rond jouw merk.\n\nIn het eerste gesprek lopen we deze punten samen door. Daarna krijg je een voorstel met een duidelijke prijs.`,
        },
        {
          heading: "Eenmalige en doorlopende kosten",
          body: `Bij een website betaal je twee soorten kosten. De bouw is eenmalig: ontwerp, ontwikkeling en lancering. Daarna zijn er doorlopende kosten om de site online, veilig en actueel te houden.\n\nBij ons is hosting met SSL en dagelijkse back-ups altijd inbegrepen. Voor [onderhoud en support](/website-onderhoud) kies je zelf: vanaf €49 per maand houden we de software up-to-date, installeren we beveiligingspatches en helpen we je bij technische vragen.`,
        },
        {
          heading: "Waarom de goedkoopste website vaak duurder uitvalt",
          body: `Een website van een paar honderd euro op basis van een standaardtemplate lijkt aantrekkelijk. Maar zo'n site laadt vaak traag, scoort matig in Google en lijkt op die van concurrenten. Dan betaal je alsnog: in gemiste aanvragen, of met een nieuwe website een paar jaar later.\n\nDaarom is onze basiswebsite eerlijk over wat hij is: een nette one-pager om snel online te zijn. Moet je site klanten opleveren, dan kies je een website op maat, met een eigen ontwerp, groene scores in Lighthouse als doel, toegankelijkheid volgens WCAG AA en 30 dagen support na de lancering. Hoe we dat doen, lees je bij [website laten maken](/website-laten-maken).`,
        },
      ],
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
        "A website can cost a few hundred euros, but also tens of thousands. The difference lies in what gets built and what the price includes. With us you know where you stand in advance: a basic website starts at €495, maintenance at €49 per month, and for a custom website or a web application you get a custom quote.",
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
      sections: [
        {
          heading: "Basic website or custom website?",
          body: `The difference lies in what your website needs to do. If you mainly want to be findable online with your details, a basic website is enough. If your site needs to bring in customers, choose a custom website.\n\n| | Basic website | Custom website |\n|---|---|---|\n| Price | From €495, one-off | By arrangement, custom quote |\n| Pages | One page (one-pager) | As many as you need |\n| Design | Simple, in your brand style | Unique design around your brand |\n| Findable in Google | Not optimised | Search engine optimised |\n| Support after launch | Not included | 30 days included |\n| Turnaround | Short project | 4 to 8 weeks |`,
        },
        {
          heading: "What does a website cost on average?",
          body: `What you pay mainly depends on who builds the site. Rough indications of common prices in the Netherlands, excluding VAT:\n\n| Provider | One-off | Suits |\n|---|---|---|\n| Website builder, build it yourself | No build costs, but a subscription of roughly €10 to €35 per month | A simple site, if you have time yourself |\n| Freelancer with a template | Roughly €500 to €2,500 | A simple site with a few pages |\n| Web agency, custom | Roughly €3,000 to €15,000 or more | A site with its own design, more pages and features |\n\nWith us a basic website starts at €495. For a custom website you get a quote after a short call. On top of the build you pay recurring costs for domain, hosting and maintenance. They're listed in [what a website costs per year](/blog/wat-kost-een-website-per-jaar).`,
        },
        {
          heading: "What determines the price of a website?",
          body: `The price of a website mainly depends on four things:\n\n- **Scope**: a site with five pages takes less work than one with twenty.\n- **Features**: a second language, a blog or custom animations come on top.\n- **Content**: are the copy and images ready, or do they still need to be made?\n- **Design**: a simple design is cheaper, but a design of your own makes your site recognisable. With a custom website we design everything around your brand.\n\nIn the first conversation we go through these points together. You then get a proposal with a clear price.`,
        },
        {
          heading: "One-off and ongoing costs",
          body: `A website comes with two kinds of costs. The build is one-off: design, development and launch. After that there are ongoing costs to keep the site online, secure and up to date.\n\nWith us, hosting with SSL and daily backups is always included. For [maintenance and support](/website-onderhoud) the choice is yours: from €49 per month we keep the software up to date, install security patches and help with technical questions.`,
        },
        {
          heading: "Why the cheapest website often costs more",
          body: `A website of a few hundred euros based on a standard template looks attractive. But such a site often loads slowly, ranks poorly in Google and looks like your competitors'. You end up paying anyway: in missed enquiries, or with a new website a few years later.\n\nThat's why our basic website is honest about what it is: a tidy one-pager to get online quickly. If your site needs to bring in customers, choose a custom website, with a design of your own, green Lighthouse scores as a goal, WCAG AA accessibility and 30 days of support after launch. Read how we do that on [custom website design](/website-laten-maken).`,
        },
      ],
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
