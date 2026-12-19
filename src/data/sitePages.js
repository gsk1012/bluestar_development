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
    metaTitle: "Contact | BlueStar",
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
    metaTitle: "Contact | BlueStar",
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
    metaTitle: "Over ons | BlueStar",
    metaDescription:
      "Een website laten maken hoort geen gok te zijn. Lees hoe BlueStar werkt: vooraf duidelijke afspraken, een eigen ontwerp en één vast aanspreekpunt.",
    heading: ["Een website laten maken hoort geen ", "gok", " te zijn"],
    lead:
      "Wat kost het? Wanneer is het klaar? En wie werkt er eigenlijk aan je site? Te vaak blijkt dat pas onderweg. Bij BlueStar weet je het voordat we beginnen, en praat je de hele tijd met dezelfde persoon.",
    seeDifference: "Bekijk het verschil",
    // Het paneel naast de kop beantwoordt de drie vragen uit de inleiding,
    // met feiten die elders op de site staan (servicePages, vergelijking).
    upfront: {
      title: "Dit weet je vooraf",
      rows: [
        { q: "Wat het kost", label: "Vaste prijs", a: "Vooraf vastgelegd. Achteraf komt er niets bij." },
        { q: "Wanneer het klaar is", label: "Live in 4 tot 8 weken", a: "Vooraf gepland. Maatwerk staat meestal binnen 4 tot 8 weken live." },
        { q: "Wie eraan werkt", label: "Eén aanspreekpunt", a: "Gurpreet Singh, van het eerste gesprek tot na de lancering." },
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
          ours: "Vooraf opgebouwde pagina's die direct laden. Bij maatwerk streven we naar een Lighthouse-score van 90+.",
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
    metaTitle: "About us | BlueStar",
    metaDescription:
      "Having a website built shouldn't be a gamble. Read how BlueStar works: clear agreements up front, a design of your own and one fixed point of contact.",
    heading: ["Having a website built shouldn't be a ", "gamble"],
    lead:
      "What does it cost? When will it be ready? And who is actually working on your site? Too often you only find out along the way. At BlueStar you know before we start, and you talk to the same person the whole time.",
    seeDifference: "See the difference",
    upfront: {
      title: "What you know up front",
      rows: [
        { q: "What it costs", label: "Fixed price", a: "Agreed up front. Nothing is added afterwards." },
        { q: "When it's ready", label: "Live in 4 to 8 weeks", a: "Planned up front. Custom sites usually go live within 4 to 8 weeks." },
        { q: "Who works on it", label: "One point of contact", a: "Gurpreet Singh, from the first conversation until after launch." },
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
          ours: "Prebuilt pages that load instantly. With custom sites we aim for a Lighthouse score of 90+.",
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
  updatedAt: "2026-12-19",
  nl: {
    breadcrumb: "Diensten",
    metaTitle: "Welke dienst past bij jou? Diensten | BlueStar",
    metaDescription:
      "Website, basiswebsite, webapplicatie, klantportaal of onderhoud: voor wie elke dienst is, wanneer wel of niet, en wat het kost. Basiswebsite vanaf €495.",
    heading: ["Kies de dienst die ", "bij jouw situatie past"],
    lead:
      "Per dienst zie je voor wie hij is, wanneer hij wel of juist niet past en wat het ongeveer kost. Kom je er niet uit? Dan zoeken we het samen uit in een kort gesprek.",
    chooserLink: "Welke dienst past bij mij?",
    index: { title: "In één oogopslag", from: "vanaf" },
    catalog: {
      heading: ["Vier diensten, ", "en wanneer welke"],
      lead: "Bij elke dienst staat voor wie hij is en wanneer je beter iets anders kiest. De details staan op de pagina van de dienst zelf.",
      fitYes: "Past bij je als",
      fitNo: "Past minder bij je als",
      pricing: { text: "Een basiswebsite kan vanaf €495 en onderhoud vanaf €49 per maand, beide excl. btw. De rest prijzen we in overleg.", link: "Alle prijzen op een rij", href: "/prijzen" },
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
        fit: {
          who: "Voor ondernemers die nog geen site hebben, of wier site niet meer past, en die er klanten mee willen bereiken.",
          yes: ["Je wilt gevonden worden in Google en aanvragen krijgen", "Je hebt meerdere diensten of pagina's te laten zien", "Je wilt een eigen ontwerp in plaats van een template"],
          no: ["Je hebt alleen een eenvoudige one-pager nodig: dan is de basiswebsite genoeg", "Je wilt producten online verkopen: webshops bouwen we niet"],
        },
        term: "4 tot 8 weken",
        note: { text: "Basiswebsite: één pagina met een contactformulier, hosting en SSL, vanaf €495 excl. btw.", link: "Bekijk de prijzen", href: "/prijzen" },
        local: {
          label: "Ook per stad en branche:",
          links: [
            { label: "Amsterdam", href: "/website-laten-maken-amsterdam" },
            { label: "Utrecht", href: "/website-laten-maken-utrecht" },
            { label: "Rotterdam", href: "/website-laten-maken-rotterdam" },
            { label: "Den Haag", href: "/website-laten-maken-den-haag" },
            { label: "kappers", href: "/website-laten-maken-kapper" },
            { label: "restaurants", href: "/website-laten-maken-restaurant" },
            { label: "schilders", href: "/website-laten-maken-schilder" },
          ],
        },
      },
      {
        id: "webapplicatie",
        slug: "webapplicatie-laten-maken",
        title: "Webapplicatie",
        tagline: "Maatwerk software in de browser die spreadsheets, losse mails en handwerk vervangt door één overzichtelijk systeem.",
        fit: {
          who: "Voor bedrijven waarvan het werk vastloopt in spreadsheets, losse mails en handwerk.",
          yes: ["Je team doet steeds dezelfde handelingen met de hand", "Planning, bestellingen of cijfers staan verspreid over bestanden", "Je weet hoe het nu gaat en wilt dat in één systeem leggen"],
          no: ["Je zoekt alleen een visitekaartje online: kies dan een website", "Klanten moeten vooral zelf documenten of status inzien: kijk dan naar een klantportaal"],
        },
        term: "Afhankelijk van de omvang",
      },
      {
        id: "klantportaal",
        slug: "klantportaal-laten-maken",
        title: "Klantportaal",
        tagline: "Een beveiligde omgeving waar klanten zelf hun documenten, facturen en de status van hun opdracht vinden.",
        fit: {
          who: "Voor bedrijven die steeds dezelfde vragen van klanten krijgen over documenten of de status van een opdracht.",
          yes: ["Klanten vragen om offertes, facturen of de stand van hun opdracht", "Je wilt dat klanten veilig inloggen, in je eigen huisstijl", "Je wilt minder mail en telefoon over de status"],
          no: ["Je wilt intern werk organiseren: dan past een webapplicatie beter", "Je hebt een handvol klanten en deelt documenten liever per mail"],
        },
        term: "Afhankelijk van de omvang",
      },
      {
        id: "onderhoud",
        slug: "website-onderhoud",
        title: "Onderhoud & hosting",
        tagline: "Je site blijft veilig, snel en actueel. Wij houden de software bij en jij hebt één vast aanspreekpunt bij vragen.",
        fit: {
          who: "Voor eigenaren van een bestaande site die hem veilig, snel en actueel willen houden.",
          yes: ["Je site staat er, maar niemand werkt de software bij", "Je wilt gecontroleerde back-ups en hosting met SSL", "Je wilt één vast aanspreekpunt bij technische vragen"],
          no: ["Je site is net door ons gebouwd: de eerste 30 dagen support zijn gratis", "Je zoekt een nieuwe website of nieuwe functies: dat is een bouwklus, geen onderhoud"],
        },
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
  },
  en: {
    breadcrumb: "Services",
    metaTitle: "Which service suits you? Services | BlueStar",
    metaDescription:
      "Website, basic website, web application, client portal or maintenance: who each service is for, when it fits or not, and what it costs. Basic site from €495.",
    heading: ["Choose the service that ", "fits your situation"],
    lead:
      "For each service you see who it is for, when it fits or does not, and roughly what it costs. Not sure? We will work it out together in a short call.",
    chooserLink: "Which service suits me?",
    index: { title: "At a glance", from: "from" },
    catalog: {
      heading: ["Four services, ", "and when to pick which"],
      lead: "Each service says who it is for and when you are better off with something else. The details are on the service's own page.",
      fitYes: "Fits you if",
      fitNo: "Fits you less if",
      pricing: { text: "A basic website starts at €495 and maintenance at €49 per month, both excl. VAT. The rest is priced by arrangement.", link: "All prices at a glance", href: "/prijzen" },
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
        fit: {
          who: "For business owners with no site yet, or a site that no longer fits, who want to reach customers with it.",
          yes: ["You want to be found in Google and get enquiries", "You have several services or pages to show", "You want a design of your own instead of a template"],
          no: ["You only need a simple one-pager: the basic website is enough", "You want to sell products online: we do not build web shops"],
        },
        term: "4 to 8 weeks",
        note: { text: "Basic website: one page with a contact form, hosting and SSL, from €495 excl. VAT.", link: "See pricing", href: "/prijzen" },
        local: {
          label: "Also by city and trade:",
          links: [
            { label: "Amsterdam", href: "/website-laten-maken-amsterdam" },
            { label: "Utrecht", href: "/website-laten-maken-utrecht" },
            { label: "Rotterdam", href: "/website-laten-maken-rotterdam" },
            { label: "Den Haag", href: "/website-laten-maken-den-haag" },
            { label: "hairdressers", href: "/website-laten-maken-kapper" },
            { label: "restaurants", href: "/website-laten-maken-restaurant" },
            { label: "painters", href: "/website-laten-maken-schilder" },
          ],
        },
      },
      {
        id: "webapplicatie",
        slug: "webapplicatie-laten-maken",
        title: "Web application",
        tagline: "Custom software in the browser that replaces spreadsheets, loose emails and manual work with one clear system.",
        fit: {
          who: "For businesses whose work gets stuck in spreadsheets, loose emails and manual tasks.",
          yes: ["Your team keeps doing the same steps by hand", "Scheduling, orders or figures are spread across files", "You know how it works now and want it in one system"],
          no: ["You only want an online business card: choose a website", "Customers mainly need to see their own documents or status: look at a client portal"],
        },
        term: "Depends on the scope",
      },
      {
        id: "klantportaal",
        slug: "klantportaal-laten-maken",
        title: "Client portal",
        tagline: "A secure environment where customers find their own documents, invoices and the status of their job.",
        fit: {
          who: "For businesses that keep getting the same customer questions about documents or the status of a job.",
          yes: ["Customers ask for quotes, invoices or the status of their job", "You want customers to log in securely, in your branding", "You want fewer emails and calls about status"],
          no: ["You want to organise internal work: a web application fits better", "You have a handful of customers and prefer sharing documents by email"],
        },
        term: "Depends on the scope",
      },
      {
        id: "onderhoud",
        slug: "website-onderhoud",
        title: "Maintenance & hosting",
        tagline: "Your site stays secure, fast and up to date. We keep the software current and you have one fixed point of contact for questions.",
        fit: {
          who: "For owners of an existing site who want to keep it secure, fast and up to date.",
          yes: ["Your site is live, but nobody updates the software", "You want checked backups and hosting with SSL", "You want one fixed contact for technical questions"],
          no: ["We just built your site: the first 30 days of support are free", "You want a new website or new features: that is a build job, not maintenance"],
        },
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
      "Elk ontwerp begint bij jouw klanten en wat zij op je site moeten kunnen doen. Altijd een eigen ontwerp, nooit een template.",
    seeWork: "Bekijk de projecten",
    viewCase: "Bekijk de case",
  },
  en: {
    breadcrumb: "Portfolio",
    metaTitle: "Portfolio | Websites by BlueStar Development",
    metaDescription:
      "See websites designed and built by BlueStar Development: fast, findable sites with a design of their own, from business website to portfolio.",
    heading: ["", "Websites", " we built"],
    lead:
      "Every design starts with your customers and what they need to do on your site. Always a design of its own, never a template.",
    seeWork: "See the projects",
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
      metaTitle: "Case: website voor Prince Schilder | BlueStar",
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
      metaTitle: "Case: website for Prince Schilder | BlueStar",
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
