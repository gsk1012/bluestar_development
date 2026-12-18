// Headings with emphasis are arrays: every odd part (index 1, 3, …) becomes
// the one bold indigo phrase. See components/Heading.jsx.
const en = {
  nav: {
    home: "Home",
    services: "Services",
    work: "Work",
    about: "About us",
    faq: "FAQ",
    blog: "Blog",
    contact: "Contact",
    pricing: "Pricing",
    cta: "Schedule a call",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    logoAria: "BlueStar Development, go to homepage",
    langLabel: "Language",
  },
  hero: {
    // See nl.js: two lines, the accent closes the second one.
    titleLine1: "Websites that make your",
    titleLine2: "business ",
    titleAccent: "stand out.",
    sub1: "Looking for a website? Fast, findable websites and web applications built to order.",
    sub2: "Built around your brand and your customers, from first sketch to live site.",
    lead: "Fast, findable websites built to order, from first sketch to live site.",
    cta: "Schedule a call",
    secondary: "View our work",
    callPrefix: "Rather call directly?",
  },
  services: {
    heading: ["Everything for your ", "online presence"],
    subheading:
      "A website that loads fast, gets found and makes visitors call or email. From design to hosting and maintenance, with one point of contact.",
    more: [
      "No template, but a site that fits your business and your customers. We start with a conversation about what you want to achieve and build from there.",
      "After launch we stay involved: hosting, updates and help whenever you want to change something. You get one point of contact, from the first idea to long after.",
    ],
    termLabel: "Turnaround",
    readMore: "Read more",
    all: "See all services",
    items: {
      website: {
        title: "Custom website",
        desc: "Fast, findable and built around your brand.",
        term: "4 to 8 weeks",
      },
      webapp: {
        title: "Web application",
        desc: "Custom browser software, built around your workflow.",
        term: "Depends on scope",
      },
      maintenance: {
        title: "Maintenance & support",
        desc: "Updates, backups and help, so your site stays safe.",
        term: "Ongoing, monthly",
      },
      hosting: {
        title: "Hosting",
        desc: "Fast and secure online, included as standard.",
        term: "From launch day",
      },
    },
  },
  why: {
    heading: ["Why ", "BlueStar", "?"],
    body: "Having a website built often feels like a gamble. With us you agree up front what you get and when.",
    cards: {
      time: {
        title: "Live in 4–8 weeks",
        text: "That is how long it takes until your custom site is live.",
        phases: ["Design", "Build", "Launch"],
      },
      score: {
        title: "Target score 90+",
        text: "On custom sites we aim for 90+ in Lighthouse, Google's speed test.",
        cap: "Lighthouse",
      },
      support: {
        title: "30 days of free support",
        text: "After launch we help you out for free for the first 30 days.",
        start: "Launch",
        end: "30 days",
      },
    },
  },
  pricing: {
    heading: ["Clear prices, ", "known up front"],
    subheading:
      "A basic website starts at €495. Custom work is priced after a short conversation, so you only pay for what you use. No hidden costs.",
    from: "from",
    termLabel: "Turnaround",
    intentMessage: "I'd like a quote for",
    excludedLabel: "Not included",
    plans: [
      {
        key: "basic",
        title: "Basic website",
        suits: "For starters who want to get online quickly and simply.",
        from: true,
        price: "€495",
        unit: "one-off",
        term: "Short project",
        features: [
          "One page (one-pager)",
          "Simple design in your brand style",
          "Responsive on every screen",
          "One contact form",
          "Hosting and SSL certificate",
        ],
        excluded: "extra pages, search engine optimisation and support after launch",
        cta: "Start with a basic website",
      },
      {
        key: "website",
        featured: true,
        title: "Custom website",
        suits: "For businesses that want more than a business card: findable, complete and fully custom.",
        from: false,
        price: "By arrangement",
        unit: "custom quote",
        term: "4 to 8 weeks",
        features: [
          "Unique design around your brand",
          "As many pages as you need",
          "Findable in Google",
          "Mentioned by AI like ChatGPT",
          "Lightning fast on mobile and desktop",
          "Expandable with a blog or second language",
          "One fixed point of contact",
          "30 days of support after launch",
          "Hosting with daily backups",
        ],
        cta: "Schedule a call",
      },
      {
        key: "webapp",
        title: "Web application",
        suits: "For businesses that need custom software.",
        from: false,
        price: "On request",
        unit: "tailored quote",
        term: "Depends on scope",
        features: [
          "Customer portals",
          "Planning tools",
          "Internal dashboards",
          "Built around your workflow",
        ],
        cta: "Request a quote",
      },
    ],
    maintenanceTitle: "Maintenance & support",
    maintenancePrice: "from €49 per month",
    maintenanceBody: "Software updates, security patches, backup checks and technical help with questions. Hosting with SSL is included with every site; hosting on its own is possible on request.",
    maintenanceCta: "Request maintenance",
    extrasTitle: "Optional extras",
    extras: ["Multilingual (NL + EN)", "Blog or knowledge base", "Custom animations"],
    moreLink: "All about pricing",
    vatNote: "All prices exclude VAT.",
  },
  portfolio: {
    heading: ["Work we're ", "proud", " of"],
    subheading:
      "Every project starts with the business behind it: who are the customers, what are they looking for and what should they be able to do? We design the site around that, always with its own design instead of a template. Hover over a screenshot to scroll through the whole page.",
    readCase: "Read the case",
    viewProject: "View project",
    imageUnavailable: "Image not available",
    viewTabAriaPrefix: "View",
    viewTabAriaSuffix: "in a new tab",
    screenshotAlt: "Screenshot of the website",
    scrollHint: "Hover to scroll",
    projects: [
      {
        title: "Prince Schilder",
        kind: "Business website",
        description: "Professional business website for a painting company in Amsterdam.",
        highlights: [
          "Mobile-first design",
          "Quote request form",
          "Services & work overview",
          "Animated stats & testimonial",
        ],
      },
    ],
  },
  process: {
    heading: ["How we ", "work"],
    subheading:
      "Four clear steps, with firm agreements on what you get and when. You see the design before we build and can steer along the way.",
    steps: [
      {
        title: "Introduction",
        description: "We discuss your goals, brand and what your customers need.",
      },
      {
        title: "Design",
        description: "A clear design that fits your brand and guides your visitors.",
      },
      {
        title: "Build",
        description: "We build a fast, findable site that works on every screen.",
      },
      {
        title: "Launch & maintenance",
        description: "Going live, and then we keep looking after updates and support.",
      },
    ],
  },
  testimonials: {
    heading: ["What clients ", "say about us"],
    caseLink: "View the case",
    subheading:
      "A site only counts when it delivers. Here's what the owner of Prince Schilder, a painting company in Amsterdam, says about the result.",
    items: [
      {
        quote:
          "Since the new site we get far more enquiries. Customers find us more easily and the first impression is immediately professional.",
        name: "Gurdeep Singh",
        project: "prince-schilder",
        role: "Owner, Prince Schilder",
        photoNote: "Illustrative photo, not the client.",
      },
    ],
  },
  contact: {
    heading: ["Ready for a ", "new website", "?"],
    body: "Tell us about your plans. We're happy to think along and send you a no-obligation proposal.",
    directLabel: "Or get in touch directly",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "name@company.com",
    messagePlaceholder:
      "Tell us about your project. What kind of site are you looking for, what's your deadline, and do you already have a brand identity?",
    messageLabel: "Message",
    submit: "Send message",
    sending: "Sending…",
    successTitle: "Thanks for your message!",
    successBody: "We confirm receipt the same working day and reply within 24 hours.",
    error: "Something went wrong. Send your message to",
    errorSuffix: "or call us directly.",
    emailSubject: "New message via bluestardevelopment.nl",
  },
  faq: {
    heading: ["Frequently asked ", "questions"],
    subheading:
      "Still in doubt, or want to know how it works first? These are the questions business owners ask us most, about price, planning and what happens after launch.",
    notFound: "Can't find your question?",
    allLink: "See all questions",
    notFoundLink: "Get in touch",
    items: [
      {
        question: "How much does a website cost?",
        answer:
          "The price depends on the scope and complexity of the project. A basic website (one-pager) starts at €495 (excl. VAT). A custom website and a web application are priced by arrangement. Contact us for a no-obligation custom quote.",
      },
      {
        question: "How quickly can BlueStar Development build a website?",
        answer:
          "The turnaround time depends on the scope. A custom website is usually live within four to eight weeks; we agree on the exact schedule together. Schedule a call for a concrete timeline.",
      },
      {
        question: "Do you work with small businesses and freelancers?",
        answer:
          "Absolutely. We work with entrepreneurs of all sizes, from freelancers and small businesses to growing SMEs. We scale the solution to match your needs and budget.",
      },
      {
        question: "Are you available after launch?",
        answer:
          "Yes. We offer maintenance and support after delivery. Think updates, backups, technical help and adjustments as your business grows.",
      },
      {
        question: "Which area do you work in?",
        answer:
          "We work for entrepreneurs throughout the Netherlands. We manage most projects remotely, but a personal meeting is always possible.",
      },
    ],
  },
  blog: {
    share: "Share this article",
    shareCopied: "Link copied. Paste it into your Instagram message or story.",
    heading: ["From our ", "blog"],
    subheading:
      "How fast should a website be? What exactly does Google measure, and what does accessibility mean for your site? Our blog explains it in plain language, so you make better choices for your own website.",
    pageHeading: ["Web development ", "tips"],
    pageSubheading:
      "Technical insights on how modern websites are built, how Google evaluates them, and why that matters for you.",
    read: "Read",
    readMore: "Read more",
    readingTime: "min read",
    by: "by",
    filterLabel: "Filter by topic",
    filterAll: "All",
    viewAll: "View all posts",
    back: "Back to blog",
    more: "More articles",
    ctaHeading: ["Ready for a ", "fast website", "?"],
    ctaBody:
      "We build sites that score on speed, accessibility and findability. Schedule a no-obligation call.",
    ctaButton: "Schedule a call",
  },
  servicePage: {
    breadcrumbLabel: "Breadcrumb",
    updated: "Updated on",
    home: "Home",
    services: "Services",
    cta: "Schedule a call",
    panelLabel: "Price indication",
    from: "from",
    caseVisit: "Visit the website",
    caseMore: "More work",
    relatedHeading: ["More ", "services"],
    readMore: "Read more",
    readAlso: "Read also",
  },
  // Voorbeeldsites in de telefoon op de branchepagina's (components/local/PhoneScene).
  localPage: {
    scrollHint: "Scroll to see more",
    "painter": {"caption": "An example. Van Dam Schilders doesn't exist; the prices are made up.", "name": "Van Dam Schilders", "tagline": "Inside and outside, neatly painted.", "open": "Working in Noord and nearby", "book": "Request a quote", "prices": "What we do", "rows": [["Painting a room", "from €350"], ["Window frame and door", "from €85"], ["Stairwell", "from €600"], ["Exterior painting", "on request"], ["Wallpaper removal", "on request"]], "work": "Our work", "instagram": "More on Instagram", "visit": "Contact", "address": "Voorbeeldstraat 8", "hours": "Mon to Fri, 8:00 to 17:00", "leaving": "Tell us about the job", "leavingNote": "Type of work, town and a short description. That's all.", "open2": "Send"},
    "salon": {
      "caption": "An example. Salon Noord doesn't exist; the prices are made up.",
      "name": "Salon Noord",
      "tagline": "Cuts, colour and beards, around the corner.",
      "open": "Open today until 18:00",
      "book": "Book an appointment",
      "prices": "Prices",
      "rows": [
        [
          "Women's cut",
          "from €38"
        ],
        [
          "Men's cut",
          "€27"
        ],
        [
          "Colour",
          "from €55"
        ],
        [
          "Blow-dry",
          "€22"
        ],
        [
          "Beard trim",
          "€15"
        ]
      ],
      "work": "Our work",
      "instagram": "More on Instagram",
      "visit": "Visit us",
      "address": "Voorbeeldstraat 8",
      "hours": "Tue to Sat, 9:00 to 18:00",
      "leaving": "To the booking system",
      "leavingNote": "You pick a time in the system the salon already uses.",
      "open2": "Open"
    },
    "restaurant": {
      "caption": "An example. De Kade doesn't exist; the menu is made up.",
      "name": "De Kade",
      "tagline": "Seasonal cooking by the water.",
      "open": "Kitchen open until 21:30",
      "reserveShort": "Book",
      "menu": "Menu",
      "courses": [
        {
          "title": "Starters",
          "dishes": [
            {
              "name": "Grilled mackerel, fennel",
              "price": "€14",
              "allergens": [
                "fish"
              ]
            },
            {
              "name": "Beetroot, goat's cheese, walnut",
              "price": "€12",
              "allergens": [
                "lactose",
                "nuts"
              ]
            }
          ]
        },
        {
          "title": "Mains",
          "dishes": [
            {
              "name": "Mushroom risotto",
              "price": "€21",
              "allergens": [
                "lactose"
              ]
            },
            {
              "name": "Cod, leek, beurre blanc",
              "price": "€26",
              "allergens": [
                "fish",
                "lactose"
              ]
            },
            {
              "name": "Chicken, celeriac, jus",
              "price": "€24",
              "allergens": [
                "celery"
              ]
            }
          ]
        },
        {
          "title": "Dessert",
          "dishes": [
            {
              "name": "Chocolate tart, hazelnut",
              "price": "€9",
              "allergens": [
                "gluten",
                "nuts",
                "egg"
              ]
            }
          ]
        }
      ],
      "reserve": "Book a table",
      "day": "Day",
      "days": [
        "Thu",
        "Fri",
        "Sat"
      ],
      "guests": "Guests",
      "time": "Time",
      "times": [
        "18:00",
        "19:30",
        "20:30"
      ],
      "reserveButton": "Book a table",
      "confirmed": "Table for 4 at 19:30",
      "confirmedNote": "Friday. The confirmation is in your inbox."
    }
  },
  pages: {
    portfolio: "Portfolio",
    caseType: "Type",
    caseClient: "Client",
    caseLive: "Live website",
    caseVisit: "Visit the website",
    caseMore: "More work",
    allWork: "See all our work",
    legalPdf: "Download as PDF",
    legalArticle: "Article",
    legalOnlyDutch: "This document is only available in Dutch.",
  },
  notFound: {
    metaTitle: "Page not found | BlueStar",
    label: "ERROR 404",
    line1: "This building",
    line2: "isn't here.",
    body: "The page you're looking for doesn't exist (anymore) or has moved. No worries: you'll find your way back below.",
    home: "Go to the homepage",
    contact: "Get in touch",
    popularLabel: "Or go straight to",
    links: [
      { label: "Custom websites", href: "/website-laten-maken" },
      { label: "Pricing", href: "/prijzen" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Blog", href: "/blog" },
    ],
  },
  footer: {
    tagline: "Fast, findable websites and web applications built to order for entrepreneurs.",
    services: "Services",
    navigation: "Navigation",
    areas: "Service area",
    niches: "Industries",
    contact: "Contact",
    blog: "Blog",
    allPosts: "All articles",
    copyright: "All rights reserved.",
    terms: "Terms and conditions",
    privacy: "Privacy policy",
    disclaimer: "Disclaimer",
    sitemap: "Sitemap",
    navLinks: [
      { label: "Services", href: "/diensten", external: true },
      { label: "Work", href: "/portfolio", external: true },
      { label: "Approach", href: "#aanpak" },
      { label: "FAQ", href: "/veelgestelde-vragen", external: true },
      { label: "Blog", href: "/blog", external: true },
      { label: "About us", href: "/over-ons", external: true },
      { label: "Contact", href: "/contact", external: true },
    ],
  },
  sitemapPage: {
    title: "Sitemap",
    lead: "All pages of BlueStar Development in one place.",
    metaTitle: "Sitemap | BlueStar",
    metaDescription: "All pages of BlueStar Development at a glance: services, service areas, industries, portfolio, blog and legal pages.",
    main: "Main pages",
    home: "Home",
    work: "Work",
    legal: "Legal",
  },
  messageTab: {
    label: "Message us on WhatsApp",
    short: "WhatsApp",
    aria: "Message us on WhatsApp (opens WhatsApp in a new window)",
    prefill: "Hi BlueStar Development, I have a question:",
  },
  cookie: {
    bannerText:
      "We use cookies to keep the website running properly and to improve your experience. Read our",
    privacyLabel: "privacy policy",
    bannerTextSuffix: "for more information. You can change your choice at any time.",
    acceptAll: "Accept all",
    necessaryOnly: "Necessary only",
    customise: "Customise settings",
    saveChoice: "Save choice",
    settingsTitle: "Cookie settings",
    alwaysActive: "Always active",
    close: "Close",
    fabAria: "Adjust cookie settings",
    fabTitle: "Cookie settings",
    dialogBanner: "Cookie notice",
    dialogSettings: "Cookie settings",
    categories: [
      {
        id: "necessary",
        label: "Necessary",
        description:
          "Required for the basic functionality of the website, such as security and session management. Cannot be disabled.",
      },
      {
        id: "functional",
        label: "Functional",
        description:
          "Remember your preferences such as language settings and form data for a better user experience.",
      },
      {
        id: "analytics",
        label: "Analytics",
        description:
          "Anonymously measure how visitors use the website so we can improve content and performance (e.g. Google Analytics).",
      },
      {
        id: "marketing",
        label: "Marketing",
        description:
          "Used for personalised advertising and tracking campaigns on external platforms like Google and Meta.",
      },
    ],
  },
};

export default en;
