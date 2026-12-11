// Contact, Over ons, het portfolio-overzicht en de cases — NL+EN, net als
// servicePages.js. Tekst in `body` volgt dezelfde opmaak (zie Prose.jsx).
// Feiten hier komen uit de rest van de site; voeg niets toe wat niet klopt.

import { projects } from "./projects.js";

const BASE = "https://bluestardevelopment.nl";

export const EMAIL = "info@bluestardevelopment.nl";
export const PHONE = { label: "06 8647 7249", tel: "0686477249" };

export const contactPage = {
  path: "/contact",
  updatedAt: "2026-11-05",
  nl: {
    breadcrumb: "Contact",
    metaTitle: "Contact | BlueStar Development",
    metaDescription:
      "Neem contact op met BlueStar Development voor een website of webapplicatie op maat. Mail, bel of stuur een bericht: we reageren binnen 24 uur.",
    heading: ["Neem ", "contact", " op"],
    lead:
      "Een vraag over een nieuwe website, een webapplicatie of het onderhoud van je huidige site? Stuur een bericht, mail of bel. We bevestigen je bericht dezelfde werkdag en reageren binnen 24 uur.",
    cta: "Stuur een bericht",
    panelTitle: "Direct contact",
    rows: [
      { icon: "mail", label: "E-mail", value: EMAIL, href: `mailto:${EMAIL}` },
      { icon: "phone", label: "Telefoon", value: PHONE.label, href: `tel:${PHONE.tel}` },
      { icon: "clock", label: "Reactietijd", value: "Binnen 24 uur" },
      { icon: "map", label: "Werkgebied", value: "Heel Nederland" },
    ],
    note: "We begeleiden projecten grotendeels op afstand, maar een persoonlijk gesprek is altijd mogelijk.",
  },
  en: {
    breadcrumb: "Contact",
    metaTitle: "Contact | BlueStar Development",
    metaDescription:
      "Get in touch with BlueStar Development about a custom website or web application. Email, call or send a message: we reply within 24 hours.",
    heading: ["Get in ", "touch"],
    lead:
      "A question about a new website, a web application or maintenance of your current site? Send a message, email or call. We confirm your message the same working day and reply within 24 hours.",
    cta: "Send a message",
    panelTitle: "Direct contact",
    rows: [
      { icon: "mail", label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
      { icon: "phone", label: "Phone", value: PHONE.label, href: `tel:${PHONE.tel}` },
      { icon: "clock", label: "Response time", value: "Within 24 hours" },
      { icon: "map", label: "Service area", value: "All of the Netherlands" },
    ],
    note: "We mostly guide projects remotely, but a face-to-face meeting is always possible.",
  },
};

export const aboutPage = {
  path: "/over-ons",
  updatedAt: "2026-12-04",
  nl: {
    breadcrumb: "Over ons",
    metaTitle: "Over ons | BlueStar Development",
    metaDescription:
      "Een website laten maken hoort geen gok te zijn. Lees hoe BlueStar Development werkt: vooraf duidelijke afspraken, een eigen ontwerp en één vast aanspreekpunt.",
    heading: ["Een website laten maken hoort geen ", "gok", " te zijn"],
    lead:
      "Wat kost het? Wanneer is het klaar? En wie werkt er eigenlijk aan je site? Te vaak blijkt dat pas onderweg. Bij BlueStar weet je het voordat we beginnen, en praat je de hele tijd met dezelfde persoon.",
    seeDifference: "Bekijk het verschil",
    // Het paneel naast de kop beantwoordt de drie vragen uit de inleiding,
    // met feiten die elders op de site staan (servicePages, vergelijking).
    upfront: {
      title: "Voordat we beginnen, weet je",
      rows: [
        { q: "Wat het kost", a: "Vooraf vastgelegd. Achteraf komt er niets bij." },
        { q: "Wanneer het klaar is", a: "Vooraf gepland. Maatwerk staat meestal binnen 4 tot 8 weken live." },
        { q: "Wie eraan werkt", a: "Gurpreet Singh, van het eerste gesprek tot na de lancering." },
      ],
    },
    founder: {
      name: "Gurpreet Singh",
      role: "Oprichter",
      photo: "/team/gurpreet-singh.webp",
      photoAlt: "Gurpreet Singh, oprichter van BlueStar Development",
    },
    compare: {
      heading: ["Zo gaat het vaak. ", "Zo gaat het hier", "."],
      lead: "Vijf momenten waarop een websiteproject vaak gaat schuren, en wat je op die momenten bij BlueStar kunt verwachten.",
      caption: "Vergelijking: hoe een websiteproject vaak verloopt en hoe het bij BlueStar verloopt",
      columns: { topic: "Moment", usual: "Zo gaat het vaak", ours: "Bij BlueStar" },
      switchLabel: "Vergelijking tonen",
      // Teksten in de illustraties per moment; ter illustratie, geen nieuwe beloftes.
      visuals: {
        quote: { title: "Offerte", extra: "+ meerwerk", total: "Totaal", stamp: "Vooraf bekend" },
        contact: {
          roles: ["Accountmanager", "Ontwerper", "Developer"],
          again: "Nóg een keer uitleggen?",
          name: "Gurpreet Singh",
          role: "Vast aanspreekpunt",
        },
        design: { template: "Template", logo: "Logo", own: "Eigen ontwerp" },
        speed: { loading: "Laden…", score: "Lighthouse" },
        after: {
          message: "Hoi, er klopt iets niet op de site…",
          status: "Verzonden · geen reactie",
          days: "30 dagen gratis support",
          then: "Daarna vanaf €49 p/m",
        },
      },
      rows: [
        {
          topic: "De offerte",
          usual: "Een offerte die vaag blijft over wat je precies krijgt, en meerwerk dat pas achteraf op de factuur staat.",
          ours: "Vooraf weet je wat je krijgt, wat het kost en wanneer het klaar is. Er komt achteraf niets bij.",
        },
        {
          topic: "Het contact",
          usual: "Eerst een accountmanager, dan een ontwerper, dan een developer. Elke keer leg je alles opnieuw uit.",
          ours: "Eén vast aanspreekpunt dat je bedrijf en je site kent, van het eerste gesprek tot ver na de lancering.",
        },
        {
          topic: "Het ontwerp",
          usual: "Een template met jouw logo en kleuren erin. Netjes, maar niet van jou.",
          ours: "Een eigen ontwerp, gebouwd rond je klanten en wat zij op je site moeten kunnen doen.",
        },
        {
          topic: "De snelheid",
          usual: "Mooi op het scherm van de maker, maar traag op een telefoon en lastig te vinden in Google.",
          ours: "Vooraf opgebouwde pagina's die direct laden. Bij maatwerk halen we een Lighthouse-score van 100/100.",
        },
        {
          topic: "Na de lancering",
          usual: "De site staat live, de factuur is verstuurd en je bureau is uit beeld.",
          ours: "30 dagen gratis support. Daarna houden we je site bij als je dat wilt, vanaf €49 per maand.",
        },
      ],
    },
    story: {
      heading: ["Waarom ik ", "BlueStar", " ben begonnen"],
      quote: ["Ik bouw liever minder projecten met ", "volle aandacht", " dan veel op de automatische piloot."],
      body: `Software bouwen is mijn vak: eerst de MBO-opleiding Software Development, nu Software Engineering aan de Hogeschool van Amsterdam.\n\nNaast mijn studie zag ik steeds hetzelfde: ondernemers met een website die traag is, slecht te vinden of gewoon niet bij ze past. Zonde, want je website is vaak het eerste wat een nieuwe klant van je ziet. Daarom ben ik BlueStar begonnen, en daarom praat je bij ons altijd met mij.\n\nOnder de motorkap bouwen we met React en vooraf opgebouwde pagina's, op een snel CDN met SSL en dagelijkse back-ups. In ons blog lees je [waarom we voor React kiezen](/blog/waarom-wij-react-gebruiken). Na de oplevering zijn alle bestanden van jou.`,
      signature: "Gurpreet Singh, oprichter",
      facts: [
        { label: "Opleiding", value: "Software Engineering, HvA" },
        { label: "Achtergrond", value: "MBO 4 Software Development" },
        { label: "Gevestigd in", value: "Amsterdam" },
      ],
    },
  },
  en: {
    breadcrumb: "About us",
    metaTitle: "About us | BlueStar Development",
    metaDescription:
      "Having a website built shouldn't be a gamble. Read how BlueStar Development works: clear agreements up front, a design of your own and one fixed point of contact.",
    heading: ["Having a website built shouldn't be a ", "gamble"],
    lead:
      "What does it cost? When will it be ready? And who is actually working on your site? Too often you only find out along the way. At BlueStar you know before we start, and you talk to the same person the whole time.",
    seeDifference: "See the difference",
    upfront: {
      title: "Before we start, you know",
      rows: [
        { q: "What it costs", a: "Agreed up front. Nothing is added afterwards." },
        { q: "When it's ready", a: "Planned up front. Custom sites usually go live within 4 to 8 weeks." },
        { q: "Who works on it", a: "Gurpreet Singh, from the first conversation until after launch." },
      ],
    },
    founder: {
      name: "Gurpreet Singh",
      role: "Founder",
      photo: "/team/gurpreet-singh.webp",
      photoAlt: "Gurpreet Singh, founder of BlueStar Development",
    },
    compare: {
      heading: ["How it often goes. ", "How it goes here", "."],
      lead: "Five moments where a website project often starts to chafe, and what you can expect from BlueStar at those moments.",
      caption: "Comparison: how a website project often goes and how it goes at BlueStar",
      columns: { topic: "Moment", usual: "How it often goes", ours: "At BlueStar" },
      switchLabel: "Show comparison",
      visuals: {
        quote: { title: "Quote", extra: "+ extra work", total: "Total", stamp: "Agreed up front" },
        contact: {
          roles: ["Account manager", "Designer", "Developer"],
          again: "Explain it all again?",
          name: "Gurpreet Singh",
          role: "Fixed point of contact",
        },
        design: { template: "Template", logo: "Logo", own: "Own design" },
        speed: { loading: "Loading…", score: "Lighthouse" },
        after: {
          message: "Hi, something's off on the site…",
          status: "Sent · no reply",
          days: "30 days of free support",
          then: "Then from €49/month",
        },
      },
      rows: [
        {
          topic: "The quote",
          usual: "A quote that stays vague about what you actually get, and extra work that only shows up on the invoice afterwards.",
          ours: "You know in advance what you get, what it costs and when it's ready. Nothing is added afterwards.",
        },
        {
          topic: "Contact",
          usual: "First an account manager, then a designer, then a developer. Every time you explain it all again.",
          ours: "One fixed point of contact who knows your business and your site, from the first conversation until well after launch.",
        },
        {
          topic: "The design",
          usual: "A template with your logo and colours dropped in. Neat, but not yours.",
          ours: "A design of your own, built around your customers and what they need to do on your site.",
        },
        {
          topic: "Speed",
          usual: "Looks great on the maker's screen, but slow on a phone and hard to find in Google.",
          ours: "Prebuilt pages that load instantly. Custom sites reach a Lighthouse score of 100/100.",
        },
        {
          topic: "After launch",
          usual: "The site is live, the invoice is sent and your agency is out of the picture.",
          ours: "30 days of free support. After that we keep your site up to date if you want, from €49 per month.",
        },
      ],
    },
    story: {
      heading: ["Why I started ", "BlueStar"],
      quote: ["I'd rather build fewer projects with ", "full attention", " than many on autopilot."],
      body: `Building software is my craft: first a vocational degree in Software Development, now Software Engineering at the Amsterdam University of Applied Sciences (HvA).\n\nAlongside my studies I kept seeing the same thing: business owners with a website that's slow, hard to find or simply doesn't suit them. A shame, because your website is often the first thing a new customer sees of you. That's why I started BlueStar, and why you always talk to me.\n\nUnder the hood we build with React and prebuilt pages, on a fast CDN with SSL and daily backups. Our blog explains [why we choose React](/blog/waarom-wij-react-gebruiken). After delivery, all files are yours.`,
      signature: "Gurpreet Singh, founder",
      facts: [
        { label: "Education", value: "Software Engineering, HvA" },
        { label: "Background", value: "Vocational degree in Software Development" },
        { label: "Based in", value: "Amsterdam" },
      ],
    },
  },
};

// /diensten: het overzicht van alle diensten. Prijzen en links komen uit
// servicePages.js (zie DienstenPage.jsx), zodat ze maar op één plek staan.
// `services` volgt de volgorde van de pagina; `slug` verwijst naar de dienstpagina.
export const servicesPage = {
  path: "/diensten",
  updatedAt: "2026-12-11",
  nl: {
    breadcrumb: "Diensten",
    metaTitle: "Diensten: websites, webapplicaties en onderhoud | BlueStar Development",
    metaDescription:
      "Website laten maken, een webapplicatie of klantportaal op maat, of onderhoud en hosting: bekijk alle diensten van BlueStar Development, met prijzen en doorlooptijden.",
    heading: ["Alles voor je website, ", "onder één dak"],
    lead:
      "Een nieuwe bedrijfswebsite, software rond je werkproces of iemand die je huidige site bijhoudt: we ontwerpen, bouwen en onderhouden het zelf. Je weet vooraf wat het kost en hebt één aanspreekpunt, van het eerste gesprek tot ver na de lancering.",
    chooserLink: "Welke dienst past bij mij?",
    index: { title: "In één oogopslag", from: "vanaf" },
    catalog: {
      heading: ["Vier diensten, ", "één aanspreekpunt"],
      lead: "Elke dienst heeft een eigen pagina met alle details. Hier zie je in het kort wat je krijgt, wat het kost en hoe lang het duurt.",
      priceLabel: "Prijs",
      termLabel: "Doorlooptijd",
      discuss: "Bespreek dit",
      more: "Alles over",
    },
    services: [
      {
        id: "website",
        slug: "website-laten-maken",
        title: "Website op maat",
        tagline: "Een snelle, vindbare bedrijfswebsite met een eigen ontwerp, gemaakt om bezoekers te laten bellen, mailen of een offerte aanvragen.",
        points: ["Eigen ontwerp, geen template", "Lighthouse-score 100/100", "Vindbaar in Google en toegankelijk (WCAG AA)", "30 dagen gratis support na de lancering"],
        term: "4 tot 8 weken",
        note: { text: "Alleen een eenvoudige one-pager nodig? Een basiswebsite kan vanaf €495.", link: "Bekijk de prijzen", href: "/prijzen" },
      },
      {
        id: "webapplicatie",
        slug: "webapplicatie-laten-maken",
        title: "Webapplicatie",
        tagline: "Maatwerk software in de browser die spreadsheets, losse mails en handwerk vervangt door één overzichtelijk systeem.",
        points: ["Gebouwd rond hoe jij nu werkt", "Planning, bestellingen of dashboards", "Werkt op computer, tablet en telefoon", "Klein beginnen en uitbreiden kan"],
        term: "Afhankelijk van de omvang",
      },
      {
        id: "klantportaal",
        slug: "klantportaal-laten-maken",
        title: "Klantportaal",
        tagline: "Een beveiligde omgeving waar klanten zelf hun documenten, facturen en de status van hun opdracht vinden.",
        points: ["Veilig inloggen, ook met tweestapsverificatie", "In je eigen huisstijl", "Volgens de AVG ingericht", "Minder vragen per mail en telefoon"],
        term: "Afhankelijk van de omvang",
      },
      {
        id: "onderhoud",
        slug: "website-onderhoud",
        title: "Onderhoud & hosting",
        tagline: "Je site blijft veilig, snel en actueel. Wij houden de software bij en jij hebt één vast aanspreekpunt bij vragen.",
        points: ["Software-updates en beveiligingspatches", "Dagelijkse back-ups, gecontroleerd", "Hosting op een snel CDN met SSL", "Technische hulp bij vragen"],
        term: "Doorlopend, per maand",
      },
    ],
    // Teksten in de illustraties; ter illustratie, geen nieuwe beloftes.
    visuals: {
      website: { url: "jouwbedrijf.nl", cta: "Offerte aanvragen", score: "Lighthouse" },
      webapplicatie: { title: "Planning", stats: ["Open", "Vandaag", "Klaar"], rows: ["Opdracht", "Status"] },
      klantportaal: { hello: "Welkom terug", docs: ["Offerte", "Factuur", "Oplevering"], status: ["Getekend", "Betaald", "Bezig"] },
      onderhoud: { title: "Status van je site", rows: ["Updates", "Back-up", "SSL-certificaat", "Online"], values: ["Bijgewerkt", "Vannacht", "Geldig", "Ja"] },
    },
    chooser: {
      heading: ["Welke dienst ", "past bij jou", "?"],
      lead: "Kies wat het meest op jouw situatie lijkt. Twijfel je tussen twee? Dan zoeken we het in een kort gesprek samen uit.",
      groupLabel: "Jouw situatie",
      resultLabel: "Ons advies",
      view: "Bekijk deze dienst",
      options: [
        {
          service: "website",
          situation: "Ik wil meer klanten via mijn website",
          why: "Een website op maat is gebouwd om gevonden te worden en bezoekers te laten bellen, mailen of een offerte aanvragen. Heb je nog geen site, of past de huidige niet meer bij je bedrijf? Dan begin je hier.",
        },
        {
          service: "webapplicatie",
          situation: "Ons werk loopt vast in spreadsheets en mails",
          why: "Een webapplicatie brengt planning, bestellingen of cijfers samen in één systeem dat je team in de browser gebruikt. We beginnen bij hoe je nu werkt en bouwen alleen wat je echt nodig hebt.",
        },
        {
          service: "klantportaal",
          situation: "Klanten vragen steeds naar documenten of status",
          why: "Met een klantportaal vinden klanten zelf hun offertes, facturen en de stand van hun opdracht, op elk moment. Dat scheelt jou mails en telefoontjes.",
        },
        {
          service: "onderhoud",
          situation: "Mijn site staat er, maar niemand houdt hem bij",
          why: "Verouderde software is de meest voorkomende oorzaak van een gehackte of trage website. Met onderhoud houden wij alles bij, en kun je altijd bij ons terecht met een vraag.",
        },
      ],
    },
    always: {
      heading: ["Bij elke dienst, ", "zonder meerprijs"],
      lead: "Wat je ook laat maken, dit zit er standaard in. Je hoeft er niet om te vragen en het komt nooit als meerwerk op de factuur.",
      body: [
        "Bij veel aanbieders zijn hosting, een beveiligde verbinding of de overdracht van je bestanden losse posten. Of je merkt pas na de lancering dat je vastzit aan hun systeem. Bij ons hoort het er gewoon bij, of het nu om een website, een webapplicatie of onderhoud gaat.",
        "Wat de prijs wél bepaalt, is wat er gebouwd wordt: het aantal pagina's, de functies die je nodig hebt en of je teksten en beelden al klaar zijn. Dat spreken we vooraf af, zodat je precies weet waar je aan toe bent voordat we beginnen.",
      ],
      link: { label: "Bekijk de prijzen", href: "/prijzen" },
      receipt: { title: "Standaard inbegrepen", lines: "posten", included: "Inbegrepen", total: "Meerprijs", amount: "€ 0,00" },
      items: [
        { title: "Vooraf een vaste prijs", text: "Je weet wat je krijgt en wat het kost voordat we beginnen. Achteraf komt er niets bij." },
        { title: "Eén vast aanspreekpunt", text: "Je praat met Gurpreet, van het eerste gesprek tot na de lancering. Geen doorverwijzingen." },
        { title: "Hosting met SSL", text: "Je site draait op een snel, wereldwijd netwerk met een beveiligde verbinding." },
        { title: "Alles is van jou", text: "Na de oplevering krijg je alle bestanden en toegangen. Je zit nergens aan vast." },
        { title: "Werkt op elk scherm", text: "Wat we bouwen werkt op telefoon, tablet en computer, voor elke bezoeker." },
        { title: "Snel antwoord", text: "Een vraag of bericht? Je krijgt binnen 24 uur een reactie." },
      ],
    },
  },
  en: {
    breadcrumb: "Services",
    metaTitle: "Services: websites, web applications and maintenance | BlueStar Development",
    metaDescription:
      "A custom website, a web application or client portal, or maintenance and hosting: see all services from BlueStar Development, with prices and timelines.",
    heading: ["Everything for your website, ", "under one roof"],
    lead:
      "A new business website, software built around your workflow or someone to look after your current site: we design, build and maintain it ourselves. You know the cost up front and have one point of contact, from the first conversation until well after launch.",
    chooserLink: "Which service suits me?",
    index: { title: "At a glance", from: "from" },
    catalog: {
      heading: ["Four services, ", "one point of contact"],
      lead: "Each service has its own page with all the details. Here you see in short what you get, what it costs and how long it takes.",
      priceLabel: "Price",
      termLabel: "Timeline",
      discuss: "Discuss this",
      more: "All about",
    },
    services: [
      {
        id: "website",
        slug: "website-laten-maken",
        title: "Custom website",
        tagline: "A fast, findable business website with a design of its own, made to get visitors to call, email or request a quote.",
        points: ["Own design, no template", "Lighthouse score 100/100", "Findable in Google and accessible (WCAG AA)", "30 days of free support after launch"],
        term: "4 to 8 weeks",
        note: { text: "Only need a simple one-pager? A basic website starts at €495.", link: "See pricing", href: "/prijzen" },
      },
      {
        id: "webapplicatie",
        slug: "webapplicatie-laten-maken",
        title: "Web application",
        tagline: "Custom software in the browser that replaces spreadsheets, loose emails and manual work with one clear system.",
        points: ["Built around how you work today", "Scheduling, ordering or dashboards", "Works on computer, tablet and phone", "Start small and expand later"],
        term: "Depends on the scope",
      },
      {
        id: "klantportaal",
        slug: "klantportaal-laten-maken",
        title: "Client portal",
        tagline: "A secure environment where customers find their own documents, invoices and the status of their job.",
        points: ["Secure login, including two-factor authentication", "In your own branding", "Set up in line with the GDPR", "Fewer questions by email and phone"],
        term: "Depends on the scope",
      },
      {
        id: "onderhoud",
        slug: "website-onderhoud",
        title: "Maintenance & hosting",
        tagline: "Your site stays secure, fast and up to date. We keep the software current and you have one fixed point of contact for questions.",
        points: ["Software updates and security patches", "Daily backups, checked", "Hosting on a fast CDN with SSL", "Technical help with questions"],
        term: "Ongoing, monthly",
      },
    ],
    visuals: {
      website: { url: "yourbusiness.com", cta: "Request a quote", score: "Lighthouse" },
      webapplicatie: { title: "Schedule", stats: ["Open", "Today", "Done"], rows: ["Job", "Status"] },
      klantportaal: { hello: "Welcome back", docs: ["Quote", "Invoice", "Delivery"], status: ["Signed", "Paid", "In progress"] },
      onderhoud: { title: "Your site's status", rows: ["Updates", "Backup", "SSL certificate", "Online"], values: ["Up to date", "Last night", "Valid", "Yes"] },
    },
    chooser: {
      heading: ["Which service ", "suits you", "?"],
      lead: "Pick what sounds most like your situation. Torn between two? Then we'll work it out together in a short call.",
      groupLabel: "Your situation",
      resultLabel: "Our advice",
      view: "View this service",
      options: [
        {
          service: "website",
          situation: "I want more customers through my website",
          why: "A custom website is built to be found and to get visitors to call, email or request a quote. No site yet, or does your current one no longer fit your business? Start here.",
        },
        {
          service: "webapplicatie",
          situation: "Our work gets stuck in spreadsheets and email",
          why: "A web application brings scheduling, orders or figures together in one system your team uses in the browser. We start from how you work today and only build what you really need.",
        },
        {
          service: "klantportaal",
          situation: "Customers keep asking about documents or status",
          why: "With a client portal, customers find their own quotes, invoices and job status, at any time. That saves you emails and phone calls.",
        },
        {
          service: "onderhoud",
          situation: "My site is live, but nobody looks after it",
          why: "Outdated software is the most common cause of a hacked or slow website. With maintenance we keep everything current, and you can always come to us with a question.",
        },
      ],
    },
    always: {
      heading: ["With every service, ", "at no extra cost"],
      lead: "Whatever you have built, this comes as standard. You don't have to ask for it and it never shows up as extra work on the invoice.",
      body: [
        "With many providers, hosting, a secure connection or the handover of your files are separate line items. Or you only find out after launch that you're locked into their system. With us it's simply part of the deal, whether it's a website, a web application or maintenance.",
        "What does determine the price is what gets built: the number of pages, the features you need and whether your copy and images are ready. We agree on that up front, so you know exactly where you stand before we start.",
      ],
      link: { label: "See pricing", href: "/prijzen" },
      receipt: { title: "Included as standard", lines: "items", included: "Included", total: "Extra cost", amount: "€0.00" },
      items: [
        { title: "A fixed price up front", text: "You know what you get and what it costs before we start. Nothing is added afterwards." },
        { title: "One point of contact", text: "You talk to Gurpreet, from the first conversation until after launch. No handoffs." },
        { title: "Hosting with SSL", text: "Your site runs on a fast, worldwide network with a secure connection." },
        { title: "Everything is yours", text: "After delivery you get all files and access. You're never locked in." },
        { title: "Works on every screen", text: "What we build works on phone, tablet and computer, for every visitor." },
        { title: "Quick replies", text: "A question or message? You get a response within 24 hours." },
      ],
    },
  },
};

export const portfolioPage = {
  path: "/portfolio",
  updatedAt: "2026-11-05",
  nl: {
    breadcrumb: "Portfolio",
    metaTitle: "Portfolio | Websites van BlueStar Development",
    metaDescription:
      "Bekijk websites die BlueStar Development ontwierp en bouwde: snelle, vindbare sites met een eigen ontwerp, van bedrijfswebsite tot portfolio.",
    heading: ["", "Websites", " die we bouwden"],
    lead:
      "Elk project begint bij het bedrijf erachter: wie zijn de klanten, wat zoeken ze en wat moeten ze kunnen doen? Daar ontwerpen we de site omheen, steeds met een eigen ontwerp in plaats van een template. Hier lees je per project wat we bouwden en waarom.",
    viewCase: "Bekijk de case",
  },
  en: {
    breadcrumb: "Portfolio",
    metaTitle: "Portfolio | Websites by BlueStar Development",
    metaDescription:
      "See websites designed and built by BlueStar Development: fast, findable sites with a design of their own, from business website to portfolio.",
    heading: ["", "Websites", " we built"],
    lead:
      "Every project starts with the business behind it: who are the customers, what are they looking for and what do they need to do? We design the site around that, always with a design of its own instead of a template. Here you can read per project what we built and why.",
    viewCase: "View the case",
  },
};

const caseData = [
  {
    slug: "prince-schilder",
    updatedAt: "2026-11-05",
    project: projects[0],
    nl: {
      breadcrumb: "Prince Schilder",
      metaTitle: "Case: website voor Prince Schilder | BlueStar Development",
      metaDescription:
        "Hoe BlueStar Development een mobiel-first bedrijfswebsite bouwde voor Prince Schilder, een schildersbedrijf in Amsterdam, met offerteformulier.",
      kind: "Bedrijfswebsite",
      client: "Schildersbedrijf in Amsterdam",
      heading: ["", "Prince Schilder", ": een website voor een schildersbedrijf"],
      lead:
        "Een professionele bedrijfswebsite voor een schildersbedrijf in Amsterdam. Gemaakt voor bezoekers die op hun telefoon een schilder zoeken en snel een offerte willen aanvragen.",
      sections: [
        {
          heading: "Het doel",
          body: `Een schildersbedrijf wordt vooral gevonden door mensen die op dat moment een klus hebben. Ze willen snel zien wat het bedrijf doet, of het werk er goed uitziet en hoe ze een offerte aanvragen. De site moest die drie vragen beantwoorden, en dat vooral goed doen op de telefoon.`,
        },
        {
          heading: "Wat we bouwden",
          body: `- **Mobiel-first ontwerp**: eerst ontworpen voor de telefoon, daarna voor grotere schermen\n- **Offerte-aanvraagformulier**: bezoekers vragen direct vanaf de site een offerte aan\n- **Diensten- en werkenoverzicht**: wat het bedrijf doet en eerder werk, overzichtelijk bij elkaar\n- **Geanimeerde cijfers en een klantreview**: vertrouwen in één oogopslag`,
        },
        {
          heading: "Hoe de site is gebouwd",
          body: `Net als al onze websites heeft deze site een eigen ontwerp in plaats van een template, en is hij gebouwd op snelheid, vindbaarheid en toegankelijkheid. Wil je zelf zo'n site? Lees wat je krijgt bij [website laten maken](/website-laten-maken).`,
        },
      ],
    },
    en: {
      breadcrumb: "Prince Schilder",
      metaTitle: "Case: website for Prince Schilder | BlueStar Development",
      metaDescription:
        "How BlueStar Development built a mobile-first business website for Prince Schilder, a painting company in Amsterdam, with a quote form.",
      kind: "Business website",
      client: "Painting company in Amsterdam",
      heading: ["", "Prince Schilder", ": a website for a painting company"],
      lead:
        "A professional business website for a painting company in Amsterdam. Made for visitors who look for a painter on their phone and want to request a quote quickly.",
      sections: [
        {
          heading: "The goal",
          body: `A painting company is mostly found by people who have a job to do right then. They want to see quickly what the company does, whether the work looks good and how to request a quote. The site had to answer those three questions, and do it well on a phone above all.`,
        },
        {
          heading: "What we built",
          body: `- **Mobile-first design**: designed for the phone first, then for larger screens\n- **Quote request form**: visitors request a quote straight from the site\n- **Services and work overview**: what the company does and previous work, clearly together\n- **Animated figures and a customer review**: trust at a glance`,
        },
        {
          heading: "How the site is built",
          body: `Like all our websites, this site has a design of its own instead of a template, and it's built for speed, findability and accessibility. Want a site like this? Read what you get with [a custom website](/website-laten-maken).`,
        },
      ],
    },
  },
  {
    slug: "gsk-portfolio",
    updatedAt: "2026-11-05",
    project: projects[1],
    nl: {
      breadcrumb: "GSK Portfolio",
      metaTitle: "Case: portfolio-website GSK Portfolio | BlueStar Development",
      metaDescription:
        "Hoe BlueStar Development een strakke, moderne portfolio-website bouwde met een donker futuristisch thema, live GitHub-activiteit en soepele scroll-animaties.",
      kind: "Portfolio",
      client: "Persoonlijke portfolio-website",
      heading: ["", "GSK Portfolio", ": een portfolio met een eigen gezicht"],
      lead:
        "Een strakke, moderne portfolio-website om werk en vaardigheden te presenteren, met een donker, futuristisch thema en live activiteit van GitHub.",
      sections: [
        {
          heading: "Het doel",
          body: `Een portfolio moet in een paar seconden laten zien wie je bent en wat je kunt. Deze site doet dat met een uitgesproken donker ontwerp en echte, actuele activiteit, in plaats van alleen een lijst met vaardigheden.`,
        },
        {
          heading: "Wat we bouwden",
          body: `- **Donker futuristisch thema**: een uitgesproken ontwerp dat meteen opvalt\n- **Live GitHub-activiteit**: actueel werk, direct uit GitHub\n- **Soepele scroll-animaties**: de pagina komt tot leven tijdens het scrollen\n- **Responsief**: werkt op elk schermformaat`,
        },
        {
          heading: "Hoe de site is gebouwd",
          body: `Ook deze site heeft een eigen ontwerp in plaats van een template en is gebouwd op snelheid en toegankelijkheid. Benieuwd wat dat voor jouw bedrijf kan betekenen? Lees meer over [website laten maken](/website-laten-maken).`,
        },
      ],
    },
    en: {
      breadcrumb: "GSK Portfolio",
      metaTitle: "Case: GSK Portfolio website | BlueStar Development",
      metaDescription:
        "How BlueStar Development built a sleek, modern portfolio website with a dark futuristic theme, live GitHub activity and smooth scroll animations.",
      kind: "Portfolio",
      client: "Personal portfolio website",
      heading: ["", "GSK Portfolio", ": a portfolio with its own face"],
      lead:
        "A sleek, modern portfolio website to present work and skills, with a dark, futuristic theme and live activity from GitHub.",
      sections: [
        {
          heading: "The goal",
          body: `A portfolio has to show who you are and what you can do within a few seconds. This site does that with an outspoken dark design and real, current activity, instead of just a list of skills.`,
        },
        {
          heading: "What we built",
          body: `- **Dark futuristic theme**: an outspoken design that stands out straight away\n- **Live GitHub activity**: current work, straight from GitHub\n- **Smooth scroll animations**: the page comes to life as you scroll\n- **Responsive**: works on every screen size`,
        },
        {
          heading: "How the site is built",
          body: `This site also has a design of its own instead of a template and is built for speed and accessibility. Curious what that could mean for your business? Read more about [a custom website](/website-laten-maken).`,
        },
      ],
    },
  },
];

export const CASE_SLUGS = caseData.map((c) => c.slug);

function localize(item, lang) {
  const { nl, en, ...rest } = item;
  return { ...rest, ...(lang === "en" ? en : nl) };
}

export const getContactPage = (lang = "nl") => localize(contactPage, lang);
export const getAboutPage = (lang = "nl") => localize(aboutPage, lang);
export const getPortfolioPage = (lang = "nl") => localize(portfolioPage, lang);
export const getServicesPage = (lang = "nl") => localize(servicesPage, lang);
export const getCases = (lang = "nl") => caseData.map((c) => localize(c, lang));
export function getCase(slug, lang = "nl") {
  const item = caseData.find((c) => c.slug === slug);
  return item ? localize(item, lang) : null;
}

/** Gedeelde JSON-LD voor een subpagina: WebPage (of subtype) met kruimelpad. */
export function pageJsonLd({ path, type = "WebPage", name, description, crumbs, extra = [], updatedAt }) {
  const url = `${BASE}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: "nl-NL",
        ...(updatedAt && { dateModified: updatedAt }),
        isPartOf: { "@id": `${BASE}/#website` },
        about: { "@id": `${BASE}/#organization` },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            item: `${BASE}${c.path}`,
          })),
        },
      },
      ...extra,
    ],
  };
}
