// Koppen met nadruk zijn arrays: elk oneven deel (index 1, 3, …) wordt de ene
// vette indigo zinsnede. Zie components/Heading.jsx.
const nl = {
  nav: {
    home: "Home",
    services: "Diensten",
    work: "Werk",
    about: "Over ons",
    faq: "FAQ",
    blog: "Blog",
    contact: "Contact",
    pricing: "Prijzen",
    cta: "Plan een gesprek",
    menuOpen: "Menu openen",
    menuClose: "Menu sluiten",
    logoAria: "BlueStar Development, naar de homepage",
    langLabel: "Taal",
  },
  hero: {
    // De kop staat op twee regels; titleAccent is de vette perzik nadruk aan
    // het eind van de tweede. Voorgelezen als één zin.
    titleLine1: "Websites die je bedrijf",
    titleLine2: "laten ",
    titleAccent: "opvallen.",
    // Het label bij de heldere ster in de lucht (decoratief, niet voorgelezen).
    sub1: "Website laten maken? Snelle, vindbare websites en web-applicaties op maat.",
    sub2: "Gebouwd rond jouw merk en je klanten, van eerste schets tot live site.",
    // De ene zin onder de kop in de hero (sub1 + sub2 blijven voor de agent-markdown).
    lead: "Snelle, vindbare websites op maat, van eerste schets tot live site.",
    cta: "Plan een gesprek",
    secondary: "Bekijk ons werk",
    callPrefix: "Liever direct bellen?",
  },
  services: {
    heading: ["Alles voor je ", "online aanwezigheid"],
    subheading:
      "Een website die snel laadt, gevonden wordt en bezoekers laat bellen of mailen. Van ontwerp tot hosting en onderhoud, met één aanspreekpunt.",
    more: [
      "Geen template, maar een site die past bij je bedrijf en je klanten. We beginnen met een gesprek over wat je wilt bereiken en bouwen vanaf daar.",
      "Na de livegang blijven we erbij: hosting, updates en hulp als je iets wilt aanpassen. Je hebt één aanspreekpunt, van het eerste idee tot lang daarna.",
    ],
    termLabel: "Doorlooptijd",
    readMore: "Lees meer",
    all: "Bekijk alle diensten",
    items: {
      website: {
        title: "Website op maat",
        desc: "Snel, vindbaar en gebouwd rond jouw merk.",
        term: "4 tot 8 weken",
      },
      webapp: {
        title: "Web-applicatie",
        desc: "Maatwerk software in de browser, rond jouw werkproces.",
        term: "Afhankelijk van de omvang",
      },
      maintenance: {
        title: "Onderhoud & support",
        desc: "Updates, back-ups en hulp, zodat je site veilig blijft.",
        term: "Doorlopend, per maand",
      },
      hosting: {
        title: "Hosting",
        desc: "Snel en veilig online, standaard inbegrepen.",
        term: "Direct bij livegang",
      },
    },
  },
  why: {
    heading: ["Waarom ", "BlueStar", "?"],
    body: "Een website laten maken voelt vaak als een gok. Bij ons spreek je vooraf af wat je krijgt en wanneer.",
    cards: {
      time: {
        title: "Live in 4–8 weken",
        text: "Zo lang duurt het tot je site op maat live staat.",
        phases: ["Ontwerp", "Bouw", "Livegang"],
      },
      score: {
        title: "Streefscore 90+",
        text: "Bij maatwerk mikken we op 90+ in Lighthouse, de snelheidstest van Google.",
        cap: "Lighthouse",
      },
      support: {
        title: "30 dagen gratis support",
        text: "Na de lancering helpen we je de eerste 30 dagen gratis verder.",
        start: "Livegang",
        end: "30 dagen",
      },
    },
  },
  pricing: {
    heading: ["Heldere prijzen, ", "vooraf bekend"],
    subheading:
      "Een basiswebsite begint bij €495. Maatwerk prijzen we na een kort gesprek, zodat je alleen betaalt voor wat je gebruikt. Geen verborgen kosten.",
    from: "vanaf",
    termLabel: "Doorlooptijd",
    intentMessage: "Ik wil graag een offerte voor",
    excludedLabel: "Niet inbegrepen",
    plans: [
      {
        key: "basic",
        title: "Basiswebsite",
        suits: "Voor starters die snel en eenvoudig online willen.",
        from: true,
        price: "€495",
        unit: "eenmalig",
        term: "Kort traject",
        features: [
          "Eén pagina (one-pager)",
          "Eenvoudig ontwerp in je huisstijl",
          "Responsief op elk scherm",
          "Eén contactformulier",
          "Hosting en SSL-certificaat",
        ],
        excluded: "extra pagina's, zoekmachine-optimalisatie en support na de lancering",
        cta: "Start met een basiswebsite",
      },
      {
        key: "website",
        featured: true,
        title: "Website op maat",
        suits: "Voor bedrijven die meer willen dan een visitekaartje: vindbaar, compleet en volledig op maat.",
        from: false,
        price: "In overleg",
        unit: "offerte op maat",
        term: "4 tot 8 weken",
        features: [
          "Uniek ontwerp rond jouw merk",
          "Zoveel pagina's als je nodig hebt",
          "Vindbaar in Google",
          "Genoemd door AI zoals ChatGPT",
          "Razendsnel op mobiel en desktop",
          "Uitbreidbaar met blog of tweede taal",
          "Eén vast aanspreekpunt",
          "30 dagen support na de lancering",
          "Hosting met dagelijkse back-ups",
        ],
        cta: "Plan een gesprek",
      },
      {
        key: "webapp",
        title: "Web-applicatie",
        suits: "Voor bedrijven die maatwerksoftware nodig hebben.",
        from: false,
        price: "Op aanvraag",
        unit: "offerte op maat",
        term: "Afhankelijk van de omvang",
        features: [
          "Klantportalen",
          "Planningstools",
          "Interne dashboards",
          "Gebouwd rond jouw werkproces",
        ],
        cta: "Offerte aanvragen",
      },
    ],
    maintenanceTitle: "Onderhoud & support",
    maintenancePrice: "vanaf €49 per maand",
    maintenanceBody: "Software-updates, beveiligingspatches, controle van de back-ups en technische hulp bij vragen. Hosting met SSL is bij elke site inbegrepen; alleen hosting afnemen kan op aanvraag.",
    maintenanceCta: "Onderhoud aanvragen",
    extrasTitle: "Optioneel extra",
    extras: ["Meertaligheid (NL + EN)", "Blog of kenniscentrum", "Animaties op maat"],
    vatNote: "Alle prijzen zijn exclusief btw.",
    moreLink: "Alles over de prijzen",
  },
  portfolio: {
    heading: ["Werk waar we ", "trots", " op zijn"],
    subheading:
      "Elk project begint bij het bedrijf erachter: wie zijn de klanten, wat zoeken ze en wat moeten ze kunnen doen? Daar ontwerpen we de site omheen, steeds met een eigen ontwerp in plaats van een template. Beweeg over een screenshot om door de hele pagina te scrollen.",
    readCase: "Lees de case",
    viewProject: "Bekijk project",
    imageUnavailable: "Afbeelding niet beschikbaar",
    viewTabAriaPrefix: "Bekijk",
    viewTabAriaSuffix: "in een nieuw tabblad",
    screenshotAlt: "Screenshot van de website",
    scrollHint: "Beweeg erover om te scrollen",
    projects: [
      {
        title: "Prince Schilder",
        kind: "Bedrijfswebsite",
        description:
          "Professionele bedrijfswebsite voor een schildersbedrijf in Amsterdam.",
        highlights: [
          "Mobiel-first ontwerp",
          "Offerte-aanvraagformulier",
          "Diensten- en werkenoverzicht",
          "Geanimeerde stats & testimonial",
        ],
      },
    ],
  },
  process: {
    heading: ["Zo ", "werken", " we"],
    subheading:
      "Vier duidelijke stappen, met vaste afspraken over wat je krijgt en wanneer. Je ziet het ontwerp voordat we bouwen en stuurt bij waar nodig.",
    steps: [
      {
        title: "Kennismaking",
        description: "We bespreken je doelen, merk en wat je klanten nodig hebben.",
      },
      {
        title: "Ontwerp",
        description: "Een helder ontwerp dat past bij je merk en je bezoekers stuurt.",
      },
      {
        title: "Bouw",
        description: "We bouwen een snelle, vindbare site die op elk scherm werkt.",
      },
      {
        title: "Lancering en onderhoud",
        description:
          "Live zetten en daarna blijven we zorgen voor updates en support.",
      },
    ],
  },
  testimonials: {
    heading: ["Wat klanten ", "over ons", " zeggen"],
    caseLink: "Bekijk de case",
    subheading:
      "Een site telt pas als hij iets oplevert. Dit zegt de eigenaar van Prince Schilder, een schildersbedrijf in Amsterdam, over het resultaat.",
    items: [
      {
        quote:
          "Sinds de nieuwe site krijgen we veel meer aanvragen. Klanten vinden ons nu makkelijker en de eerste indruk is meteen professioneel.",
        name: "Gurdeep Singh",
        project: "prince-schilder",
        role: "Eigenaar, Prince Schilder",
        photoNote: "Foto ter illustratie, niet de opdrachtgever.",
      },
    ],
  },
  contact: {
    heading: ["Klaar voor een ", "nieuwe website", "?"],
    body: "Vertel ons over je plannen. We denken graag mee en sturen je een vrijblijvend voorstel.",
    directLabel: "Of neem direct contact op",
    nameLabel: "Naam",
    namePlaceholder: "Jouw naam",
    emailLabel: "E-mail",
    emailPlaceholder: "naam@bedrijf.nl",
    messagePlaceholder:
      "Vertel ons over je project. Wat voor site zoek je, wat is je deadline en heb je al een huisstijl?",
    messageLabel: "Bericht",
    submit: "Verstuur bericht",
    sending: "Versturen…",
    successTitle: "Bedankt voor je bericht!",
    successBody: "We bevestigen ontvangst dezelfde werkdag en reageren binnen 24 uur.",
    error: "Er ging iets mis. Stuur je bericht naar",
    errorSuffix: "of bel ons direct.",
    emailSubject: "Nieuw bericht via bluestardevelopment.nl",
  },
  faq: {
    heading: ["Veelgestelde ", "vragen"],
    subheading:
      "Twijfel je nog, of wil je eerst weten hoe het werkt? Hier staan de vragen die ondernemers ons het vaakst stellen, over prijs, planning en wat er na de lancering gebeurt.",
    notFound: "Staat je vraag er niet bij?",
    allLink: "Bekijk alle vragen",
    notFoundLink: "Neem contact op",
    items: [
      {
        question: "Wat kost een website laten maken?",
        answer:
          "De prijs hangt af van de wensen en complexiteit van het project. Een basiswebsite (one-pager) begint bij €495 (excl. btw). Een website op maat en een web-applicatie prijzen we in overleg. Neem contact op voor een vrijblijvende offerte op maat.",
      },
      {
        question: "Hoe snel kan BlueStar Development een website bouwen?",
        answer:
          "De doorlooptijd hangt af van de omvang. Een website op maat staat meestal binnen vier tot acht weken live; de precieze planning spreken we samen af. Plan een gesprek voor een concrete planning.",
      },
      {
        question: "Werken jullie ook voor kleine bedrijven en zzp'ers?",
        answer:
          "Absoluut. We werken voor ondernemers van alle groottes, van zzp'ers en kleine bedrijven tot groeiende mkb-bedrijven. We schalen de oplossing mee met jouw behoeften en budget.",
      },
      {
        question: "Blijven jullie beschikbaar na de lancering?",
        answer:
          "Ja. We bieden onderhoud en support na oplevering. Denk aan updates, back-ups, technische hulp en aanpassingen als je bedrijf groeit.",
      },
      {
        question: "In welk gebied werken jullie?",
        answer:
          "We werken voor ondernemers door heel Nederland. Projecten begeleiden we grotendeels op afstand, maar een persoonlijk gesprek is altijd mogelijk.",
      },
    ],
  },
  blog: {
    share: "Deel dit artikel",
    shareCopied: "Link gekopieerd. Plak hem in je Instagram-bericht of verhaal.",
    heading: ["Uit ons ", "blog"],
    subheading:
      "Hoe snel moet een website zijn? Wat meet Google precies, en wat betekent toegankelijkheid voor jouw site? In ons blog leggen we het uit in gewone taal, zodat je betere keuzes maakt voor je eigen website.",
    pageHeading: ["Webdevelopment ", "tips"],
    pageSubheading:
      "Technische inzichten over hoe moderne websites worden gebouwd, hoe Google ze beoordeelt, en waarom dat voor jou uitmaakt.",
    read: "Lees",
    readMore: "Lees verder",
    readingTime: "min leestijd",
    by: "door",
    viewAll: "Bekijk alle blogs",
    filterLabel: "Filter op onderwerp",
    filterAll: "Alle",
    back: "Terug naar blog",
    more: "Meer artikelen",
    ctaHeading: ["Klaar voor een ", "snelle website", "?"],
    ctaBody:
      "Wij bouwen sites die scoren op snelheid, toegankelijkheid en vindbaarheid. Plan een vrijblijvend gesprek.",
    ctaButton: "Plan een gesprek",
  },
  servicePage: {
    breadcrumbLabel: "Kruimelpad",
    updated: "Bijgewerkt op",
    home: "Home",
    services: "Diensten",
    cta: "Plan een gesprek",
    panelLabel: "Prijsindicatie",
    from: "vanaf",
    caseVisit: "Bekijk de website",
    caseMore: "Meer werk",
    relatedHeading: ["Meer ", "diensten"],
    readMore: "Lees meer",
    readAlso: "Lees ook",
  },
  // Voorbeeldsites in de telefoon op de branchepagina's (components/local/PhoneScene).
  localPage: {
    scrollHint: "Scroll om verder te kijken",
    "painter": {"caption": "Voorbeeld. Van Dam Schilders bestaat niet; de prijzen zijn verzonnen.", "name": "Van Dam Schilders", "tagline": "Binnen en buiten strak in de verf.", "open": "Werkt in Noord en omgeving", "book": "Offerte aanvragen", "prices": "Wat we doen", "rows": [["Kamer schilderen", "vanaf €350"], ["Kozijn en deur", "vanaf €85"], ["Trappenhuis", "vanaf €600"], ["Buitenschilderwerk", "op aanvraag"], ["Behang verwijderen", "op aanvraag"]], "work": "Ons werk", "instagram": "Meer op Instagram", "visit": "Contact", "address": "Voorbeeldstraat 8", "hours": "Ma tot vr, 8:00 tot 17:00", "leaving": "Vertel over je klus", "leavingNote": "Soort werk, plaats en een korte omschrijving. Meer hoeft niet.", "open2": "Versturen"},
    "salon": {
      "caption": "Voorbeeld. Salon Noord bestaat niet; de prijzen zijn verzonnen.",
      "name": "Salon Noord",
      "tagline": "Knippen, kleuren en baard, om de hoek.",
      "open": "Vandaag open tot 18:00",
      "book": "Afspraak maken",
      "prices": "Prijslijst",
      "rows": [
        [
          "Knippen dames",
          "vanaf €38"
        ],
        [
          "Knippen heren",
          "€27"
        ],
        [
          "Kleuren",
          "vanaf €55"
        ],
        [
          "Föhnen",
          "€22"
        ],
        [
          "Baard trimmen",
          "€15"
        ]
      ],
      "work": "Ons werk",
      "instagram": "Meer op Instagram",
      "visit": "Langskomen",
      "address": "Voorbeeldstraat 8",
      "hours": "Di tot za, 9:00 tot 18:00",
      "leaving": "Naar het afspraaksysteem",
      "leavingNote": "Je kiest je tijd in het systeem dat de salon al gebruikt.",
      "open2": "Openen"
    },
    "restaurant": {
      "caption": "Voorbeeld. De Kade bestaat niet; de kaart is verzonnen.",
      "name": "De Kade",
      "tagline": "Seizoenskeuken aan het water.",
      "open": "Keuken open tot 21:30",
      "reserveShort": "Reserveer",
      "menu": "Kaart",
      "courses": [
        {
          "title": "Voor",
          "dishes": [
            {
              "name": "Gegrilde makreel, venkel",
              "price": "€14",
              "allergens": [
                "vis"
              ]
            },
            {
              "name": "Bietjes, geitenkaas, walnoot",
              "price": "€12",
              "allergens": [
                "lactose",
                "noten"
              ]
            }
          ]
        },
        {
          "title": "Hoofd",
          "dishes": [
            {
              "name": "Risotto met paddenstoelen",
              "price": "€21",
              "allergens": [
                "lactose"
              ]
            },
            {
              "name": "Kabeljauw, prei, beurre blanc",
              "price": "€26",
              "allergens": [
                "vis",
                "lactose"
              ]
            },
            {
              "name": "Hoen, knolselderij, jus",
              "price": "€24",
              "allergens": [
                "selderij"
              ]
            }
          ]
        },
        {
          "title": "Na",
          "dishes": [
            {
              "name": "Chocoladetaart, hazelnoot",
              "price": "€9",
              "allergens": [
                "gluten",
                "noten",
                "ei"
              ]
            }
          ]
        }
      ],
      "reserve": "Reserveren",
      "day": "Dag",
      "days": [
        "Do",
        "Vr",
        "Za"
      ],
      "guests": "Personen",
      "time": "Tijd",
      "times": [
        "18:00",
        "19:30",
        "20:30"
      ],
      "reserveButton": "Reserveer een tafel",
      "confirmed": "Tafel voor 4 om 19:30",
      "confirmedNote": "Vrijdag. De bevestiging staat in je mail."
    }
  },
  pages: {
    portfolio: "Portfolio",
    caseType: "Type",
    caseClient: "Opdrachtgever",
    caseLive: "Live website",
    caseVisit: "Bekijk de website",
    caseMore: "Meer werk",
    allWork: "Bekijk al ons werk",
    legalPdf: "Download als PDF",
    legalArticle: "Artikel",
    legalOnlyDutch: "",
  },
  notFound: {
    metaTitle: "Pagina niet gevonden | BlueStar",
    label: "FOUT 404",
    line1: "Dit pand",
    line2: "staat er niet.",
    body: "De pagina die je zoekt bestaat niet (meer) of is verhuisd. Geen zorgen: hieronder vind je de weg terug.",
    home: "Naar de homepage",
    contact: "Neem contact op",
    popularLabel: "Of ga direct naar",
    links: [
      { label: "Website laten maken", href: "/website-laten-maken" },
      { label: "Prijzen", href: "/prijzen" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Blog", href: "/blog" },
    ],
  },
  footer: {
    tagline: "Snelle, vindbare websites en web-applicaties op maat voor ondernemers.",
    navigation: "Navigatie",
    services: "Diensten",
    areas: "Werkgebied",
    niches: "Branches",
    contact: "Contact",
    blog: "Blog",
    allPosts: "Alle artikelen",
    copyright: "Alle rechten voorbehouden.",
    terms: "Algemene voorwaarden",
    privacy: "Privacybeleid",
    disclaimer: "Disclaimer",
    sitemap: "Sitemap",
    navLinks: [
      { label: "Diensten", href: "/diensten", external: true },
      { label: "Werk", href: "/portfolio", external: true },
      { label: "Aanpak", href: "#aanpak" },
      { label: "FAQ", href: "/veelgestelde-vragen", external: true },
      { label: "Blog", href: "/blog", external: true },
      { label: "Over ons", href: "/over-ons", external: true },
      { label: "Contact", href: "/contact", external: true },
    ],
  },
  sitemapPage: {
    title: "Sitemap",
    lead: "Alle pagina's van BlueStar Development op één plek.",
    metaTitle: "Sitemap | BlueStar",
    metaDescription: "Alle pagina's van BlueStar Development op een rij: diensten, werkgebieden, branches, portfolio, blog en juridische pagina's.",
    main: "Hoofdpagina's",
    home: "Home",
    work: "Werk",
    legal: "Juridisch",
  },
  messageTab: {
    label: "Stuur ons een WhatsApp",
    short: "WhatsApp",
    aria: "Stuur ons een WhatsApp (opent WhatsApp in een nieuw venster)",
    prefill: "Hoi BlueStar Development, ik heb een vraag:",
  },
  cookie: {
    bannerText:
      "We gebruiken cookies om de website goed te laten werken en uw ervaring te verbeteren. Lees ons",
    privacyLabel: "privacybeleid",
    bannerTextSuffix: "voor meer informatie. U kunt uw keuze op elk moment aanpassen.",
    acceptAll: "Alles accepteren",
    necessaryOnly: "Alleen noodzakelijk",
    customise: "Instellingen aanpassen",
    saveChoice: "Keuze opslaan",
    settingsTitle: "Cookie-instellingen",
    alwaysActive: "Altijd actief",
    close: "Sluiten",
    fabAria: "Cookie-instellingen aanpassen",
    fabTitle: "Cookie-instellingen",
    dialogBanner: "Cookiemelding",
    dialogSettings: "Cookie-instellingen",
    categories: [
      {
        id: "necessary",
        label: "Noodzakelijk",
        description:
          "Vereist voor de basisfunctionaliteit van de website, zoals beveiliging en sessiebeheer. Kunnen niet worden uitgeschakeld.",
      },
      {
        id: "functional",
        label: "Functioneel",
        description:
          "Onthouden uw voorkeuren zoals taalinstellingen en ingevulde formuliergegevens voor een betere gebruikerservaring.",
      },
      {
        id: "analytics",
        label: "Analytisch",
        description:
          "Meten anoniem hoe bezoekers de website gebruiken, zodat we de inhoud en prestaties kunnen verbeteren (bijv. Google Analytics).",
      },
      {
        id: "marketing",
        label: "Marketing",
        description:
          "Worden gebruikt voor gepersonaliseerde advertenties en het bijhouden van campagnes op externe platforms zoals Google en Meta.",
      },
    ],
  },
};

export default nl;
