// Blog posts — hardcoded, NL+EN. Voeg nieuwe posts toe aan het begin van de array.
// Elke post heeft een `nl` en `en` blok met title, category, excerpt, sections etc.

const postData = [
  {
    slug: "app-laten-maken-of-webapplicatie",
    publishedAt: "2026-12-11",
    readingTime: 8,
    image: "/logo.png",
    related: ["wat-is-een-klantportaal", "website-laten-maken-of-zelf-bouwen"],
    nl: {
      category: "Webapplicaties",
      imageAlt: "Een app op een telefoon naast een laptop",
      title: "App laten maken: native app, web-app of PWA?",
      metaDescription:
        "Een app laten maken voor je bedrijf? Het verschil tussen een native app, een web-app en een PWA, wat ze vragen aan bouw en onderhoud, en welke bij jou past.",
      excerpt:
        "Wie een app wil laten maken, denkt vaak meteen aan de App Store. Maar voor veel bedrijven is een web-app of PWA sneller, goedkoper en net zo handig. Zo kies je tussen de drie.",
      sections: [
        {
          heading: "Kort antwoord",
          body: `Er zijn drie manieren om een app te laten maken:\n\n- **Native app**: een app die je downloadt uit de App Store of Google Play\n- **Web-app**: een applicatie die in de browser draait, zonder iets te installeren\n- **PWA (progressive web app)**: een web-app die je op het beginscherm van je telefoon zet en die aanvoelt als een gewone app\n\nVoor de meeste zakelijke toepassingen, zoals een klantportaal, planningstool of bestelomgeving, is een web-app of PWA genoeg. Een native app is vooral nodig als je diep in de hardware van de telefoon moet, of als zichtbaarheid in de App Store belangrijk is.`,
        },
        {
          heading: "Wat is een native app?",
          body: `Een native app is speciaal gebouwd voor iPhone (iOS) of Android, en wordt via de App Store of Google Play verspreid. Je bouwt dan in feite twee apps, of je gebruikt een techniek als React Native of Flutter om één codebasis voor beide te maken.\n\nNative apps hebben de meeste toegang tot de telefoon: Bluetooth, NFC, achtergrondtaken en sensoren. Daar staat tegenover dat elke update langs de beoordeling van Apple en Google moet, en dat gebruikers de app eerst moeten vinden, downloaden en bijwerken.`,
        },
        {
          heading: "Wat is een web-app?",
          body: `Een web-app draait in de browser, net als een website, maar je doet er echt iets mee: inloggen, gegevens invoeren, overzichten bekijken. Denk aan internetbankieren in de browser, een klantportaal of een boekingssysteem.\n\nHet grote voordeel: er is één versie, die werkt op computer, tablet en telefoon. Een update staat direct bij iedereen klaar, zonder app store en zonder dat gebruikers iets hoeven te installeren. Lees meer over wat een [webapplicatie](/webapplicatie-laten-maken) kan doen.`,
        },
        {
          heading: "Wat is een PWA?",
          body: `Een PWA is een web-app met een paar extra's, waardoor hij aanvoelt als een gewone app:\n\n- Je zet hem met één tik op het beginscherm, met een eigen icoon\n- Hij opent op volledig scherm, zonder adresbalk\n- Hij laadt snel en kan delen van de inhoud offline tonen\n- Hij kan pushmeldingen sturen, op Android en sinds iOS 16.4 ook op de iPhone, als de app op het beginscherm staat\n\nVoor gebruikers voelt een PWA als een app, terwijl jij maar één applicatie hoeft te bouwen en te onderhouden.`,
        },
        {
          heading: "De drie naast elkaar",
          body: `| | Native app | Web-app | PWA |\n|---|---|---|---|\n| Installeren | Via App Store of Google Play | Niet nodig, werkt via een link | Optioneel, op het beginscherm |\n| Werkt op | iPhone of Android, per platform | Elk apparaat met een browser | Elk apparaat met een browser |\n| Updates | Via de app store, na beoordeling | Direct voor iedereen | Direct voor iedereen |\n| Offline | Ja | Beperkt | Gedeeltelijk |\n| Pushmeldingen | Ja | Nee | Ja, ook op iPhone vanaf iOS 16.4 |\n| Toegang tot hardware | Volledig | Camera, locatie en bestanden | Camera, locatie en bestanden |\n| Vindbaar in Google | Nee, alleen de store-pagina | Ja, de openbare pagina's | Ja, de openbare pagina's |\n| Bouw en onderhoud | Hoogst, vaak twee platforms | Laagst, één codebasis | Laag, één codebasis |`,
        },
        {
          heading: "Wanneer kies je voor een native app?",
          body: `Een native app is de juiste keuze als:\n\n- De app intensief gebruikmaakt van Bluetooth, NFC of sensoren, bijvoorbeeld om apparaten aan te sturen\n- De app lang op de achtergrond moet blijven werken, zoals bij het bijhouden van een route\n- Zichtbaarheid in de App Store en Google Play een belangrijk deel van je marketing is\n- Je een consumentenapp bouwt die mensen elke dag openen, zoals een game of een fitness-app\n\nReken dan wel op meer bouwtijd en onderhoud, en op de kosten van een ontwikkelaarsaccount bij Apple (jaarlijks) en Google (eenmalig).`,
        },
        {
          heading: "Wanneer is een web-app of PWA slimmer?",
          body: `Voor de meeste zakelijke apps is een web-app of PWA de betere keuze. Bijvoorbeeld voor:\n\n- Een [klantportaal](/klantportaal-laten-maken) waar klanten documenten, facturen of de status van een opdracht bekijken\n- Een planningstool of urenregistratie voor je team\n- Een bestelomgeving voor zakelijke klanten\n- Een gastenapp voor een vakantiepark, hotel of evenement, met informatie, reserveringen en meldingen\n- Een intern dashboard met de cijfers die ertoe doen\n\nIn al deze gevallen wil je dat gebruikers snel aan de slag kunnen, op elk apparaat, zonder eerst iets te downloaden. En je wilt dat een verbetering direct bij iedereen klaarstaat.`,
        },
        {
          heading: "Waar hangen de kosten van af?",
          body: `Wat een app kost, hangt minder af van het soort app dan van wat hij moet kunnen. De belangrijkste factoren:\n\n- **Aantal schermen en functies**: elk scherm moet ontworpen, gebouwd en getest worden\n- **Inloggen en rollen**: zien klanten, medewerkers en beheerders elk iets anders?\n- **Koppelingen**: met je boekhouding, CRM, planning of betaalsysteem\n- **Aantal platforms**: een native app voor iPhone en Android is meer werk dan één web-app\n- **Onderhoud**: besturingssystemen en browsers veranderen, dus elke app heeft na de lancering onderhoud nodig\n\nDe goedkoopste route is bijna altijd: begin met een web-app of PWA met de kernfuncties, en bouw pas een native app als blijkt dat je die echt nodig hebt.`,
        },
        {
          heading: "Zo pak je het aan",
          body: `1. **Schrijf op wat de app moet oplossen**: welk probleem, voor wie, en hoe gaat het nu?\n2. **Bepaal wie hem gebruikt en waar**: op kantoor, onderweg, of thuis op de bank?\n3. **Check of je hardware nodig hebt** die alleen een native app kan gebruiken\n4. **Begin met de kern**: de twee of drie functies die direct het meeste opleveren\n5. **Test met echte gebruikers** en breid daarna uit\n\nWij bouwen web-apps en PWA's op maat, geen native apps voor de App Store. Twijfel je wat bij jouw idee past? Lees meer over [webapplicatie laten maken](/webapplicatie-laten-maken), of [neem contact op](/contact). We denken eerlijk met je mee, ook als een native app beter past.`,
        },
      ],
    },
    en: {
      category: "Web applications",
      imageAlt: "An app on a phone next to a laptop",
      title: "Building an app: native app, web app or PWA?",
      metaDescription:
        "Want an app built for your business? The difference between a native app, a web app and a PWA, what each takes to build and maintain, and which one fits you.",
      excerpt:
        "Anyone who wants an app built often thinks of the App Store first. But for many businesses a web app or PWA is faster, cheaper and just as useful. Here's how to choose between the three.",
      sections: [
        {
          heading: "Short answer",
          body: `There are three ways to have an app built:\n\n- **Native app**: an app you download from the App Store or Google Play\n- **Web app**: an application that runs in the browser, without installing anything\n- **PWA (progressive web app)**: a web app you add to your phone's home screen and that feels like a regular app\n\nFor most business uses, such as a client portal, planning tool or ordering environment, a web app or PWA is enough. A native app is mainly needed if you need deep access to the phone's hardware, or if visibility in the App Store matters.`,
        },
        {
          heading: "What is a native app?",
          body: `A native app is built specifically for iPhone (iOS) or Android and distributed through the App Store or Google Play. In effect you build two apps, or you use a technology like React Native or Flutter to make one codebase for both.\n\nNative apps have the most access to the phone: Bluetooth, NFC, background tasks and sensors. On the other hand, every update has to pass Apple's and Google's review, and users first have to find, download and update the app.`,
        },
        {
          heading: "What is a web app?",
          body: `A web app runs in the browser, like a website, but you actually do something with it: log in, enter data, view overviews. Think of online banking in the browser, a client portal or a booking system.\n\nThe big advantage: there's one version, which works on computer, tablet and phone. An update is immediately available to everyone, without an app store and without users installing anything. Read more about what a [web application](/webapplicatie-laten-maken) can do.`,
        },
        {
          heading: "What is a PWA?",
          body: `A PWA is a web app with a few extras that make it feel like a regular app:\n\n- You add it to your home screen with one tap, with its own icon\n- It opens full screen, without an address bar\n- It loads fast and can show parts of its content offline\n- It can send push notifications, on Android and since iOS 16.4 on iPhone too, when the app is on the home screen\n\nFor users a PWA feels like an app, while you only build and maintain one application.`,
        },
        {
          heading: "The three side by side",
          body: `| | Native app | Web app | PWA |\n|---|---|---|---|\n| Installing | Via App Store or Google Play | Not needed, works via a link | Optional, on the home screen |\n| Works on | iPhone or Android, per platform | Any device with a browser | Any device with a browser |\n| Updates | Via the app store, after review | Immediately for everyone | Immediately for everyone |\n| Offline | Yes | Limited | Partly |\n| Push notifications | Yes | No | Yes, on iPhone from iOS 16.4 |\n| Hardware access | Full | Camera, location and files | Camera, location and files |\n| Findable in Google | No, only the store page | Yes, the public pages | Yes, the public pages |\n| Build and maintenance | Highest, often two platforms | Lowest, one codebase | Low, one codebase |`,
        },
        {
          heading: "When do you choose a native app?",
          body: `A native app is the right choice if:\n\n- The app relies heavily on Bluetooth, NFC or sensors, for example to control devices\n- The app needs to keep working in the background for a long time, such as tracking a route\n- Visibility in the App Store and Google Play is an important part of your marketing\n- You're building a consumer app people open every day, such as a game or a fitness app\n\nThen expect more build time and maintenance, plus the cost of a developer account with Apple (yearly) and Google (one-off).`,
        },
        {
          heading: "When is a web app or PWA smarter?",
          body: `For most business apps, a web app or PWA is the better choice. For example for:\n\n- A [client portal](/klantportaal-laten-maken) where customers view documents, invoices or the status of a job\n- A planning or time-tracking tool for your team\n- An ordering environment for business customers\n- A guest app for a holiday park, hotel or event, with information, bookings and notifications\n- An internal dashboard with the numbers that matter\n\nIn all these cases you want users to get started quickly, on any device, without downloading anything first. And you want an improvement to be available to everyone straight away.`,
        },
        {
          heading: "What determines the cost?",
          body: `What an app costs depends less on the kind of app than on what it needs to do. The main factors:\n\n- **Number of screens and features**: every screen needs to be designed, built and tested\n- **Login and roles**: do customers, employees and admins each see something different?\n- **Integrations**: with your accounting, CRM, planning or payment system\n- **Number of platforms**: a native app for iPhone and Android is more work than one web app\n- **Maintenance**: operating systems and browsers change, so every app needs maintenance after launch\n\nThe cheapest route is almost always: start with a web app or PWA with the core features, and only build a native app once it turns out you really need one.`,
        },
        {
          heading: "How to approach it",
          body: `1. **Write down what the app should solve**: which problem, for whom, and how does it work now?\n2. **Decide who uses it and where**: at the office, on the road, or at home on the couch?\n3. **Check whether you need hardware** that only a native app can use\n4. **Start with the core**: the two or three features that deliver the most right away\n5. **Test with real users** and expand after that\n\nWe build custom web apps and PWAs, not native apps for the App Store. Not sure what fits your idea? Read more about [web application development](/webapplicatie-laten-maken), or [get in touch](/contact). We'll give you honest advice, even if a native app fits better.`,
        },
      ],
    },
  },
  {
    slug: "waarom-levert-mijn-website-geen-aanvragen-op",
    publishedAt: "2026-11-17",
    readingTime: 6,
    image: "/logo.png",
    nl: {
      category: "Advies",
      imageAlt: "Een website die geen aanvragen oplevert",
      title: "Waarom levert mijn website geen aanvragen op?",
      metaDescription:
        "Je hebt een website, maar de telefoon blijft stil? Zeven oorzaken waardoor een website geen aanvragen oplevert, en hoe je elk ervan zelf controleert.",
      excerpt:
        "Je hebt een website, maar er komen geen telefoontjes, mails of offerteaanvragen binnen. Meestal ligt dat niet aan één ding. Dit zijn de zeven oorzaken die we het vaakst zien, en hoe je ze zelf controleert.",
      sections: [
        {
          heading: "Kort antwoord",
          body: `Een website levert aanvragen op als drie dingen kloppen: de juiste mensen **vinden** je, ze **begrijpen** binnen een paar seconden wat je doet, en ze weten **hoe** ze contact opnemen. Gaat er bij een van die drie iets mis, dan blijft het stil, hoe mooi de site er ook uitziet.\n\nHieronder staan de zeven oorzaken die we het vaakst tegenkomen. Bij elke oorzaak staat hoe je het zelf controleert.`,
        },
        {
          heading: "1. Bezoekers vinden je niet",
          body: `Een site die niemand bezoekt, kan ook niets opleveren. Zoek in Google op wat een klant zou typen, bijvoorbeeld je vak en je plaats. Sta je niet op de eerste pagina, dan komen de meeste mensen je nooit tegen.\n\nControleer het zo:\n- Meld je site aan bij Google Search Console en kijk onder Prestaties bij welke zoekopdrachten je verschijnt\n- Maak een gratis Google Bedrijfsprofiel aan, zodat je ook in Google Maps staat\n- Kijk of elke dienst een eigen pagina heeft, met een duidelijke titel waar het zoekwoord in staat`,
        },
        {
          heading: "2. De site laadt te traag",
          body: `Mensen wachten niet. Volgens onderzoek van Google haakt **53% van de mobiele bezoekers** af als een pagina langer dan 3 seconden laadt ([Think with Google](https://www.thinkwithgoogle.com/consumer-insights/consumer-trends/mobile-site-load-time-statistics/)). Wie al weg is, vraagt ook geen offerte aan.\n\nTest je site gratis met PageSpeed Insights van Google. Een lage score op mobiel is meestal het eerste wat je moet oplossen. Wat Google precies meet, lees je in [Core Web Vitals uitgelegd](/blog/core-web-vitals-uitgelegd).`,
        },
        {
          heading: "3. Het is niet meteen duidelijk wat je doet",
          body: `Bezoekers beslissen in een paar seconden of ze op de goede plek zijn. Staat er bovenaan alleen een algemene slogan, dan haken ze af.\n\nDoe de vijfsecondentest: laat iemand die je bedrijf niet kent vijf seconden naar je homepage kijken en vraag daarna wat je doet, voor wie en in welke regio. Kan die persoon dat niet zeggen, pas dan de bovenste tekst aan. Noem concreet wat je doet, bijvoorbeeld "Schilderwerk binnen en buiten in Amsterdam" in plaats van "Kwaliteit en vakmanschap".`,
        },
        {
          heading: "4. Er is geen duidelijke volgende stap",
          body: `Veel sites vertellen goed wat het bedrijf doet, maar vergeten te zeggen wat de bezoeker nu moet doen. Elke pagina hoort te eindigen met één duidelijke actie: bellen, mailen of een offerte aanvragen.\n\nControleer het zo:\n- Staat er op elke pagina een knop of telefoonnummer, ook onderaan?\n- Is je telefoonnummer op mobiel aan te tikken, zodat de telefoon direct belt?\n- Staat de knop ook bovenaan in beeld, zonder dat je hoeft te scrollen?`,
        },
        {
          heading: "5. Het formulier is te lang of werkt niet",
          body: `Een contactformulier met tien verplichte velden schrikt af. Vraag alleen wat je echt nodig hebt om te reageren: meestal zijn naam, e-mail en een bericht genoeg.\n\nVul je eigen formulier eens per maand zelf in. Het gebeurt vaker dan je denkt dat berichten in de spam belanden of helemaal niet aankomen, bijvoorbeeld na een update of een verhuizing van je e-mail. Dan mis je aanvragen zonder het te weten.`,
        },
        {
          heading: "6. Op mobiel werkt het slecht",
          body: `De meeste bezoekers komen op hun telefoon. Is de tekst daar te klein, schuiven knoppen over elkaar of moet je inzoomen, dan gaan ze terug naar Google en kiezen ze een concurrent.\n\nOpen je site op je eigen telefoon en doorloop wat een klant doet: een dienst bekijken, je werk bekijken en contact opnemen. Lukt dat niet zonder te puzzelen, dan kost het je aanvragen.`,
        },
        {
          heading: "7. Bezoekers vertrouwen het nog niet",
          body: `Mensen die je niet kennen, willen zeker weten dat je betrouwbaar bent voordat ze contact opnemen. Zonder bewijs blijven ze twijfelen.\n\nDit helpt het meest:\n- Echte reviews van klanten, met naam\n- Foto's van je eigen werk en van jezelf, geen stockfoto's\n- Je KvK-nummer, adres of vestigingsplaats en een telefoonnummer\n- Een paar uitgewerkte projecten, zodat bezoekers zien wat je kunt`,
        },
        {
          heading: "Zo pak je het aan",
          body: `Begin bij de oorzaak die het makkelijkst te controleren is: test je formulier, kijk je site na op je telefoon en doe de vijfsecondentest. Dat kost een kwartier en levert vaak al de grootste winst op.\n\nBlijkt de basis niet te kloppen, bijvoorbeeld een trage, verouderde of slecht vindbare site, dan is een nieuwe website vaak sneller en goedkoper dan blijven repareren. Lees wat je krijgt bij [website laten maken](/website-laten-maken), of bekijk de [prijzen](/prijzen). Twijfel je waar het bij jouw site aan ligt? [Neem contact op](/contact), dan kijken we vrijblijvend mee.`,
        },
      ],
    },
    en: {
      category: "Advice",
      imageAlt: "A website that brings in no enquiries",
      title: "Why isn't my website bringing in enquiries?",
      metaDescription:
        "You have a website, but the phone stays quiet? Seven reasons a website brings in no enquiries, and how to check each one yourself.",
      excerpt:
        "You have a website, but no calls, emails or quote requests come in. It's rarely just one thing. These are the seven causes we see most often, and how to check them yourself.",
      sections: [
        {
          heading: "Short answer",
          body: `A website brings in enquiries when three things are right: the right people **find** you, they **understand** within a few seconds what you do, and they know **how** to get in touch. If one of the three goes wrong, it stays quiet, however good the site looks.\n\nBelow are the seven causes we come across most often. For each one you'll find how to check it yourself.`,
        },
        {
          heading: "1. Visitors can't find you",
          body: `A site nobody visits can't deliver anything. Search Google for what a customer would type, for example your trade and your town. If you're not on the first page, most people will never come across you.\n\nCheck it like this:\n- Add your site to Google Search Console and look under Performance to see which searches you appear for\n- Create a free Google Business Profile, so you also appear in Google Maps\n- Check that every service has its own page, with a clear title that contains the search term`,
        },
        {
          heading: "2. The site loads too slowly",
          body: `People don't wait. According to Google research, **53% of mobile visitors** leave if a page takes longer than 3 seconds to load ([Think with Google](https://www.thinkwithgoogle.com/consumer-insights/consumer-trends/mobile-site-load-time-statistics/)). Someone who has already left won't request a quote.\n\nTest your site for free with Google's PageSpeed Insights. A low mobile score is usually the first thing to fix. Read what Google measures exactly in [Core Web Vitals explained](/blog/core-web-vitals-uitgelegd).`,
        },
        {
          heading: "3. It's not immediately clear what you do",
          body: `A visitor decides within a few seconds whether they're in the right place. If the top of the page only shows a general slogan, they leave.\n\nDo the five-second test: let someone who doesn't know your business look at your homepage for five seconds, then ask what you do, for whom and in which area. If they can't say, change the text at the top. Be concrete about what you do, for example "Interior and exterior painting in Amsterdam" instead of "Quality and craftsmanship".`,
        },
        {
          heading: "4. There's no clear next step",
          body: `Many sites explain well what the business does, but forget to say what the visitor should do now. Every page should end with one clear action: call, email or request a quote.\n\nCheck it like this:\n- Is there a button or phone number on every page, including at the bottom?\n- Can your phone number be tapped on mobile, so the phone calls straight away?\n- Is the button visible at the top too, without scrolling?`,
        },
        {
          heading: "5. The form is too long or doesn't work",
          body: `A contact form with ten required fields puts people off. Only ask what you really need to reply: usually a name, email and message are enough.\n\nFill in your own form yourself once a month. It happens more often than you'd think that messages end up in spam or never arrive at all, for example after an update or an email move. Then you miss enquiries without knowing it.`,
        },
        {
          heading: "6. It works poorly on mobile",
          body: `Most visitors come on their phone. If the text is too small there, buttons overlap or you have to zoom in, they go back to Google and pick a competitor.\n\nOpen your site on your own phone and go through what a customer does: look at a service, look at your work and get in touch. If that doesn't work without puzzling, it's costing you enquiries.`,
        },
        {
          heading: "7. Visitors don't trust it yet",
          body: `Someone who doesn't know you wants to be sure you're reliable before getting in touch. Without proof, they keep hesitating.\n\nThis helps most:\n- Real customer reviews, with names\n- Photos of your own work and of yourself, not stock photos\n- Your Chamber of Commerce number, address or location and a phone number\n- A few worked-out projects, so visitors see what you can do`,
        },
        {
          heading: "How to tackle it",
          body: `Start with the cause that's easiest to check: test your form, look at your site on your phone and do the five-second test. That takes fifteen minutes and often brings the biggest gain.\n\nIf the basics turn out to be wrong, for example a slow, outdated or hard-to-find site, a new website is often faster and cheaper than continuing to patch it. Read what you get with a [custom website](/website-laten-maken), or see the [pricing](/prijzen). Not sure where your site falls short? [Get in touch](/contact) and we'll take a look, without obligation.`,
        },
      ],
    },
  },
  {
    slug: "hoe-lang-duurt-website-laten-maken",
    publishedAt: "2026-11-04",
    readingTime: 5,
    image: "/logo.png",
    nl: {
      category: "Advies",
      imageAlt: "Planning voor het laten maken van een website",
      title: "Hoe lang duurt het om een website te laten maken?",
      metaDescription:
        "Hoe lang duurt het om een website te laten maken? Een website op maat staat meestal binnen 4 tot 8 weken live. Lees waar de tijd in gaat en hoe het sneller kan.",
      excerpt:
        "Een website op maat staat meestal binnen 4 tot 8 weken live. Of dat lukt, hangt minder af van het bouwen dan van wat er vooraf klaarligt.",
      sections: [
        {
          heading: "Een realistische planning",
          body: `Een website op maat staat bij ons meestal binnen **4 tot 8 weken** live; de precieze planning spreken we samen af. Een site met een handvol pagina's en kant-en-klare teksten zit aan de korte kant, een basiswebsite (one-pager) is nog sneller klaar. Meer pagina's, een tweede taal of een blog vragen meer tijd.\n\nVoor een webapplicatie geldt een andere rekensom. Daar hangt de doorlooptijd af van wat de applicatie moet kunnen, en die planning maken we pas na een scopinggesprek. Lees meer bij [webapplicatie laten maken](/webapplicatie-laten-maken).`,
        },
        {
          heading: "Waar de tijd in gaat",
          body: `Een website laten maken verloopt in vier stappen:\n- **Kennismaking**: we bespreken je doelen, je merk en wat je klanten nodig hebben\n- **Ontwerp**: je ziet het ontwerp voordat we gaan bouwen en kunt bijsturen\n- **Bouw**: we bouwen een snelle, vindbare site die op elk scherm werkt\n- **Lancering**: de site gaat live en we blijven bereikbaar voor vragen\n\nDe bouw zelf is zelden het langste deel. De meeste tijd zit in afstemming: wachten op teksten, beelden en feedback.`,
        },
        {
          heading: "Wat een project vertraagt",
          body: `De vertragingen die we het vaakst zien, hebben weinig met techniek te maken:\n- Teksten die nog geschreven moeten worden\n- Een logo of foto's die er nog niet zijn\n- Feedback die van meerdere mensen moet komen en lang op zich laat wachten\n- Nieuwe wensen halverwege het project\n\nNieuwe wensen zijn geen probleem, maar ze schuiven de planning op. Daarom leggen we vooraf vast wat er gebouwd wordt.`,
        },
        {
          heading: "Zo gaat het sneller",
          body: `Wil je snel live? Dan helpen deze vier dingen het meest:\n- Zorg dat teksten, logo en foto's klaarstaan voordat we beginnen\n- Wijs één persoon aan die beslist over ontwerp en inhoud\n- Verzamel feedback in één keer in plaats van in losse berichten\n- Begin met de pagina's die echt nodig zijn en breid later uit\n\nEen kleinere eerste versie die snel live staat, levert vaak meer op dan een grote site die maanden op zich laat wachten.`,
        },
        {
          heading: "En na de lancering?",
          body: `Na de livegang krijg je 30 dagen gratis support. Daarna kun je kiezen voor [onderhoud en support](/website-onderhoud), zodat je site veilig en actueel blijft. Wat een website kost, lees je op de [prijzenpagina](/prijzen).`,
        },
      ],
    },
    en: {
      category: "Advice",
      imageAlt: "Planning for having a website built",
      title: "How long does it take to have a website built?",
      metaDescription:
        "How long does it take to have a website built? A custom website is usually live within 4 to 8 weeks. Read where the time goes and how to speed it up.",
      excerpt:
        "A custom website is usually live within 4 to 8 weeks. Whether that works depends less on the building than on what's ready in advance.",
      sections: [
        {
          heading: "A realistic schedule",
          body: `A custom website is usually live within **4 to 8 weeks** with us; we agree on the exact schedule together. A site with a handful of pages and ready-made copy is at the short end, and a basic website (one-pager) is ready even sooner. More pages, a second language or a blog take more time.\n\nA web application is a different calculation. There, the turnaround depends on what the application needs to do, and we only plan it after a scoping call. Read more on [web application development](/webapplicatie-laten-maken).`,
        },
        {
          heading: "Where the time goes",
          body: `Having a website built follows four steps:\n- **Introduction**: we discuss your goals, your brand and what your customers need\n- **Design**: you see the design before we build and can adjust it\n- **Build**: we build a fast, findable site that works on every screen\n- **Launch**: the site goes live and we stay available for questions\n\nThe build itself is rarely the longest part. Most time goes into coordination: waiting for copy, images and feedback.`,
        },
        {
          heading: "What slows a project down",
          body: `The delays we see most often have little to do with technology:\n- Copy that still needs to be written\n- A logo or photos that don't exist yet\n- Feedback that has to come from several people and takes a long time\n- New wishes halfway through the project\n\nNew wishes are no problem, but they push the schedule. That's why we agree up front what will be built.`,
        },
        {
          heading: "How to go faster",
          body: `Want to go live quickly? These four things help most:\n- Have copy, logo and photos ready before we start\n- Appoint one person who decides on design and content\n- Collect feedback in one go instead of in separate messages\n- Start with the pages you really need and expand later\n\nA smaller first version that goes live quickly often delivers more than a large site that takes months.`,
        },
        {
          heading: "And after launch?",
          body: `After going live you get 30 days of free support. After that you can choose [maintenance and support](/website-onderhoud), so your site stays secure and up to date. What a website costs is on the [pricing page](/prijzen).`,
        },
      ],
    },
  },
  {
    slug: "website-laten-maken-of-zelf-bouwen",
    publishedAt: "2026-11-04",
    readingTime: 5,
    image: "/logo.png",
    nl: {
      category: "Advies",
      imageAlt: "Een website laten maken of zelf bouwen vergeleken",
      title: "Website laten maken of zelf bouwen met een websitebouwer?",
      metaDescription:
        "Website laten maken of zelf bouwen met een websitebouwer? We zetten de voor- en nadelen eerlijk op een rij, zodat je kunt kiezen wat bij je bedrijf past.",
      excerpt:
        "Met een websitebouwer heb je in een weekend een site. Toch is dat niet altijd de goedkoopste keuze. Wanneer is zelf bouwen prima, en wanneer loont laten maken?",
      sections: [
        {
          heading: "Twee routes naar een website",
          body: `Je kunt een website zelf in elkaar zetten met een websitebouwer: een online dienst waarmee je met een template en een editor zonder code een site maakt. Of je laat een website op maat ontwerpen en bouwen door een webbureau.\n\nBeide routes zijn prima, voor verschillende situaties. Het gaat er vooral om wat je website moet opleveren.`,
        },
        {
          heading: "Wanneer zelf bouwen prima is",
          body: `Een websitebouwer is een goede keuze als:\n- Je net begint en vooral online vindbaar wilt zijn met je contactgegevens\n- Je site weinig hoeft te doen behalve informeren\n- Je zelf tijd en plezier hebt om eraan te werken\n- Je budget nu echt beperkt is\n\nVoor een eerste online visitekaartje is dat vaak genoeg.`,
        },
        {
          heading: "Waar een websitebouwer tegen grenzen aanloopt",
          body: `Zodra je website klanten moet opleveren, merk je de beperkingen:\n- **Snelheid**: sites uit een bouwer laden vaak veel extra code mee, wat ten koste gaat van de laadtijd en je positie in Google\n- **Herkenbaarheid**: templates worden door veel bedrijven gebruikt, waardoor je site lijkt op die van anderen\n- **Vrijheid**: wil je iets wat de bouwer niet ondersteunt, dan houdt het op\n- **Afhankelijkheid**: je site zit vast aan het platform en verhuizen is lastig\n- **Doorlopende kosten**: je betaalt zolang je site online staat\n\nHoe [Core Web Vitals](/blog/core-web-vitals-uitgelegd) je positie in Google beïnvloeden, lees je in een eerder artikel.`,
        },
        {
          heading: "Wanneer laten maken loont",
          body: `Een website laten maken loont als:\n- Je site aanvragen, telefoontjes of offertes moet opleveren\n- Je gevonden wilt worden op zoekwoorden waar concurrenten ook op zitten\n- Je een professionele eerste indruk wilt maken met een eigen ontwerp\n- Je tijd beter besteed is aan je bedrijf dan aan je website\n\nBij ons krijg je daarbij een eigen ontwerp, een Lighthouse-score van 100/100 en toegankelijkheid volgens WCAG AA als standaard. Lees meer bij [website laten maken](/website-laten-maken).`,
        },
        {
          heading: "Websitebouwer of website op maat: de verschillen",
          body: `| | Websitebouwer | Website op maat |\n|---|---|---|\n| Kosten | Maandelijks abonnement, plus je eigen tijd | Eenmalig: basiswebsite vanaf €495, op maat in overleg |\n| Ontwerp | Template, lijkt vaak op andere sites | Eigen ontwerp rond jouw merk |\n| Snelheid | Laadt vaak veel extra code mee | Licht gebouwd, Lighthouse-score 100/100 |\n| Vrijheid | Beperkt tot wat de bouwer ondersteunt | Gebouwd op wat je bedrijf nodig heeft |\n| Eigendom | Vast aan het platform | Alle bestanden worden aan je overgedragen |\n| Jouw tijd | Je bouwt en onderhoudt zelf | Wij bouwen; onderhoud kan vanaf €49 per maand |\n\nBij een websitebouwer betaal je een abonnement, plus je eigen tijd om de site te bouwen en bij te houden. Die tijd wordt vaak vergeten.\n\nEen basiswebsite (één pagina) begint bij ons bij **€495 excl. btw**, eenmalig, met hosting inbegrepen. Een website op maat prijzen we in overleg. Onderhoud is optioneel, vanaf €49 per maand. Alle pakketten staan op de [prijzenpagina](/prijzen).`,
        },
        {
          heading: "Onze conclusie",
          body: `Zoek je alleen een online visitekaartje en heb je er zelf tijd voor, begin dan gerust met een websitebouwer. Moet je website klanten opleveren, dan is een site op maat meestal de betere investering: sneller, beter vindbaar en helemaal van jou.`,
        },
      ],
    },
    en: {
      category: "Advice",
      imageAlt: "Having a website built versus building it yourself",
      title: "Have a website built, or build it yourself with a website builder?",
      metaDescription:
        "Have a website built or build it yourself with a website builder? We list the pros and cons honestly, so you can choose what fits your business.",
      excerpt:
        "With a website builder you have a site in a weekend. Yet that's not always the cheapest choice. When is building it yourself fine, and when does having it built pay off?",
      sections: [
        {
          heading: "Two routes to a website",
          body: `You can put a website together yourself with a website builder: an online service that lets you make a site from a template and an editor without code. Or you have a custom website designed and built by a web agency.\n\nBoth routes are fine, for different situations. It mainly comes down to what your website needs to deliver.`,
        },
        {
          heading: "When building it yourself is fine",
          body: `A website builder is a good choice if:\n- You're just starting out and mainly want to be findable with your contact details\n- Your site doesn't need to do much beyond informing\n- You have the time and enjoy working on it yourself\n- Your budget really is limited right now\n\nFor a first online business card, that's often enough.`,
        },
        {
          heading: "Where a website builder hits its limits",
          body: `As soon as your website needs to bring in customers, you notice the limits:\n- **Speed**: builder sites often load a lot of extra code, which costs load time and your position in Google\n- **Recognisability**: templates are used by many businesses, so your site looks like others\n- **Freedom**: if you want something the builder doesn't support, that's the end of it\n- **Dependence**: your site is tied to the platform and moving is difficult\n- **Ongoing costs**: you pay for as long as your site is online\n\nHow [Core Web Vitals](/blog/core-web-vitals-uitgelegd) affect your position in Google is explained in an earlier article.`,
        },
        {
          heading: "When having it built pays off",
          body: `Having a website built pays off if:\n- Your site needs to bring in enquiries, calls or quote requests\n- You want to rank for keywords your competitors also target\n- You want to make a professional first impression with a design of your own\n- Your time is better spent on your business than on your website\n\nWith us you get a design of your own, a Lighthouse score of 100/100 and WCAG AA accessibility as standard. Read more on [custom website design](/website-laten-maken).`,
        },
        {
          heading: "Website builder or custom website: the differences",
          body: `| | Website builder | Custom website |\n|---|---|---|\n| Cost | Monthly subscription, plus your own time | One-off: basic website from €495, custom by arrangement |\n| Design | Template, often looks like other sites | A design of your own around your brand |\n| Speed | Often loads a lot of extra code | Lightweight, Lighthouse score 100/100 |\n| Freedom | Limited to what the builder supports | Built around what your business needs |\n| Ownership | Tied to the platform | All files are handed over to you |\n| Your time | You build and maintain it yourself | We build it; maintenance from €49 per month |\n\nWith a website builder you pay a subscription, plus your own time to build and maintain the site. That time is often forgotten.\n\nA basic website (one page) starts at **€495 excl. VAT** with us, one-off, with hosting included. A custom website is priced by arrangement. Maintenance is optional, from €49 per month. All packages are on the [pricing page](/prijzen).`,
        },
        {
          heading: "Our conclusion",
          body: `If you're only looking for an online business card and have the time yourself, feel free to start with a website builder. If your website needs to bring in customers, a custom site is usually the better investment: faster, more findable and entirely yours.`,
        },
      ],
    },
  },
  {
    slug: "wat-is-een-klantportaal",
    publishedAt: "2026-11-04",
    updatedAt: "2026-12-11",
    readingTime: 9,
    image: "/logo.png",
    related: ["app-laten-maken-of-webapplicatie", "waarom-levert-mijn-website-geen-aanvragen-op"],
    nl: {
      category: "Webapplicaties",
      imageAlt: "Een klantportaal op een laptop",
      title: "Wat is een klantportaal? Uitleg, voorbeelden en voordelen",
      metaDescription:
        "Een klantportaal (of klantenportaal) is een beveiligde online omgeving voor je klanten. Wat het is, voorbeelden per branche, functies, voordelen en hoe je begint.",
      excerpt:
        "Een klantportaal is een beveiligde online omgeving waar klanten inloggen om zelf hun gegevens, documenten, facturen of de status van een opdracht te bekijken. Hieronder lees je hoe het werkt, wat het oplevert, waar je op let en hoe je begint.",
      sections: [
        {
          heading: "Kort antwoord",
          body: `Een **klantportaal**, ook wel **klantenportaal** of klantportal genoemd, is een afgeschermde plek op internet waar je klanten met een eigen account inloggen. Daar vinden ze alles wat bij hen hoort: offertes, facturen, documenten, afspraken of de voortgang van een opdracht.\n\nIn plaats van te mailen of te bellen, zoekt de klant het zelf op, wanneer het hem uitkomt. Jij beantwoordt minder dezelfde vragen, en je klant hoeft niet te wachten. Technisch is een klantportaal een **webapplicatie**: software die in de browser draait, op een computer, tablet of telefoon.`,
        },
        {
          heading: "Hoe werkt een klantportaal?",
          body: `Een klantportaal heeft altijd dezelfde basis:\n\n- **Inloggen**: elke klant heeft een eigen account, met een wachtwoord en bij voorkeur een extra controle via sms of een app (tweestapsverificatie)\n- **Eigen gegevens**: na het inloggen ziet de klant alleen wat bij zijn eigen bedrijf of dossier hoort, nooit dat van anderen\n- **Rollen**: binnen één klant kunnen meerdere mensen inloggen, bijvoorbeeld een directeur die alles ziet en een medewerker die alleen meldingen doet\n- **Een beheerkant**: jij en je team zetten documenten klaar, werken statussen bij en zien wat klanten hebben ingediend\n\nDe gegevens komen uit je eigen systemen of worden in het portaal zelf bijgehouden. Is er een koppeling met bijvoorbeeld je boekhouding of planning, dan staat een nieuwe factuur of afspraak vanzelf klaar in het portaal.`,
        },
        {
          heading: "Voorbeelden per branche",
          body: `Een klantportaal past bij veel meer bedrijven dan je zou denken. Een paar voorbeelden:\n\n- **Installatie en onderhoud**: klanten zien hun onderhoudscontracten, plannen zelf een afspraak in en downloaden het werkrapport na het bezoek\n- **Accountants en adviesbureaus**: klanten uploaden stukken, zien wat er nog ontbreekt en vinden hun rapportages op één plek\n- **Verhuur en vastgoed**: huurders vinden hun contract en facturen en melden een reparatie met een foto erbij\n- **Groothandel en B2B**: zakelijke klanten bestellen opnieuw, zien hun eigen prijsafspraken en volgen hun levering\n- **Recreatie en vakantieparken**: gasten zien hun boeking, de praktische informatie over hun verblijf en reserveren extra's\n- **Bouw en projecten**: opdrachtgevers volgen de voortgang met foto's, planning en meerwerk\n\nHet patroon is steeds hetzelfde: informatie die nu per mail of telefoon heen en weer gaat, staat op één plek waar de klant hem zelf vindt.`,
        },
        {
          heading: "Veelgebruikte functies",
          body: `Geen portaal hoeft alles te kunnen. Dit zijn de functies die het vaakst gevraagd worden:\n\n| Functie | Wat de klant ermee doet |\n|---|---|\n| Documenten | Offertes, contracten en rapporten bekijken en downloaden |\n| Status en voortgang | Zien hoe ver een opdracht, aanvraag of levering is |\n| Facturen | Openstaande en betaalde facturen inzien, soms direct betalen |\n| Afspraken | Zelf een moment kiezen of een afspraak verzetten |\n| Meldingen en formulieren | Een vraag, storing of wijziging doorgeven, met bijlagen |\n| Berichten | Per dossier communiceren, zodat niets in een mailbox verdwijnt |\n| Bestellen | Producten of diensten opnieuw bestellen tegen de eigen prijsafspraak |\n\nBegin met de twee of drie functies die nu de meeste mails en telefoontjes opleveren. De rest kan later.`,
        },
        {
          heading: "De voordelen van een klantportaal",
          body: `Een goed klantportaal levert aan twee kanten iets op.\n\n**Voor jou en je team:**\n- Minder terugkerende vragen over de status, een factuur of een document\n- Minder handwerk: geen bijlagen meer opzoeken en doormailen\n- Alle informatie per klant op één plek, in plaats van verspreid over mailboxen en spreadsheets\n- Minder fouten, omdat iedereen met dezelfde gegevens werkt\n\n**Voor je klant:**\n- Informatie is altijd beschikbaar, ook 's avonds en in het weekend\n- Geen gezoek in oude mails naar die ene bijlage\n- Meer overzicht en vertrouwen: de klant ziet wat er voor hem gebeurt\n\nDaarnaast maakt een eigen portaal een professionele indruk. Het laat zien dat je je zaken op orde hebt, en dat helpt om klanten te houden.`,
        },
        {
          heading: "Valkuilen om te vermijden",
          body: `Een klantportaal is geen garantie voor succes. Dit gaat het vaakst mis:\n\n- **Te veel in één keer**: een portaal met twintig functies duurt lang om te bouwen, terwijl klanten er maar een paar gebruiken\n- **Inloggen is een drempel**: als klanten hun wachtwoord steeds kwijt zijn, bellen ze alsnog. Maak inloggen eenvoudig, bijvoorbeeld met een inloglink per mail\n- **Oude informatie**: staat de status in het portaal niet goed, dan vertrouwt de klant het niet meer. Koppel het waar het kan aan je bestaande systemen\n- **Niemand weet ervan**: vertel klanten dat het portaal bestaat en verwijs er in je mails naar, anders blijft het leeg\n- **Slecht op mobiel**: veel klanten openen een link uit de mail op hun telefoon. Werkt het daar niet goed, dan haken ze af`,
        },
        {
          heading: "Standaardpakket of maatwerk?",
          body: `Veel CRM- en boekhoudpakketten hebben een ingebouwd klantportaal. Dat kan prima zijn, maar het past niet altijd.\n\n| | Standaardportaal | Klantportaal op maat |\n|---|---|---|\n| Snel beginnen | Ja, direct te gebruiken | Eerst bouwen, wel met een duidelijke planning |\n| Past bij je werkproces | Jij past je aan het pakket aan | Het portaal past zich aan jou aan |\n| Eigen uitstraling | Beperkt, vaak met het logo van het pakket | Volledig in je eigen huisstijl |\n| Koppelingen | Alleen met wat het pakket ondersteunt | Met de systemen die jij gebruikt |\n| Kosten | Licentie per gebruiker per maand | Eenmalige bouw, plus hosting en onderhoud |\n\nWerkt je bedrijf grotendeels zoals het pakket het bedoeld heeft, begin dan met het standaardportaal. Werk je om het pakket heen, of wil je verschillende systemen samenbrengen, dan is een [klantportaal op maat](/klantportaal-laten-maken) vaak de betere keuze.`,
        },
        {
          heading: "Veiligheid en privacy (AVG)",
          body: `In een klantportaal staan persoonsgegevens en vaak vertrouwelijke documenten. Dat vraagt om zorgvuldigheid:\n\n- Elke klant ziet alleen zijn eigen gegevens, en dat wordt bij elke aanvraag op de server gecontroleerd\n- Wachtwoorden worden nooit leesbaar opgeslagen, en tweestapsverificatie is mogelijk\n- Alle verkeer loopt versleuteld via HTTPS\n- Er worden alleen gegevens bewaard die echt nodig zijn, en niet langer dan nodig\n- Er wordt bijgehouden wie wat heeft bekeken of gewijzigd\n\nWerk je met een partij die het portaal voor je host, dan sluit je volgens de AVG een verwerkersovereenkomst met die partij.`,
        },
        {
          heading: "Waar hangen de kosten van af?",
          body: `De prijs van een klantportaal hangt vooral af van vier dingen:\n\n- **Het aantal functies**: een portaal met documenten en status is kleiner dan een portaal met bestellen, betalen en plannen\n- **Koppelingen**: elke koppeling met een ander systeem, zoals je boekhouding of CRM, kost extra werk\n- **Rollen en rechten**: hoe meer verschillende soorten gebruikers, hoe meer er geregeld moet worden\n- **Beheer**: hosting, updates en beveiliging lopen na de oplevering door\n\nDaarom is klein beginnen meestal het slimst: eerst het onderdeel dat direct tijd bespaart, daarna uitbreiden op basis van wat klanten echt gebruiken.`,
        },
        {
          heading: "Zo begin je met een klantportaal",
          body: `1. **Tel de vragen**: houd twee weken bij welke vragen klanten stellen per mail en telefoon. Dat laat zien waar het portaal het meest oplevert\n2. **Kies het eerste onderdeel**: begin met de functie die de meeste van die vragen wegneemt\n3. **Bekijk je systemen**: waar staan de gegevens nu, en moet het portaal daarmee koppelen?\n4. **Laat een paar klanten meekijken**: een paar vaste klanten weten precies wat ze missen\n5. **Lanceer en meet**: kijk na een paar maanden of de vragen afnemen, en breid dan uit\n\nWil je weten wat een portaal voor jouw bedrijf kan doen? Lees wat we bouwen bij [klantportaal laten maken](/klantportaal-laten-maken), of [neem contact op](/contact) voor een vrijblijvend gesprek.`,
        },
        {
          heading: "Veelgestelde vragen",
          body: `**Is er verschil tussen een klantportaal en een klantenportaal?**\n\nNee. Beide woorden worden gebruikt voor hetzelfde: een beveiligde omgeving waar klanten inloggen. Ook klantportal en klantenportal betekenen hetzelfde.\n\n**Wat is het verschil met een website?**\n\nEen website is openbaar en vertelt wie je bent. Een klantportaal is afgeschermd: alleen ingelogde klanten komen erin, en ze zien alleen hun eigen informatie. Vaak staat er op je website een knop naar het portaal.\n\n**Moet een klant een app installeren?**\n\nNee. Een klantportaal werkt in de browser, op elk apparaat. Wil je dat klanten het als app op hun telefoon zetten, dan kan dat ook als web-app. Lees meer in [app laten maken: native app, web-app of PWA?](/blog/app-laten-maken-of-webapplicatie)\n\n**Hoe lang duurt het om een klantportaal te bouwen?**\n\nDat hangt af van de functies en koppelingen. Een eerste versie met een paar kernfuncties is veel sneller klaar dan een compleet portaal, en daarom raden we aan klein te beginnen.`,
        },
      ],
    },
    en: {
      category: "Web applications",
      imageAlt: "A client portal on a laptop",
      title: "What is a client portal? Explanation, examples and benefits",
      metaDescription:
        "A client portal is a secure online environment for your customers. What it is, examples per industry, features, benefits and how to get started.",
      excerpt:
        "A client portal is a secure online environment where customers log in to view their own details, documents, invoices or the status of a job. Below you'll read how it works, what it delivers, what to watch out for and how to get started.",
      sections: [
        {
          heading: "Short answer",
          body: `A **client portal** (also called a customer portal) is a secure place online where your customers log in with their own account. There they find everything that belongs to them: quotes, invoices, documents, appointments or the progress of a job.\n\nInstead of emailing or calling, the customer looks it up themselves, whenever it suits them. You answer the same questions less often, and your customer doesn't have to wait. Technically a client portal is a **web application**: software that runs in the browser, on a computer, tablet or phone.`,
        },
        {
          heading: "How does a client portal work?",
          body: `A client portal always has the same foundation:\n\n- **Login**: every customer has their own account, with a password and preferably an extra check via text message or an app (two-factor authentication)\n- **Own data**: after logging in, a customer only sees what belongs to their own company or file, never anyone else's\n- **Roles**: several people from one customer can log in, for example a director who sees everything and an employee who only submits requests\n- **An admin side**: you and your team prepare documents, update statuses and see what customers have submitted\n\nThe data comes from your own systems or is kept in the portal itself. With an integration, for example with your accounting or planning software, a new invoice or appointment appears in the portal automatically.`,
        },
        {
          heading: "Examples per industry",
          body: `A client portal fits many more businesses than you might think. A few examples:\n\n- **Installation and maintenance**: customers see their service contracts, book an appointment and download the work report after the visit\n- **Accountants and consultancies**: customers upload documents, see what's still missing and find their reports in one place\n- **Rental and real estate**: tenants find their contract and invoices and report a repair with a photo\n- **Wholesale and B2B**: business customers reorder, see their own price agreements and track their delivery\n- **Recreation and holiday parks**: guests see their booking, practical information about their stay and book extras\n- **Construction and projects**: clients follow progress with photos, planning and additional work\n\nThe pattern is always the same: information that now goes back and forth by email or phone is in one place where the customer finds it themselves.`,
        },
        {
          heading: "Common features",
          body: `No portal needs to do everything. These are the features requested most often:\n\n| Feature | What the customer does with it |\n|---|---|\n| Documents | View and download quotes, contracts and reports |\n| Status and progress | See how far along a job, request or delivery is |\n| Invoices | View open and paid invoices, sometimes pay directly |\n| Appointments | Pick a time or reschedule |\n| Requests and forms | Report a question, fault or change, with attachments |\n| Messages | Communicate per file, so nothing gets lost in an inbox |\n| Ordering | Reorder products or services at their own agreed price |\n\nStart with the two or three features that now cause the most emails and calls. The rest can come later.`,
        },
        {
          heading: "The benefits of a client portal",
          body: `A good client portal delivers on two sides.\n\n**For you and your team:**\n- Fewer recurring questions about a status, invoice or document\n- Less manual work: no more looking up and forwarding attachments\n- All information per customer in one place, instead of scattered across inboxes and spreadsheets\n- Fewer mistakes, because everyone works with the same data\n\n**For your customer:**\n- Information is always available, including evenings and weekends\n- No searching through old emails for that one attachment\n- More overview and trust: the customer sees what's being done for them\n\nOn top of that, a portal of your own makes a professional impression. It shows you have things in order, which helps you keep customers.`,
        },
        {
          heading: "Pitfalls to avoid",
          body: `A client portal is no guarantee of success. This is what goes wrong most often:\n\n- **Too much at once**: a portal with twenty features takes long to build, while customers only use a few\n- **Logging in is a hurdle**: if customers keep losing their password, they call anyway. Make logging in easy, for example with a login link by email\n- **Outdated information**: if the status in the portal is wrong, customers stop trusting it. Connect it to your existing systems where possible\n- **Nobody knows about it**: tell customers the portal exists and link to it in your emails, or it stays empty\n- **Poor on mobile**: many customers open a link from an email on their phone. If it doesn't work well there, they give up`,
        },
        {
          heading: "Off-the-shelf or custom?",
          body: `Many CRM and accounting packages include a client portal. That can be fine, but it doesn't always fit.\n\n| | Off-the-shelf portal | Custom client portal |\n|---|---|---|\n| Quick start | Yes, ready to use | Built first, with a clear schedule |\n| Fits your process | You adapt to the package | The portal adapts to you |\n| Own branding | Limited, often with the package's logo | Fully in your own style |\n| Integrations | Only what the package supports | With the systems you use |\n| Costs | Licence per user per month | One-off build, plus hosting and maintenance |\n\nIf your business largely works the way the package intends, start with the built-in portal. If you work around the package, or want to bring several systems together, a [custom client portal](/klantportaal-laten-maken) is often the better choice.`,
        },
        {
          heading: "Security and privacy (GDPR)",
          body: `A client portal holds personal data and often confidential documents. That calls for care:\n\n- Every customer only sees their own data, and the server checks that on every request\n- Passwords are never stored in readable form, and two-factor authentication is available\n- All traffic is encrypted via HTTPS\n- Only data that's really needed is stored, and no longer than necessary\n- There is a record of who viewed or changed what\n\nIf a third party hosts the portal for you, the GDPR requires a data processing agreement with that party.`,
        },
        {
          heading: "What determines the cost?",
          body: `The price of a client portal mainly depends on four things:\n\n- **The number of features**: a portal with documents and status is smaller than one with ordering, payments and scheduling\n- **Integrations**: every link with another system, such as your accounting or CRM, adds work\n- **Roles and permissions**: the more kinds of users, the more needs to be arranged\n- **Management**: hosting, updates and security continue after delivery\n\nThat's why starting small is usually smartest: first the part that saves time right away, then expand based on what customers actually use.`,
        },
        {
          heading: "How to get started with a client portal",
          body: `1. **Count the questions**: track for two weeks which questions customers ask by email and phone. That shows where a portal delivers most\n2. **Pick the first part**: start with the feature that removes most of those questions\n3. **Look at your systems**: where is the data now, and should the portal connect to it?\n4. **Involve a few customers**: a few regular customers know exactly what they're missing\n5. **Launch and measure**: check after a few months whether questions drop, then expand\n\nWant to know what a portal could do for your business? Read what we build on [client portal development](/klantportaal-laten-maken), or [get in touch](/contact) for a no-obligation call.`,
        },
        {
          heading: "Frequently asked questions",
          body: `**What's the difference between a client portal and a website?**\n\nA website is public and tells people who you are. A client portal is closed off: only logged-in customers get in, and they only see their own information. Often your website has a button to the portal.\n\n**Does a customer need to install an app?**\n\nNo. A client portal works in the browser, on any device. If you want customers to add it to their phone as an app, that's possible as a web app too. Read more in [Building an app: native app, web app or PWA?](/blog/app-laten-maken-of-webapplicatie)\n\n**How long does it take to build a client portal?**\n\nThat depends on the features and integrations. A first version with a few core features is ready much sooner than a complete portal, which is why we recommend starting small.`,
        },
      ],
    },
  },
  {
    slug: "core-web-vitals-uitgelegd",
    publishedAt: "2026-06-10",
    readingTime: 6,
    image: "/blog/core-web-vitals.webp",
    nl: {
      category: "Prestaties",
      imageAlt: "Dashboard met prestatiecijfers op een scherm",
      title: "Core Web Vitals uitgelegd: wat Google écht meet",
      metaDescription:
        "LCP, INP en CLS klinken als jargon, maar ze bepalen of Google je site hoog of laag zet. Wij leggen uit wat ze betekenen en hoe je ze verbetert.",
      excerpt:
        "Google beoordeelt websites niet alleen op content, maar ook op hoe ze aanvoelen. Drie meetwaarden bepalen of jouw site snel genoeg is om hoog te scoren.",
      sections: [
        {
          heading: "Wat zijn Core Web Vitals?",
          body: `Core Web Vitals zijn drie meetwaarden die Google gebruikt om de gebruikerservaring van een website te beoordelen. Ze zijn onderdeel van het zogeheten Page Experience-signaal, dat meeweegt in het bepalen van je positie in de zoekresultaten.\n\nDe drie waarden zijn LCP, INP en CLS. Elk meet een ander aspect van hoe een pagina aanvoelt voor de bezoeker: hoe snel de pagina zichtbaar wordt, hoe snel hij reageert op interactie, en hoe stabiel de layout is tijdens het laden.`,
        },
        {
          heading: "LCP: Largest Contentful Paint",
          body: `LCP meet hoe lang het duurt voordat het grootste zichtbare element op de pagina volledig geladen is. Dat is vaak een grote afbeelding, een video of een grote koptekst.\n\nGoogle hanteert de volgende normen:\n- Goed: onder 2,5 seconden\n- Verbetering nodig: 2,5 tot 4 seconden\n- Slecht: meer dan 4 seconden\n\nEen trage LCP betekent dat bezoekers lang naar een lege of half-geladen pagina staren. Dat verhoogt de kans dat ze afhaken voordat ze iets hebben gezien. Wij houden de LCP laag met slimme preloads, geoptimaliseerde afbeeldingen en een lichtgewicht opbouw.`,
        },
        {
          heading: "INP: Interaction to Next Paint",
          body: `INP verving in 2024 de oudere FID-meting en is preciezer. Het meet hoe snel de browser reageert nadat een gebruiker iets doet, zoals klikken op een knop of een formulierveld aanraken.\n\nEen goede INP ligt onder de 200 milliseconden. Als jouw site traag reageert op klikken, voelt dat onprofessioneel, ook al laadt de pagina zelf snel. Het is vergelijkbaar met een winkelmedewerker die drie seconden wacht voordat hij antwoord geeft.\n\nEen hoge INP ontstaat vaak door te veel JavaScript dat het hoofdthread blokkeert. Wij bouwen met React en Static Site Generation (SSG), waardoor de interactieve code zo klein en snel mogelijk is.`,
        },
        {
          heading: "CLS: Cumulative Layout Shift",
          body: `CLS meet hoeveel de pagina-inhoud verschuift terwijl de pagina laadt. Ken je dat irritante moment waarop je op een knop wil klikken, maar de pagina plotseling verschuift en je op iets anders klikt? Dat is een hoge CLS.\n\nEen score onder 0,1 is goed. Boven 0,25 is slecht.\n\nCLS ontstaat door afbeeldingen zonder vaste afmetingen, advertenties die laat inladen, of lettertypen die een andere ruimte innemen dan het fallback-lettertype. Wij reserveren altijd ruimte voor afbeeldingen en lettertypen voordat ze laden, waardoor er niets verschuift.`,
        },
        {
          heading: "Waarom zijn Core Web Vitals belangrijk voor jouw bedrijf?",
          body: `Google gebruikt Core Web Vitals als ranking-signaal. Een site die slecht scoort, kan achterblijven bij concurrenten die beter scoren, ook als de inhoud vergelijkbaar is.\n\nDaarnaast merk je het in je conversie. Volgens een analyse van Google Chrome haken bezoekers **24% minder vaak** af voordat de pagina geladen is op sites die aan de Core Web Vitals voldoen ([Chromium Blog, 2020](https://blog.chromium.org/2020/05/the-science-behind-web-vitals.html)). En volgens Akamai kan op mobiel al **100 milliseconden** extra laadtijd tot **7% conversie** kosten ([Akamai, 2017](https://www.akamai.com/newsroom/press-release/akamai-releases-spring-2017-state-of-online-retail-performance-report)).\n\nKort gezegd: een snelle site verdient zichzelf terug.`,
        },
        {
          heading: "Hoe meet je jouw Core Web Vitals?",
          body: `Het makkelijkste startpunt is Google PageSpeed Insights. Voer je URL in en je krijgt direct een score voor zowel mobiel als desktop, met uitleg over wat er verbeterd kan worden.\n\nVoor een dieper beeld kun je de Search Console gebruiken. Onder het tabblad "Gebruikerservaring" zie je de werkelijke scores van echte bezoekers op jouw site, opgesplitst per pagina.\n\nAls je wil weten hoe jouw huidige site scoort en wat er beter kan, neem dan contact op. We kijken het gratis voor je door.`,
        },
      ],
    },
    en: {
      category: "Performance",
      imageAlt: "Performance metrics dashboard on a screen",
      title: "Core Web Vitals explained: what Google really measures",
      metaDescription:
        "LCP, INP and CLS sound like jargon, but they directly determine whether Google ranks your site high or low. We explain what they mean and how to improve them.",
      excerpt:
        "Google judges websites not just on content, but on how they feel to use. Three metrics determine whether your site is fast enough to rank well.",
      sections: [
        {
          heading: "What are Core Web Vitals?",
          body: `Core Web Vitals are three metrics Google uses to assess the user experience of a website. They are part of the so-called Page Experience signal, which factors into where your site appears in search results.\n\nThe three metrics are LCP, INP and CLS. Each one measures a different aspect of how a page feels for the visitor: how quickly the page becomes visible, how quickly it responds to interaction, and how stable the layout is while loading.`,
        },
        {
          heading: "LCP: Largest Contentful Paint",
          body: `LCP measures how long it takes for the largest visible element on the page to fully load. That is usually a large image, a video or a big heading.\n\nGoogle's benchmarks are:\n- Good: under 2.5 seconds\n- Needs improvement: 2.5 to 4 seconds\n- Poor: more than 4 seconds\n\nA slow LCP means visitors stare at an empty or half-loaded page for too long, which increases the chance they leave before seeing anything. We keep LCP low with smart preloads, optimised images and a lightweight build.`,
        },
        {
          heading: "INP: Interaction to Next Paint",
          body: `INP replaced the older FID measurement in 2024 and is more precise. It measures how quickly the browser responds after a user does something, such as clicking a button or tapping a form field.\n\nA good INP is under 200 milliseconds. If your site is slow to respond to clicks, it feels unprofessional, even if the page itself loads quickly. Think of a shop assistant who waits three seconds before answering a question.\n\nA high INP is often caused by too much JavaScript blocking the main thread. We build with React and Static Site Generation (SSG), keeping the interactive code as small and fast as possible.`,
        },
        {
          heading: "CLS: Cumulative Layout Shift",
          body: `CLS measures how much the page content shifts while the page is loading. You know that frustrating moment when you are about to click a button, but the page jumps and you click something else instead? That is a high CLS.\n\nA score below 0.1 is good. Above 0.25 is poor.\n\nCLS is caused by images without fixed dimensions, ads that load late, or fonts that take up different space than the fallback font. We always reserve space for images and fonts before they load, so nothing shifts.`,
        },
        {
          heading: "Why do Core Web Vitals matter for your business?",
          body: `Google uses Core Web Vitals as a ranking signal. A site that scores poorly can fall behind competitors who score better, even when the content is comparable.\n\nYou also notice it in your conversion. According to an analysis by Google Chrome, visitors are **24% less likely** to leave before the page has loaded on sites that meet the Core Web Vitals ([Chromium Blog, 2020](https://blog.chromium.org/2020/05/the-science-behind-web-vitals.html)). And according to Akamai, on mobile just **100 milliseconds** of extra load time can cost up to **7% in conversions** ([Akamai, 2017](https://www.akamai.com/newsroom/press-release/akamai-releases-spring-2017-state-of-online-retail-performance-report)).\n\nIn short: a fast site pays for itself.`,
        },
        {
          heading: "How do you measure your Core Web Vitals?",
          body: `The easiest starting point is Google PageSpeed Insights. Enter your URL and you instantly get a score for both mobile and desktop, with an explanation of what can be improved.\n\nFor a deeper view, you can use Search Console. Under the "Experience" tab you can see real scores from actual visitors to your site, broken down per page.\n\nIf you want to know how your current site scores and what could be better, get in touch. We will review it for free.`,
        },
      ],
    },
  },
  {
    slug: "wcag-toegankelijkheid-website",
    publishedAt: "2026-05-28",
    updatedAt: "2026-12-11",
    readingTime: 10,
    image: "/blog/wcag-toegankelijkheid.webp",
    related: ["core-web-vitals-uitgelegd", "wat-is-een-lighthouse-score"],
    nl: {
      category: "Toegankelijkheid",
      imageAlt: "Persoon die een website gebruikt op een laptop",
      title: "WCAG uitgelegd: wat is WCAG 2.2 AA en geldt het voor jou?",
      metaDescription:
        "Wat is WCAG, waar staat het voor en wat vraagt niveau AA? Uitleg over WCAG 2.2, de Europese toegankelijkheidswet (EAA) en een checklist voor je website.",
      excerpt:
        "WCAG is de internationale standaard voor toegankelijke websites. Hier lees je waar het voor staat, wat de niveaus A, AA en AAA betekenen, wat er nieuw is in WCAG 2.2, of het voor jouw bedrijf verplicht is en hoe je je eigen site controleert.",
      sections: [
        {
          heading: "Kort antwoord",
          body: `**WCAG** staat voor **Web Content Accessibility Guidelines**: internationale richtlijnen die beschrijven hoe je een website bruikbaar maakt voor iedereen, ook voor mensen met een visuele, auditieve, motorische of cognitieve beperking.\n\nDe huidige versie is **WCAG 2.2**, gepubliceerd in oktober 2023. De richtlijnen kennen drie niveaus: A, AA en AAA. **Niveau AA** is de norm waar wetgeving naar verwijst, en het niveau waar de meeste websites op mikken.\n\nVoor overheidswebsites is WCAG verplicht. Sinds 28 juni 2025 geldt via de Europese toegankelijkheidswet (European Accessibility Act) ook voor veel bedrijven een toegankelijkheidsplicht, bijvoorbeeld voor webshops. Voor een gewone bedrijfswebsite is het meestal geen wettelijke plicht, maar wel verstandig.`,
        },
        {
          heading: "Waar staat WCAG voor en wie maakt het?",
          body: `WCAG wordt opgesteld door het **W3C**, de organisatie die ook de standaarden voor HTML en CSS beheert. Binnen het W3C werkt het Web Accessibility Initiative (WAI) aan toegankelijkheid.\n\nDe richtlijnen zijn in de loop der jaren uitgebreid:\n\n| Versie | Jaar | Wat er veranderde |\n|---|---|---|\n| WCAG 2.0 | 2008 | De basis: de vier principes en de niveaus A, AA en AAA |\n| WCAG 2.1 | 2018 | Extra eisen voor mobiel, slechtzienden en mensen met een cognitieve beperking |\n| WCAG 2.2 | 2023 | Extra eisen voor focus, klikdoelen, formulieren en inloggen |\n\nElke nieuwe versie bouwt voort op de vorige. Voldoet je site aan WCAG 2.2 AA, dan voldoet hij ook aan 2.1 AA en 2.0 AA. Aan WCAG 3.0 wordt gewerkt, maar dat is nog geen officiële standaard.`,
        },
        {
          heading: "De niveaus A, AA en AAA",
          body: `WCAG bestaat uit ruim tachtig succescriteria: concrete, toetsbare eisen. Elk criterium hoort bij een niveau.\n\n| Niveau | Wat het betekent | Voorbeeld |\n|---|---|---|\n| A | Het minimum. Zonder deze punten is een site voor sommige mensen onbruikbaar | Afbeeldingen hebben een tekstalternatief |\n| AA | De gangbare norm, waar wetgeving naar verwijst | Tekst heeft een contrast van minstens 4,5:1 |\n| AAA | Het hoogste niveau, niet haalbaar voor elke soort inhoud | Tekst heeft een contrast van minstens 7:1 |\n\nWie WCAG AA haalt, voldoet aan alle criteria van niveau A en AA. Niveau AAA wordt meestal niet als doel voor een hele site gesteld, wel voor onderdelen.`,
        },
        {
          heading: "De vier principes van WCAG",
          body: `Alle criteria zijn ingedeeld onder vier principes:\n\n- **Waarneembaar**: informatie moet te zien of te horen zijn, ook voor wie dat niet met elk zintuig kan. Denk aan alt-teksten bij afbeeldingen, ondertiteling bij video's en voldoende contrast\n- **Bedienbaar**: alles moet werken met alleen een toetsenbord, zonder te krappe tijdslimieten en zonder flitsende inhoud\n- **Begrijpelijk**: tekst is leesbaar, de site gedraagt zich voorspelbaar en foutmeldingen helpen de bezoeker verder\n- **Robuust**: de site werkt met hulpmiddelen zoals schermlezers, omdat de code zich aan de standaarden houdt`,
        },
        {
          heading: "Wat is er nieuw in WCAG 2.2?",
          body: `WCAG 2.2 voegt negen criteria toe. Zes daarvan vallen onder niveau A of AA, en die zijn voor de meeste websites het belangrijkst:\n\n- **Focus niet verborgen** (AA): het element waar je met het toetsenbord op staat, mag niet helemaal achter bijvoorbeeld een vaste balk of cookiemelding verdwijnen\n- **Sleepbewegingen** (AA): alles wat je kunt slepen, moet ook met een gewone klik of tik kunnen\n- **Minimale doelgrootte** (AA): knoppen en links zijn minstens 24 bij 24 pixels, of hebben genoeg ruimte eromheen\n- **Consistente hulp** (A): staat er hulp op de site, zoals een telefoonnummer of chat, dan staat die op elke pagina op dezelfde plek\n- **Geen dubbele invoer** (A): gegevens die een bezoeker al heeft ingevuld, hoeft hij in hetzelfde proces niet opnieuw te typen\n- **Toegankelijk inloggen** (AA): inloggen mag niet afhangen van een puzzel of het onthouden en overtypen van codes, tenzij er een alternatief is, zoals plakken of een wachtwoordmanager\n\nHet oude criterium over correcte HTML-opbouw (4.1.1 Parsing) is in WCAG 2.2 vervallen, omdat moderne browsers dat zelf goed afhandelen.`,
        },
        {
          heading: "Is WCAG verplicht voor jouw website?",
          body: `Dat hangt af van wie je bent en wat je online doet.\n\n**Overheid en publieke instellingen**\n\nVoor websites en apps van de overheid geldt in Nederland het Besluit digitale toegankelijkheid overheid. Zij moeten voldoen aan de Europese norm EN 301 549, die verwijst naar WCAG AA, en een toegankelijkheidsverklaring publiceren.\n\n**Bedrijven: de European Accessibility Act**\n\nSinds **28 juni 2025** geldt de Europese toegankelijkheidsrichtlijn (EU-richtlijn 2019/882) voor een aantal producten en diensten die bedrijven aan consumenten leveren. Voor websites gaat het onder meer om:\n\n- Webshops en andere vormen van online verkoop aan consumenten\n- Bankdiensten voor consumenten\n- E-books en de software om ze te lezen\n- Diensten rond personenvervoer, zoals online tickets kopen\n\nMicro-ondernemingen die diensten leveren, met minder dan 10 medewerkers en een jaaromzet of balanstotaal van maximaal 2 miljoen euro, zijn van deze plicht uitgezonderd.\n\n**Een gewone bedrijfswebsite**\n\nIs je site vooral een visitekaartje, zonder online verkoop aan consumenten, dan ben je meestal niet wettelijk verplicht om aan WCAG te voldoen. Het blijft wel slim: je sluit geen klanten uit, en een toegankelijke site is ook beter vindbaar.\n\nDit is een algemene uitleg en geen juridisch advies. Twijfel je of de wet voor jouw situatie geldt, kijk dan op [digitoegankelijk.nl](https://www.digitoegankelijk.nl) of vraag een jurist.`,
        },
        {
          heading: "Wie heeft er baat bij?",
          body: `Toegankelijkheid gaat over een grotere groep dan je misschien denkt. In Nederland leven ruim twee miljoen mensen met een beperking, en de groep die er dagelijks baat bij heeft is nog groter:\n\n- Blinde en slechtziende bezoekers die een schermlezer of vergroting gebruiken\n- Mensen die geen muis kunnen gebruiken en met het toetsenbord navigeren\n- Ouderen die kleine letters of weinig contrast slecht lezen\n- Mensen met een tijdelijke beperking, zoals een gebroken arm\n- Iedereen die in fel zonlicht op een telefoon kijkt, of een video zonder geluid bekijkt in de trein\n\nKan iemand je site niet gebruiken, dan gaat hij naar een concurrent. Een toegankelijke site is daarom simpelweg een betere site, voor iedereen.`,
        },
        {
          heading: "Leesbaarheid: schrijf in begrijpelijke taal",
          body: `Toegankelijk is meer dan techniek. Ook de tekst moet te begrijpen zijn. WCAG vraagt op het hoogste niveau (AAA) dat tekst begrijpelijk is zonder hoger onderwijs, of dat er een eenvoudiger versie is.\n\nIn Nederland wordt vaak **taalniveau B1** aangeraden: korte zinnen, gewone woorden en één boodschap per alinea. Een paar vuistregels:\n\n- Schrijf korte zinnen, liefst onder de vijftien woorden\n- Gebruik woorden die je ook in een gesprek zou gebruiken, en leg vaktermen uit\n- Zet de belangrijkste informatie bovenaan\n- Gebruik tussenkoppen en opsommingen, zodat de tekst goed te scannen is`,
        },
        {
          heading: "Toegankelijkheid en SEO",
          body: `Google leest een pagina op een manier die lijkt op een schermlezer: als tekst, via de kopjes, de linkteksten en de alt-teksten van afbeeldingen. Wat je doet voor toegankelijkheid, helpt dus vaak ook je vindbaarheid:\n\n- Een logische kopstructuur (H1, H2, H3) laat Google zien waar de pagina over gaat\n- Beschrijvende linkteksten vertellen waar een link naartoe gaat\n- Alt-teksten maken afbeeldingen vindbaar in Google Afbeeldingen\n- Een stabiele, snelle pagina scoort beter op de [Core Web Vitals](/blog/core-web-vitals-uitgelegd)\n\nToegankelijkheid is geen directe rankingfactor, maar een toegankelijke site is technisch schoner en prettiger in gebruik. Dat zie je terug in hoe bezoekers en Google je site waarderen.`,
        },
        {
          heading: "WCAG AA-checklist voor je website",
          body: `Met deze punten dek je een groot deel van WCAG 2.2 AA af:\n\n- Alle afbeeldingen met inhoud hebben een alt-tekst die zegt wat erop staat\n- Gewone tekst heeft een contrast van minstens 4,5:1, grote tekst en iconen minstens 3:1\n- Alles werkt met alleen het toetsenbord, in een logische volgorde\n- Je ziet altijd waar de toetsenbordfocus staat, en die verdwijnt niet achter een vaste balk\n- Knoppen en links zijn minstens 24 bij 24 pixels\n- Elk formulierveld heeft een zichtbaar label, en foutmeldingen zeggen wat er mis is en hoe je het oplost\n- De pagina werkt op 200% zoom, en op een smal scherm hoef je niet horizontaal te scrollen\n- Informatie hangt niet alleen af van kleur, zoals een rode rand bij een fout zonder tekst erbij\n- Video's hebben ondertiteling, en niets speelt automatisch af met geluid\n- De taal van de pagina staat in de code, zodat een schermlezer de juiste uitspraak gebruikt\n- Koppen staan in een logische volgorde, met één H1 per pagina`,
        },
        {
          heading: "Zo test je je eigen website",
          body: `Een complete toets doe je niet in vijf minuten, maar met deze stappen kom je een heel eind:\n\n1. **Automatische scan**: draai Lighthouse in Chrome of de gratis WAVE-tool. Die vinden ontbrekende alt-teksten, te weinig contrast en lege links. Lees ook [wat een Lighthouse-score is](/blog/wat-is-een-lighthouse-score)\n2. **Toetsenbordtest**: leg je muis weg en loop met Tab, Shift+Tab en Enter door je site. Kun je overal bij, en zie je steeds waar je bent?\n3. **Zoomtest**: zoom in tot 200% en kijk of alles leesbaar blijft en niets over elkaar valt\n4. **Schermlezer**: zet VoiceOver (Mac en iPhone) of de gratis NVDA (Windows) aan en probeer een formulier in te vullen\n5. **Formulieren**: vul een formulier bewust fout in en kijk of de foutmelding duidelijk is\n\nAutomatische tools vinden maar een deel van de problemen. De handmatige stappen zijn minstens zo belangrijk.`,
        },
        {
          heading: "Hoe wij hiermee omgaan",
          body: `Elke [website op maat](/website-laten-maken) die we bouwen, voldoet aan WCAG AA. Dat controleren we tijdens de bouw met automatische tests en met de hand, met toetsenbord en schermlezer. Hetzelfde geldt voor de [webapplicaties](/webapplicatie-laten-maken) en klantportalen die we maken.\n\nWil je weten hoe toegankelijk je huidige site is? [Neem contact op](/contact), dan kijken we vrijblijvend mee.`,
        },
      ],
    },
    en: {
      category: "Accessibility",
      imageAlt: "Person using a website on a laptop",
      title: "WCAG explained: what is WCAG 2.2 AA and does it apply to you?",
      metaDescription:
        "What is WCAG, what does it stand for and what does level AA require? An explanation of WCAG 2.2, the European Accessibility Act and a checklist for your website.",
      excerpt:
        "WCAG is the international standard for accessible websites. Read what it stands for, what levels A, AA and AAA mean, what's new in WCAG 2.2, whether it's mandatory for your business and how to check your own site.",
      sections: [
        {
          heading: "Short answer",
          body: `**WCAG** stands for **Web Content Accessibility Guidelines**: international guidelines that describe how to make a website usable for everyone, including people with a visual, auditory, motor or cognitive disability.\n\nThe current version is **WCAG 2.2**, published in October 2023. The guidelines have three levels: A, AA and AAA. **Level AA** is the standard that legislation refers to, and the level most websites aim for.\n\nFor government websites WCAG is mandatory. Since 28 June 2025, the European Accessibility Act also requires many businesses to be accessible, for example webshops. For an ordinary business website it's usually not a legal requirement, but it is a smart choice.`,
        },
        {
          heading: "What does WCAG stand for and who makes it?",
          body: `WCAG is written by the **W3C**, the organisation that also maintains the standards for HTML and CSS. Within the W3C, the Web Accessibility Initiative (WAI) works on accessibility.\n\nThe guidelines have been extended over the years:\n\n| Version | Year | What changed |\n|---|---|---|\n| WCAG 2.0 | 2008 | The foundation: the four principles and levels A, AA and AAA |\n| WCAG 2.1 | 2018 | Extra requirements for mobile, low vision and cognitive disabilities |\n| WCAG 2.2 | 2023 | Extra requirements for focus, target size, forms and logging in |\n\nEach new version builds on the previous one. If your site meets WCAG 2.2 AA, it also meets 2.1 AA and 2.0 AA. WCAG 3.0 is being worked on, but isn't an official standard yet.`,
        },
        {
          heading: "Levels A, AA and AAA",
          body: `WCAG consists of more than eighty success criteria: concrete, testable requirements. Each criterion belongs to a level.\n\n| Level | What it means | Example |\n|---|---|---|\n| A | The minimum. Without these, a site is unusable for some people | Images have a text alternative |\n| AA | The common standard that legislation refers to | Text has a contrast of at least 4.5:1 |\n| AAA | The highest level, not achievable for every kind of content | Text has a contrast of at least 7:1 |\n\nMeeting WCAG AA means meeting all criteria of levels A and AA. Level AAA is usually not a goal for an entire site, but it can be for parts of it.`,
        },
        {
          heading: "The four principles of WCAG",
          body: `All criteria are grouped under four principles:\n\n- **Perceivable**: information must be visible or audible, also for people who can't use every sense. Think of alt text on images, captions on videos and sufficient contrast\n- **Operable**: everything must work with just a keyboard, without overly tight time limits and without flashing content\n- **Understandable**: text is readable, the site behaves predictably and error messages help the visitor move on\n- **Robust**: the site works with assistive technology such as screen readers, because the code follows the standards`,
        },
        {
          heading: "What's new in WCAG 2.2?",
          body: `WCAG 2.2 adds nine criteria. Six of them are level A or AA, and those matter most for most websites:\n\n- **Focus not obscured** (AA): the element you're on with the keyboard must not disappear entirely behind, for example, a sticky bar or cookie banner\n- **Dragging movements** (AA): anything you can drag must also work with a simple click or tap\n- **Target size minimum** (AA): buttons and links are at least 24 by 24 pixels, or have enough space around them\n- **Consistent help** (A): if the site offers help, such as a phone number or chat, it's in the same place on every page\n- **Redundant entry** (A): information a visitor already entered doesn't need to be typed again in the same process\n- **Accessible authentication** (AA): logging in must not depend on a puzzle or on remembering and retyping codes, unless there's an alternative such as pasting or a password manager\n\nThe old criterion on correct HTML structure (4.1.1 Parsing) was removed in WCAG 2.2, because modern browsers handle that well themselves.`,
        },
        {
          heading: "Is WCAG mandatory for your website?",
          body: `That depends on who you are and what you do online.\n\n**Government and public bodies**\n\nIn the Netherlands, government websites and apps must meet the European standard EN 301 549, which refers to WCAG AA, and publish an accessibility statement.\n\n**Businesses: the European Accessibility Act**\n\nSince **28 June 2025**, the European Accessibility Act (EU Directive 2019/882) applies to a number of products and services that businesses provide to consumers. For websites this includes:\n\n- Webshops and other online sales to consumers\n- Consumer banking services\n- E-books and the software to read them\n- Passenger transport services, such as buying tickets online\n\nMicro-enterprises providing services, with fewer than 10 employees and an annual turnover or balance sheet total of no more than 2 million euros, are exempt.\n\n**An ordinary business website**\n\nIf your site is mainly a business card, without online sales to consumers, you're usually not legally required to meet WCAG. It's still smart: you don't exclude customers, and an accessible site is also easier to find.\n\nThis is a general explanation, not legal advice. If you're unsure whether the law applies to you, check [digitoegankelijk.nl](https://www.digitoegankelijk.nl) or ask a lawyer.`,
        },
        {
          heading: "Who benefits?",
          body: `Accessibility concerns a larger group than you might think. Over two million people in the Netherlands live with a disability, and the group that benefits every day is even larger:\n\n- Blind and partially sighted visitors using a screen reader or magnification\n- People who can't use a mouse and navigate with the keyboard\n- Older people who struggle with small text or low contrast\n- People with a temporary impairment, such as a broken arm\n- Anyone looking at a phone in bright sunlight, or watching a video without sound on the train\n\nIf someone can't use your site, they go to a competitor. An accessible site is simply a better site, for everyone.`,
        },
        {
          heading: "Readability: write in plain language",
          body: `Accessibility is more than technology. The text must be understandable too. At its highest level (AAA), WCAG asks that text can be understood without higher education, or that a simpler version is available.\n\nIn the Netherlands, **language level B1** is often recommended: short sentences, everyday words and one message per paragraph. A few rules of thumb:\n\n- Write short sentences, preferably under fifteen words\n- Use words you'd use in conversation, and explain jargon\n- Put the most important information first\n- Use subheadings and lists, so the text is easy to scan`,
        },
        {
          heading: "Accessibility and SEO",
          body: `Google reads a page in a way that resembles a screen reader: as text, through the headings, link texts and image alt texts. What you do for accessibility often helps your findability too:\n\n- A logical heading structure (H1, H2, H3) shows Google what the page is about\n- Descriptive link texts say where a link goes\n- Alt texts make images findable in Google Images\n- A stable, fast page scores better on the [Core Web Vitals](/blog/core-web-vitals-uitgelegd)\n\nAccessibility isn't a direct ranking factor, but an accessible site is technically cleaner and more pleasant to use. That shows in how visitors and Google value your site.`,
        },
        {
          heading: "WCAG AA checklist for your website",
          body: `These points cover a large part of WCAG 2.2 AA:\n\n- All meaningful images have alt text that says what they show\n- Normal text has a contrast of at least 4.5:1, large text and icons at least 3:1\n- Everything works with just the keyboard, in a logical order\n- You can always see where the keyboard focus is, and it doesn't disappear behind a sticky bar\n- Buttons and links are at least 24 by 24 pixels\n- Every form field has a visible label, and error messages say what's wrong and how to fix it\n- The page works at 200% zoom, and on a narrow screen you don't need to scroll horizontally\n- Information doesn't depend on colour alone, such as a red border on an error without text\n- Videos have captions, and nothing plays automatically with sound\n- The page language is set in the code, so a screen reader uses the right pronunciation\n- Headings are in a logical order, with one H1 per page`,
        },
        {
          heading: "How to test your own website",
          body: `A full audit takes more than five minutes, but these steps get you a long way:\n\n1. **Automatic scan**: run Lighthouse in Chrome or the free WAVE tool. They find missing alt texts, low contrast and empty links. Also read [what a Lighthouse score is](/blog/wat-is-een-lighthouse-score)\n2. **Keyboard test**: put your mouse away and move through your site with Tab, Shift+Tab and Enter. Can you reach everything, and do you always see where you are?\n3. **Zoom test**: zoom to 200% and check that everything stays readable and nothing overlaps\n4. **Screen reader**: turn on VoiceOver (Mac and iPhone) or the free NVDA (Windows) and try to fill in a form\n5. **Forms**: fill in a form wrongly on purpose and check whether the error message is clear\n\nAutomatic tools only find part of the problems. The manual steps matter at least as much.`,
        },
        {
          heading: "How we handle this",
          body: `Every [custom website](/website-laten-maken) we build meets WCAG AA. We check this during the build with automated tests and by hand, with keyboard and screen reader. The same goes for the [web applications](/webapplicatie-laten-maken) and client portals we build.\n\nWant to know how accessible your current site is? [Get in touch](/contact) and we'll take a look, without obligation.`,
        },
      ],
    },
  },
  {
    slug: "ssg-vs-ssr-razendsnel-website",
    publishedAt: "2026-05-14",
    readingTime: 5,
    image: "/blog/ssg-vs-ssr.webp",
    nl: {
      category: "Techniek",
      imageAlt: "Code op een scherm met snelheidsindicatoren",
      title: "SSG vs SSR: hoe wij websites razendsnel maken",
      metaDescription:
        "SSG en SSR zijn twee technieken om websites te bouwen. Wij leggen uit wat het verschil is en waarom wij voor SSG kiezen.",
      excerpt:
        "De techniek achter een website bepaalt hoe snel hij laadt. SSG en SSR zijn twee fundamenteel verschillende aanpakken, met grote gevolgen voor snelheid en SEO.",
      sections: [
        {
          heading: "Hoe laadt een website eigenlijk?",
          body: `Wanneer je een URL intypt, stuurt jouw browser een verzoek naar een server. Die server stuurt een HTML-bestand terug, dat de browser vervolgens toont. Wat er op de server gebeurt voordat dat HTML-bestand teruggestuurd wordt, is het verschil tussen SSG en SSR.`,
        },
        {
          heading: "Wat is Server-Side Rendering (SSR)?",
          body: `Bij SSR bouwt de server de HTML-pagina op het moment dat een bezoeker hem opvraagt. De server haalt data op, combineert die met templates, en stuurt een kant-en-klare HTML-pagina naar de browser.\n\nHet voordeel: de inhoud kan altijd actueel zijn. Als een webshop nieuwe producten toevoegt, ziet de bezoeker direct de laatste stand.\n\nHet nadeel: elke paginaopvraag kost rekentijd op de server. Bij veel bezoekers tegelijk kan dat leiden tot vertraging. Bovendien moet je een server draaien die actief is.`,
        },
        {
          heading: "Wat is Static Site Generation (SSG)?",
          body: `Bij SSG worden alle pagina's van tevoren gebouwd, bij het deployen van de website. De HTML-bestanden liggen klaar op een CDN (Content Delivery Network) en worden direct naar de bezoeker gestuurd, zonder serververwerking.\n\nHet resultaat: pagina's laden razendsnel, want er is geen server die werk moet doen. Ze worden geserveerd vanuit een datacenter dichtbij de bezoeker.\n\nWij bouwen onze websites met React en Vite, gecombineerd met SSG. De pagina's worden statisch gegenereerd bij elke deploy en geserveerd via een wereldwijd CDN. Dat is waarom onze sites Lighthouse-scores van 100/100 halen.`,
        },
        {
          heading: "Wanneer kies je voor welke aanpak?",
          body: `**Kies SSG als:**\n- De inhoud van je site weinig verandert (bedrijfswebsite, portfolio, landingspagina)\n- Snelheid en SEO topprioriteit zijn\n- Je geen realtime data nodig hebt\n\n**Kies SSR als:**\n- De inhoud per gebruiker verschilt (ingelogde accounts, persoonlijke dashboards)\n- Je een grote webshop hebt met veel dynamische productpagina's\n- De data elk moment kan veranderen\n\nVoor de meeste bedrijfswebsites, portfoliosites en marketingpagina's is SSG de betere keuze. Sneller, goedkoper om te hosten, en beter voor SEO.`,
        },
        {
          heading: "Wat betekent dit voor jouw website?",
          body: `Als je een bedrijfswebsite of landingspagina wil laten bouwen, is SSG vrijwel altijd de juiste techniek. Je hoeft geen dure serverinfrastructuur te onderhouden, en de site laadt sneller dan bij SSR.\n\nBij BlueStar Development bouwen we standaard met SSG voor marketingwebsites en bedrijfssites. Voor web-applicaties die dynamische data vereisen, schakelen we over naar een hybride aanpak of SSR waar nodig.\n\nWil je weten welke aanpak voor jouw project het beste is? Neem contact op voor een vrijblijvend gesprek.`,
        },
      ],
    },
    en: {
      category: "Technology",
      imageAlt: "Code on a screen with speed indicators",
      title: "SSG vs SSR: how we make websites blazing fast",
      metaDescription:
        "Static Site Generation (SSG) and Server-Side Rendering (SSR) are two techniques for building websites. We explain the difference and why we choose SSG.",
      excerpt:
        "The technology behind a website determines how fast it loads. SSG and SSR are two fundamentally different approaches, with major consequences for speed and SEO.",
      sections: [
        {
          heading: "How does a website actually load?",
          body: `When you type a URL, your browser sends a request to a server. That server sends back an HTML file, which the browser then displays. What happens on the server before that HTML file is returned is the difference between SSG and SSR.`,
        },
        {
          heading: "What is Server-Side Rendering (SSR)?",
          body: `With SSR, the server builds the HTML page at the moment a visitor requests it. The server fetches data, combines it with templates, and sends a ready-made HTML page to the browser.\n\nThe advantage: the content can always be up to date. When a webshop adds new products, visitors see the latest state immediately.\n\nThe downside: every page request costs processing time on the server. With many simultaneous visitors this can cause delays. You also need to keep a server running at all times.`,
        },
        {
          heading: "What is Static Site Generation (SSG)?",
          body: `With SSG, all pages are built in advance, at the time the website is deployed. The HTML files sit ready on a CDN (Content Delivery Network) and are sent directly to the visitor, without any server processing.\n\nThe result: pages load blazing fast because no server has to do any work. They are served from a data centre close to the visitor.\n\nWe build our websites with React and Vite, combined with SSG. Pages are statically generated at every deploy and served via a global CDN. That is why our sites achieve Lighthouse scores of 100/100.`,
        },
        {
          heading: "When do you choose which approach?",
          body: `**Choose SSG when:**\n- Your site's content changes infrequently (business website, portfolio, landing page)\n- Speed and SEO are top priorities\n- You do not need real-time data\n\n**Choose SSR when:**\n- Content differs per user (logged-in accounts, personal dashboards)\n- You run a large webshop with many dynamic product pages\n- Data can change at any moment\n\nFor most business websites, portfolio sites and marketing pages, SSG is the better choice. Faster, cheaper to host, and better for SEO.`,
        },
        {
          heading: "What does this mean for your website?",
          body: `If you want a business website or landing page built, SSG is almost always the right technique. You do not need to maintain expensive server infrastructure, and the site loads faster than with SSR.\n\nAt BlueStar Development we build with SSG as standard for marketing websites and business sites. For web applications that require dynamic data, we switch to a hybrid approach or SSR where needed.\n\nWant to know which approach suits your project best? Get in touch for a no-obligation conversation.`,
        },
      ],
    },
  },
  {
    slug: "wat-is-een-lighthouse-score",
    publishedAt: "2026-04-30",
    readingTime: 4,
    image: "/blog/lighthouse-score.webp",
    nl: {
      category: "Prestaties",
      imageAlt: "Google Lighthouse rapport op een laptop scherm",
      title: "Wat is een Lighthouse-score en waarom maakt het uit?",
      metaDescription:
        "Google Lighthouse is het standaard gereedschap om de kwaliteit van een website te meten. Wij leggen uit wat de score betekent en hoe je hem verbetert.",
      excerpt:
        "Een Lighthouse-score van 100/100 klinkt indrukwekkend, maar wat meet het precies en waarom zou jij er als ondernemer om geven?",
      sections: [
        {
          heading: "Wat is Google Lighthouse?",
          body: `Google Lighthouse is een open-source tool van Google die de kwaliteit van webpagina's analyseert. Je vindt hem ingebouwd in de Chrome browser (via Developer Tools) en online via pagespeed.web.dev.\n\nLighthouse geeft scores op vier categorieën: Performance, Accessibility, Best Practices en SEO. Elke categorie scoort van 0 tot 100. Een score van 90 of hoger geldt als goed.`,
        },
        {
          heading: "Wat meet elke categorie?",
          body: `**Performance** meet hoe snel de pagina laadt en reageert. Dit zijn de Core Web Vitals plus aanvullende snelheidsmetrics. Een lage performance-score betekent dat bezoekers lang moeten wachten.\n\n**Accessibility** meet hoe goed de site werkt voor mensen met een beperking. Denk aan voldoende kleurcontrast, toetsenbordnavigatie en alt-teksten.\n\n**Best Practices** controleert technische kwaliteitsindicatoren: HTTPS, veilige links, moderne APIs, geen browserfouten in de console.\n\n**SEO** kijkt naar de basisfactoren die Google nodig heeft: meta-beschrijvingen, leesbare tekst, correcte robots.txt, en links met goede ankerteksten.`,
        },
        {
          heading: "Hoe halen wij 100/100?",
          body: `Een perfecte Lighthouse-score is geen toeval. Het vereist bewuste technische keuzes bij elke stap van de bouw:\n\n- Afbeeldingen worden geconverteerd naar WebP-formaat en voorzien van de juiste dimensies\n- JavaScript wordt opgesplitst zodat alleen de code die nodig is voor de huidige pagina geladen wordt\n- Lettertypen worden lokaal gehost met font-display: swap\n- Alle afbeeldingen krijgen beschrijvende alt-teksten\n- De site wordt gebouwd als statische HTML (SSG), wat de laadtijd drastisch verlaagt\n- Caching-headers zijn ingesteld zodat terugkerende bezoekers niets opnieuw hoeven te laden\n\nHet resultaat: een Lighthouse-score van 100/100 op alle vier de categorieën.`,
        },
        {
          heading: "Waarom zou jij als ondernemer om Lighthouse geven?",
          body: `Ten eerste: Google weegt de snelheid van je site mee in de zoekresultaten, via de Core Web Vitals die bij echte bezoekers worden gemeten. De Performance-score van Lighthouse is een goede voorspeller daarvan.\n\nTen tweede: een trage site kost klanten. Volgens onderzoek van Google haakt **53% van de mobiele bezoekers** af als een pagina langer dan 3 seconden laadt ([Think with Google](https://www.thinkwithgoogle.com/consumer-insights/consumer-trends/mobile-site-load-time-statistics/)). Elke seconde die je wint, houdt dus bezoekers vast.\n\nTen derde: een hoge Accessibility-score betekent dat jouw site werkt voor meer mensen. Meer mensen die jouw site kunnen gebruiken, betekent meer potentiële klanten.`,
        },
        {
          heading: "Test jouw eigen site",
          body: `Ga naar pagespeed.web.dev, voer je URL in en kijk wat er uitkomt. Let vooral op de mobiele score, want Google indexeert tegenwoordig primair de mobiele versie van je site.\n\nZit je onder de 90? Dan is er waarschijnlijk winst te behalen. Neem contact met ons op. We kijken gratis wat de grootste verbeterpunten zijn.`,
        },
      ],
    },
    en: {
      category: "Performance",
      imageAlt: "Google Lighthouse report on a laptop screen",
      title: "What is a Lighthouse score and why does it matter?",
      metaDescription:
        "Google Lighthouse is the standard tool for measuring website quality. We explain what the score means and how you can improve it.",
      excerpt:
        "A Lighthouse score of 100/100 sounds impressive, but what exactly does it measure and why should you as a business owner care?",
      sections: [
        {
          heading: "What is Google Lighthouse?",
          body: `Google Lighthouse is an open-source tool from Google that analyses the quality of web pages. You can find it built into Chrome (via Developer Tools) and online at pagespeed.web.dev.\n\nLighthouse gives scores across four categories: Performance, Accessibility, Best Practices and SEO. Each category scores from 0 to 100. A score of 90 or above is considered good.`,
        },
        {
          heading: "What does each category measure?",
          body: `**Performance** measures how quickly the page loads and responds. This covers the Core Web Vitals plus additional speed metrics. A low performance score means visitors have to wait too long.\n\n**Accessibility** measures how well the site works for people with a disability. Think sufficient colour contrast, keyboard navigation and alt text.\n\n**Best Practices** checks technical quality indicators: HTTPS, safe links, modern APIs, no browser errors in the console.\n\n**SEO** looks at the basic factors Google needs: meta descriptions, readable text, a correct robots.txt, and links with good anchor text.`,
        },
        {
          heading: "How do we achieve 100/100?",
          body: `A perfect Lighthouse score is not an accident. It requires deliberate technical choices at every step of the build:\n\n- Images are converted to WebP format and given the correct dimensions\n- JavaScript is split so only the code needed for the current page is loaded\n- Fonts are hosted locally with font-display: swap\n- All images receive descriptive alt text\n- The site is built as static HTML (SSG), which dramatically reduces load time\n- Caching headers are set so returning visitors do not have to reload anything\n\nThe result: a Lighthouse score of 100/100 across all four categories.`,
        },
        {
          heading: "Why should you as a business owner care about Lighthouse?",
          body: `First: Google takes your site's speed into account in search results, through the Core Web Vitals measured with real visitors. Lighthouse's Performance score is a good predictor of those.\n\nSecond: a slow site costs you customers. According to Google research, **53% of mobile visitors** leave if a page takes longer than 3 seconds to load ([Think with Google](https://www.thinkwithgoogle.com/consumer-insights/consumer-trends/mobile-site-load-time-statistics/)). Every second you gain keeps visitors on your site.\n\nThird: a high Accessibility score means your site works for more people. More people who can use your site means more potential customers.`,
        },
        {
          heading: "Test your own site",
          body: `Go to pagespeed.web.dev, enter your URL and see what comes back. Pay particular attention to the mobile score, because Google now primarily indexes the mobile version of your site.\n\nScoring below 90? There is probably room for improvement. Get in touch with us. We will take a free look at what the biggest wins are.`,
        },
      ],
    },
  },
  {
    slug: "waarom-wij-react-gebruiken",
    publishedAt: "2026-04-15",
    readingTime: 5,
    image: "/blog/waarom-react.webp",
    nl: {
      category: "Techniek",
      imageAlt: "Code editor met React code op een scherm",
      title: "Waarom wij React gebruiken voor onze websites",
      metaDescription:
        "React is het meest gebruikte JavaScript-framework voor moderne websites. Wij leggen uit waarom wij voor React kiezen en wat dat voor jou als klant betekent.",
      excerpt:
        "Er zijn tientallen manieren om een website te bouwen. Wij kiezen bewust voor React, niet omdat het populair is, maar omdat het de beste resultaten geeft voor onze klanten.",
      sections: [
        {
          heading: "Wat is React?",
          body: `React is een JavaScript-bibliotheek, oorspronkelijk ontwikkeld door Facebook (nu Meta), voor het bouwen van gebruikersinterfaces. Het is niet een volledig framework maar een gerichte tool die zich richt op het renderen van de interface.\n\nReact wordt gebruikt door bedrijven als Airbnb, Netflix, Atlassian en duizenden andere grote en kleine organisaties wereldwijd. Het is inmiddels de meest gebruikte UI-bibliotheek voor het web.`,
        },
        {
          heading: "Component-gebaseerd denken",
          body: `Het kernidee van React is het component. Een component is een herbruikbaar bouwblok van de interface. Denk aan een knop, een navigatiebalk, een contactformulier.\n\nWanneer we een website bouwen in React, denken we in componenten. De navigatiebalk is één component. De FAQ-sectie is één component. Elk blok is op zichzelf staand, testbaar en herbruikbaar.\n\nHet voordeel voor jou als klant: aanpassingen zijn precies en voorspelbaar. Als we de navigatiebalk aanpassen, verandert die overal tegelijk. Er is geen risico dat we ergens iets missen.`,
        },
        {
          heading: "React in combinatie met SSG",
          body: `React op zichzelf levert een applicatie die client-side rendert: de browser bouwt de pagina op uit JavaScript. Dat is snel voor interacties, maar slecht voor SEO. Google ziet namelijk een lege pagina als de HTML niet vooraf gegenereerd is.\n\nWij combineren React daarom met Static Site Generation (SSG). Bij het bouwen van de site wordt React gebruikt om alle pagina's als statische HTML te genereren. Die HTML wordt direct naar de bezoeker gestuurd, zonder te wachten op JavaScript.\n\nHet resultaat: razendsnel voor bezoekers, perfect leesbaar voor Google, en toch alle voordelen van moderne React-interactiviteit zodra de pagina geladen is.`,
        },
        {
          heading: "Onderhoud en toekomstbestendigheid",
          body: `Een website is geen eenmalig product. Na de lancering komen er updates, nieuwe functies, aanpassingen aan de content. React maakt dat eenvoudig.\n\nOmdat de code gestructureerd is in componenten, is het voor elke React-ontwikkelaar snel te begrijpen. Je bent niet afhankelijk van één persoon die de enige is die de code begrijpt. De codebase is overdraagbaar.\n\nBovendien is React actief onderhouden. Er zijn geen zorgen over een framework dat over twee jaar verouderd is en niet meer ondersteund wordt.`,
        },
        {
          heading: "Waarom niet WordPress of Webflow?",
          body: `WordPress is het meest gebruikte CMS ter wereld, maar dat is tegelijk het probleem. Het is ontworpen voor content-beheer, niet voor performance. Een standaard WordPress-site haalt zelden een Lighthouse-score boven de 70 zonder extensieve optimalisatie.\n\nWebflow is beter dan WordPress op het gebied van performance, maar beperkt in maatwerk. Zodra je iets wil wat buiten het Webflow-systeem valt, loop je tegen muren aan.\n\nMet React bouwen we precies wat jij nodig hebt, niets meer en niets minder. Geen onnodige plugins, geen overhead, geen beperkingen.`,
        },
      ],
    },
    en: {
      category: "Technology",
      imageAlt: "Code editor with React code on a screen",
      title: "Why we use React for our websites",
      metaDescription:
        "React is the most widely used JavaScript library for modern websites. We explain why we choose React and what that means for you as a client.",
      excerpt:
        "There are dozens of ways to build a website. We deliberately choose React, not because it is popular, but because it delivers the best results for our clients.",
      sections: [
        {
          heading: "What is React?",
          body: `React is a JavaScript library, originally developed by Facebook (now Meta), for building user interfaces. It is not a full framework but a focused tool aimed specifically at rendering the interface.\n\nReact is used by companies like Airbnb, Netflix, Atlassian and thousands of other large and small organisations worldwide. It is now the most widely used UI library for the web.`,
        },
        {
          heading: "Component-based thinking",
          body: `The core idea of React is the component. A component is a reusable building block of the interface. Think of a button, a navigation bar, a contact form.\n\nWhen we build a website in React, we think in components. The navigation bar is one component. The FAQ section is one component. Every block is self-contained, testable and reusable.\n\nThe benefit for you as a client: changes are precise and predictable. If we update the navigation bar, it changes everywhere at once. There is no risk of missing something somewhere.`,
        },
        {
          heading: "React combined with SSG",
          body: `React on its own delivers an application that renders client-side: the browser builds the page from JavaScript. That is fast for interactions, but bad for SEO. Google sees an empty page when the HTML is not generated in advance.\n\nWe therefore combine React with Static Site Generation (SSG). When building the site, React is used to generate all pages as static HTML. That HTML is sent directly to the visitor, without waiting for JavaScript.\n\nThe result: blazing fast for visitors, perfectly readable for Google, and still all the benefits of modern React interactivity once the page has loaded.`,
        },
        {
          heading: "Maintenance and future-proofing",
          body: `A website is not a one-time product. After launch come updates, new features, content changes. React makes all of that straightforward.\n\nBecause the code is structured in components, any React developer can understand it quickly. You are not dependent on one person who is the only one who understands the code. The codebase is transferable.\n\nReact is also actively maintained. There is no concern about a framework becoming outdated in two years and losing support.`,
        },
        {
          heading: "Why not WordPress or Webflow?",
          body: `WordPress is the most widely used CMS in the world, but that is precisely the problem. It was designed for content management, not for performance. A standard WordPress site rarely achieves a Lighthouse score above 70 without extensive optimisation.\n\nWebflow is better than WordPress on performance, but limited in customisation. The moment you want something outside the Webflow system, you hit walls.\n\nWith React we build exactly what you need, nothing more and nothing less. No unnecessary plugins, no overhead, no limitations.`,
        },
      ],
    },
  },
];

// Helper: geeft gelokaliseerde posts terug
/** Titel voor de browser en Google: met merknaam als die binnen ~60 tekens past, anders alleen de titel. */
export const postMetaTitle = (title) => (`${title} | BlueStar`.length <= 60 ? `${title} | BlueStar` : title);

// `updatedAt` is de laatste inhoudelijke herziening (dateModified, sitemap);
// zonder herziening is dat de publicatiedatum. `related` zijn slugs van
// verwante artikelen voor "Meer artikelen".
function localize(p, lang) {
  return {
    slug: p.slug,
    publishedAt: p.publishedAt,
    updatedAt: p.updatedAt ?? p.publishedAt,
    readingTime: p.readingTime,
    image: p.image,
    related: p.related ?? [],
    ...(p[lang] ?? p.nl),
  };
}

export function getLocalizedPosts(lang = "nl") {
  return postData.map((p) => localize(p, lang));
}

export function getLocalizedPostBySlug(slug, lang = "nl") {
  const p = postData.find((p) => p.slug === slug);
  return p ? localize(p, lang) : null;
}

/** Verwante artikelen: eerst de opgegeven `related`, aangevuld met de nieuwste. */
export function getRelatedPosts(post, lang = "nl", n = 2) {
  const all = getLocalizedPosts(lang).filter((p) => p.slug !== post.slug);
  const picked = post.related.map((s) => all.find((p) => p.slug === s)).filter(Boolean);
  const rest = all.filter((p) => !post.related.includes(p.slug));
  return [...picked, ...rest].slice(0, n);
}

export function getLatestLocalizedPosts(n = 3, lang = "nl") {
  return getLocalizedPosts(lang).slice(0, n);
}

// Backward-compat exports (SSG prerender gebruikt deze)
export const posts = getLocalizedPosts("nl");
export function getPostBySlug(slug) { return getLocalizedPostBySlug(slug, "nl"); }
export function getLatestPosts(n = 3) { return getLatestLocalizedPosts(n, "nl"); }
