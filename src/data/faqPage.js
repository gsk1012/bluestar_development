// /veelgestelde-vragen: alle vragen per onderwerp. De antwoorden komen uit de
// rest van de site (dienstpagina's, prijzen, contact) en zeggen niets wat daar
// niet ook staat; pas ze samen aan. Links in een antwoord mogen Markdown zijn,
// zie components/inline.jsx.

export const FAQ_PATH = "/veelgestelde-vragen";

export const faqPage = {
  path: FAQ_PATH,
  updatedAt: "2026-12-14",
  nl: {
    breadcrumb: "Veelgestelde vragen",
    metaTitle: "Veelgestelde vragen | BlueStar",
    metaDescription:
      "Antwoord op de vragen die ondernemers het vaakst stellen over een website of webapplicatie laten maken: prijzen, planning, hosting, onderhoud en samenwerking.",
    heading: ["Veelgestelde ", "vragen"],
    lead: "Over prijzen, planning, techniek en wat er na de lancering gebeurt. Kies een onderwerp of lees alles door.",
    topicsLabel: "Onderwerpen",
    notFound: "Staat je vraag er niet bij?",
    notFoundLink: "Stel hem gerust",
    notFoundBody: "We bevestigen je bericht dezelfde werkdag en reageren binnen 24 uur.",
    topics: [
      {
        id: "prijzen",
        title: "Prijzen en offerte",
        items: [
          {
            question: "Wat kost een website laten maken?",
            answer:
              "Een basiswebsite (one-pager) begint bij €495. Een website op maat prijzen we in overleg, omdat de prijs afhangt van het aantal pagina's, de functies en of je teksten en beelden al klaar zijn. Alle bedragen staan op de [prijzenpagina](/prijzen).",
          },
          {
            question: "Wat zit er in de basiswebsite van €495?",
            answer:
              "Eén pagina in een eenvoudig ontwerp in je huisstijl, responsief op elk scherm, met één contactformulier, hosting en een SSL-certificaat. Extra pagina's, zoekmachine-optimalisatie en support na de lancering zitten er niet in; daarvoor is er de website op maat.",
          },
          {
            question: "Wat kost een webapplicatie of klantportaal?",
            answer:
              "Dat hangt af van de functies, het aantal soorten gebruikers en eventuele koppelingen met andere systemen. Daarom maken we de prijs pas na een kort scopinggesprek. Je krijgt dan een offerte op maat, zonder verrassingen achteraf.",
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
        ],
      },
      {
        id: "werkwijze",
        title: "Planning en werkwijze",
        items: [
          {
            question: "Hoe lang duurt het om een website te laten maken?",
            answer:
              "Een website op maat staat meestal binnen 4 tot 8 weken live. De exacte planning spreken we samen af; die hangt af van de omvang en van hoe snel teksten en beelden beschikbaar zijn. Na het eerste gesprek krijg je een concrete planning.",
          },
          {
            question: "Hoe verloopt een project?",
            answer:
              "In vier stappen: een kennismaking waarin we je doelen en je klanten bespreken, een ontwerp, de bouw en tot slot de lancering. Daarna blijven we zorgen voor updates en support.",
          },
          {
            question: "Zie ik het ontwerp voordat jullie gaan bouwen?",
            answer: "Ja. Je ziet het ontwerp eerst en stuurt bij waar nodig. Pas daarna bouwen we.",
          },
          {
            question: "Wat heb ik nodig om te beginnen?",
            answer:
              "Een idee van wat je site moet opleveren is genoeg om te starten. Heb je al een logo, huisstijl, teksten of foto's, dan nemen we die mee. Ontbreekt er nog iets, dan bespreken we hoe we dat invullen.",
          },
          {
            question: "Met wie heb ik contact tijdens het project?",
            answer:
              "Je hebt één vast aanspreekpunt, van het eerste gesprek tot ver na de lancering. Geen accountmanager tussen jou en degene die je site bouwt.",
          },
        ],
      },
      {
        id: "websites",
        title: "Websites",
        items: [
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
            question: "Bouwen jullie ook webshops?",
            answer:
              "Nee. We bouwen bedrijfswebsites en webapplicaties, geen webshops. Voor een winkel maken we wel een digitale etalage met assortiment, adres en openingstijden.",
          },
          {
            question: "Kan mijn website ook in het Engels?",
            answer:
              "Ja, een tweede taal (Nederlands en Engels) is een optionele aanvulling die we vooraf met je afspreken.",
          },
          {
            question: "Wordt mijn website goed gevonden in Google?",
            answer:
              "Dat begint bij een snelle, mobielvriendelijke site waarop duidelijk staat wie je helpt en waar. Wij bouwen dat in, met goede koppen, metadata en schone HTML. Lees meer in [je website vindbaar maken in Google](/blog/website-vindbaar-maken-in-google).",
          },
          {
            question: "Werken jullie ook voor kleine bedrijven en zzp'ers?",
            answer:
              "Absoluut. We werken voor zzp'ers, kleine bedrijven en groeiende mkb-bedrijven, en schalen de oplossing mee met jouw behoeften en budget.",
          },
        ],
      },
      {
        id: "webapplicaties",
        title: "Webapplicaties en klantportalen",
        items: [
          {
            question: "Is een webapplicatie hetzelfde als een app?",
            answer:
              "Bijna. Een webapplicatie werkt in de browser en hoeft niet uit een app store te komen. Gebruikers kunnen hem wel als app op hun beginscherm zetten. Alleen als je diep in de hardware van een telefoon moet, is een native app nodig. Lees meer in [app laten maken: native app, web-app of PWA?](/blog/app-laten-maken-of-webapplicatie)",
          },
          {
            question: "Moeten mijn klanten iets installeren?",
            answer:
              "Nee. Een webapplicatie of klantportaal werkt in de browser, op computer, tablet en telefoon. Wie wil, zet hem als app op het beginscherm.",
          },
          {
            question: "Kan het koppelen met mijn boekhouding, CRM of andere software?",
            answer:
              "Vaak wel, maar dat hangt af van de software die je gebruikt. Of en hoe een koppeling mogelijk is, zoeken we uit in het scopinggesprek.",
          },
          {
            question: "Is een klantportaal veilig?",
            answer:
              "Ja, als het goed gebouwd is. Klanten zien alleen hun eigen gegevens, inloggen kan met tweestapsverificatie en al het verkeer is versleuteld. We houden ons aan de AVG.",
          },
          {
            question: "Hoe lang duurt de ontwikkeling?",
            answer:
              "Dat verschilt per project. Na het scopinggesprek krijg je een concrete planning. Een eerste versie met een paar kernfuncties is veel sneller klaar dan een compleet systeem.",
          },
        ],
      },
      {
        id: "hosting",
        title: "Hosting en onderhoud",
        items: [
          {
            question: "Is hosting inbegrepen?",
            answer:
              "Ja. Elke website die wij bouwen draait op een snel CDN met een SSL-certificaat. Bij een website op maat horen daar ook dagelijkse back-ups bij.",
          },
          {
            question: "Kan ik alleen hosting afnemen?",
            answer: "Ja, op aanvraag. Bij websites die wij bouwen is hosting altijd inbegrepen.",
          },
          {
            question: "Wat kost website onderhoud per maand?",
            answer:
              "Onderhoud en support begint bij €49 per maand. Wat je precies nodig hebt hangt af van je website; dat bespreken we vooraf. Lees meer over [website onderhoud](/website-onderhoud).",
          },
          {
            question: "Heb ik onderhoud nodig als mijn site net nieuw is?",
            answer:
              "Bij een website op maat is support de eerste 30 dagen na de lancering gratis. Daarna raden we onderhoud aan, omdat software en beveiliging blijven veranderen, ook als je site er hetzelfde uitziet.",
          },
          {
            question: "Wat gebeurt er als mijn website niet werkt?",
            answer:
              "Neem contact met ons op. Je hebt één vast aanspreekpunt dat je site kent. Bij een website op maat worden bovendien dagelijks back-ups gemaakt.",
          },
        ],
      },
      {
        id: "samenwerking",
        title: "Samenwerking en contact",
        items: [
          {
            question: "In welk gebied werken jullie?",
            answer:
              "We werken voor ondernemers door heel Nederland. Projecten begeleiden we grotendeels op afstand, maar een persoonlijk gesprek is altijd mogelijk.",
          },
          {
            question: "Kunnen we persoonlijk afspreken?",
            answer:
              "Ja. BlueStar Development zit in Amsterdam, dus een persoonlijk gesprek is altijd mogelijk. Liever online of telefonisch? Dat kan ook.",
          },
          {
            question: "Hoe snel reageren jullie?",
            answer:
              "We bevestigen je bericht dezelfde werkdag en reageren binnen 24 uur. Je kunt mailen, bellen of het [contactformulier](/contact) gebruiken.",
          },
          {
            question: "Blijven jullie beschikbaar na de lancering?",
            answer:
              "Ja. We bieden onderhoud en support na oplevering: updates, back-ups, technische hulp en aanpassingen als je bedrijf groeit.",
          },
        ],
      },
    ],
  },
  en: {
    breadcrumb: "FAQ",
    metaTitle: "Frequently asked questions | BlueStar",
    metaDescription:
      "Answers to the questions business owners ask most about having a website or web application built: prices, planning, hosting, maintenance and working together.",
    heading: ["Frequently asked ", "questions"],
    lead: "About prices, planning, technology and what happens after launch. Pick a topic or read it all.",
    topicsLabel: "Topics",
    notFound: "Question not listed?",
    notFoundLink: "Just ask",
    notFoundBody: "We confirm your message the same working day and reply within 24 hours.",
    topics: [
      {
        id: "prijzen",
        title: "Prices and quotes",
        items: [
          {
            question: "What does a website cost?",
            answer:
              "A basic website (one-pager) starts at €495. A custom website is priced by arrangement, because the price depends on the number of pages, the features and whether your copy and images are ready. All amounts are on the [pricing page](/prijzen).",
          },
          {
            question: "What is included in the €495 basic website?",
            answer:
              "One page in a simple design in your brand style, responsive on every screen, with one contact form, hosting and an SSL certificate. Extra pages, search engine optimisation and support after launch are not included; that's what the custom website is for.",
          },
          {
            question: "What does a web application or client portal cost?",
            answer:
              "That depends on the features, the number of user types and any integrations with other systems. That's why we only price it after a short scoping call. You then get a custom quote, without surprises afterwards.",
          },
          {
            question: "Are prices including VAT?",
            answer: "No, all prices are excluding VAT.",
          },
          {
            question: "Are there hidden costs?",
            answer:
              "No. You know in advance what you get and what it costs. Extras, such as a second language or a blog, are agreed with you up front.",
          },
        ],
      },
      {
        id: "werkwijze",
        title: "Planning and process",
        items: [
          {
            question: "How long does it take to build a website?",
            answer:
              "A custom website is usually live within 4 to 8 weeks. We agree on the exact schedule together; it depends on the scope and on how quickly copy and images are available. After the first conversation you get a concrete planning.",
          },
          {
            question: "How does a project work?",
            answer:
              "In four steps: an introduction where we discuss your goals and your customers, a design, the build and finally the launch. After that we keep looking after updates and support.",
          },
          {
            question: "Do I see the design before you start building?",
            answer: "Yes. You see the design first and can steer where needed. Only then do we build.",
          },
          {
            question: "What do I need to get started?",
            answer:
              "An idea of what your site should achieve is enough to start. If you already have a logo, brand style, copy or photos, we'll use them. If something is missing, we'll discuss how to fill it in.",
          },
          {
            question: "Who do I talk to during the project?",
            answer:
              "You have one fixed point of contact, from the first conversation until well after launch. No account manager between you and the person building your site.",
          },
        ],
      },
      {
        id: "websites",
        title: "Websites",
        items: [
          {
            question: "Do you build with WordPress?",
            answer:
              "No. We build with React and prebuilt, static pages. That makes your site faster and there are no plugins you constantly have to update and secure.",
          },
          {
            question: "Can AI assistants like ChatGPT mention my business?",
            answer:
              "More and more people ask an AI assistant such as ChatGPT, Perplexity or Google AI for a recommendation. We take that into account when we build: with structured data (schema), clear answers to your customers' questions and clean HTML an AI can read well. Nobody can guarantee you'll be mentioned, but this improves your chances.",
          },
          {
            question: "Do you also build web shops?",
            answer:
              "No. We build business websites and web applications, not web shops. For a shop we can make a digital shop window with your range, address and opening hours.",
          },
          {
            question: "Can my website be in English too?",
            answer: "Yes, a second language (Dutch and English) is an optional extra that we agree on up front.",
          },
          {
            question: "Will my website be found in Google?",
            answer:
              "It starts with a fast, mobile-friendly site that makes clear who you help and where. We build that in, with good headings, metadata and clean HTML. Read more in [making your website findable in Google](/blog/website-vindbaar-maken-in-google).",
          },
          {
            question: "Do you work for small businesses and freelancers?",
            answer:
              "Absolutely. We work for freelancers, small businesses and growing SMEs, and scale the solution to your needs and budget.",
          },
        ],
      },
      {
        id: "webapplicaties",
        title: "Web applications and client portals",
        items: [
          {
            question: "Is a web application the same as an app?",
            answer:
              "Almost. A web application works in the browser and doesn't need to come from an app store. Users can still add it to their home screen as an app. Only if you need deep access to a phone's hardware is a native app required. Read more in [Building an app: native app, web app or PWA?](/blog/app-laten-maken-of-webapplicatie)",
          },
          {
            question: "Do my customers need to install anything?",
            answer:
              "No. A web application or client portal works in the browser, on computer, tablet and phone. Anyone who likes can add it to their home screen as an app.",
          },
          {
            question: "Can it connect to my accounting, CRM or other software?",
            answer:
              "Often, yes, but it depends on the software you use. Whether and how an integration is possible is something we work out in the scoping call.",
          },
          {
            question: "Is a client portal secure?",
            answer:
              "Yes, if it's built well. Customers only see their own data, login can use two-factor authentication and all traffic is encrypted. We comply with the GDPR.",
          },
          {
            question: "How long does development take?",
            answer:
              "That varies per project. After the scoping call you get a concrete schedule. A first version with a few core features is ready much sooner than a complete system.",
          },
        ],
      },
      {
        id: "hosting",
        title: "Hosting and maintenance",
        items: [
          {
            question: "Is hosting included?",
            answer:
              "Yes. Every website we build runs on a fast CDN with an SSL certificate. A custom website also comes with daily backups.",
          },
          {
            question: "Can I buy hosting only?",
            answer: "Yes, on request. For websites we build, hosting is always included.",
          },
          {
            question: "What does website maintenance cost per month?",
            answer:
              "Maintenance and support starts at €49 per month. What exactly you need depends on your website; we discuss that in advance. Read more about [website maintenance](/website-onderhoud).",
          },
          {
            question: "Do I need maintenance if my site is brand new?",
            answer:
              "With a custom website, support is free for the first 30 days after launch. After that we recommend maintenance, because software and security keep changing, even when your site looks the same.",
          },
          {
            question: "What happens if my website stops working?",
            answer:
              "Get in touch with us. You have one fixed point of contact who knows your site. A custom website also gets daily backups.",
          },
        ],
      },
      {
        id: "samenwerking",
        title: "Working together",
        items: [
          {
            question: "Which area do you work in?",
            answer:
              "We work for businesses across the Netherlands. Projects are mostly guided remotely, but a face-to-face meeting is always possible.",
          },
          {
            question: "Can we meet in person?",
            answer:
              "Yes. BlueStar Development is based in Amsterdam, so a face-to-face meeting is always possible. Prefer online or by phone? That works too.",
          },
          {
            question: "How quickly do you reply?",
            answer:
              "We confirm your message the same working day and reply within 24 hours. You can email, call or use the [contact form](/contact).",
          },
          {
            question: "Are you still available after launch?",
            answer:
              "Yes. We offer maintenance and support after delivery: updates, backups, technical help and changes as your business grows.",
          },
        ],
      },
    ],
  },
};

export const getFaqPage = (lang = "nl") => {
  const { nl, en, ...rest } = faqPage;
  return { ...rest, ...(lang === "en" ? en : nl) };
};
