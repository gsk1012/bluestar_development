// Blog posts — hardcoded, NL+EN. Voeg nieuwe posts toe aan het begin van de array.
// Elke post heeft een `nl` en `en` blok met title, category, excerpt, sections etc.

const postData = [
  {
    slug: "wat-kost-een-website-per-jaar",
    publishedAt: "2026-12-11",
    readingTime: 7,
    image: "/logo.png",
    related: ["website-laten-maken-of-zelf-bouwen", "website-laten-maken-zzp"],
    nl: {
      category: "Advies",
      imageAlt: "Een overzicht van de kosten van een website",
      title: "Wat kost een website per jaar? Alle vaste kosten op een rij",
      metaDescription:
        "Wat kost een website per jaar of per maand? Domein, hosting, SSL, onderhoud en licenties op een rij, met indicaties per soort website en bespaartips.",
      excerpt:
        "Na de bouw is een website niet gratis. Je betaalt elk jaar voor je domeinnaam, hosting en onderhoud, en soms voor licenties. Hier lees je welke kosten er zijn, wat gangbaar is en waar je op let.",
      sections: [
        {
          heading: "Kort antwoord",
          body: `Een eenvoudige bedrijfswebsite kost na de bouw meestal **tussen de €100 en €300 per jaar** voor domeinnaam en hosting. Laat je de site ook onderhouden, dan komt daar vaak **€300 tot €1.200 per jaar** bij. Een webshop of een site met veel koppelingen en licenties kost meer.\n\nDe bouw zelf betaal je één keer. Wat die kost, lees je op onze pagina over [wat een website laten maken kost](/prijzen). Hieronder gaat het om de kosten die elk jaar terugkomen.`,
        },
        {
          heading: "De vaste kosten van een website",
          body: `| Kostenpost | Wat het is | Indicatie |\n|---|---|---|\n| Domeinnaam | Je adres op internet, zoals jouwbedrijf.nl | €5 tot €20 per jaar |\n| Hosting | De server waar je website op staat | €5 tot €30 per maand |\n| SSL-certificaat | Het slotje in de browser, voor een beveiligde verbinding | Vaak gratis bij de hosting |\n| Zakelijke e-mail | Een adres als info@jouwbedrijf.nl | €2 tot €7 per gebruiker per maand |\n| Onderhoud | Updates, beveiliging, back-ups en hulp | €25 tot €150 per maand |\n| Licenties | Betaalde plugins, thema's of software | €0 tot enkele honderden euro's per jaar |\n\nDit zijn ruwe indicaties van gangbare tarieven in Nederland, exclusief btw. De echte bedragen verschillen per aanbieder en per website.`,
        },
        {
          heading: "Domeinnaam",
          body: `Een .nl-domein kost meestal een paar euro tot een tientje per jaar. Andere extensies, zoals .com of .io, zijn vaak duurder. Let op de prijs na het eerste jaar: sommige aanbieders geven korting op het eerste jaar en verhogen de prijs daarna.\n\nZorg dat de domeinnaam op naam van jouw bedrijf staat, niet op naam van je webbouwer. Dan blijf je de eigenaar, ook als je later overstapt.`,
        },
        {
          heading: "Hosting",
          body: `Hosting is de plek waar je website draait. Er zijn grofweg drie soorten:\n\n- **Gedeelde hosting**: je site staat met veel andere sites op één server. Goedkoop, maar soms traag als het druk is\n- **Beheerde hosting**: de aanbieder zorgt voor updates, back-ups en snelheid. Duurder, maar je hebt er weinig omkijken naar\n- **Statische hosting via een CDN**: geschikt voor snelle, vooraf opgebouwde websites. De site wordt verspreid over servers wereldwijd en laadt daardoor meestal snel\n\nGoedkope hosting kan duur uitvallen als je site traag wordt. Bezoekers kunnen dan afhaken, en dat kan terug te zien zijn in de [Core Web Vitals](/blog/core-web-vitals-uitgelegd).`,
        },
        {
          heading: "Onderhoud",
          body: `Onderhoud is de post die het vaakst wordt vergeten. Toch is hij nodig: software, plugins en servers krijgen updates, vaak om beveiligingslekken te dichten. Een site die jaren niet is bijgewerkt, kan een makkelijk doelwit zijn.\n\nGoed onderhoud bevat meestal:\n\n- Software- en beveiligingsupdates\n- Controle van de back-ups\n- Een check of formulieren en koppelingen nog werken\n- Hulp bij technische vragen\n\nHoeveel onderhoud nodig is, hangt af van hoe je site gebouwd is. Een WordPress-site met veel plugins vraagt meer dan een eenvoudige, statische site. Bij ons begint [onderhoud en support](/website-onderhoud) bij €49 per maand.`,
        },
        {
          heading: "Indicatie per soort website",
          body: `| Soort website | Kosten per jaar, na de bouw |\n|---|---|\n| Websitebouwer (abonnement) | Ongeveer €100 tot €400, alles in één abonnement |\n| Eenvoudige bedrijfswebsite zonder onderhoud | Ongeveer €100 tot €300 |\n| Bedrijfswebsite met onderhoud | Ongeveer €400 tot €1.500 |\n| Webshop of site met koppelingen | Vaak €1.000 of meer |\n\nBij een websitebouwer betaal je een vast bedrag per maand, maar je blijft betalen zolang de site bestaat, en je kunt hem meestal niet meenemen. Lees meer in [website laten maken of zelf bouwen](/blog/website-laten-maken-of-zelf-bouwen).`,
        },
        {
          heading: "Zo bespaar je zonder risico",
          body: `- **Vraag naar alle jaarlijkse kosten** voordat je een website laat bouwen, niet alleen naar de bouwprijs\n- **Let op het tweede jaar**: welkomstkortingen op domein en hosting vervallen vaak\n- **Vermijd onnodige plugins en licenties**: elke plugin kost onderhoud, en soms geld\n- **Kies een lichte, snelle site**: die heeft vaak minder onderhoud nodig en lagere hostingkosten\n- **Houd het eigendom bij jezelf**: domeinnaam en bestanden op jouw naam, zodat je vrij bent om over te stappen\n\nWil je weten wat een website voor jouw bedrijf kost, inclusief de jaarlijkse kosten? Bekijk onze [prijzen](/prijzen) of [neem contact op](/contact).`,
        },
        {
          heading: "Veelgestelde vragen",
          body: `**Wat kost een website per maand?**\n\nVoor een eenvoudige bedrijfswebsite zonder onderhoud ben je meestal €10 tot €30 per maand kwijt aan domein en hosting. Met onderhoud is het vaak €35 tot €150 per maand.\n\n**Moet ik elk jaar opnieuw betalen voor mijn website?**\n\nDe bouw betaal je één keer. Domeinnaam en hosting betaal je zolang de website online is. Onderhoud is meestal optioneel, maar wel verstandig.\n\n**Wat gebeurt er als ik niet meer betaal voor hosting?**\n\nDan gaat je website offline. Bij sommige aanbieders kan je dan ook je bestanden kwijtraken. Zorg daarom dat je altijd een kopie van je website hebt.`,
        },
      ],
    },
    en: {
      category: "Advice",
      imageAlt: "An overview of the costs of a website",
      title: "What does a website cost per year? All recurring costs listed",
      metaDescription:
        "What does a website cost per year or month? Domain, hosting, SSL, maintenance and licences listed, with indications per type of website and tips to save.",
      excerpt:
        "After it's built, a website isn't free. Every year you pay for your domain name, hosting and maintenance, and sometimes for licences. Here's what the costs are, what's common and what to watch out for.",
      sections: [
        {
          heading: "Short answer",
          body: `After the build, a simple business website usually costs **between €100 and €300 per year** for domain name and hosting. If you also have the site maintained, that often adds **€300 to €1,200 per year**. A webshop or a site with many integrations and licences costs more.\n\nYou pay for the build itself once. What that costs is on our page about [what a website costs](/prijzen). Below is about the costs that come back every year.`,
        },
        {
          heading: "The recurring costs of a website",
          body: `| Cost item | What it is | Indication |\n|---|---|---|\n| Domain name | Your address on the internet, such as yourcompany.nl | €5 to €20 per year |\n| Hosting | The server your website runs on | €5 to €30 per month |\n| SSL certificate | The padlock in the browser, for a secure connection | Often free with hosting |\n| Business email | An address like info@yourcompany.nl | €2 to €7 per user per month |\n| Maintenance | Updates, security, backups and support | €25 to €150 per month |\n| Licences | Paid plugins, themes or software | €0 to a few hundred euros per year |\n\nThese are rough indications of common rates in the Netherlands, excluding VAT. Real amounts differ per provider and per website.`,
        },
        {
          heading: "Domain name",
          body: `A .nl domain usually costs a few euros to about ten euros per year. Other extensions, such as .com or .io, are often more expensive. Watch the price after the first year: some providers discount the first year and raise the price afterwards.\n\nMake sure the domain name is registered to your business, not to your web developer. Then you stay the owner, even if you switch later.`,
        },
        {
          heading: "Hosting",
          body: `Hosting is where your website runs. There are roughly three kinds:\n\n- **Shared hosting**: your site sits on one server with many other sites. Cheap, but sometimes slow when it's busy\n- **Managed hosting**: the provider handles updates, backups and speed. More expensive, but little to worry about\n- **Static hosting via a CDN**: suited to fast, pre-built websites. The site is spread across servers worldwide and usually loads quickly\n\nCheap hosting can turn out expensive if your site gets slow. Visitors may leave, and it can show up in the [Core Web Vitals](/blog/core-web-vitals-uitgelegd).`,
        },
        {
          heading: "Maintenance",
          body: `Maintenance is the cost most often forgotten. Yet it's needed: software, plugins and servers get updates, often to close security holes. A site that hasn't been updated for years can be an easy target.\n\nGood maintenance usually includes:\n\n- Software and security updates\n- Checking the backups\n- Checking that forms and integrations still work\n- Help with technical questions\n\nHow much maintenance is needed depends on how your site is built. A WordPress site with many plugins needs more than a simple, static site. With us, [maintenance and support](/website-onderhoud) starts at €49 per month.`,
        },
        {
          heading: "Indication per type of website",
          body: `| Type of website | Cost per year, after the build |\n|---|---|\n| Website builder (subscription) | Roughly €100 to €400, all in one subscription |\n| Simple business website without maintenance | Roughly €100 to €300 |\n| Business website with maintenance | Roughly €400 to €1,500 |\n| Webshop or site with integrations | Often €1,000 or more |\n\nWith a website builder you pay a fixed monthly amount, but you keep paying as long as the site exists, and you usually can't take it with you. Read more in [have a website built or build it yourself](/blog/website-laten-maken-of-zelf-bouwen).`,
        },
        {
          heading: "How to save without risk",
          body: `- **Ask about all yearly costs** before having a website built, not just the build price\n- **Watch the second year**: introductory discounts on domain and hosting often expire\n- **Avoid unnecessary plugins and licences**: every plugin costs maintenance, and sometimes money\n- **Choose a light, fast site**: it often needs less maintenance and cheaper hosting\n- **Keep ownership yourself**: domain name and files in your name, so you're free to switch\n\nWant to know what a website costs for your business, including the yearly costs? See our [pricing](/prijzen) or [get in touch](/contact).`,
        },
        {
          heading: "Frequently asked questions",
          body: `**What does a website cost per month?**\n\nFor a simple business website without maintenance you usually spend €10 to €30 per month on domain and hosting. With maintenance it's often €35 to €150 per month.\n\n**Do I have to pay for my website again every year?**\n\nYou pay for the build once. Domain name and hosting you pay for as long as the website is online. Maintenance is usually optional, but wise.\n\n**What happens if I stop paying for hosting?**\n\nThen your website goes offline. With some providers you may also lose your files. So make sure you always have a copy of your website.`,
        },
      ],
    },
  },
  {
    slug: "website-vindbaar-maken-in-google",
    publishedAt: "2026-12-11",
    readingTime: 9,
    image: "/logo.png",
    related: ["waarom-levert-mijn-website-geen-aanvragen-op", "core-web-vitals-uitgelegd"],
    nl: {
      category: "Vindbaarheid",
      imageAlt: "Zoekresultaten in Google op een laptop",
      title: "Website vindbaar maken in Google: een stappenplan",
      metaDescription:
        "Maak je website beter vindbaar in Google: Search Console, Bedrijfsprofiel, titels, snelheid en content. Tien stappen die je grotendeels gratis zelf doet.",
      excerpt:
        "Een website die niemand vindt, levert niets op. Met deze tien stappen maak je je site beter vindbaar in Google. De meeste kun je zelf en gratis doen, zonder technische kennis.",
      sections: [
        {
          heading: "Kort antwoord",
          body: `Google laat de pagina's zien die het best antwoord geven op wat iemand zoekt, en die technisch goed in elkaar zitten. Je website wordt beter vindbaar als drie dingen kloppen:\n\n- **Google kan je site vinden en lezen**: de techniek is in orde\n- **Je pagina's sluiten aan op wat mensen zoeken**: per dienst een eigen pagina, met de woorden die klanten gebruiken\n- **Andere sites en klanten vertrouwen je**: reviews, vermeldingen en links\n\nHieronder staan tien stappen, van snel en gratis tot iets meer werk.`,
        },
        {
          heading: "1. Meld je site aan bij Google Search Console",
          body: `Google Search Console is een gratis tool van Google. Je ziet er bij welke zoekopdrachten je site verschijnt, op welke positie, en of Google problemen vindt.\n\nMeld je site aan, dien je sitemap in (meestal jouwsite.nl/sitemap.xml) en kijk onder **Pagina's** of al je belangrijke pagina's geïndexeerd zijn. Staat een pagina er niet in, dan kan hij ook niet gevonden worden.`,
        },
        {
          heading: "2. Maak een Google Bedrijfsprofiel aan",
          body: `Zoekt iemand een dienst in de buurt, dan toont Google vaak eerst een kaart met bedrijven. Daar kom je meestal alleen in met een gratis **Google Bedrijfsprofiel**.\n\nVul het volledig in: juiste categorie, openingstijden, werkgebied, foto's van je werk en een link naar je website. Vraag tevreden klanten om een review. Voor lokale bedrijven is dit vaak de snelste winst. Werk je vooral in Amsterdam? Lees dan over [website laten maken in Amsterdam](/website-laten-maken-amsterdam).`,
        },
        {
          heading: "3. Geef elke dienst een eigen pagina",
          body: `Een veelgemaakte fout: alle diensten op één pagina. Google kan dan niet goed zien waar je voor gevonden wilt worden.\n\nMaak voor elke belangrijke dienst een eigen pagina, gericht op één zoekvraag. Een schilder maakt bijvoorbeeld aparte pagina's voor binnenschilderwerk, buitenschilderwerk en houtrot herstellen. Elke pagina legt uit wat je doet, voor wie, wat het ongeveer kost en hoe iemand contact opneemt.`,
        },
        {
          heading: "4. Gebruik de woorden van je klanten",
          body: `Je klant zoekt niet op jouw vakjargon, maar op zijn eigen woorden. Typ je dienst eens in Google en kijk naar de suggesties onder de zoekbalk en de vragen bij "Mensen vragen ook". Dat zijn de woorden die mensen echt gebruiken.\n\nVerwerk die woorden op een natuurlijke manier in je pagina. Stop er niet tien keer hetzelfde woord in: Google begrijpt synoniemen, en bezoekers haken af op onleesbare tekst.`,
        },
        {
          heading: "5. Schrijf een goede titel en omschrijving",
          body: `De paginatitel en de omschrijving zijn wat mensen in Google zien. Ze bepalen of iemand klikt.\n\n- **Titel**: zet het belangrijkste zoekwoord vooraan, en houd hem onder de 60 tekens. Bijvoorbeeld "Buitenschilderwerk in Utrecht, vaste prijs vooraf"\n- **Omschrijving**: vertel in ongeveer 150 tekens wat de bezoeker vindt en waarom hij moet klikken\n- **Eén H1 per pagina**: de grote kop bovenaan, die zegt waar de pagina over gaat\n\nElke pagina krijgt een eigen titel en omschrijving. Dubbele titels maken het Google moeilijk om te kiezen.`,
        },
        {
          heading: "6. Zorg dat je site snel is, ook op mobiel",
          body: `Een groot deel van de zoekopdrachten gebeurt op een telefoon. Een trage site kan bezoekers kosten, en Google weegt de gebruikservaring mee via de [Core Web Vitals](/blog/core-web-vitals-uitgelegd).\n\nTest je site gratis met PageSpeed Insights. De grootste boosdoeners zijn meestal te grote afbeeldingen, te veel plugins en goedkope hosting. Lees ook [wat een Lighthouse-score is](/blog/wat-is-een-lighthouse-score).`,
        },
        {
          heading: "7. Schrijf content die vragen beantwoordt",
          body: `Mensen zoeken niet alleen naar een dienst, maar ook naar antwoorden: wat kost het, hoe lang duurt het, wat is beter? Wie die vragen goed beantwoordt, wordt gevonden door mensen die zich aan het oriënteren zijn.\n\nBeantwoord de vragen die je klanten je in het echt stellen, in een blog of in een FAQ op je dienstpagina. Geef een eerlijk, concreet antwoord, met voorbeelden uit je eigen praktijk. Dat sluit aan bij wat Google zoekers wil laten zien.`,
        },
        {
          heading: "8. Link je pagina's slim aan elkaar",
          body: `Interne links helpen Google om je site te begrijpen, en bezoekers om verder te lezen. Link vanuit een blog naar de bijbehorende dienstpagina, en vanuit je homepage naar je belangrijkste diensten.\n\nGebruik een beschrijvende linktekst, zoals "buitenschilderwerk laten doen", in plaats van "klik hier".`,
        },
        {
          heading: "9. Verzamel reviews en vermeldingen",
          body: `Links van andere sites zijn voor Google een signaal dat je site de moeite waard is. Dat hoeven geen honderden links te zijn. Begin bij wat logisch is:\n\n- Reviews op je Google Bedrijfsprofiel\n- Een vermelding bij je branchevereniging of keurmerk\n- Een link vanaf de site van een samenwerkingspartner of leverancier\n- Lokale bedrijvengidsen en het ondernemersnetwerk in je regio\n\nKoop geen links: volgens het [spambeleid van Google](https://developers.google.com/search/docs/essentials/spam-policies#link-spam) is dat linkspam, en sites die het beleid overtreden kunnen lager of helemaal niet meer in de resultaten staan.`,
        },
        {
          heading: "10. Meet, verbeter en wees geduldig",
          body: `Vindbaarheid is geen knop die je omzet. Nieuwe pagina's hebben vaak een paar weken tot maanden nodig om hun plek te vinden.\n\nKijk elke maand in Search Console:\n\n- Bij welke zoekopdrachten verschijn je, maar klikt bijna niemand? Verbeter dan je titel en omschrijving\n- Op welke zoekopdrachten sta je op pagina 2? Daar levert een betere pagina vaak het meest op\n- Welke pagina's zijn niet geïndexeerd? Zoek uit waarom`,
        },
        {
          heading: "Wanneer schakel je hulp in?",
          body: `Veel van deze stappen kun je zelf doen. Hulp is slim als de techniek van je site in de weg zit: een trage site, pagina's die niet geïndexeerd worden, of een site die niet goed werkt op mobiel. Dan is repareren soms duurder dan opnieuw beginnen.\n\nElke [website op maat](/website-laten-maken) die we bouwen, bouwen we met Google in gedachten: snel, met een duidelijke structuur, eigen titels per pagina en een sitemap. [Neem contact op](/contact) als je wilt dat we vrijblijvend naar je huidige site kijken.`,
        },
      ],
    },
    en: {
      category: "Findability",
      imageAlt: "Search results in Google on a laptop",
      title: "Making your website findable in Google: a step-by-step plan",
      metaDescription:
        "Make your website easier to find in Google: Search Console, Business Profile, titles, speed and content. Ten steps you can mostly do yourself, for free.",
      excerpt:
        "A website nobody finds delivers nothing. With these ten steps you make your site easier to find in Google. Most of them you can do yourself, for free, without technical knowledge.",
      sections: [
        {
          heading: "Short answer",
          body: `Google shows the pages that best answer what someone is looking for, and that are technically sound. Your website becomes easier to find when three things are right:\n\n- **Google can find and read your site**: the technology is in order\n- **Your pages match what people search for**: a page per service, using the words customers use\n- **Other sites and customers trust you**: reviews, mentions and links\n\nBelow are ten steps, from quick and free to a bit more work.`,
        },
        {
          heading: "1. Add your site to Google Search Console",
          body: `Google Search Console is a free tool from Google. It shows which searches your site appears for, in which position, and whether Google finds problems.\n\nAdd your site, submit your sitemap (usually yoursite.nl/sitemap.xml) and check under **Pages** whether all your important pages are indexed. If a page isn't there, it can't be found.`,
        },
        {
          heading: "2. Create a Google Business Profile",
          body: `When someone searches for a service nearby, Google often shows a map with businesses first. You usually only appear there with a free **Google Business Profile**.\n\nFill it in completely: the right category, opening hours, service area, photos of your work and a link to your website. Ask satisfied customers for a review. For local businesses this is often the quickest win. Mainly working in Amsterdam? Read about [website design in Amsterdam](/website-laten-maken-amsterdam).`,
        },
        {
          heading: "3. Give every service its own page",
          body: `A common mistake: all services on one page. Google can't see clearly what you want to be found for.\n\nCreate a separate page for each important service, aimed at one search. A painter, for example, makes separate pages for interior painting, exterior painting and wood rot repair. Each page explains what you do, for whom, roughly what it costs and how to get in touch.`,
        },
        {
          heading: "4. Use your customers' words",
          body: `Your customer doesn't search for your jargon, but in their own words. Type your service into Google and look at the suggestions below the search bar and the questions under "People also ask". Those are the words people really use.\n\nWork those words into your page naturally. Don't repeat the same word ten times: Google understands synonyms, and visitors leave unreadable text.`,
        },
        {
          heading: "5. Write a good title and description",
          body: `The page title and description are what people see in Google. They decide whether someone clicks.\n\n- **Title**: put the main search term first, and keep it under 60 characters. For example "Exterior painting in Utrecht, fixed price up front"\n- **Description**: in about 150 characters, say what the visitor will find and why they should click\n- **One H1 per page**: the large heading at the top, saying what the page is about\n\nEvery page gets its own title and description. Duplicate titles make it hard for Google to choose.`,
        },
        {
          heading: "6. Make sure your site is fast, on mobile too",
          body: `A large share of searches happens on a phone. A slow site can cost visitors, and Google takes the user experience into account through the [Core Web Vitals](/blog/core-web-vitals-uitgelegd).\n\nTest your site for free with PageSpeed Insights. The biggest culprits are usually oversized images, too many plugins and cheap hosting. Also read [what a Lighthouse score is](/blog/wat-is-een-lighthouse-score).`,
        },
        {
          heading: "7. Write content that answers questions",
          body: `People don't only search for a service, but also for answers: what does it cost, how long does it take, which is better? If you answer those questions well, you're found by people who are still exploring.\n\nAnswer the questions your customers ask you in real life, in a blog or in an FAQ on your service page. Give an honest, concrete answer, with examples from your own work. That fits what Google wants to show searchers.`,
        },
        {
          heading: "8. Link your pages together",
          body: `Internal links help Google understand your site, and help visitors read on. Link from a blog to the related service page, and from your homepage to your main services.\n\nUse descriptive link text, such as "exterior painting service", instead of "click here".`,
        },
        {
          heading: "9. Collect reviews and mentions",
          body: `Links from other sites are a signal to Google that your site is worth visiting. That doesn't need to be hundreds of links. Start with what makes sense:\n\n- Reviews on your Google Business Profile\n- A listing with your trade association or quality mark\n- A link from a partner's or supplier's site\n- Local business directories and the business network in your region\n\nDon't buy links: under [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies#link-spam) that is link spam, and sites that break the policies may rank lower or not appear in results at all.`,
        },
        {
          heading: "10. Measure, improve and be patient",
          body: `Findability isn't a switch you flip. New pages often need a few weeks to months to find their place.\n\nCheck Search Console every month:\n\n- Which searches do you appear for, but hardly anyone clicks? Improve your title and description\n- Which searches are you on page 2 for? A better page often delivers most there\n- Which pages aren't indexed? Find out why`,
        },
        {
          heading: "When to get help",
          body: `You can do many of these steps yourself. Help makes sense when your site's technology gets in the way: a slow site, pages that don't get indexed, or a site that doesn't work well on mobile. Then repairing is sometimes more expensive than starting over.\n\nEvery [custom website](/website-laten-maken) we build is built with Google in mind: fast, with a clear structure, its own titles per page and a sitemap. [Get in touch](/contact) if you'd like us to look at your current site, without obligation.`,
        },
      ],
    },
  },
  {
    slug: "website-laten-maken-met-ai",
    publishedAt: "2026-12-11",
    readingTime: 7,
    image: "/logo.png",
    related: ["website-laten-maken-of-zelf-bouwen", "website-vindbaar-maken-in-google"],
    nl: {
      category: "Advies",
      imageAlt: "Een website die door AI wordt opgebouwd",
      title: "Website laten maken met AI: slim of niet?",
      metaDescription:
        "Kun je een website laten maken met AI of ChatGPT? Wat AI-websitebouwers goed doen, waar ze tekortschieten en wanneer je beter een webbouwer inschakelt.",
      excerpt:
        "Met AI heb je in een paar minuten een website. Dat klinkt te mooi om waar te zijn, en dat is het soms ook. Wat AI goed doet, waar het misgaat en wanneer het een slimme keuze is.",
      sections: [
        {
          heading: "Kort antwoord",
          body: `Ja, je kunt een website laten maken met AI. Veel websitebouwers hebben een AI-functie die op basis van een paar vragen een complete site neerzet, met teksten en afbeeldingen. Ook ChatGPT en vergelijkbare tools kunnen code voor een website schrijven.\n\nVoor een eerste versie, een tijdelijke pagina of een hobbyproject is dat prima. Moet je website klanten opleveren, dan loop je tegen grenzen aan: algemene teksten, matige vindbaarheid en een site die je niet echt in handen hebt.`,
        },
        {
          heading: "Hoe werkt een website maken met AI?",
          body: `Er zijn grofweg twee manieren:\n\n- **Een AI-websitebouwer**: je beantwoordt een paar vragen over je bedrijf, en de bouwer zet een site neer op basis van een sjabloon. Je past daarna teksten en kleuren aan in de editor. De site draait op het platform van de aanbieder, tegen een maandelijks abonnement\n- **AI die code schrijft**: je beschrijft wat je wilt, en een tool als ChatGPT of een AI-codeassistent schrijft de HTML, CSS en code. Daarna moet je die code zelf online zetten en onderhouden\n\nDe eerste manier is makkelijk maar beperkt. De tweede is flexibel, maar vraagt technische kennis om het goed te doen.`,
        },
        {
          heading: "Wat AI goed doet",
          body: `- **Snelheid**: in een paar minuten staat er iets, waar je vroeger dagen mee bezig was\n- **Een startpunt**: handig om ideeën te ordenen en te zien wat je wel en niet wilt\n- **Lage drempel**: je hebt geen ontwerper of programmeur nodig voor een eerste versie\n- **Teksten op gang helpen**: AI geeft je een eerste opzet, die je daarna met je eigen verhaal invult`,
        },
        {
          heading: "Waar AI tekortschiet",
          body: `- **Algemene teksten**: AI schrijft wat gemiddeld past bij jouw branche. Daardoor kan je site op die van concurrenten lijken, en mist hij wat jou anders maakt\n- **Vindbaarheid**: een site goed vindbaar maken vraagt keuzes per pagina: welke zoekvraag, welke titel, welke structuur. Dat doet een AI-bouwer niet vanzelf. Lees [hoe je je website vindbaar maakt](/blog/website-vindbaar-maken-in-google)\n- **Fouten met zelfvertrouwen**: AI verzint soms dingen, zoals diensten die je niet aanbiedt of cijfers die niet kloppen. Alles moet je zelf nalezen\n- **Toegankelijkheid**: Bij AI-sites kunnen goede alt-teksten, contrast en toetsenbordbediening ontbreken. Daarmee sluit je bezoekers uit, zie [WCAG uitgelegd](/blog/wcag-toegankelijkheid-website)\n- **Eigendom**: een site in een AI-websitebouwer kun je meestal niet meenemen naar een andere aanbieder\n- **Onderhoud**: code die AI schrijft, moet ook onderhouden worden. Wie de code niet begrijpt, kan een fout niet oplossen`,
        },
        {
          heading: "AI-websitebouwer of webbouwer?",
          body: `| | AI-websitebouwer | Website laten maken |\n|---|---|---|\n| Tijd tot eerste versie | Minuten | Meestal 4 tot 8 weken (op maat) |\n| Kosten | Maandabonnement | Eenmalige bouw, plus hosting en eventueel onderhoud |\n| Teksten | Algemeen, zelf aanpassen | Op jouw bedrijf en klanten afgestemd |\n| Ontwerp | Sjabloon | Eigen ontwerp rond je merk |\n| Vindbaar in Google | Basis | Per pagina ingericht op een zoekvraag |\n| Eigendom | Bij het platform | Bestanden en domein van jou |\n| Hulp bij problemen | Helpdesk van het platform | Een vast aanspreekpunt |`,
        },
        {
          heading: "Wanneer is AI een goede keuze?",
          body: `Een website met AI maken is een prima keuze als:\n\n- Je net begint en eerst wilt testen of er vraag is naar je dienst\n- Je een tijdelijke pagina nodig hebt, bijvoorbeeld voor een evenement\n- Je website vooral een visitekaartje is, en klanten via andere kanalen komen\n- Je zelf tijd hebt om teksten te herschrijven en alles na te lopen\n\nWil je dat je website klanten oplevert, goed vindbaar is en jaren meegaat, dan is een webbouwer meestal de betere investering. Je kunt AI-teksten dan prima als startpunt gebruiken.`,
        },
        {
          heading: "Tips als je toch met AI begint",
          body: `1. **Herschrijf alle teksten** in je eigen woorden, met concrete voorbeelden uit je werk\n2. **Controleer elk feit**: diensten, prijzen, werkgebied en contactgegevens\n3. **Gebruik eigen foto's** in plaats van gegenereerde of stockbeelden\n4. **Zorg dat de domeinnaam op jouw naam staat**, zodat je later kunt overstappen\n5. **Meld je site aan bij Google Search Console** en kijk na een paar weken of hij gevonden wordt\n\nTwijfel je tussen zelf bouwen en laten maken? Lees [website laten maken of zelf bouwen](/blog/website-laten-maken-of-zelf-bouwen), of bekijk wat je krijgt bij een [website op maat](/website-laten-maken).`,
        },
      ],
    },
    en: {
      category: "Advice",
      imageAlt: "A website being built by AI",
      title: "Having a website built with AI: smart or not?",
      metaDescription:
        "Can you have a website built with AI or ChatGPT? What AI website builders do well, where they fall short and when you're better off with a web developer.",
      excerpt:
        "With AI you have a website in a few minutes. That sounds too good to be true, and sometimes it is. What AI does well, where it goes wrong and when it's a smart choice.",
      sections: [
        {
          heading: "Short answer",
          body: `Yes, you can have a website built with AI. Many website builders have an AI feature that sets up a complete site with text and images based on a few questions. ChatGPT and similar tools can also write the code for a website.\n\nFor a first version, a temporary page or a hobby project that's fine. If your website needs to bring in customers, you'll run into limits: generic text, mediocre findability and a site you don't really own.`,
        },
        {
          heading: "How does building a website with AI work?",
          body: `There are roughly two ways:\n\n- **An AI website builder**: you answer a few questions about your business, and the builder sets up a site based on a template. You then adjust text and colours in the editor. The site runs on the provider's platform, for a monthly subscription\n- **AI that writes code**: you describe what you want, and a tool like ChatGPT or an AI coding assistant writes the HTML, CSS and code. Then you have to put that code online and maintain it yourself\n\nThe first way is easy but limited. The second is flexible, but takes technical knowledge to do well.`,
        },
        {
          heading: "What AI does well",
          body: `- **Speed**: in a few minutes there's something, where it used to take days\n- **A starting point**: useful to organise ideas and see what you do and don't want\n- **Low threshold**: you don't need a designer or developer for a first version\n- **Getting text started**: AI gives you a first draft, which you then fill in with your own story`,
        },
        {
          heading: "Where AI falls short",
          body: `- **Generic text**: AI writes what fits your industry on average. Your site can end up looking like your competitors', missing what makes you different\n- **Findability**: making a site findable takes decisions per page: which search, which title, which structure. An AI builder doesn't do that by itself. Read [how to make your website findable](/blog/website-vindbaar-maken-in-google)\n- **Confident mistakes**: AI sometimes makes things up, such as services you don't offer or numbers that are wrong. You have to check everything yourself\n- **Accessibility**: AI sites can lack good alt text, contrast and keyboard support. That excludes visitors, see [WCAG explained](/blog/wcag-toegankelijkheid-website)\n- **Ownership**: a site in an AI website builder usually can't be moved to another provider\n- **Maintenance**: code written by AI needs maintenance too. If you don't understand the code, you can't fix a bug`,
        },
        {
          heading: "AI website builder or web developer?",
          body: `| | AI website builder | Having a website built |\n|---|---|---|\n| Time to first version | Minutes | Usually 4 to 8 weeks (custom) |\n| Costs | Monthly subscription | One-off build, plus hosting and optional maintenance |\n| Text | Generic, adjust yourself | Tailored to your business and customers |\n| Design | Template | Your own design around your brand |\n| Findable in Google | Basic | Each page set up for a search |\n| Ownership | With the platform | Files and domain are yours |\n| Help with problems | The platform's helpdesk | One point of contact |`,
        },
        {
          heading: "When is AI a good choice?",
          body: `Building a website with AI is a fine choice if:\n\n- You're just starting and want to test whether there's demand for your service\n- You need a temporary page, for example for an event\n- Your website is mainly a business card, and customers come through other channels\n- You have time yourself to rewrite text and check everything\n\nIf you want your website to bring in customers, be easy to find and last for years, a web developer is usually the better investment. You can still use AI text as a starting point.`,
        },
        {
          heading: "Tips if you start with AI anyway",
          body: `1. **Rewrite all text** in your own words, with concrete examples from your work\n2. **Check every fact**: services, prices, service area and contact details\n3. **Use your own photos** instead of generated or stock images\n4. **Make sure the domain name is in your name**, so you can switch later\n5. **Add your site to Google Search Console** and check after a few weeks whether it's being found\n\nTorn between building it yourself and having it built? Read [have a website built or build it yourself](/blog/website-laten-maken-of-zelf-bouwen), or see what you get with a [custom website](/website-laten-maken).`,
        },
      ],
    },
  },
  {
    slug: "website-laten-maken-zzp",
    publishedAt: "2026-12-11",
    readingTime: 7,
    image: "/logo.png",
    related: ["wat-kost-een-website-per-jaar", "waarom-levert-mijn-website-geen-aanvragen-op"],
    nl: {
      category: "Advies",
      imageAlt: "Een zzp'er aan het werk achter een laptop",
      title: "Website laten maken als zzp'er: wat heb je nodig?",
      metaDescription:
        "Website laten maken als zzp'er? Welke pagina's je nodig hebt, wat er wettelijk op moet, wat het kost en hoe je site opdrachten oplevert.",
      excerpt:
        "Als zzp'er is je website vaak de eerste indruk die een opdrachtgever van je krijgt. Je hebt geen grote site nodig, wel een goede. Dit moet erop, dit mag je overslaan en dit kost het.",
      sections: [
        {
          heading: "Kort antwoord",
          body: `Als zzp'er heb je genoeg aan een compacte website die drie dingen goed doet: laten zien **wat je doet en voor wie**, **bewijzen dat je het kunt**, en het **makkelijk maken om contact op te nemen**.\n\nVoor veel zzp'ers volstaat een one-pager of een site met vier tot zes pagina's. Een eenvoudige one-pager laten maken kan bij ons vanaf €495 excl. btw. Moet je site ook goed gevonden worden in Google, dan is een website op maat met een pagina per dienst de betere keuze.`,
        },
        {
          heading: "Heb je als zzp'er wel een website nodig?",
          body: `Je kunt opdrachten krijgen via je netwerk, LinkedIn of een platform. Toch zoeken veel opdrachtgevers je even op voordat ze contact opnemen. Vinden ze dan niets, of een verouderde site, dan kiezen ze mogelijk iemand anders.\n\nEen eigen website:\n\n- Maakt je zichtbaar voor mensen die je nog niet kennen\n- Laat zien dat je serieus bent, met je eigen domeinnaam en e-mailadres\n- Is van jou, in tegenstelling tot een profiel op een platform\n- Werkt dag en nacht door, ook als je druk bent met een opdracht`,
        },
        {
          heading: "Welke pagina's heb je nodig?",
          body: `| Pagina | Wat erop staat |\n|---|---|\n| Home | In één zin wat je doet, voor wie en waar, plus een duidelijke knop om contact op te nemen |\n| Diensten | Per dienst wat je doet, wat de klant ervan merkt en eventueel een prijsindicatie |\n| Werk of cases | Een paar projecten met het resultaat, liefst met foto's |\n| Over mij | Wie je bent, je ervaring en waarom je doet wat je doet, met een echte foto |\n| Contact | Telefoon, e-mail, een kort formulier en je werkgebied |\n\nBegin je net, dan kan dit allemaal op één pagina, als secties onder elkaar. Wil je gevonden worden op meerdere diensten, geef dan elke dienst een eigen pagina.`,
        },
        {
          heading: "Wat moet er wettelijk op je website?",
          body: `Als ondernemer moet je een paar gegevens op je website zetten (zie ook de [uitleg van de KvK](https://www.kvk.nl/wetten-en-regels/online-verkopen-deze-regels-moet-je-kennen/)):\n\n- Je bedrijfsnaam en je KvK-nummer\n- Je adres of vestigingsplaats, en een e-mailadres waarop je bereikbaar bent\n- Je btw-identificatienummer, als je diensten via internet aanbiedt. Gebruik je **btw-id**, niet je omzetbelastingnummer\n- Een **privacyverklaring** als je via je site persoonsgegevens verzamelt, bijvoorbeeld met een contactformulier\n\nGebruik je cookies die bezoekers volgen, zoals voor advertenties, dan moet je daar eerst toestemming voor vragen. Voor eenvoudige statistieken die bezoekers niet volgen is dat vaak niet nodig. Twijfel je, kijk dan op de site van de KvK of de Autoriteit Persoonsgegevens.`,
        },
        {
          heading: "Wat kost een website voor een zzp'er?",
          body: `Een indicatie van de mogelijkheden:\n\n| Optie | Eenmalig | Per jaar |\n|---|---|---|\n| Zelf bouwen met een websitebouwer | Je eigen tijd | Ongeveer €100 tot €400 abonnement |\n| Eenvoudige one-pager laten maken | Bij ons vanaf €495 excl. btw | Hosting en SSL inbegrepen |\n| Website op maat met meerdere pagina's | Offerte op maat | Hosting inbegrepen, onderhoud optioneel |\n\nReken naast de bouw ook op jaarlijkse kosten voor domeinnaam, e-mail en eventueel onderhoud. Lees [wat een website per jaar kost](/blog/wat-kost-een-website-per-jaar), of bekijk direct onze [prijzen](/prijzen).`,
        },
        {
          heading: "Zo levert je website opdrachten op",
          body: `- **Wees specifiek**: "Boekhouding voor zzp'ers in de bouw" werkt beter dan "Administratieve dienstverlening"\n- **Laat resultaat zien**: een korte case met het probleem, wat je deed en wat het opleverde\n- **Gebruik echte reviews**: met naam en, als het mag, het bedrijf van de klant\n- **Maak contact opnemen makkelijk**: een klikbaar telefoonnummer, een kort formulier en een reactietermijn\n- **Zorg dat je gevonden wordt**: een Google Bedrijfsprofiel en per dienst een pagina. Lees [hoe je je website vindbaar maakt](/blog/website-vindbaar-maken-in-google)\n\nLevert je huidige site niets op? Lees [waarom een website geen aanvragen oplevert](/blog/waarom-levert-mijn-website-geen-aanvragen-op).`,
        },
        {
          heading: "Zelf bouwen of laten maken?",
          body: `Met een websitebouwer of [AI](/blog/website-laten-maken-met-ai) heb je snel iets online, maar het kost je tijd, en die tijd kun je als zzp'er ook declareren. Een gemaakte site is vaak sneller, beter vindbaar en echt van jou.\n\nEen goede middenweg om mee te beginnen: een professionele one-pager, die je later uitbreidt als je bedrijf groeit. Bekijk wat je krijgt bij [website laten maken](/website-laten-maken), of [neem contact op](/contact) voor een vrijblijvend gesprek. Werk je in Amsterdam? Lees dan over [website laten maken in Amsterdam](/website-laten-maken-amsterdam).`,
        },
      ],
    },
    en: {
      category: "Advice",
      imageAlt: "A freelancer working on a laptop",
      title: "Having a website built as a freelancer: what do you need?",
      metaDescription:
        "Having a website built as a freelancer? Which pages you need, what's legally required, what it costs and how to make sure your site brings in work.",
      excerpt:
        "As a freelancer, your website is often the first impression a client gets of you. You don't need a big site, but you do need a good one. This must be on it, this you can skip and this is what it costs.",
      sections: [
        {
          heading: "Short answer",
          body: `As a freelancer, a compact website that does three things well is enough: showing **what you do and for whom**, **proving you can do it**, and making it **easy to get in touch**.\n\nFor many freelancers a one-pager or a site with four to six pages is enough. A simple one-pager starts at €495 excl. VAT with us. If your site also needs to be found in Google, a custom website with a page per service is the better choice.`,
        },
        {
          heading: "Do you need a website as a freelancer?",
          body: `You can get work through your network, LinkedIn or a platform. Still, many clients look you up before getting in touch. If they find nothing, or an outdated site, they may pick someone else.\n\nA website of your own:\n\n- Makes you visible to people who don't know you yet\n- Shows you're serious, with your own domain name and email address\n- Is yours, unlike a profile on a platform\n- Keeps working day and night, even when you're busy with a job`,
        },
        {
          heading: "Which pages do you need?",
          body: `| Page | What's on it |\n|---|---|\n| Home | In one sentence what you do, for whom and where, plus a clear button to get in touch |\n| Services | Per service what you do, what the client notices and optionally a price indication |\n| Work or cases | A few projects with the result, preferably with photos |\n| About me | Who you are, your experience and why you do what you do, with a real photo |\n| Contact | Phone, email, a short form and your service area |\n\nIf you're just starting, this can all go on one page, as sections below each other. If you want to be found for several services, give each service its own page.`,
        },
        {
          heading: "What's legally required on your website?",
          body: `As a business owner in the Netherlands you need to put a few details on your website (see also the [KvK's guidance](https://www.kvk.nl/wetten-en-regels/online-verkopen-deze-regels-moet-je-kennen/), in Dutch):\n\n- Your business name and Chamber of Commerce (KvK) number\n- Your address or location, and an email address where you can be reached\n- Your VAT identification number, if you offer services online. Use your **VAT ID**, not your turnover tax number\n- A **privacy statement** if you collect personal data through your site, for example with a contact form\n\nIf you use cookies that track visitors, such as for advertising, you need to ask for consent first. For simple statistics that don't track visitors, that's often not needed. If in doubt, check the website of the KvK or the Dutch Data Protection Authority.`,
        },
        {
          heading: "What does a website cost for a freelancer?",
          body: `An indication of the options:\n\n| Option | One-off | Per year |\n|---|---|---|\n| Build it yourself with a website builder | Your own time | Roughly €100 to €400 subscription |\n| Have a simple one-pager built | With us from €495 excl. VAT | Hosting and SSL included |\n| Custom website with several pages | Custom quote | Hosting included, maintenance optional |\n\nOn top of the build, count on yearly costs for domain name, email and optional maintenance. Read [what a website costs per year](/blog/wat-kost-een-website-per-jaar), or go straight to our [pricing](/prijzen).`,
        },
        {
          heading: "How your website brings in work",
          body: `- **Be specific**: "Bookkeeping for freelancers in construction" works better than "Administrative services"\n- **Show results**: a short case with the problem, what you did and what it delivered\n- **Use real reviews**: with a name and, if allowed, the client's company\n- **Make getting in touch easy**: a tappable phone number, a short form and a response time\n- **Make sure you're found**: a Google Business Profile and a page per service. Read [how to make your website findable](/blog/website-vindbaar-maken-in-google)\n\nIs your current site delivering nothing? Read [why a website brings in no enquiries](/blog/waarom-levert-mijn-website-geen-aanvragen-op).`,
        },
        {
          heading: "Build it yourself or have it built?",
          body: `With a website builder or [AI](/blog/website-laten-maken-met-ai) you have something online quickly, but it costs you time, and as a freelancer you can bill that time too. A built site is often faster, easier to find and truly yours.\n\nA good middle ground to start with: a professional one-pager, which you expand later as your business grows. See what you get with a [custom website](/website-laten-maken), or [get in touch](/contact) for a no-obligation call. Working in Amsterdam? Read about [website design in Amsterdam](/website-laten-maken-amsterdam).`,
        },
      ],
    },
  },
  {
    slug: "wat-is-een-webapplicatie",
    publishedAt: "2026-12-11",
    readingTime: 7,
    image: "/logo.png",
    related: ["wat-is-een-klantportaal", "app-laten-maken-of-webapplicatie"],
    nl: {
      category: "Webapplicaties",
      imageAlt: "Een webapplicatie met een dashboard op een laptop",
      title: "Wat is een webapplicatie? Betekenis en voorbeelden",
      metaDescription:
        "Wat is een webapplicatie? De betekenis in gewone taal, bekende voorbeelden, het verschil met een website en een app, en wanneer je er een laat maken.",
      excerpt:
        "Je gebruikt ze elke dag, vaak zonder het te weten: webapplicaties. Wat is het precies, hoe verschilt het van een website of een app, en wanneer is een webapplicatie op maat de moeite waard?",
      sections: [
        {
          heading: "Kort antwoord",
          body: `Een **webapplicatie** (of web-app) is software die je via de browser gebruikt. Je installeert niets: je opent een adres, logt in en gaat aan de slag. Anders dan een gewone website doe je er echt iets mee: gegevens invoeren, opzoeken, bewerken of delen.\n\nWebmail, internetbankieren en online samenwerken aan documenten zijn allemaal webapplicaties. Ze werken op elk apparaat met een browser, en een update staat direct voor iedereen klaar.`,
        },
        {
          heading: "Voorbeelden van webapplicaties",
          body: `Bekende webapplicaties die je waarschijnlijk zelf gebruikt:\n\n- **Webmail**, zoals Gmail of Outlook in de browser\n- **Internetbankieren** in de browser\n- **Online documenten**, zoals Google Docs of Microsoft 365 online\n- **Plannen en samenwerken**, zoals Trello of een online agenda\n- **Ontwerpen**, zoals Canva\n\nOok veel bedrijven hebben hun eigen webapplicaties, gebouwd voor hun eigen werk:\n\n- Een [klantportaal](/blog/wat-is-een-klantportaal) waar klanten hun documenten en facturen vinden\n- Een planningstool voor monteurs of medewerkers\n- Een bestelomgeving voor zakelijke klanten\n- Een dashboard met de cijfers uit verschillende systemen\n- Een boekings- of reserveringssysteem`,
        },
        {
          heading: "Webapplicatie, website of app?",
          body: `| | Website | Webapplicatie | App |\n|---|---|---|---|\n| Doel | Informeren en overtuigen | Iets doen: invoeren, bekijken, beheren | Iets doen, vaak op de telefoon |\n| Inloggen | Meestal niet | Meestal wel | Vaak wel |\n| Installeren | Nee | Nee, werkt in de browser | Ja, via App Store of Google Play |\n| Werkt op | Elk apparaat | Elk apparaat | iPhone of Android, per platform |\n| Updates | Direct | Direct | Via de app store |\n\nDe grens is niet altijd scherp. Veel websites hebben een webapplicatie achter een inlogknop, en een web-app kun je ook op het beginscherm van je telefoon zetten. Twijfel je tussen een app en een webapplicatie? Lees [app laten maken: native app, web-app of PWA?](/blog/app-laten-maken-of-webapplicatie)`,
        },
        {
          heading: "Hoe werkt een webapplicatie?",
          body: `Een webapplicatie bestaat uit drie lagen:\n\n- **De voorkant (frontend)**: wat je in de browser ziet, zoals schermen, knoppen en formulieren\n- **De achterkant (backend)**: de logica op de server, die bepaalt wie wat mag zien, berekeningen doet en koppelt met andere systemen\n- **De database**: waar alle gegevens veilig worden opgeslagen\n\nAls je iets doet in de applicatie, stuurt de browser een verzoek naar de server. Die controleert of je dat mag, haalt de gegevens op of slaat ze op, en stuurt het antwoord terug. Daardoor werken alle gebruikers met dezelfde, actuele gegevens.`,
        },
        {
          heading: "Standaardsoftware of een webapplicatie op maat?",
          body: `Voor de meeste taken bestaat er al software die je per maand kunt huren. Dat is vaak een prima begin. Een webapplicatie op maat wordt interessant als:\n\n- Je team om het pakket heen werkt, met spreadsheets en dubbel invoerwerk\n- Je gegevens uit meerdere systemen op één plek wilt hebben\n- Je klanten iets wilt bieden wat een standaardpakket niet kan\n- De licentiekosten per gebruiker hard oplopen naarmate je groeit\n\nMaatwerk past zich aan jouw werkproces aan, in plaats van andersom. Je betaalt voor de bouw, en daarna voor hosting en onderhoud, maar niet per gebruiker.`,
        },
        {
          heading: "Waar let je op bij het laten maken?",
          body: `- **Begin klein**: bouw eerst de onderdelen die direct tijd besparen, en breid daarna uit\n- **Veiligheid**: iedere gebruiker ziet alleen wat hij mag zien, en gegevens zijn goed beveiligd volgens de AVG\n- **Gebruiksgemak**: een applicatie die niemand graag gebruikt, levert niets op\n- **Mobiel en toegankelijk**: hij werkt op elk scherm en is zo toegankelijk mogelijk\n- **Onderhoud**: spreek vooraf af wie de applicatie na de lancering bijhoudt\n\nWil je weten wat een webapplicatie voor jouw bedrijf kan doen? Lees meer bij [webapplicatie laten maken](/webapplicatie-laten-maken), of [neem contact op](/contact) voor een vrijblijvend gesprek.`,
        },
      ],
    },
    en: {
      category: "Web applications",
      imageAlt: "A web application with a dashboard on a laptop",
      title: "What is a web application? Meaning and examples",
      metaDescription:
        "What is a web application? The meaning in plain language, well-known examples, the difference from a website and an app, and when to have one built.",
      excerpt:
        "You use them every day, often without knowing: web applications. What exactly are they, how do they differ from a website or an app, and when is a custom web application worth it?",
      sections: [
        {
          heading: "Short answer",
          body: `A **web application** (or web app) is software you use through the browser. You don't install anything: you open an address, log in and get to work. Unlike an ordinary website, you actually do something with it: enter, look up, edit or share data.\n\nWebmail, online banking and working together on documents online are all web applications. They work on any device with a browser, and an update is immediately available to everyone.`,
        },
        {
          heading: "Examples of web applications",
          body: `Well-known web applications you probably use yourself:\n\n- **Webmail**, such as Gmail or Outlook in the browser\n- **Online banking** in the browser\n- **Online documents**, such as Google Docs or Microsoft 365 online\n- **Planning and collaboration**, such as Trello or an online calendar\n- **Design**, such as Canva\n\nMany businesses also have their own web applications, built for their own work:\n\n- A [client portal](/blog/wat-is-een-klantportaal) where customers find their documents and invoices\n- A planning tool for technicians or staff\n- An ordering environment for business customers\n- A dashboard with numbers from different systems\n- A booking or reservation system`,
        },
        {
          heading: "Web application, website or app?",
          body: `| | Website | Web application | App |\n|---|---|---|---|\n| Purpose | Inform and convince | Do something: enter, view, manage | Do something, often on the phone |\n| Login | Usually not | Usually yes | Often yes |\n| Installing | No | No, works in the browser | Yes, via App Store or Google Play |\n| Works on | Any device | Any device | iPhone or Android, per platform |\n| Updates | Immediately | Immediately | Via the app store |\n\nThe line isn't always sharp. Many websites have a web application behind a login button, and you can add a web app to your phone's home screen too. Torn between an app and a web application? Read [Building an app: native app, web app or PWA?](/blog/app-laten-maken-of-webapplicatie)`,
        },
        {
          heading: "How does a web application work?",
          body: `A web application consists of three layers:\n\n- **The front end**: what you see in the browser, such as screens, buttons and forms\n- **The back end**: the logic on the server, which decides who may see what, does calculations and connects to other systems\n- **The database**: where all data is stored securely\n\nWhen you do something in the application, the browser sends a request to the server. The server checks whether you're allowed, fetches or stores the data, and sends the answer back. That way all users work with the same, up-to-date data.`,
        },
        {
          heading: "Off-the-shelf software or a custom web application?",
          body: `For most tasks there's already software you can rent per month. That's often a fine start. A custom web application becomes interesting when:\n\n- Your team works around the package, with spreadsheets and duplicate data entry\n- You want data from several systems in one place\n- You want to offer customers something a standard package can't\n- Licence costs per user rise steeply as you grow\n\nCustom software adapts to your process, instead of the other way round. You pay for the build, and then for hosting and maintenance, but not per user.`,
        },
        {
          heading: "What to look out for when having one built",
          body: `- **Start small**: first build the parts that save time right away, then expand\n- **Security**: every user only sees what they're allowed to, and data is properly secured under the GDPR\n- **Ease of use**: an application nobody likes using delivers nothing\n- **Mobile and accessible**: it works on every screen and is as accessible as possible\n- **Maintenance**: agree up front who looks after the application after launch\n\nWant to know what a web application could do for your business? Read more on [web application development](/webapplicatie-laten-maken), or [get in touch](/contact) for a no-obligation call.`,
        },
      ],
    },
  },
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
        "Een app laten maken voor je bedrijf? Het verschil tussen een native app, web-app en PWA, wat bouw en onderhoud vragen, en welke bij jou past.",
      excerpt:
        "Wie een app wil laten maken, denkt vaak meteen aan de App Store. Maar voor veel bedrijven is een web-app of PWA vaak sneller, goedkoper en even handig. Zo kies je tussen de drie.",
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
          body: `| | Native app | Web-app | PWA |\n|---|---|---|---|\n| Installeren | Via App Store of Google Play | Niet nodig, werkt via een link | Optioneel, op het beginscherm |\n| Werkt op | iPhone of Android, per platform | Elk apparaat met een browser | Elk apparaat met een browser |\n| Updates | Via de app store, na beoordeling | Direct voor iedereen | Direct voor iedereen |\n| Offline | Ja | Beperkt | Gedeeltelijk |\n| Pushmeldingen | Ja | Beperkt, hangt af van browser en apparaat | Ja, ook op iPhone vanaf iOS 16.4 |\n| Toegang tot hardware | Volledig | Camera, locatie en bestanden | Camera, locatie en bestanden |\n| Vindbaar in Google | Beperkt, vooral de store-pagina | Ja, de openbare pagina's | Ja, de openbare pagina's |\n| Bouw en onderhoud | Hoogst, vaak twee platforms | Laagst, één codebasis | Laag, één codebasis |`,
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
          body: `Wat een app kost, hangt minder af van het soort app dan van wat hij moet kunnen. De belangrijkste factoren:\n\n- **Aantal schermen en functies**: elk scherm moet ontworpen, gebouwd en getest worden\n- **Inloggen en rollen**: zien klanten, medewerkers en beheerders elk iets anders?\n- **Koppelingen**: met je boekhouding, CRM, planning of betaalsysteem\n- **Aantal platforms**: een native app voor iPhone en Android is meer werk dan één web-app\n- **Onderhoud**: besturingssystemen en browsers veranderen, dus elke app heeft na de lancering onderhoud nodig\n\nDe goedkoopste route is meestal: begin met een web-app of PWA met de kernfuncties, en bouw pas een native app als blijkt dat je die echt nodig hebt.`,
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
        "Want an app built for your business? The difference between a native app, web app and PWA, what each takes to build and maintain, and which fits you.",
      excerpt:
        "Anyone who wants an app built often thinks of the App Store first. But for many businesses a web app or PWA is often faster, cheaper and just as useful. Here's how to choose between the three.",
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
          body: `| | Native app | Web app | PWA |\n|---|---|---|---|\n| Installing | Via App Store or Google Play | Not needed, works via a link | Optional, on the home screen |\n| Works on | iPhone or Android, per platform | Any device with a browser | Any device with a browser |\n| Updates | Via the app store, after review | Immediately for everyone | Immediately for everyone |\n| Offline | Yes | Limited | Partly |\n| Push notifications | Yes | Limited, depends on browser and device | Yes, on iPhone from iOS 16.4 |\n| Hardware access | Full | Camera, location and files | Camera, location and files |\n| Findable in Google | Limited, mainly the store page | Yes, the public pages | Yes, the public pages |\n| Build and maintenance | Highest, often two platforms | Lowest, one codebase | Low, one codebase |`,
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
          body: `What an app costs depends less on the kind of app than on what it needs to do. The main factors:\n\n- **Number of screens and features**: every screen needs to be designed, built and tested\n- **Login and roles**: do customers, employees and admins each see something different?\n- **Integrations**: with your accounting, CRM, planning or payment system\n- **Number of platforms**: a native app for iPhone and Android is more work than one web app\n- **Maintenance**: operating systems and browsers change, so every app needs maintenance after launch\n\nThe cheapest route is usually: start with a web app or PWA with the core features, and only build a native app once it turns out you really need one.`,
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
        "Je hebt een website, maar er komen geen telefoontjes, mails of offerteaanvragen binnen. Meestal ligt dat niet aan één ding. Dit zijn zeven veelvoorkomende oorzaken, en zo controleer je ze zelf.",
      sections: [
        {
          heading: "Kort antwoord",
          body: `Een website levert aanvragen op als drie dingen kloppen: de juiste mensen **vinden** je, ze **begrijpen** binnen een paar seconden wat je doet, en ze weten **hoe** ze contact opnemen. Gaat er bij een van die drie iets mis, dan blijft het stil, hoe mooi de site er ook uitziet.\n\nHieronder staan zeven veelvoorkomende oorzaken. Bij elke oorzaak staat hoe je het zelf controleert.`,
        },
        {
          heading: "1. Bezoekers vinden je niet",
          body: `Een site die niemand bezoekt, kan ook niets opleveren. Zoek in Google op wat een klant zou typen, bijvoorbeeld je vak en je plaats. Sta je niet op de eerste pagina, dan komen veel mensen je niet tegen.\n\nControleer het zo:\n- Meld je site aan bij Google Search Console en kijk onder Prestaties bij welke zoekopdrachten je verschijnt\n- Maak een gratis Google Bedrijfsprofiel aan, zodat je ook in Google Maps staat\n- Kijk of elke dienst een eigen pagina heeft, met een duidelijke titel waar het zoekwoord in staat`,
        },
        {
          heading: "2. De site laadt te traag",
          body: `Veel mensen wachten niet. Volgens Google wordt **53% van de mobiele bezoeken** waarschijnlijk afgebroken als een pagina langer dan 3 seconden laadt ([Google, 2016](https://blog.google/products/admanager/the-need-for-mobile-speed/)). Dat is een oudere meting, maar de richting is duidelijk: wie al weg is, vraagt ook geen offerte aan.\n\nTest je site gratis met PageSpeed Insights van Google. Een lage score op mobiel is meestal het eerste wat je moet oplossen. Wat Google precies meet, lees je in [Core Web Vitals uitgelegd](/blog/core-web-vitals-uitgelegd).`,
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
          body: `Een contactformulier met tien verplichte velden schrikt af. Vraag alleen wat je echt nodig hebt om te reageren: meestal zijn naam, e-mail en een bericht genoeg.\n\nVul je eigen formulier eens per maand zelf in. Het komt voor dat berichten in de spam belanden of helemaal niet aankomen, bijvoorbeeld na een update of een verhuizing van je e-mail. Dan mis je aanvragen zonder het te weten.`,
        },
        {
          heading: "6. Op mobiel werkt het slecht",
          body: `Veel bezoekers komen op hun telefoon. Is de tekst daar te klein, schuiven knoppen over elkaar of moet je inzoomen, dan gaan ze terug naar Google en kiezen ze een concurrent.\n\nOpen je site op je eigen telefoon en doorloop wat een klant doet: een dienst bekijken, je werk bekijken en contact opnemen. Lukt dat niet zonder te puzzelen, dan kost het je aanvragen.`,
        },
        {
          heading: "7. Bezoekers vertrouwen het nog niet",
          body: `Mensen die je niet kennen, willen zeker weten dat je betrouwbaar bent voordat ze contact opnemen. Zonder bewijs blijven ze twijfelen.\n\nDit helpt het meest:\n- Echte reviews van klanten, met naam\n- Foto's van je eigen werk en van jezelf, geen stockfoto's\n- Je KvK-nummer, adres of vestigingsplaats en een telefoonnummer\n- Een paar uitgewerkte projecten, zodat bezoekers zien wat je kunt`,
        },
        {
          heading: "Zo pak je het aan",
          body: `Begin bij de oorzaak die het makkelijkst te controleren is: test je formulier, kijk je site na op je telefoon en doe de vijfsecondentest. Dat kost een kwartier en levert vaak al snel winst op.\n\nBlijkt de basis niet te kloppen, bijvoorbeeld een trage, verouderde of slecht vindbare site, dan is een nieuwe website vaak sneller en goedkoper dan blijven repareren. Lees wat je krijgt bij [website laten maken](/website-laten-maken), of bekijk de [prijzen](/prijzen). Twijfel je waar het bij jouw site aan ligt? [Neem contact op](/contact), dan kijken we vrijblijvend mee.`,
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
        "You have a website, but no calls, emails or quote requests come in. It's rarely just one thing. These are seven common causes, and how to check them yourself.",
      sections: [
        {
          heading: "Short answer",
          body: `A website brings in enquiries when three things are right: the right people **find** you, they **understand** within a few seconds what you do, and they know **how** to get in touch. If one of the three goes wrong, it stays quiet, however good the site looks.\n\nBelow are seven common causes. For each one you'll find how to check it yourself.`,
        },
        {
          heading: "1. Visitors can't find you",
          body: `A site nobody visits can't deliver anything. Search Google for what a customer would type, for example your trade and your town. If you're not on the first page, many people won't come across you.\n\nCheck it like this:\n- Add your site to Google Search Console and look under Performance to see which searches you appear for\n- Create a free Google Business Profile, so you also appear in Google Maps\n- Check that every service has its own page, with a clear title that contains the search term`,
        },
        {
          heading: "2. The site loads too slowly",
          body: `Many people don't wait. According to Google, **53% of mobile visits** are likely to be abandoned if a page takes longer than 3 seconds to load ([Google, 2016](https://blog.google/products/admanager/the-need-for-mobile-speed/)). That is an older measurement, but the direction is clear: someone who has already left won't request a quote.\n\nTest your site for free with Google's PageSpeed Insights. A low mobile score is usually the first thing to fix. Read what Google measures exactly in [Core Web Vitals explained](/blog/core-web-vitals-uitgelegd).`,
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
          body: `A contact form with ten required fields puts people off. Only ask what you really need to reply: usually a name, email and message are enough.\n\nFill in your own form yourself once a month. It does happen that messages end up in spam or never arrive at all, for example after an update or an email move. Then you miss enquiries without knowing it.`,
        },
        {
          heading: "6. It works poorly on mobile",
          body: `Many visitors come on their phone. If the text is too small there, buttons overlap or you have to zoom in, they go back to Google and pick a competitor.\n\nOpen your site on your own phone and go through what a customer does: look at a service, look at your work and get in touch. If that doesn't work without puzzling, it's costing you enquiries.`,
        },
        {
          heading: "7. Visitors don't trust it yet",
          body: `Someone who doesn't know you wants to be sure you're reliable before getting in touch. Without proof, they keep hesitating.\n\nThis helps most:\n- Real customer reviews, with names\n- Photos of your own work and of yourself, not stock photos\n- Your Chamber of Commerce number, address or location and a phone number\n- A few worked-out projects, so visitors see what you can do`,
        },
        {
          heading: "How to tackle it",
          body: `Start with the cause that's easiest to check: test your form, look at your site on your phone and do the five-second test. That takes fifteen minutes and often brings quick wins.\n\nIf the basics turn out to be wrong, for example a slow, outdated or hard-to-find site, a new website is often faster and cheaper than continuing to patch it. Read what you get with a [custom website](/website-laten-maken), or see the [pricing](/prijzen). Not sure where your site falls short? [Get in touch](/contact) and we'll take a look, without obligation.`,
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
        "Hoe lang duurt het om een website te laten maken? Een site op maat staat meestal binnen 4 tot 8 weken live. Waar de tijd in gaat en hoe het sneller kan.",
      excerpt:
        "Een website op maat staat meestal binnen 4 tot 8 weken live. Of dat lukt, hangt minder af van het bouwen dan van wat er vooraf klaarligt.",
      sections: [
        {
          heading: "Een realistische planning",
          body: `Een website op maat staat bij ons meestal binnen **4 tot 8 weken** live; de precieze planning spreken we samen af. Een site met een handvol pagina's en kant-en-klare teksten zit aan de korte kant, een basiswebsite (one-pager) is nog sneller klaar. Meer pagina's, een tweede taal of een blog vragen meer tijd.\n\nVoor een webapplicatie geldt een andere rekensom. Daar hangt de doorlooptijd af van wat de applicatie moet kunnen, en die planning maken we pas na een scopinggesprek. Lees meer bij [webapplicatie laten maken](/webapplicatie-laten-maken).`,
        },
        {
          heading: "Waar de tijd in gaat",
          body: `Een website laten maken verloopt in vier stappen:\n- **Kennismaking**: we bespreken je doelen, je merk en wat je klanten nodig hebben\n- **Ontwerp**: je ziet het ontwerp voordat we gaan bouwen en kunt bijsturen\n- **Bouw**: we bouwen een snelle, vindbare site die op elk scherm werkt\n- **Lancering**: de site gaat live en we blijven bereikbaar voor vragen\n\nDe bouw zelf is vaak niet het langste deel. Veel tijd gaat naar afstemming: wachten op teksten, beelden en feedback.`,
        },
        {
          heading: "Wat een project vertraagt",
          body: `Veelvoorkomende vertragingen hebben weinig met techniek te maken:\n- Teksten die nog geschreven moeten worden\n- Een logo of foto's die er nog niet zijn\n- Feedback die van meerdere mensen moet komen en lang op zich laat wachten\n- Nieuwe wensen halverwege het project\n\nNieuwe wensen zijn geen probleem, maar ze schuiven de planning op. Daarom leggen we vooraf vast wat er gebouwd wordt.`,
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
          body: `Having a website built follows four steps:\n- **Introduction**: we discuss your goals, your brand and what your customers need\n- **Design**: you see the design before we build and can adjust it\n- **Build**: we build a fast, findable site that works on every screen\n- **Launch**: the site goes live and we stay available for questions\n\nThe build itself is often not the longest part. A lot of time goes into coordination: waiting for copy, images and feedback.`,
        },
        {
          heading: "What slows a project down",
          body: `Common delays have little to do with technology:\n- Copy that still needs to be written\n- A logo or photos that don't exist yet\n- Feedback that has to come from several people and takes a long time\n- New wishes halfway through the project\n\nNew wishes are no problem, but they push the schedule. That's why we agree up front what will be built.`,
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
          body: `Zodra je website klanten moet opleveren, merk je de beperkingen:\n- **Snelheid**: sites uit een bouwer kunnen extra code meeladen, wat de laadtijd kan vergroten en zo kan meespelen in je positie in Google\n- **Herkenbaarheid**: templates worden door veel bedrijven gebruikt, waardoor je site lijkt op die van anderen\n- **Vrijheid**: wil je iets wat de bouwer niet ondersteunt, dan zijn je mogelijkheden beperkt\n- **Afhankelijkheid**: je site zit vast aan het platform en verhuizen kan lastig zijn\n- **Doorlopende kosten**: je betaalt zolang je site online staat\n\nHoe [Core Web Vitals](/blog/core-web-vitals-uitgelegd) je positie in Google beïnvloeden, lees je in een eerder artikel.`,
        },
        {
          heading: "Wanneer laten maken loont",
          body: `Een website laten maken loont als:\n- Je site aanvragen, telefoontjes of offertes moet opleveren\n- Je gevonden wilt worden op zoekwoorden waar concurrenten ook op zitten\n- Je een professionele eerste indruk wilt maken met een eigen ontwerp\n- Je tijd beter besteed is aan je bedrijf dan aan je website\n\nBij ons krijg je daarbij een eigen ontwerp, groene scores in Lighthouse als doel en toegankelijkheid volgens WCAG AA als standaard. Lees meer bij [website laten maken](/website-laten-maken).`,
        },
        {
          heading: "Websitebouwer of website op maat: de verschillen",
          body: `| | Websitebouwer | Website op maat |\n|---|---|---|\n| Kosten | Maandelijks abonnement, plus je eigen tijd | Eenmalig: basiswebsite vanaf €495, op maat in overleg |\n| Ontwerp | Template, lijkt vaak op andere sites | Eigen ontwerp rond jouw merk |\n| Snelheid | Kan extra code meeladen | Licht gebouwd, we streven naar Lighthouse 90+ |\n| Vrijheid | Beperkt tot wat de bouwer ondersteunt | Gebouwd op wat je bedrijf nodig heeft |\n| Eigendom | Vast aan het platform | Alle bestanden worden aan je overgedragen |\n| Jouw tijd | Je bouwt en onderhoudt zelf | Wij bouwen; onderhoud kan vanaf €49 per maand |\n\nBij een websitebouwer betaal je een abonnement, plus je eigen tijd om de site te bouwen en bij te houden. Die tijd wordt vaak vergeten.\n\nEen basiswebsite (één pagina) begint bij ons bij **€495 excl. btw**, eenmalig, met hosting inbegrepen. Een website op maat prijzen we in overleg. Onderhoud is optioneel, vanaf €49 per maand. Alle pakketten staan op de [prijzenpagina](/prijzen).`,
        },
        {
          heading: "Onze conclusie",
          body: `Zoek je alleen een online visitekaartje en heb je er zelf tijd voor, begin dan gerust met een websitebouwer. Moet je website klanten opleveren, dan is een site op maat meestal de betere investering: vaak sneller, beter vindbaar en helemaal van jou.`,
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
          body: `As soon as your website needs to bring in customers, you notice the limits:\n- **Speed**: builder sites can load extra code, which can increase load time and so can play a part in your position in Google\n- **Recognisability**: templates are used by many businesses, so your site looks like others\n- **Freedom**: if you want something the builder doesn't support, your options are limited\n- **Dependence**: your site is tied to the platform and moving can be difficult\n- **Ongoing costs**: you pay for as long as your site is online\n\nHow [Core Web Vitals](/blog/core-web-vitals-uitgelegd) affect your position in Google is explained in an earlier article.`,
        },
        {
          heading: "When having it built pays off",
          body: `Having a website built pays off if:\n- Your site needs to bring in enquiries, calls or quote requests\n- You want to rank for keywords your competitors also target\n- You want to make a professional first impression with a design of your own\n- Your time is better spent on your business than on your website\n\nWith us you get a design of your own, green Lighthouse scores as a goal and WCAG AA accessibility as standard. Read more on [custom website design](/website-laten-maken).`,
        },
        {
          heading: "Website builder or custom website: the differences",
          body: `| | Website builder | Custom website |\n|---|---|---|\n| Cost | Monthly subscription, plus your own time | One-off: basic website from €495, custom by arrangement |\n| Design | Template, often looks like other sites | A design of your own around your brand |\n| Speed | Can load extra code | Lightweight, we aim for Lighthouse 90+ |\n| Freedom | Limited to what the builder supports | Built around what your business needs |\n| Ownership | Tied to the platform | All files are handed over to you |\n| Your time | You build and maintain it yourself | We build it; maintenance from €49 per month |\n\nWith a website builder you pay a subscription, plus your own time to build and maintain the site. That time is often forgotten.\n\nA basic website (one page) starts at **€495 excl. VAT** with us, one-off, with hosting included. A custom website is priced by arrangement. Maintenance is optional, from €49 per month. All packages are on the [pricing page](/prijzen).`,
        },
        {
          heading: "Our conclusion",
          body: `If you're only looking for an online business card and have the time yourself, feel free to start with a website builder. If your website needs to bring in customers, a custom site is usually the better investment: often faster, more findable and entirely yours.`,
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
        "Een klantportaal (klantenportaal) is een beveiligde omgeving voor je klanten. Wat het is, voorbeelden per branche, functies, voordelen en hoe je begint.",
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
          body: `Een goed klantportaal kan aan twee kanten iets opleveren.\n\n**Voor jou en je team:**\n- Minder terugkerende vragen over de status, een factuur of een document\n- Minder handwerk: geen bijlagen meer opzoeken en doormailen\n- Alle informatie per klant op één plek, in plaats van verspreid over mailboxen en spreadsheets\n- Minder fouten, omdat iedereen met dezelfde gegevens werkt\n\n**Voor je klant:**\n- Informatie is altijd beschikbaar, ook 's avonds en in het weekend\n- Geen gezoek in oude mails naar die ene bijlage\n- Meer overzicht en vertrouwen: de klant ziet wat er voor hem gebeurt\n\nDaarnaast maakt een eigen portaal een professionele indruk. Het laat zien dat je je zaken op orde hebt, en dat kan helpen om klanten te houden.`,
        },
        {
          heading: "Valkuilen om te vermijden",
          body: `Een klantportaal is geen garantie voor succes. Dit gaat het vaakst mis:\n\n- **Te veel in één keer**: een portaal met twintig functies duurt lang om te bouwen, terwijl klanten er maar een paar gebruiken\n- **Inloggen is een drempel**: als klanten hun wachtwoord steeds kwijt zijn, bellen ze alsnog. Maak inloggen eenvoudig, bijvoorbeeld met een inloglink per mail\n- **Oude informatie**: staat de status in het portaal niet goed, dan vertrouwt de klant het niet meer. Koppel het waar het kan aan je bestaande systemen\n- **Niemand weet ervan**: vertel klanten dat het portaal bestaat en verwijs er in je mails naar, anders blijft het leeg\n- **Slecht op mobiel**: veel klanten openen een link uit de mail op hun telefoon. Werkt het daar niet goed, dan haken ze af`,
        },
        {
          heading: "Standaardpakket of maatwerk?",
          body: `Veel CRM- en boekhoudpakketten hebben een ingebouwd klantportaal. Dat kan prima zijn, maar het past niet altijd.\n\n| | Standaardportaal | Klantportaal op maat |\n|---|---|---|\n| Snel beginnen | Ja, direct te gebruiken | Eerst bouwen, wel met een duidelijke planning |\n| Past bij je werkproces | Jij past je aan het pakket aan | Het portaal past zich aan jou aan |\n| Eigen uitstraling | Beperkt, vaak met het logo van het pakket | Volledig in je eigen huisstijl |\n| Koppelingen | Alleen met wat het pakket ondersteunt | Met de systemen die jij gebruikt |\n| Kosten | Vaak een licentie per gebruiker per maand | Eenmalige bouw, plus hosting en onderhoud |\n\nWerkt je bedrijf grotendeels zoals het pakket het bedoeld heeft, begin dan met het standaardportaal. Werk je om het pakket heen, of wil je verschillende systemen samenbrengen, dan is een [klantportaal op maat](/klantportaal-laten-maken) vaak de betere keuze.`,
        },
        {
          heading: "Veiligheid en privacy (AVG)",
          body: `In een klantportaal staan persoonsgegevens en vaak vertrouwelijke documenten. Dat vraagt om zorgvuldigheid:\n\n- Elke klant ziet alleen zijn eigen gegevens, en dat wordt bij elke aanvraag op de server gecontroleerd\n- Wachtwoorden horen nooit leesbaar te worden opgeslagen, en tweestapsverificatie hoort mogelijk te zijn\n- Alle verkeer loopt versleuteld via HTTPS\n- Er worden alleen gegevens bewaard die echt nodig zijn, en niet langer dan nodig\n- Er wordt bijgehouden wie wat heeft bekeken of gewijzigd\n\nWerk je met een partij die het portaal voor je host, dan moet je volgens de AVG (artikel 28) schriftelijke afspraken met die partij maken, meestal in een verwerkersovereenkomst.`,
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
          body: `A good client portal can deliver on two sides.\n\n**For you and your team:**\n- Fewer recurring questions about a status, invoice or document\n- Less manual work: no more looking up and forwarding attachments\n- All information per customer in one place, instead of scattered across inboxes and spreadsheets\n- Fewer mistakes, because everyone works with the same data\n\n**For your customer:**\n- Information is always available, including evenings and weekends\n- No searching through old emails for that one attachment\n- More overview and trust: the customer sees what's being done for them\n\nOn top of that, a portal of your own makes a professional impression. It shows you have things in order, which can help you keep customers.`,
        },
        {
          heading: "Pitfalls to avoid",
          body: `A client portal is no guarantee of success. This is what goes wrong most often:\n\n- **Too much at once**: a portal with twenty features takes long to build, while customers only use a few\n- **Logging in is a hurdle**: if customers keep losing their password, they call anyway. Make logging in easy, for example with a login link by email\n- **Outdated information**: if the status in the portal is wrong, customers stop trusting it. Connect it to your existing systems where possible\n- **Nobody knows about it**: tell customers the portal exists and link to it in your emails, or it stays empty\n- **Poor on mobile**: many customers open a link from an email on their phone. If it doesn't work well there, they give up`,
        },
        {
          heading: "Off-the-shelf or custom?",
          body: `Many CRM and accounting packages include a client portal. That can be fine, but it doesn't always fit.\n\n| | Off-the-shelf portal | Custom client portal |\n|---|---|---|\n| Quick start | Yes, ready to use | Built first, with a clear schedule |\n| Fits your process | You adapt to the package | The portal adapts to you |\n| Own branding | Limited, often with the package's logo | Fully in your own style |\n| Integrations | Only what the package supports | With the systems you use |\n| Costs | Often a licence per user per month | One-off build, plus hosting and maintenance |\n\nIf your business largely works the way the package intends, start with the built-in portal. If you work around the package, or want to bring several systems together, a [custom client portal](/klantportaal-laten-maken) is often the better choice.`,
        },
        {
          heading: "Security and privacy (GDPR)",
          body: `A client portal holds personal data and often confidential documents. That calls for care:\n\n- Every customer only sees their own data, and the server checks that on every request\n- Passwords should never be stored in readable form, and two-factor authentication should be available\n- All traffic is encrypted via HTTPS\n- Only data that's really needed is stored, and no longer than necessary\n- There is a record of who viewed or changed what\n\nIf a third party hosts the portal for you, the GDPR (Article 28) requires written agreements with that party, usually in a data processing agreement.`,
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
        "LCP, INP en CLS klinken als jargon, maar Google gebruikt ze om de ervaring op je site te beoordelen. We leggen uit wat ze betekenen en hoe je ze verbetert.",
      excerpt:
        "Google beoordeelt websites niet alleen op content, maar ook op hoe ze aanvoelen. Drie meetwaarden laten zien of jouw site snel en stabiel genoeg aanvoelt.",
      sections: [
        {
          heading: "Wat zijn Core Web Vitals?",
          body: `Core Web Vitals zijn drie meetwaarden die Google gebruikt om de gebruikerservaring van een website te beoordelen. Ze zijn onderdeel van het zogeheten Page Experience-signaal, dat meeweegt in het bepalen van je positie in de zoekresultaten.\n\nDe drie waarden zijn LCP, INP en CLS. Elk meet een ander aspect van hoe een pagina aanvoelt voor de bezoeker: hoe snel de pagina zichtbaar wordt, hoe snel hij reageert op interactie, en hoe stabiel de layout is tijdens het laden.`,
        },
        {
          heading: "LCP: Largest Contentful Paint",
          body: `LCP meet hoe lang het duurt voordat het grootste zichtbare element op de pagina volledig geladen is. Dat is vaak een grote afbeelding, een video of een grote koptekst.\n\nGoogle hanteert de volgende normen ([web.dev](https://web.dev/articles/vitals)); minstens 75% van de paginabezoeken moet eraan voldoen:\n- Goed: onder 2,5 seconden\n- Verbetering nodig: 2,5 tot 4 seconden\n- Slecht: meer dan 4 seconden\n\nEen trage LCP betekent dat bezoekers lang naar een lege of half-geladen pagina staren. Dat verhoogt de kans dat ze afhaken voordat ze iets hebben gezien. Wij houden de LCP laag met slimme preloads, geoptimaliseerde afbeeldingen en een lichtgewicht opbouw.`,
        },
        {
          heading: "INP: Interaction to Next Paint",
          body: `INP verving in 2024 de oudere FID-meting en is preciezer. Het meet hoe snel de browser reageert nadat een gebruiker iets doet, zoals klikken op een knop of een formulierveld aanraken.\n\nEen goede INP ligt onder de 200 milliseconden. Als jouw site traag reageert op klikken, voelt dat onprofessioneel, ook al laadt de pagina zelf snel. Het is vergelijkbaar met een winkelmedewerker die drie seconden wacht voordat hij antwoord geeft.\n\nEen hoge INP ontstaat vaak door te veel JavaScript dat het hoofdthread blokkeert. Wij bouwen met React en [Static Site Generation (SSG)](/blog/ssg-vs-ssr-razendsnel-website), waardoor de interactieve code zo klein en snel mogelijk is.`,
        },
        {
          heading: "CLS: Cumulative Layout Shift",
          body: `CLS meet hoeveel de pagina-inhoud verschuift terwijl de pagina laadt. Ken je dat irritante moment waarop je op een knop wil klikken, maar de pagina plotseling verschuift en je op iets anders klikt? Dat is een hoge CLS.\n\nEen score onder 0,1 is goed. Boven 0,25 is slecht.\n\nCLS ontstaat door afbeeldingen zonder vaste afmetingen, advertenties die laat inladen, of lettertypen die een andere ruimte innemen dan het fallback-lettertype. Wij reserveren altijd ruimte voor afbeeldingen en lettertypen voordat ze laden, zodat de layout zo min mogelijk verschuift.`,
        },
        {
          heading: "Waarom zijn Core Web Vitals belangrijk voor jouw bedrijf?",
          body: `Google gebruikt Core Web Vitals in zijn [rankingsystemen](https://developers.google.com/search/docs/appearance/page-experience). Een goede score garandeert geen toppositie, want relevante inhoud blijft het zwaarst wegen. Bij concurrenten met vergelijkbare inhoud kan een betere gebruikerservaring wel helpen.\n\nDaarnaast merk je het in je conversie. Volgens een analyse van Google Chrome haken bezoekers **24% minder vaak** af voordat de pagina geladen is op sites die aan de Core Web Vitals voldoen ([Chromium Blog, 2020](https://blog.chromium.org/2020/05/the-science-behind-web-vitals.html)). En in onderzoek in opdracht van Google (door Deloitte en 55) steeg de conversie bij retailers met **8,4%** toen hun mobiele site **0,1 seconde** sneller werd ([web.dev](https://web.dev/case-studies/milliseconds-make-millions)). Dat zijn gemiddelden voor grote merken; jouw resultaat kan anders uitvallen.\n\nKort gezegd: een snelle site kan zichzelf terugverdienen. Daarom bouwen we elke [website op maat](/website-laten-maken) met snelheid als uitgangspunt.`,
        },
        {
          heading: "Hoe meet je jouw Core Web Vitals?",
          body: `Het makkelijkste startpunt is Google PageSpeed Insights. Voer je URL in en je krijgt direct een score voor zowel mobiel als desktop, met uitleg over wat er verbeterd kan worden.\n\nVoor een dieper beeld kun je de Search Console gebruiken. Onder "Ervaring" (Core Web Vitals) zie je de werkelijke scores van echte bezoekers op jouw site, opgesplitst per pagina. Wil je weten hoe PageSpeed Insights tot een score komt? Lees [wat een Lighthouse-score is](/blog/wat-is-een-lighthouse-score).\n\nAls je wil weten hoe jouw huidige site scoort en wat er beter kan, neem dan contact op. We kijken het gratis voor je door.`,
        },
      ],
    },
    en: {
      category: "Performance",
      imageAlt: "Performance metrics dashboard on a screen",
      title: "Core Web Vitals explained: what Google really measures",
      metaDescription:
        "LCP, INP and CLS sound like jargon, but Google uses them to assess the experience on your site. We explain what they mean and how to improve them.",
      excerpt:
        "Google judges websites not just on content, but on how they feel to use. Three metrics show whether your site feels fast and stable enough.",
      sections: [
        {
          heading: "What are Core Web Vitals?",
          body: `Core Web Vitals are three metrics Google uses to assess the user experience of a website. They are part of the so-called Page Experience signal, which factors into where your site appears in search results.\n\nThe three metrics are LCP, INP and CLS. Each one measures a different aspect of how a page feels for the visitor: how quickly the page becomes visible, how quickly it responds to interaction, and how stable the layout is while loading.`,
        },
        {
          heading: "LCP: Largest Contentful Paint",
          body: `LCP measures how long it takes for the largest visible element on the page to fully load. That is usually a large image, a video or a big heading.\n\nGoogle's benchmarks are ([web.dev](https://web.dev/articles/vitals)); at least 75% of page visits should meet them:\n- Good: under 2.5 seconds\n- Needs improvement: 2.5 to 4 seconds\n- Poor: more than 4 seconds\n\nA slow LCP means visitors stare at an empty or half-loaded page for too long, which increases the chance they leave before seeing anything. We keep LCP low with smart preloads, optimised images and a lightweight build.`,
        },
        {
          heading: "INP: Interaction to Next Paint",
          body: `INP replaced the older FID measurement in 2024 and is more precise. It measures how quickly the browser responds after a user does something, such as clicking a button or tapping a form field.\n\nA good INP is under 200 milliseconds. If your site is slow to respond to clicks, it feels unprofessional, even if the page itself loads quickly. Think of a shop assistant who waits three seconds before answering a question.\n\nA high INP is often caused by too much JavaScript blocking the main thread. We build with React and [Static Site Generation (SSG)](/blog/ssg-vs-ssr-razendsnel-website), keeping the interactive code as small and fast as possible.`,
        },
        {
          heading: "CLS: Cumulative Layout Shift",
          body: `CLS measures how much the page content shifts while the page is loading. You know that frustrating moment when you are about to click a button, but the page jumps and you click something else instead? That is a high CLS.\n\nA score below 0.1 is good. Above 0.25 is poor.\n\nCLS is caused by images without fixed dimensions, ads that load late, or fonts that take up different space than the fallback font. We always reserve space for images and fonts before they load, so the layout shifts as little as possible.`,
        },
        {
          heading: "Why do Core Web Vitals matter for your business?",
          body: `Google uses Core Web Vitals in its [ranking systems](https://developers.google.com/search/docs/appearance/page-experience). A good score doesn't guarantee a top position, because relevant content still weighs most. Against competitors with comparable content, a better user experience can help.\n\nYou also notice it in your conversion. According to an analysis by Google Chrome, visitors are **24% less likely** to leave before the page has loaded on sites that meet the Core Web Vitals ([Chromium Blog, 2020](https://blog.chromium.org/2020/05/the-science-behind-web-vitals.html)). And in research commissioned by Google (by Deloitte and 55), retailers' conversion rose by **8.4%** when their mobile site became **0.1 second** faster ([web.dev](https://web.dev/case-studies/milliseconds-make-millions)). Those are averages for large brands; your result may differ.\n\nIn short: a fast site can pay for itself. That is why we build every [custom website](/website-laten-maken) with speed as a starting point.`,
        },
        {
          heading: "How do you measure your Core Web Vitals?",
          body: `The easiest starting point is Google PageSpeed Insights. Enter your URL and you instantly get a score for both mobile and desktop, with an explanation of what can be improved.\n\nFor a deeper view, you can use Search Console. Under the "Experience" tab you can see real scores from actual visitors to your site, broken down per page. Want to know how PageSpeed Insights arrives at a score? Read [what a Lighthouse score is](/blog/wat-is-een-lighthouse-score).\n\nIf you want to know how your current site scores and what could be better, get in touch. We will review it for free.`,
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
          body: `**WCAG** staat voor **Web Content Accessibility Guidelines**: internationale richtlijnen die beschrijven hoe je een website bruikbaar maakt voor iedereen, ook voor mensen met een visuele, auditieve, motorische of cognitieve beperking.\n\nDe huidige versie is **WCAG 2.2** ([W3C](https://www.w3.org/TR/WCAG22/)), gepubliceerd in oktober 2023. De richtlijnen kennen drie niveaus: A, AA en AAA. **Niveau AA** is de norm waar wetgeving naar verwijst, en het niveau waar de meeste websites op mikken.\n\nVoor overheidswebsites is WCAG verplicht. Sinds 28 juni 2025 geldt via de Europese toegankelijkheidswet (European Accessibility Act) ook voor veel bedrijven een toegankelijkheidsplicht, bijvoorbeeld voor webshops. Voor een gewone bedrijfswebsite is het meestal geen wettelijke plicht, maar wel verstandig.`,
        },
        {
          heading: "Waar staat WCAG voor en wie maakt het?",
          body: `WCAG wordt opgesteld door het **W3C**, de organisatie die ook de standaarden voor HTML en CSS beheert. Binnen het W3C werkt het Web Accessibility Initiative (WAI) aan toegankelijkheid.\n\nDe richtlijnen zijn in de loop der jaren uitgebreid:\n\n| Versie | Jaar | Wat er veranderde |\n|---|---|---|\n| WCAG 2.0 | 2008 | De basis: de vier principes en de niveaus A, AA en AAA |\n| WCAG 2.1 | 2018 | Extra eisen voor mobiel, slechtzienden en mensen met een cognitieve beperking |\n| WCAG 2.2 | 2023 | Extra eisen voor focus, klikdoelen, formulieren en inloggen |\n\nElke nieuwe versie bouwt voort op de vorige. Voldoet je site aan WCAG 2.2 AA, dan voldoet hij in de praktijk ook aan 2.1 AA en 2.0 AA. Alleen criterium 4.1.1 (Parsing), dat in 2.2 is vervallen, kan bij oudere eisen nog apart gevraagd worden. Aan WCAG 3.0 wordt gewerkt, maar dat is nog geen officiële standaard.`,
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
          body: `Dat hangt af van wie je bent en wat je online doet.\n\n**Overheid en publieke instellingen**\n\nVoor websites en apps van de overheid geldt in Nederland het Besluit digitale toegankelijkheid overheid. Zij moeten voldoen aan de Europese norm EN 301 549, die verwijst naar WCAG AA, en een toegankelijkheidsverklaring publiceren.\n\n**Bedrijven: de European Accessibility Act**\n\nSinds **28 juni 2025** geldt de Europese toegankelijkheidsrichtlijn (EU-richtlijn 2019/882) voor een aantal producten en diensten die bedrijven aan consumenten leveren. Voor websites gaat het onder meer om:\n\n- Webshops en andere vormen van online verkoop aan consumenten\n- Bankdiensten voor consumenten\n- E-books en de software om ze te lezen\n- Diensten rond personenvervoer, zoals online tickets kopen\n\nMicro-ondernemingen die diensten leveren, met minder dan 10 medewerkers en een jaaromzet of balanstotaal van maximaal 2 miljoen euro, zijn van deze plicht uitgezonderd.\n\n**Een gewone bedrijfswebsite**\n\nIs je site vooral een visitekaartje, zonder online verkoop aan consumenten, dan ben je meestal niet wettelijk verplicht om aan WCAG te voldoen. Het blijft wel slim: je sluit geen klanten uit, en een toegankelijke site is vaak ook beter vindbaar.\n\nDit is een algemene uitleg en geen juridisch advies. Twijfel je of de wet voor jouw situatie geldt, kijk dan op [digitoegankelijk.nl](https://www.digitoegankelijk.nl) of vraag een jurist.`,
        },
        {
          heading: "Wie heeft er baat bij?",
          body: `Toegankelijkheid gaat over een grotere groep dan je misschien denkt. Volgens het [CBS](https://www.cbs.nl/nl-nl/nieuws/2026/06/1-miljoen-mensen-voelen-zich-ernstig-beperkt) voelt ongeveer 1 miljoen Nederlanders zich ernstig beperkt, en veel meer mensen hebben een lichtere beperking. De groep die er dagelijks baat bij heeft is nog groter:\n\n- Blinde en slechtziende bezoekers die een schermlezer of vergroting gebruiken\n- Mensen die geen muis kunnen gebruiken en met het toetsenbord navigeren\n- Ouderen die kleine letters of weinig contrast slecht lezen\n- Mensen met een tijdelijke beperking, zoals een gebroken arm\n- Iedereen die in fel zonlicht op een telefoon kijkt, of een video zonder geluid bekijkt in de trein\n\nKan iemand je site niet gebruiken, dan haakt hij waarschijnlijk af. Een toegankelijke site is daarom simpelweg een betere site, voor iedereen.`,
        },
        {
          heading: "Leesbaarheid: schrijf in begrijpelijke taal",
          body: `Toegankelijk is meer dan techniek. Ook de tekst moet te begrijpen zijn. WCAG vraagt op het hoogste niveau (AAA) dat tekst begrijpelijk is voor wie alleen onderbouw voortgezet onderwijs heeft gehad, of dat er een eenvoudiger versie is.\n\nIn Nederland wordt vaak **taalniveau B1** aangeraden: korte zinnen, gewone woorden en één boodschap per alinea. Een paar vuistregels:\n\n- Schrijf korte zinnen, liefst onder de vijftien woorden\n- Gebruik woorden die je ook in een gesprek zou gebruiken, en leg vaktermen uit\n- Zet de belangrijkste informatie bovenaan\n- Gebruik tussenkoppen en opsommingen, zodat de tekst goed te scannen is`,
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
          body: `Elke [website op maat](/website-laten-maken) bouwen we volgens WCAG AA. Dat toetsen we tijdens de bouw met automatische tests en met de hand, met toetsenbord en schermlezer. Geen enkele test vindt alles, dus heb je toch een probleem gevonden, laat het ons weten. We werken op dezelfde manier aan de [webapplicaties](/webapplicatie-laten-maken) en klantportalen die we maken.\n\nWil je weten hoe toegankelijk je huidige site is? [Neem contact op](/contact), dan kijken we vrijblijvend mee.`,
        },
      ],
    },
    en: {
      category: "Accessibility",
      imageAlt: "Person using a website on a laptop",
      title: "WCAG explained: what is WCAG 2.2 AA and does it apply to you?",
      metaDescription:
        "What is WCAG and what does level AA require? An explanation of WCAG 2.2, the European Accessibility Act and a checklist for your website.",
      excerpt:
        "WCAG is the international standard for accessible websites. Read what it stands for, what levels A, AA and AAA mean, what's new in WCAG 2.2, whether it's mandatory for your business and how to check your own site.",
      sections: [
        {
          heading: "Short answer",
          body: `**WCAG** stands for **Web Content Accessibility Guidelines**: international guidelines that describe how to make a website usable for everyone, including people with a visual, auditory, motor or cognitive disability.\n\nThe current version is **WCAG 2.2** ([W3C](https://www.w3.org/TR/WCAG22/)), published in October 2023. The guidelines have three levels: A, AA and AAA. **Level AA** is the standard that legislation refers to, and the level most websites aim for.\n\nFor government websites WCAG is mandatory. Since 28 June 2025, the European Accessibility Act also requires many businesses to be accessible, for example webshops. For an ordinary business website it's usually not a legal requirement, but it is a smart choice.`,
        },
        {
          heading: "What does WCAG stand for and who makes it?",
          body: `WCAG is written by the **W3C**, the organisation that also maintains the standards for HTML and CSS. Within the W3C, the Web Accessibility Initiative (WAI) works on accessibility.\n\nThe guidelines have been extended over the years:\n\n| Version | Year | What changed |\n|---|---|---|\n| WCAG 2.0 | 2008 | The foundation: the four principles and levels A, AA and AAA |\n| WCAG 2.1 | 2018 | Extra requirements for mobile, low vision and cognitive disabilities |\n| WCAG 2.2 | 2023 | Extra requirements for focus, target size, forms and logging in |\n\nEach new version builds on the previous one. If your site meets WCAG 2.2 AA, in practice it also meets 2.1 AA and 2.0 AA. Only criterion 4.1.1 (Parsing), which was removed in 2.2, may still be asked for separately under older requirements. WCAG 3.0 is being worked on, but isn't an official standard yet.`,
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
          body: `That depends on who you are and what you do online.\n\n**Government and public bodies**\n\nIn the Netherlands, government websites and apps must meet the European standard EN 301 549, which refers to WCAG AA, and publish an accessibility statement.\n\n**Businesses: the European Accessibility Act**\n\nSince **28 June 2025**, the European Accessibility Act (EU Directive 2019/882) applies to a number of products and services that businesses provide to consumers. For websites this includes:\n\n- Webshops and other online sales to consumers\n- Consumer banking services\n- E-books and the software to read them\n- Passenger transport services, such as buying tickets online\n\nMicro-enterprises providing services, with fewer than 10 employees and an annual turnover or balance sheet total of no more than 2 million euros, are exempt.\n\n**An ordinary business website**\n\nIf your site is mainly a business card, without online sales to consumers, you're usually not legally required to meet WCAG. It's still smart: you don't exclude customers, and an accessible site is often easier to find too.\n\nThis is a general explanation, not legal advice. If you're unsure whether the law applies to you, check [digitoegankelijk.nl](https://www.digitoegankelijk.nl) or ask a lawyer.`,
        },
        {
          heading: "Who benefits?",
          body: `Accessibility concerns a larger group than you might think. According to [CBS](https://www.cbs.nl/nl-nl/nieuws/2026/06/1-miljoen-mensen-voelen-zich-ernstig-beperkt), about 1 million people in the Netherlands feel severely limited, and many more have a milder limitation. The group that benefits every day is even larger:\n\n- Blind and partially sighted visitors using a screen reader or magnification\n- People who can't use a mouse and navigate with the keyboard\n- Older people who struggle with small text or low contrast\n- People with a temporary impairment, such as a broken arm\n- Anyone looking at a phone in bright sunlight, or watching a video without sound on the train\n\nIf someone can't use your site, they will probably leave. An accessible site is simply a better site, for everyone.`,
        },
        {
          heading: "Readability: write in plain language",
          body: `Accessibility is more than technology. The text must be understandable too. At its highest level (AAA), WCAG asks that text can be understood by someone with only lower secondary education, or that a simpler version is available.\n\nIn the Netherlands, **language level B1** is often recommended: short sentences, everyday words and one message per paragraph. A few rules of thumb:\n\n- Write short sentences, preferably under fifteen words\n- Use words you'd use in conversation, and explain jargon\n- Put the most important information first\n- Use subheadings and lists, so the text is easy to scan`,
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
          body: `We build every [custom website](/website-laten-maken) to WCAG AA. We check this during the build with automated tests and by hand, with keyboard and screen reader. No test finds everything, so if you do spot a problem, let us know. We work the same way on the [web applications](/webapplicatie-laten-maken) and client portals we build.\n\nWant to know how accessible your current site is? [Get in touch](/contact) and we'll take a look, without obligation.`,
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
          body: `Bij SSG worden alle pagina's van tevoren gebouwd, bij het deployen van de website. De HTML-bestanden liggen klaar op een CDN (Content Delivery Network) en worden direct naar de bezoeker gestuurd, zonder serververwerking.\n\nHet resultaat: pagina's laden meestal erg snel, want er is geen server die per bezoek werk moet doen. Ze worden geserveerd vanuit een datacenter in de buurt van de bezoeker.\n\nWij bouwen onze websites met [React](/blog/waarom-wij-react-gebruiken) en Vite, gecombineerd met SSG. De pagina's worden statisch gegenereerd bij elke deploy en geserveerd via een wereldwijd CDN. Dat is een belangrijke reden dat we streven naar groene scores in Lighthouse.`,
        },
        {
          heading: "Wanneer kies je voor welke aanpak?",
          body: `**Kies SSG als:**\n- De inhoud van je site weinig verandert (bedrijfswebsite, portfolio, landingspagina)\n- Snelheid en SEO topprioriteit zijn\n- Je geen realtime data nodig hebt\n\n**Kies SSR als:**\n- De inhoud per gebruiker verschilt (ingelogde accounts, persoonlijke dashboards)\n- Je een grote webshop hebt met veel dynamische productpagina's\n- De data elk moment kan veranderen\n\nVoor de meeste bedrijfswebsites, portfoliosites en marketingpagina's is SSG de betere keuze. Meestal sneller en goedkoper om te hosten, en de HTML staat direct klaar voor zoekmachines. Hoe Google die snelheid meet, lees je in [Core Web Vitals uitgelegd](/blog/core-web-vitals-uitgelegd).`,
        },
        {
          heading: "Wat betekent dit voor jouw website?",
          body: `Wil je een [bedrijfswebsite laten maken](/website-laten-maken) of een landingspagina? Dan is SSG meestal de juiste techniek. Je hoeft geen dure serverinfrastructuur te onderhouden, en de site laadt vaak sneller dan bij SSR.\n\nBij BlueStar Development bouwen we standaard met SSG voor marketingwebsites en bedrijfssites. Voor web-applicaties die dynamische data vereisen, schakelen we over naar een hybride aanpak of SSR waar nodig.\n\nWil je weten welke aanpak voor jouw project het beste is? Neem contact op voor een vrijblijvend gesprek.`,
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
          body: `With SSG, all pages are built in advance, at the time the website is deployed. The HTML files sit ready on a CDN (Content Delivery Network) and are sent directly to the visitor, without any server processing.\n\nThe result: pages usually load very fast because no server has to do work for each visit. They are served from a data centre near the visitor.\n\nWe build our websites with [React](/blog/waarom-wij-react-gebruiken) and Vite, combined with SSG. Pages are statically generated at every deploy and served via a global CDN. That is a key reason we aim for green scores in Lighthouse.`,
        },
        {
          heading: "When do you choose which approach?",
          body: `**Choose SSG when:**\n- Your site's content changes infrequently (business website, portfolio, landing page)\n- Speed and SEO are top priorities\n- You do not need real-time data\n\n**Choose SSR when:**\n- Content differs per user (logged-in accounts, personal dashboards)\n- You run a large webshop with many dynamic product pages\n- Data can change at any moment\n\nFor most business websites, portfolio sites and marketing pages, SSG is the better choice. Usually faster and cheaper to host, and the HTML is ready for search engines straight away. How Google measures that speed is explained in [Core Web Vitals explained](/blog/core-web-vitals-uitgelegd).`,
        },
        {
          heading: "What does this mean for your website?",
          body: `Want a [business website built](/website-laten-maken) or a landing page? Then SSG is usually the right technique. You do not need to maintain expensive server infrastructure, and the site often loads faster than with SSR.\n\nAt BlueStar Development we build with SSG as standard for marketing websites and business sites. For web applications that require dynamic data, we switch to a hybrid approach or SSR where needed.\n\nWant to know which approach suits your project best? Get in touch for a no-obligation conversation.`,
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
        "Een hoge Lighthouse-score klinkt indrukwekkend, maar wat meet het precies en waarom zou jij er als ondernemer om geven?",
      sections: [
        {
          heading: "Wat is Google Lighthouse?",
          body: `Google Lighthouse is een open-source tool van Google die de kwaliteit van webpagina's analyseert. Je vindt hem ingebouwd in de Chrome browser (via Developer Tools) en online via pagespeed.web.dev.\n\nLighthouse geeft scores op vier categorieën: Performance, Accessibility, Best Practices en SEO. Elke categorie scoort van 0 tot 100. Een score van 90 of hoger geldt als goed ([Chrome for Developers](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring)).`,
        },
        {
          heading: "Wat meet elke categorie?",
          body: `**Performance** meet hoe snel de pagina laadt en reageert. Dit zijn onder meer LCP en CLS (twee van de Core Web Vitals) plus aanvullende snelheidsmetrics. Een lage performance-score betekent dat bezoekers lang moeten wachten.\n\n**Accessibility** meet hoe goed de site werkt voor mensen met een beperking. Denk aan voldoende kleurcontrast, toetsenbordnavigatie en alt-teksten.\n\n**Best Practices** controleert technische kwaliteitsindicatoren: HTTPS, veilige links, moderne APIs, geen browserfouten in de console.\n\n**SEO** kijkt naar de basisfactoren die Google nodig heeft: meta-beschrijvingen, leesbare tekst, correcte robots.txt, en links met goede ankerteksten.`,
        },
        {
          heading: "Hoe werken wij aan een hoge score?",
          body: `Een hoge Lighthouse-score is geen toeval. Het vraagt om bewuste technische keuzes bij elke stap van de bouw:\n\n- Afbeeldingen worden geconverteerd naar WebP-formaat en voorzien van de juiste dimensies\n- JavaScript wordt opgesplitst zodat alleen de code die nodig is voor de huidige pagina geladen wordt\n- Lettertypen worden lokaal gehost met font-display: swap\n- Alle afbeeldingen krijgen beschrijvende alt-teksten\n- De site wordt gebouwd als statische HTML ([SSG](/blog/ssg-vs-ssr-razendsnel-website)), wat de laadtijd flink kan verkorten\n- Caching-headers zijn ingesteld zodat terugkerende bezoekers niets opnieuw hoeven te laden\n\nHet resultaat: we streven op alle vier de categorieën naar een Lighthouse-score van 90 of hoger. Wat je site precies scoort, hangt af van de inhoud en de opzet.`,
        },
        {
          heading: "Waarom zou jij als ondernemer om Lighthouse geven?",
          body: `Ten eerste: Google weegt de snelheid van je site mee in de zoekresultaten, via de [Core Web Vitals](/blog/core-web-vitals-uitgelegd) die bij echte bezoekers worden gemeten. Lighthouse meet in een testomgeving: de Performance-score geeft een indicatie, maar kan afwijken van wat echte bezoekers ervaren.\n\nTen tweede: een trage site kost klanten. Volgens Google wordt **53% van de mobiele bezoeken** waarschijnlijk afgebroken als een pagina langer dan 3 seconden laadt ([Google, 2016](https://blog.google/products/admanager/the-need-for-mobile-speed/)). Elke seconde die je wint, kan dus bezoekers behouden.\n\nTen derde: een hoge Accessibility-score is een goed teken dat jouw site voor meer mensen werkt. Automatische tests vinden maar een deel van de problemen, dus de score is geen garantie. Meer mensen die jouw site kunnen gebruiken, betekent meer potentiële klanten.`,
        },
        {
          heading: "Test jouw eigen site",
          body: `Ga naar pagespeed.web.dev, voer je URL in en kijk wat er uitkomt. Let vooral op de mobiele score, want Google indexeert tegenwoordig primair de mobiele versie van je site.\n\nZit je onder de 90? Dan is er waarschijnlijk winst te behalen. Neem contact met ons op. We kijken gratis wat de grootste verbeterpunten zijn. Wil je een nieuwe site die hier vanaf het begin op is gebouwd? Lees over [website laten maken](/website-laten-maken) of bekijk de [prijzen](/prijzen).`,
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
        "A high Lighthouse score sounds impressive, but what exactly does it measure and why should you as a business owner care?",
      sections: [
        {
          heading: "What is Google Lighthouse?",
          body: `Google Lighthouse is an open-source tool from Google that analyses the quality of web pages. You can find it built into Chrome (via Developer Tools) and online at pagespeed.web.dev.\n\nLighthouse gives scores across four categories: Performance, Accessibility, Best Practices and SEO. Each category scores from 0 to 100. A score of 90 or above is considered good ([Chrome for Developers](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring)).`,
        },
        {
          heading: "What does each category measure?",
          body: `**Performance** measures how quickly the page loads and responds. This covers LCP and CLS (two of the Core Web Vitals) plus additional speed metrics. A low performance score means visitors have to wait too long.\n\n**Accessibility** measures how well the site works for people with a disability. Think sufficient colour contrast, keyboard navigation and alt text.\n\n**Best Practices** checks technical quality indicators: HTTPS, safe links, modern APIs, no browser errors in the console.\n\n**SEO** looks at the basic factors Google needs: meta descriptions, readable text, a correct robots.txt, and links with good anchor text.`,
        },
        {
          heading: "How do we work towards a high score?",
          body: `A high Lighthouse score is not an accident. It requires deliberate technical choices at every step of the build:\n\n- Images are converted to WebP format and given the correct dimensions\n- JavaScript is split so only the code needed for the current page is loaded\n- Fonts are hosted locally with font-display: swap\n- All images receive descriptive alt text\n- The site is built as static HTML ([SSG](/blog/ssg-vs-ssr-razendsnel-website)), which can cut load time considerably\n- Caching headers are set so returning visitors do not have to reload anything\n\nThe result: we aim for a Lighthouse score of 90 or higher across all four categories. What your site scores exactly depends on its content and setup.`,
        },
        {
          heading: "Why should you as a business owner care about Lighthouse?",
          body: `First: Google takes your site's speed into account in search results, through the [Core Web Vitals](/blog/core-web-vitals-uitgelegd) measured with real visitors. Lighthouse measures in a test environment: the Performance score is an indication, but can differ from what real visitors experience.\n\nSecond: a slow site costs you customers. According to Google, **53% of mobile visits** are likely to be abandoned if a page takes longer than 3 seconds to load ([Google, 2016](https://blog.google/products/admanager/the-need-for-mobile-speed/)). Every second you gain can keep visitors on your site.\n\nThird: a high Accessibility score is a good sign that your site works for more people. Automated tests only find part of the problems, so the score is no guarantee. More people who can use your site means more potential customers.`,
        },
        {
          heading: "Test your own site",
          body: `Go to pagespeed.web.dev, enter your URL and see what comes back. Pay particular attention to the mobile score, because Google now primarily indexes the mobile version of your site.\n\nScoring below 90? There is probably room for improvement. Get in touch with us. We will take a free look at what the biggest wins are. Want a new site built with this in mind from the start? Read about [custom website design](/website-laten-maken) or see the [pricing](/prijzen).`,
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
        "React is het meest gebruikte JavaScript-framework voor moderne websites. Waarom wij voor React kiezen en wat dat voor jou als klant betekent.",
      excerpt:
        "Er zijn tientallen manieren om een website te bouwen. Wij kiezen bewust voor React, niet omdat het populair is, maar omdat het voor onze klanten goed werkt.",
      sections: [
        {
          heading: "Wat is React?",
          body: `React is een JavaScript-bibliotheek, oorspronkelijk ontwikkeld door Facebook (nu Meta), voor het bouwen van gebruikersinterfaces. Het is niet een volledig framework maar een gerichte tool die zich richt op het renderen van de interface.\n\nReact wordt wereldwijd door veel grote en kleine organisaties gebruikt en is een van de meest gebruikte UI-bibliotheken voor het web.`,
        },
        {
          heading: "Component-gebaseerd denken",
          body: `Het kernidee van React is het component. Een component is een herbruikbaar bouwblok van de interface. Denk aan een knop, een navigatiebalk, een contactformulier.\n\nWanneer we een website bouwen in React, denken we in componenten. De navigatiebalk is één component. De FAQ-sectie is één component. Elk blok is op zichzelf staand, testbaar en herbruikbaar.\n\nHet voordeel voor jou als klant: aanpassingen zijn precies en voorspelbaar. Als we de navigatiebalk aanpassen, verandert die overal tegelijk. Er is geen risico dat we ergens iets missen.`,
        },
        {
          heading: "React in combinatie met SSG",
          body: `React op zichzelf levert een applicatie die client-side rendert: de browser bouwt de pagina op uit JavaScript. Dat is snel voor interacties, maar riskant voor SEO. Google kan JavaScript wel uitvoeren, maar pas in een [tweede stap](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), en niet alle crawlers kunnen dat.\n\nWij combineren React daarom met [Static Site Generation (SSG)](/blog/ssg-vs-ssr-razendsnel-website). Bij het bouwen van de site wordt React gebruikt om alle pagina's als statische HTML te genereren. Die HTML wordt direct naar de bezoeker gestuurd, zonder te wachten op JavaScript.\n\nHet resultaat: snel voor bezoekers, direct leesbaar voor Google, en toch alle voordelen van moderne React-interactiviteit zodra de pagina geladen is.`,
        },
        {
          heading: "Onderhoud en toekomstbestendigheid",
          body: `Een website is geen eenmalig product. Na de lancering komen er updates, nieuwe functies, aanpassingen aan de content. React maakt dat makkelijker, en met [onderhoud en support](/website-onderhoud) regelen wij dat voor je.\n\nOmdat de code gestructureerd is in componenten, is het voor een ervaren React-ontwikkelaar goed te volgen. Je bent niet afhankelijk van één persoon die de enige is die de code begrijpt. De codebase is overdraagbaar.\n\nBovendien wordt React actief onderhouden en heeft het een grote community. Dat verkleint het risico dat het snel verouderd raakt, al kan niemand de toekomst garanderen.`,
        },
        {
          heading: "Waarom niet WordPress of Webflow?",
          body: `WordPress is het meest gebruikte CMS ter wereld ([HTTP Archive Web Almanac 2024](https://almanac.httparchive.org/en/2024/cms)) en voor veel sites een prima keuze. Het is gemaakt voor contentbeheer. Hoe snel zo'n site is, hangt sterk af van thema, plugins en hosting. Volgens dezelfde Web Almanac voldeed in 2024 ongeveer 40% van de WordPress-sites op mobiel aan alle Core Web Vitals. Dat percentage stijgt, maar blijft lager dan bij sommige andere platforms.\n\nWebflow is een goede keuze als je zonder code snel een visueel verzorgde site wilt bouwen. Heb je wensen die buiten wat het platform biedt vallen, dan zijn je mogelijkheden begrensd.\n\nMet React bouwen we wat jij nodig hebt, met weinig overhead en zonder onnodige plugins. Lees hoe dat in de praktijk werkt bij [website laten maken](/website-laten-maken).`,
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
        "There are dozens of ways to build a website. We deliberately choose React, not because it is popular, but because it works well for our clients.",
      sections: [
        {
          heading: "What is React?",
          body: `React is a JavaScript library, originally developed by Facebook (now Meta), for building user interfaces. It is not a full framework but a focused tool aimed specifically at rendering the interface.\n\nReact is used by many large and small organisations worldwide and is one of the most widely used UI libraries for the web.`,
        },
        {
          heading: "Component-based thinking",
          body: `The core idea of React is the component. A component is a reusable building block of the interface. Think of a button, a navigation bar, a contact form.\n\nWhen we build a website in React, we think in components. The navigation bar is one component. The FAQ section is one component. Every block is self-contained, testable and reusable.\n\nThe benefit for you as a client: changes are precise and predictable. If we update the navigation bar, it changes everywhere at once. There is no risk of missing something somewhere.`,
        },
        {
          heading: "React combined with SSG",
          body: `React on its own delivers an application that renders client-side: the browser builds the page from JavaScript. That is fast for interactions, but risky for SEO. Google can run JavaScript, but only in a [second step](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), and not all crawlers can.\n\nWe therefore combine React with [Static Site Generation (SSG)](/blog/ssg-vs-ssr-razendsnel-website). When building the site, React is used to generate all pages as static HTML. That HTML is sent directly to the visitor, without waiting for JavaScript.\n\nThe result: fast for visitors, readable for Google straight away, and still all the benefits of modern React interactivity once the page has loaded.`,
        },
        {
          heading: "Maintenance and future-proofing",
          body: `A website is not a one-time product. After launch come updates, new features, content changes. React makes all of that easier, and with [maintenance and support](/website-onderhoud) we take care of it for you.\n\nBecause the code is structured in components, an experienced React developer can follow it well. You are not dependent on one person who is the only one who understands the code. The codebase is transferable.\n\nReact is also actively maintained and has a large community. That lowers the risk of it becoming outdated quickly, although nobody can guarantee the future.`,
        },
        {
          heading: "Why not WordPress or Webflow?",
          body: `WordPress is the most widely used CMS in the world ([HTTP Archive Web Almanac 2024](https://almanac.httparchive.org/en/2024/cms)) and a fine choice for many sites. It was designed for content management. How fast such a site is depends heavily on the theme, plugins and hosting. According to the same Web Almanac, about 40% of WordPress sites passed all Core Web Vitals on mobile in 2024. That share is rising, but remains lower than on some other platforms.\n\nWebflow is a good choice if you want to build a polished visual site quickly without code. If you have needs beyond what the platform offers, your options are limited.\n\nWith React we build what you need, with little overhead and without unnecessary plugins. Read how that works in practice at [custom website design](/website-laten-maken).`,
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
