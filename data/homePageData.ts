import type { HomePageData } from '@/types'

export const homePageData: HomePageData = {
  hero: {
    imgUrl: '/images/banners/home-banner-full.webp',
    name: 'Casey Sinoy',
    heading: 'Full Stack Developer',
    typingText: ['Full Stack Developer', 1500, 'PHP & WordPress Developer', 1500, 'Next.js Developer', 1500, 'Web Platform Builder', 1500],
    description:
      'I build modern web applications, SaaS platforms, and client websites — specializing in Next.js, React, TypeScript, PHP, and WordPress.',
    statusBadge: 'Open to Opportunities',
    buttons: [
      {
        text: 'View My Work',
        url: '/projects',
        type: 'primary',
        isRoute: true,
      },
      {
        text: 'Download Resume',
        url: '/resume/casey-sinoy-resume.pdf',
        type: 'secondary',
        isDownload: true,
      },
    ],
  },
  socialBtns: [
    {
      icon: 'fa-brands:github',
      iconBgClass: 'github',
      href: 'https://github.com/CasieSyn',
    },
    {
      icon: 'fa-brands:linkedin-in',
      iconBgClass: 'linkedin',
      href: 'https://www.linkedin.com/in/sinoycs/',
    },
    {
      icon: 'fa-brands:facebook-f',
      iconBgClass: 'facebook',
      href: 'https://www.facebook.com/casiesyn',
    },
  ],
  brands: [
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg',
      alt: 'PHP',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
      alt: 'JavaScript',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
      alt: 'TypeScript',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
      alt: 'Python',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg',
      alt: 'Dart',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
      alt: 'HTML5',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
      alt: 'CSS3',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
      alt: 'React',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
      alt: 'Next.js',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg',
      alt: 'Flutter',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
      alt: 'Tailwind CSS',
    },
    {
      src: 'https://cdn.jsdelivr.net/npm/simple-icons@14/icons/shadcnui.svg',
      alt: 'shadcn/ui',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
      alt: 'Node.js',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bun/bun-original.svg',
      alt: 'Bun',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
      alt: 'Express',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg',
      alt: 'Flask',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg',
      alt: 'WordPress',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
      alt: 'MySQL',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
      alt: 'PostgreSQL',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
      alt: 'MongoDB',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg',
      alt: 'Supabase',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg',
      alt: 'Vercel',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
      alt: 'Git',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
      alt: 'GitHub',
    },
  ],
  about: {
    imgSrc: '/images/banners/about-banner.png',
    miniTitle: 'Why Hire Me',
    title: 'READY TO <span>ADD VALUE</span> TO YOUR PROJECT',
    description:
      'Cum Laude Computer Science graduate and Full Stack Developer specializing in modern web platforms with Next.js, React, and TypeScript. At Realty ONE Group Philippines, I helped ship both the company\'s internal platform (ONE Dashboard) and its public marketing site (realtyonegroup.ph) to production. Delivered 9 client projects for Australian businesses across healthcare, fitness, hospitality, wellness, and e-commerce — 4 live, 3 in staging, and 2 mockup designs — and built my own platforms: a map-first land marketplace (LotAtlasPH), a Philippine salary dashboard (Sahod.io), and an AI-powered recipe app (EatEase). I take on freelance and contract work during off-hours — delivering quality without compromising deadlines.',
    philosophy:
      'I treat every client project like my own product — obsessing over performance, clean code, and the details users actually notice. I build for results first: if it doesn\'t help your business grow, it\'s not done.',
    funfacts: [
      {
        title: 'Live Client Websites',
        number: 4,
        showPlus: true,
      },
      {
        title: 'Years of Coding Experience',
        number: 2,
        showPlus: true,
      },
      {
        title: 'Technologies Used',
        number: 24,
        showPlus: true,
      },
    ],
    btnText: 'Let\'s Talk',
    btnUrl: 'contactus',
  },
  personalProjects: {
    sectionHeading: {
      miniTitle: 'Personal Projects',
      title: 'BUILT WITH <span>PASSION</span>',
    },
    allProjects: [
      {
        id: 'lotatlasph',
        thumbUrl: '/images/projects/lotatlasph.png',
        title: 'LotAtlasPH',
        tagline: "A Map-First Land Marketplace for the Philippines",
        description:
          "Bumili ng lupa nang may tiwala — buy land with confidence. Buying land in the Philippines should be one of the proudest moments in a Filipino's life. Instead, it's one of the most stressful and risky transactions an ordinary Filipino will ever go through. Listings live in scattered Facebook groups, in screenshots passed between relatives, in handwritten 'FOR SALE' tarpaulins along the highway. Prices are inconsistent. Boundaries are vague. Titles are sometimes fake.\n\nLotAtlasPH is a map-first marketplace in the Philippines focused exclusively on land — not houses, not condos — with the tools, transparency, and trust signals that land transactions actually need. Users explore land by panning and zooming a full-screen map. Every available lot appears as a price pin, with photos, price per sqm, area, classification, boundary overlays, and verification status in one glance.\n\nThe platform includes a 3-tier trust system (Unclaimed, Claimed, Verified), land intelligence layers (price comparison, flood awareness, elevation/terrain), and OFW-specific tools: a complete OFW Land Buying Guide, Special Power of Attorney templates modeled after Philippine consulate formats, and a 9-step Due Diligence Checklist covering typical Philippine land transaction steps. Built solo from General Santos City. Free for every Filipino who has ever asked, 'Saan ba talaga 'yan? Magkano kada square meter? Tunay ba 'tong nagbebenta?'",
        features: [
          'Full-screen map-first search — browse by panning and zooming, not scrolling through listing cards',
          'Visualized lot boundaries drawn directly on satellite imagery using GeoJSON polygons',
          'Price comparison per square meter against nearby lots (below average, average, above)',
          'Flood hazard map overlay highlighting areas with known surface water risk',
          'Elevation and terrain context — critical for farm and agricultural lot decisions',
          '3-tier trust system: Unclaimed, Claimed, and Verified listings with visible trust signals',
          'OFW Land Buying Guide walking through the entire process from search to title transfer',
          'Special Power of Attorney (SPA) templates modeled after Philippine consulate formats for remote authorization',
          '9-step Due Diligence Checklist covering Register of Deeds, tax declarations, DAR coverage, zoning, BIR, and title transfer (informational only, not legal advice)',
          'Per-lot due diligence progress tracking for step-by-step buyer notes',
          'Seller dashboard — post lots with location pinning, boundary drawing, photo uploads, and inquiry management',
          'Anonymous buyer browsing — save favorites and send inquiries without an account',
          'Lot claim system for rightful owners to verify identity and take ownership of existing listings',
          'Admin panel for verification, duplicate detection, user management, and platform-wide stats',
          'Fully free for core experience — no listing fees, no subscriptions, no hidden costs',
          'Mobile-first PWA installable on Android/iOS with offline support via Workbox',
        ],
        techStack: ['React 19', 'TypeScript', 'Vite', 'React Router v7', 'Leaflet', 'Supabase', 'Node.js', 'Express', 'PostgreSQL', 'Vercel', 'PWA'],
        liveUrl: 'https://lotatlasph.com/',
        challenge: 'OFWs and ordinary Filipino land buyers have no reliable way to verify lots remotely — listings are scattered across Facebook with vague descriptions, no maps, no boundaries, and limited verification. Buyers face risks like title disputes, pricing opacity, and unclear boundaries, and existing property portals are built for condos in Metro Manila, not land in the provinces.',
        approach: 'Built a map-first, land-only marketplace where sellers draw real lot boundaries during listing creation, buyers browse and inquire anonymously, and a 3-tier trust system (Unclaimed/Claimed/Verified) makes the verification level visible. Dedicated OFW tools include an SPA template library, a 9-step Due Diligence Checklist covering typical Philippine land transaction steps, and progress tracking per lot. Free for all — no listing fees, no subscriptions.',
        impact: 'Live and fully functional end-to-end marketplace serving the SOCCSKSARGEN region (General Santos, Sarangani, South Cotabato) with organic growth already happening into Palawan, Bicol, Davao, and Batangas. Built solo, zero-peso budget, free-tier infrastructure. Featured by BetterGov.PH and gaining organic traction across Philippine developer and OFW communities, which has informed product direction. Mission: shift the information asymmetry back toward ordinary Filipino buyers and honest small sellers. Open for collaboration with LGUs, DRRM offices, academic researchers, brokers, legal professionals, and press.',
        status: 'Live',
        featured: true,
      },
      {
        id: 'kinlahi',
        thumbUrl: '/images/projects/kinlahi.png',
        title: 'KinLahi',
        tagline: 'The Digital Home for Filipino Families, Everywhere',
        description:
          'KinLahi is a private, invite-only digital platform that unifies every dimension of extended family life — genealogy, event coordination, memory preservation, fundraising, and daily communication — into a single secure hub. Unlike existing tools that serve either nuclear-household logistics or ancestry research in isolation, KinLahi merges both with OFW-ready tools built specifically for the Filipino diaspora context.\n\nThe global genealogy and family tracking app markets are projected to grow into multi-billion dollar categories over the coming years. The Philippines — with millions of OFWs sending billions in annual remittances — is the primary target market, yet no dedicated family coordination platform serves this deeply family-oriented, mobile-first population.\n\nKinLahi\'s freemium model keeps adoption friction-free, with premium subscriptions unlocking advanced legacy tools, extended storage, and fundraising features. Architected mobile-first for a country where most Filipinos access the internet via smartphone.',
        features: [
          'Private, invite-only family hub — every clan is its own secure space',
          'Interactive family tree and genealogy tools for multi-generational lineage',
          'Shared event coordination for reunions, birthdays, and milestones',
          'Memory preservation — photos, stories, and audio/video archives across generations',
          'Family fundraising tools for medical, education, and milestone events',
          'Daily communication feeds, announcements, and group chats',
          'OFW-ready tools built for the Filipino diaspora — timezone-aware, remittance-context features',
          'Freemium model — free core, premium legacy tools, extended storage, and fundraising',
          'Mobile-first PWA architected for smartphone-dominant access',
        ],
        techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'PWA'],
        liveUrl: 'https://kinlahi-web.vercel.app/',
        challenge: 'Filipino families — especially those scattered across OFW diaspora — have no single platform that unifies genealogy, event coordination, memory preservation, fundraising, and daily communication. Existing tools serve either nuclear-household logistics or ancestry research in isolation.',
        approach: 'Building a private, invite-only mobile-first platform that merges genealogy and family coordination with OFW-ready tools, under a freemium model that removes adoption friction.',
        impact: 'Mission: preserve family identity, strengthen intergenerational bonds, and simplify extended family coordination — for Filipino families everywhere, whether together or apart. Vision: the most trusted digital home for Filipino families.',
        status: 'Live',
      },
      {
        id: 'sahod-io',
        thumbUrl: '/images/projects/sahod-io-featured.png',
        title: 'Sahod.io',
        tagline: 'Philippine Salary Tracker & Financial Dashboard',
        description:
          'I got sick of spreadsheets. Every payday I\'d manually compute my SSS, PhilHealth, and Pag-IBIG — formulas would break every time contribution tables changed, and I\'d lose track of where my money actually went. So I built the tool I wished existed.\n\nSahod.io auto-computes all government deductions using the latest official tables, tracks every cutoff, plans your budget with the 50/30/20 rule, projects your 13th month pay, and even tracks your investments — all in one free dashboard.\n\nNo spreadsheets, no premium tiers, no hidden fees. Just clarity on your sahod.',
        features: [
          'Auto-compute SSS, PhilHealth, and Pag-IBIG deductions using current government contribution tables',
          'Salary tracking per payroll cutoff — basic pay, overtime, holiday pay, and 13th month',
          'Budget planning with the 50/30/20 rule and custom expense categories',
          'Real-time tracking of actual spending against budgeted amounts',
          'Financial dashboard with net pay summaries, savings rate, and monthly income trends',
          '13th month pay projection based on historical salary data',
          'Investment portfolio tracking for stocks, mutual funds, crypto and real estate',
          'Recurring reminders for contribution deadlines, bill payments, and salary dates',
          'Dark mode support with fully mobile-responsive design',
          'Currently free — no premium tiers, no credit card required',
        ],
        techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
        liveUrl: 'https://sahod-io.vercel.app',
        challenge: 'Every payday meant manually computing SSS, PhilHealth, and Pag-IBIG deductions in spreadsheets — formulas broke whenever contribution tables changed, and tracking where money actually went was a mess.',
        approach: 'Built a free, all-in-one salary dashboard that auto-computes government deductions using the latest official tables, tracks every cutoff, and plans budgets with the 50/30/20 rule.',
        impact: 'Free tool for Filipino employees — no premium tiers, no spreadsheet headaches. Solves a real problem that every salaried worker in the Philippines faces.',
        status: 'Live',
      },
      {
        id: 'eatease',
        thumbUrl: '/images/projects/eatease-featured.png',
        title: 'EatEase',
        tagline: 'AI-Powered Ingredient Detection & Recipe Recommendation',
        description:
          '"What do I cook with what I have?" — that one question wastes more time, food, and money than most people realize. This was the problem we identified for our Technopreneurship class project, where EatEase started as just documentation and a prototype. I decided to build it from scratch into a fully working app.\n\nEatEase is a full-stack cross-platform application that uses AI to identify ingredients from photos and recommend recipes based on what you have available. Simply snap a picture of your ingredients, and the app detects them using Google Cloud Vision API with 400+ trained label-to-ingredient mappings, then suggests recipes you can cook right away.\n\nWhat started as a school prototype is now a live, cross-platform app with real AI integration, a self-improving feedback system, and a full recipe management system — built end-to-end by me.',
        features: [
          'Real-time ingredient detection via camera — live detection and photo scan using Google Cloud Vision API',
          'AI-powered label mapping with 400+ trained label-to-ingredient mappings',
          'Self-improving feedback system — user corrections are learned and applied to future detections with growing confidence',
          'Smart recipe recommendations based on detected and pantry ingredients',
          'Pantry management to track ingredients you have on hand',
          'Shopping list generation for missing recipe ingredients',
          'PWA support for installable web experience',
          'JWT-based user authentication via Flask-JWT-Extended',
          'Cross-platform Flutter app — runs on Android, iOS, and Web',
          'Automated testing with pytest — 33 tests covering detection, mapping, and feedback',
        ],
        techStack: ['Flutter', 'Dart', 'Python', 'Flask', 'PostgreSQL', 'SQLAlchemy', 'Google Cloud Vision API', 'JWT', 'Render', 'GitHub Pages', 'Google Custom Search API', 'REST API'],
        liveUrl: 'https://casiesyn.github.io/EatEase/',
        githubUrl: 'https://github.com/CasieSyn/EatEase',
        challenge: '"What do I cook with what I have?" — that question wastes more time, food, and money than most people realize. Started as a class prototype, I decided to build it from scratch into a fully working app.',
        approach: 'Built a full-stack cross-platform app using Flutter + Flask with Google Cloud Vision API, 400+ trained label-to-ingredient mappings, a self-improving feedback system, and 33 automated tests.',
        impact: 'From school prototype to a cross-platform app with real AI integration, built end-to-end as a solo developer. Hosted on Render\'s free tier — the database expires March 12, 2026, after which the app will go offline.',
        status: 'Offline',
      },
      {
        id: 'ecj-sinoy-agri-venture',
        thumbUrl: '/images/projects/ecj-featured.png',
        title: 'ECJ Sinoy Agri Venture',
        tagline: 'Farm-Fresh Livestock & Fruits, Direct to Your Table',
        description:
          'A promotional website for ECJ Sinoy Agri Venture, a family-owned agricultural enterprise in Alegria, Alabel, Sarangani Province. Showcases farm-raised livestock, fresh tropical fruits, and artificial insemination services with direct-from-source pricing. Includes an admin dashboard for managing site content, products, and business information.',
        features: [
          'Product showcase with pricing for livestock and fresh fruits',
          'Admin dashboard for managing site content and products',
          'Google Maps integration with location and pickup details',
          'Customer testimonials and community-driven branding',
          'Facebook Messenger and phone contact integration',
          'SEO-optimized with Schema.org structured data',
        ],
        techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'NextAuth.js', 'Vercel'],
        liveUrl: 'https://ecj-agri-ventures.vercel.app/',
        challenge: 'A family-owned agricultural enterprise in Sarangani Province needed a web presence to sell farm-raised livestock and fresh fruits directly to customers — no middlemen.',
        approach: 'Building a Next.js site with MongoDB admin dashboard, product management, Google Maps integration, SEO with Schema.org structured data, and Messenger/phone contact integration.',
        impact: 'Live promotional site with full content management system — enabling direct-from-source sales for the local farming community.',
        status: 'Live',
      },
    ],
  },
  projects: {
    sectionHeading: {
      miniTitle: 'Live Client Work',
      title: 'DELIVERED <span>PROJECTS</span>',
    },
    allProjects: [
      {
        id: 'carrier-street-chiropractic',
        thumbUrl: '/images/projects/carrier-street-chiropractic.png',
        title: 'Carrier Street Chiropractic',
        subTitle: 'Healthcare • Australia • Live',
        status: 'Live',
        details: {
          title: 'Healthcare Website - Carrier Street Chiropractic',
          description:
            '<strong>Client:</strong> Family chiropractic practice in Benalla, Victoria, Australia<br><strong>Challenge:</strong> Create a new professional online presence to attract more patients and showcase their Advanced Biostructural Correction (ABC) methodology<br><br><strong>Solution Delivered:</strong><br>• Built a fully new look and responsive WordPress website with custom Tailwind CSS<br>• Implemented SEO-optimized service pages covering 10+ treatment areas<br>• Created intuitive booking integration for patient appointments<br>• Designed team profiles and patient testimonials for trust building<br>• Built life-stage care pages for babies, pregnancy, aging & sports<br><br><strong>Result:</strong> Built a professional chiropractic healthcare website for a trusted clinic with over 15 years of clinical expertise. The site highlights the practice\'s experience through polished visuals, service breakdowns, educational resources, and seamless online booking—helping establish credibility and drive new patient inquiries.',
          type: 'International Client Website',
          languages: 'PHP, Tailwind CSS, JavaScript',
          platform: 'WordPress',
          country: 'Australia',
          url: 'www.carrierstreetchiro.com.au',
          challenge: 'A family chiropractic practice with 15+ years of expertise needed a new professional web presence to attract new patients and showcase their Advanced Biostructural Correction (ABC) methodology in Benalla, Victoria.',
          approach: 'Built a fully responsive WordPress site with custom Tailwind CSS, SEO-optimized service pages covering 10+ treatment areas, intuitive booking integration, and life-stage care pages for babies, pregnancy, aging, and sports.',
          impact: 'Delivered a professional healthcare website that establishes online credibility and supports patient inquiries in the local market.',
          role: 'Full Stack WordPress Developer',
        },
      },
      {
        id: 'matt-papa-coaching',
        thumbUrl: '/images/projects/matt-papa-coaching.png',
        title: 'Matt Papa Coaching',
        subTitle: 'Fitness • Australia • Live',
        status: 'Live',
        details: {
          title: 'Fitness Business Website - Matt Papa Coaching',
          description:
            '<strong>Client:</strong> Personal fitness coaching business by a certified trainer & 2x Pro Natural Bodybuilder in Australia<br><strong>Challenge:</strong> Build a conversion-focused website to showcase coaching packages and attract new clients<br><br><strong>Solution Delivered:</strong><br>• Developed a dynamic WordPress site highlighting trainer credentials and pro bodybuilding background<br>• Built client transformation gallery with real testimonials and measurable results<br>• Created tiered pricing pages for 4 coaching packages (Face to Face, Online, Couples, Competition Prep)<br>• Integrated call-to-action elements and inquiry forms for lead generation<br><br><strong>Result:</strong> Delivered a professional fitness website that effectively converts visitors into coaching clients, showcasing real client transformations like transformation stories.',
          type: 'Client Website',
          languages: 'PHP, Tailwind CSS, JavaScript',
          platform: 'WordPress',
          country: 'Australia',
          url: 'mattpapacoaching.com.au',
          challenge: 'A certified personal trainer and 2x Pro Natural Bodybuilder needed a conversion-focused website to showcase his coaching packages and attract new clients in Australia.',
          approach: 'Developed a dynamic WordPress site with a client transformation gallery, tiered pricing for 4 coaching packages (Face to Face, Online, Couples, Competition Prep), and integrated inquiry forms for lead generation.',
          impact: 'Professional fitness website showcasing real client transformations (transformation stories), effectively converting visitors into coaching clients.',
          role: 'Full Stack WordPress Developer',
        },
      },
      {
        id: 'athru-creative',
        thumbUrl: '/images/projects/athru-creative.png',
        title: 'Athru Creative',
        subTitle: 'Web Design Agency • Australia • Live',
        status: 'Live',
        details: {
          title: 'Athrú Creative',
          description:
            '<strong>Client:</strong> User-focused web design agency for small businesses in Australia (athrú means "change" in Irish)<br><strong>Challenge:</strong> Build a professional agency website that reflects their design-first philosophy and attracts small business clients<br><br><strong>Solution Delivered:</strong><br>• Built a clean, accessible WordPress site showcasing their 3 service tiers (The Glow Up, The Full Build, The Care Package)<br>• Designed pages highlighting their 6-stage design process from consultation to ongoing support<br>• Implemented SEO basics, fast-loading pages, and mobile-responsive layout<br>• Created clear service breakdowns emphasizing accessibility and user-centered design<br><br><strong>Result:</strong> Delivered a professional agency website that effectively communicates their user-focused approach to web design for small businesses.',
          type: 'Agency Website',
          languages: 'PHP, HTML, Tailwind CSS, JS',
          platform: 'WordPress',
          country: 'Australia',
          url: 'athrucreative.com.au',
          challenge: 'A user-focused web design agency for small businesses in Australia needed a professional site that reflects their design-first philosophy and attracts clients.',
          approach: 'Built a clean, accessible WordPress site showcasing 3 service tiers (The Glow Up, The Full Build, The Care Package) with a 6-stage design process, SEO, and mobile-responsive layout.',
          impact: 'Professional agency website that effectively communicates their user-focused approach to web design for Australian small businesses.',
          role: 'Full Stack WordPress Developer',
        },
      },
      {
        id: 'hope-valley-care',
        thumbUrl: '/images/projects/hopevalleycare.png',
        title: 'Hope Valley Care',
        subTitle: 'Healthcare • Australia • Live',
        status: 'Live',
        details: {
          title: 'Nurse-Led Care Website - Hope Valley Care',
          description:
            '<strong>Client:</strong> Nurse-led home and community care provider in Perth, Western Australia<br><strong>Challenge:</strong> Redesign their outdated website with a fresh, modern look that better reflects their nurse-led clinical care philosophy and builds trust with prospective clients<br><br><strong>Solution Delivered:</strong><br>• Redesigned the entire website with a modern, calming healthcare-appropriate aesthetic<br>• Built a clean, professional WordPress site reflecting their nurse-led care philosophy<br>• Designed service pages covering how they care, who they support, and their clinical approach<br>• Implemented clear call-to-action elements for care enquiries and phone contact<br>• Created an accessible, mobile-responsive layout with refreshed branding<br>• Integrated contact and enquiry forms for prospective clients and families<br><br><strong>Result:</strong> Successfully launched a fully redesigned healthcare website that communicates quality doorstep care with clinical expertise — now live at hopevalleycare.com.au.',
          type: 'Healthcare Website',
          languages: 'PHP, HTML, Tailwind CSS, JS',
          platform: 'WordPress',
          country: 'Australia',
          url: 'hopevalleycare.com.au',
          challenge: 'A nurse-led home care provider in Perth needed a complete website redesign — their old site no longer reflected the quality and professionalism of their clinical care services.',
          approach: 'Redesigned the entire website from scratch with modern branding, service pages covering care methodology and support categories, integrated enquiry forms, and clear CTAs to build trust with prospective clients.',
          impact: 'Successfully launched a fully redesigned healthcare website that modernizes the brand and communicates quality doorstep care with clinical expertise.',
          role: 'Full Stack WordPress Developer',
        },
      },
      {
        id: 'miranda-bar',
        thumbUrl: '/images/projects/miranda-bar.png',
        title: 'Miranda Bar',
        subTitle: 'Tequila Bar • Melbourne • Staging Phase',
        details: {
          title: 'Premium Tequila Bar Website - Miranda Bar',
          description:
            '<strong>Client:</strong> Premium tequila bar on Flinders Lane, Melbourne CBD<br><strong>Challenge:</strong> Create a vibrant online presence to showcase 100+ tequila selections, weekly events, and VIP experiences<br><br><strong>Solution Delivered:</strong><br>• Built a dynamic WordPress site capturing the venue\'s Latin nightlife energy<br>• Implemented weekly events calendar (Comedy Tuesdays, Latin Fridays, Social Saturdays)<br>• Created VIP booth booking and party package pages (birthdays, hens & bucks from $80pp)<br>• Designed happy hour promotions and bottle service showcases<br>• Mobile-responsive design for on-the-go nightlife discovery<br><br><strong>Result:</strong> Currently in staging — delivering a high-energy website for a premium Melbourne tequila bar with seamless event and booking integration.',
          type: 'Bar & Nightlife Website',
          languages: 'PHP, HTML, Tailwind CSS, JS',
          platform: 'WordPress',
          country: 'Australia',
          url: 'mirandabar.com.au',
          challenge: 'A premium tequila bar on Flinders Lane, Melbourne CBD needed a vibrant online presence to showcase 100+ tequila selections, weekly events, and VIP experiences.',
          approach: 'Built a dynamic WordPress site with weekly events calendar (Comedy Tuesdays, Latin Fridays, Social Saturdays), VIP booth booking, party packages, and happy hour promotions.',
          impact: 'Currently in staging — delivering a high-energy website with seamless event and booking integration for Melbourne\'s premium tequila bar.',
          role: 'Full Stack WordPress Developer',
        },
      },
      {
        id: 'touchpoint-massage',
        thumbUrl: '/images/projects/touch-point-massage.png',
        title: 'TouchPoint Massage',
        subTitle: 'Massage & Wellness • Australia • Staging Phase',
        details: {
          title: 'Wellness Website - TouchPoint Massage',
          description:
            '<strong>Client:</strong> Massage therapy business in Australia<br><strong>Challenge:</strong> Create a calming online presence to attract wellness clients<br><br><strong>Solution Delivered:</strong><br>• Service offerings and pricing display<br>• Online booking integration<br>• Therapist profiles and qualifications<br>• Client testimonials section<br>• Mobile-responsive design<br><br><strong>Result:</strong> Delivered a professional wellness website that showcases services and enables easy client bookings.',
          type: 'Wellness Website',
          languages: 'PHP, HTML, Tailwind CSS, JS',
          platform: 'WordPress',
          country: 'Australia',
          url: 'touchpointmassage.thefeatherapp.com.au',
          challenge: 'A massage therapy business in Australia needed a calming online presence to attract wellness clients and enable easy appointment booking.',
          approach: 'Built a WordPress site with service and pricing display, online booking integration, therapist profiles and qualifications, and client testimonials section.',
          impact: 'Professional wellness website enabling seamless service discovery and client bookings.',
          role: 'Full Stack WordPress Developer',
        },
      },
      {
        id: 'alpha-rides',
        thumbUrl: '/images/projects/alpha-rides.png',
        title: 'Alpha Rides',
        subTitle: 'Scooter Rental • Australia • Mockup',
        details: {
          title: 'Scooter Rental Platform - Alpha Rides',
          description:
            '<strong>Client:</strong> Scooter rental business in Australia<br><strong>Status:</strong> Mockup Only (Client did not proceed)<br><br><strong>Mockup Deliverables:</strong><br>• Landing page mockup with brand identity<br>• Modern booking system UI design for scooter rentals<br>• Fleet management dashboard concept<br>• User-friendly reservation interface layout<br>• Mobile-responsive design for on-the-go bookings',
          type: 'Mockup',
          languages: 'HTML, Tailwind CSS, JS',
          platform: 'Static Mockup',
          country: 'Australia',
          url: '',
          challenge: 'A scooter rental business in Australia needed a modern booking platform to manage fleet rentals and customer reservations.',
          approach: 'Designed a complete UI mockup including landing page, booking system, fleet management dashboard, and mobile-responsive reservation interface.',
          role: 'UI/UX Designer',
        },
      },
      {
        id: 'dazi-scoops',
        thumbUrl: '/images/projects/dazi-scoops.png',
        title: 'Dazi Scoops',
        subTitle: 'Mystery Gift Box • Australia • Staging Phase',
        details: {
          title: 'Single-Page Marketing Site - Dazi Scoops',
          description:
            '<strong>Client:</strong> Australian mystery scoop gift box brand — tagline: "A Little Scoop of Happiness."<br><strong>Products:</strong> Bracelet Mystery Scoops, Mini Scoops, Stationery Packs, Plush & Accessories — all in mystery/surprise packaging<br><strong>Status:</strong> Mockup (Freshly started, no prior site)<br><br><strong>Mockup Deliverables:</strong><br>• Single-page marketing site with product showcase and pricing<br>• "How it Works" section guiding customers through the DM-to-order process<br>• New drops gallery featuring 28 product images<br>• Social media integration for Instagram and TikTok DM ordering<br>• Interactive Lucky Charm game section for brand engagement<br>• Gender-neutral pink + green/yellow/orange palette with Gluten display font and Poppins body text',
          type: 'Mockup',
          languages: 'HTML5, Tailwind CSS, JavaScript',
          platform: 'Static Mockup',
          country: 'Australia',
          url: 'daziscoops.thefeatherapp.com.au',
          challenge: 'A brand-new Australian mystery gift box brand with no prior website needed a fun, engaging single-page marketing site to drive DM-to-order sales via Instagram and TikTok — with no live checkout required.',
          approach: 'Designed a vibrant single-page site with a product showcase, "How it Works" flow, a 28-image new drops gallery, social media CTAs, and an interactive Lucky Charm game — using a gender-neutral pink/green/orange palette with Gluten and Poppins fonts.',
          role: 'Frontend Developer & UI Designer',
        },
      },
      {
        id: 'aero-supplements',
        thumbUrl: '/images/projects/aero.png',
        title: 'Aero',
        subTitle: 'Fitness Supplements • Australia • Mockup Only',
        details: {
          title: 'E-Commerce Website - Aero Supplements',
          description:
            '<strong>Client:</strong> Fitness supplement retailer in Australia<br><strong>Status:</strong> Mockup Only (Client did not proceed)<br><br><strong>Mockup Deliverables:</strong><br>• E-commerce platform UI design for supplement sales<br>• Product catalog with categories and filtering layout<br>• Shopping cart and checkout system concept<br>• Customer account management pages<br>• Mobile-responsive design',
          type: 'Mockup',
          languages: 'HTML, Tailwind CSS, JS',
          platform: 'Static Mockup',
          country: 'Australia',
          url: '',
          challenge: 'A fitness supplement retailer in Australia needed an e-commerce platform to sell supplements online with product catalog and checkout flow.',
          approach: 'Designed a complete e-commerce UI mockup with product catalog, category filtering, shopping cart, checkout system, and customer account management.',
          role: 'UI/UX Designer',
        },
      },
    ],
  },
  certificates: {
    sectionHeading: {
      miniTitle: 'Credentials',
      title: 'Certifications & <span>Achievements</span>',
    },
    allCertificates: [],
  },
  service: {
    sectionHeading: {
      miniTitle: 'What I Deliver',
      title: 'SOLUTIONS THAT <span>DRIVE RESULTS</span>',
    },
    allService: [
      {
        imgUrl: '/images/service-01.jpg',
        title: 'WordPress Solutions',
        subTitle:
          'Your website is the first thing customers see — if it looks outdated or loads slow, they leave. I build professional WordPress sites that convert visitors into paying customers.',
        icon: 'bi:wordpress',
        ratings: 5,
        subject: 'WordPress Solutions Inquiry',
      },
      {
        imgUrl: '/images/service-02.jpg',
        title: 'Custom Web Apps',
        subTitle:
          'Off-the-shelf tools don\'t fit every business. I build custom web applications with React, Next.js, and Node.js — tailored to how your business actually works.',
        icon: 'bi:code-square',
        ratings: 5,
        subject: 'Custom Web App Inquiry',
      },
      {
        imgUrl: '/images/service-03.jpg',
        title: 'Speed & SEO',
        subTitle:
          'A slow site costs you customers. A site nobody finds costs you even more. I optimize load times, fix technical SEO, and get you ranking where your customers are searching.',
        icon: 'bi:speedometer2',
        ratings: 5,
        subject: 'Speed & SEO Optimization Inquiry',
      },
      {
        imgUrl: '/images/service-04.jpg',
        title: 'Ongoing Support',
        subTitle:
          'Broken plugins, security vulnerabilities, expired SSL — one neglected update can take your site down. I handle maintenance, monitoring, and backups so you never lose sleep over your website.',
        icon: 'bi:tools',
        ratings: 5,
        subject: 'Ongoing Support Inquiry',
      },
      {
        imgUrl: '/images/service-05.jpg',
        title: 'Digital Transformation',
        subTitle:
          'Your competitors are online — your customers are searching for you there too. I help businesses go from zero digital presence to a professional platform that captures real leads.',
        icon: 'bi:globe',
        ratings: 5,
        subject: 'Digital Transformation Inquiry',
      },
    ],
  },
  experience: {
    sectionHeading: {
      miniTitle: 'Experience',
      title: 'Professional <span>Journey</span>',
    },
    allExperience: [
      {
        designation: 'Full Stack Developer — Marketing Site Lead',
        company: 'REALTY ONE GROUP PHILIPPINES (ROG PH) | REMOTE',
        duration: 'MAY 2026 - PRESENT',
        jobType: 'Contract',
        companyTitle: 'Key Achievements & Responsibilities',
        companyDescription:
          '• Full Stack Developer contributing to the public marketing site at <strong>realtyonegroup.ph</strong>, built on a modern Next.js App Router stack<br>• Working alongside the engineering team on front-end and back-end development<br>• End-to-end delivery across the stack — from UI implementation through to production deployment<br>• Building public-facing features that serve real-estate use cases in the Philippine market<br>• Engineering to modern web performance and SEO best practices appropriate for real-estate websites<br>• Technologies: Next.js (App Router), React, TypeScript, Tailwind CSS, shadcn/ui',
      },
      {
        designation: 'BAU Unit Manager',
        company: 'FALCON MEDIA AUSTRALIA | REMOTE',
        duration: 'SEP 2025 - MAY 2026',
        jobType: 'Full Time',
        companyTitle: 'Key Achievements & Responsibilities',
        companyDescription:
          '• Sustained high-performance websites for more than 27 Australian businesses in varied industries—including digital services, nightlife & hospitality, travel/cruises, fitness & healthcare, childcare, legal practices, moving & relocation, property management, safety tools, productivity SaaS, professional careers, and home buyer platforms—through regular updates, security monitoring, speed optimizations, content refreshes, and responsive troubleshooting to minimize downtime and maximize client results. Acted as bridge between Development & Growth departments for Australian digital media company<br>• <strong>Development:</strong> WordPress maintenance (updates, plugins, themes), site operations (uptime monitoring, security scans, backups), UI/design work, testing & QA, performance optimization (PageSpeed audits, image compression, caching)<br>• <strong>Technical SEO:</strong> Crawlability & indexing (robots.txt, XML sitemap, meta tags, noindex fixes), site speed optimization, mobile optimization, SSL/HTTPS status<br>• Coordinated remote team workflows across different time zones<br>• Technologies: WordPress, PHP, Tailwind CSS, JavaScript, SEO Tools',
      },
      {
        designation: 'Software Developer',
        company: 'SIMPLY EXPANDING DIGITAL MARKETING SERVICES (Partnered with Falcon Media Australia) | ON-SITE',
        duration: 'AUG 2025 - MAY 2026',
        jobType: 'Full Time',
        companyTitle: 'Key Achievements & Responsibilities',
        companyDescription:
          '• Delivered 9 client projects for Australian businesses across healthcare, fitness, creative agency, nightlife & hospitality, wellness, and e-commerce<br>• Live (4): Carrier Street Chiropractic, Matt Papa Coaching, Athru Creative, Hope Valley Care<br>• Staging (3): Miranda Bar, TouchPoint Massage, Dazi Scoops<br>• Mockup (2): Alpha Rides, Aero Supplements<br>• Built responsive WordPress sites with custom Tailwind CSS implementations<br>• Implemented technical SEO strategies including schema markup and Core Web Vitals optimization<br>• Managed multiple concurrent client projects using ManageWP for WordPress site management<br>• Technologies: PHP, WordPress, JavaScript, Tailwind CSS, MySQL, WooCommerce',
      },
      {
        designation: 'MIS Developer Intern',
        company: 'TSP MARINE INDUSTRIES | ON-SITE',
        duration: 'JAN 2024 - MAY 2024',
        jobType: 'Internship',
        companyTitle: 'Key Achievements & Responsibilities',
        companyDescription:
          '• Developed internal business systems using VB.NET with MVC architecture<br>• Built modern web interfaces using Next.js and React<br>• Enhanced UI/UX using DevExpress components for improved user experience<br>• Managed databases using SQL Server and SQL Express<br>• Collaborated with senior developers on enterprise-level applications<br>• Technologies: VB.NET, Next.js, React, SQL Server, DevExpress',
      },
      {
        designation: 'IT Support & Event Coordinator',
        company: 'NATIONAL CONFERENCES | ON-SITE',
        duration: 'SEP 2023 - FEB 2025',
        jobType: 'Seasonal',
        companyTitle: 'Key Achievements & Responsibilities',
        companyDescription:
          '• Provided technical support for 3 major national conferences (500+ participants each)<br>• Managed registration systems and real-time attendance tracking<br>• Handled high-pressure situations during live events with minimal supervision<br>• Created event materials including certificates and documentation<br>• Demonstrated ability to work under tight deadlines and changing requirements<br>• Skills: Technical Support, Event Management, Problem-Solving, Time Management',
      },
    ],
    logos: {
      sectionHeading: {
        miniTitle: 'Where I\'ve Worked',
        title: 'Companies & <span>Conferences</span>',
      },
      groups: [
        {
          title: 'Companies',
          logos: [
            { src: '/images/logos/ROG.png', alt: 'Realty ONE Group Philippines', href: 'https://www.realtyonegroup.ph/' },
            { src: '/images/logos/FM.png', alt: 'Falcon Media Australia', href: 'https://falconmedia.com.au/' },
            { src: '/images/logos/SE.webp', alt: 'Simply Expanding Digital Marketing Services', href: 'https://simplyexpanding.com/' },
            { src: '/images/logos/TSP.png', alt: 'TSP Marine Industries', href: 'https://tspmi.com.ph/' },
          ],
        },
        {
          title: 'Conferences',
          marquee: true,
          logos: [
            { src: '/images/logos/PIFT.png', alt: 'Philippine International Farm Tourism Conference' },
            { src: '/images/logos/PIFT-ISST.png', alt: 'International School of Sustainable Tourism' },
            { src: '/images/logos/MBC.jpg', alt: 'Mindanao Business Conference' },
            { src: '/images/logos/NTC-24.png', alt: '24th National Tuna Congress' },
            { src: '/images/logos/NTC-23.png', alt: '23rd National Tuna Congress' },
            { src: '/images/logos/NTC-22.png', alt: '22nd National Tuna Congress' },
          ],
        },
      ],
    },
  },
  education: {
    sectionHeading: {
      miniTitle: 'Education',
      title: 'Academic <span>Background</span>',
    },
    allEducation: [
      {
        degree: 'Bachelor of Science in Computer Science',
        school: 'STI College - General Santos Inc.',
        location: 'J. Catolico Sr. Ave, General Santos City',
        duration: '2021 - 2025',
        honors: 'Cum Laude',
        gwa: '1.37 (Philippine scale, ~3.9/4.0 GPA equivalent)',
        description: 'Graduated with Latin honors. Best Thesis Nomination for DermoCura - a mobile application for skin diagnosis with appointment system.',
      },
      {
        degree: 'Mobile Application and Web Development',
        school: 'STI College - General Santos Inc.',
        location: 'J. Catolico Sr. Ave, General Santos City',
        duration: '2019 - 2021',
        honors: 'With Honor',
        description: 'Senior High School track focused on mobile and web development technologies.',
      },
    ],
  },
  testimonial: {
    sectionHeading: {
      miniTitle: 'Testimonial',
      title: 'Professional <span>Testimonials</span>',
    },
    allTestimonial: [
      // Hidden until real names/permission obtained:
      // {
      //   reviewText:
      //     'Casey was a dedicated intern who showed strong technical abilities and willingness to learn. She collaborated well with the team and delivered quality work on assigned projects. Her professional attitude and problem-solving skills were valuable to our department.',
      //   avatarImg: '/images/avatar-1.jpg',
      //   avatarName: 'Team Supervisor',
      //   avatarCompany: 'TSP Marine Industries',
      // },
      // {
      //   reviewText:
      //     'Casey demonstrated academic excellence throughout her studies, earning Cum Laude honors. Her thesis project showed strong technical implementation and problem-solving capabilities. She was a reliable student committed to producing quality work.',
      //   avatarImg: '/images/avatar-2.jpg',
      //   avatarName: 'Academic Supervisor',
      //   avatarCompany: 'STI College',
      // },
      {
        reviewText:
          'I\'ve had the pleasure of seeing Casey Sinoy in action, and I can truly say she has a genuine heart for community service. She\'s always ready to lend a hand, whether it was during the 22nd, 23rd, and 24th National Tuna Congress, the 33rd Mindanao Business Conference, or the 8th Philippine International Farm Tourism Conference. Casey shows up, works hard, and does it all with a positive attitude. Her commitment and willingness to serve not only helped make those events successful but also made our school proud. Casey truly deserves the Community Service Award because she\'s always all in when it comes to helping others.',
        avatarImg: '/images/avatar-3.jpg',
        avatarName: 'Ali Nur',
        avatarCompany: 'Event Coordinator, Conference Secretariat Team',
      },
      {
        reviewText:
          'Well done Casey! You\'ve been an excellent addition to Falcon Media since the day you were hired. Very proud and impressed of your growth and development.',
        avatarImg: '/images/logos/falcon-media.jpg',
        avatarName: 'Jake Falcon',
        avatarCompany: 'CEO & Owner, Falcon Media',
      },
    ],
  },
  contact: {
    sectionHeading: {
      title: 'Have a Project in Mind?',
      subTitle:
        'Open for freelance projects and contract work. I work remotely and can collaborate across time zones. Whether you need a web app, WordPress site, or custom solution — let\'s discuss your project. Response within 24 hours.',
    },
    contactImg: '/images/banners/contact-us.png',
    contactInfo: [
      { title: 'Email Me', email: 'casey.sinoy323@gmail.com' },
      { title: 'Call/WhatsApp', tel: '+63 975 831 9390' },
    ],
  },
}
