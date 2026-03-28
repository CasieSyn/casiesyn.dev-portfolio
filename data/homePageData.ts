import type { HomePageData } from '@/types'

export const homePageData: HomePageData = {
  hero: {
    imgUrl: '/images/home-banner-full.webp',
    name: 'Casey Sinoy',
    heading: 'Full Stack Developer',
    typingText: ['Full Stack Developer', 1500, 'PHP & WordPress Expert', 1500, 'Next.js Developer', 1500],
    description:
      'I build high-performance web applications and websites that drive business results — specializing in React, Next.js, PHP, and WordPress.',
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
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
      alt: 'Bootstrap',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
      alt: 'Node.js',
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
    imgSrc: '/images/about-banner.png',
    miniTitle: 'Why Hire Me',
    title: 'READY TO <span>ADD VALUE</span> TO YOUR PROJECT',
    description:
      'Cum Laude Computer Science graduate with hands-on experience building web applications using React, Next.js, and PHP. I have delivered 3 live client websites and 2 ongoing web developement for Australian businesses and built internal systems using modern tech stacks. My toolkit includes PHP, WordPress, React, Next.js, TypeScript, MySQL, and API integration. Currently working full-time, I take on freelance and contract projects during my off-hours — delivering quality work without compromising deadlines.',
    philosophy:
      'I treat every client project like my own product — obsessing over performance, clean code, and the details users actually notice. I build for results first: if it doesn\'t help your business grow, it\'s not done.',
    funfacts: [
      {
        title: 'Client Projects Delivered',
        number: 5,
        showPlus: true,
      },
      {
        title: 'Years of Coding Experience',
        number: 1,
        showPlus: true,
      },
      {
        title: 'Technologies Used',
        number: 8,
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
        id: 'sahod-io',
        thumbUrl: '/images/SahodIO-featured.png',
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
          'Free forever — no premium tiers, no credit card required',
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
        thumbUrl: '/images/EatEase-featured.png',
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
        impact: 'From school prototype to live cross-platform app with real AI integration — runs on Web Application. Built end-to-end as a solo developer.',
        status: 'Live',
      },
      {
        id: 'lotatlasph',
        thumbUrl: '/images/blog/blog_2.png',
        title: 'LotAtlasPH',
        tagline: "Philippines' First Map-First Land Marketplace",
        description:
          "The Philippine land market has a transparency problem. Listings are scattered across Facebook groups with vague descriptions — 'near the highway,' 'beside the barangay hall.' OFWs wire hundreds of thousands of pesos for lots they've never seen. No maps. No boundaries. No verification.\n\nSo I built LotAtlasPH — a map-first, land-only marketplace built specifically for the Philippines. Sellers draw actual lot boundaries directly on an interactive map. Buyers browse, filter, and inquire without needing an account. Everything is visible, verifiable, and direct.\n\nIt's a fully functional end-to-end platform — not just a prototype. Sellers get a full dashboard to post and manage listings. Buyers can save favorites and send inquiries. A lot claim system lets rightful owners verify and take ownership of existing listings. An admin panel handles verification, duplicate detection, and user management. Free, mobile-first, and built entirely on free-tier infrastructure.",
        features: [
          'Leaflet-based interactive map with real lot markers and GeoJSON boundary polygon overlays',
          'Sellers draw actual lot boundaries during listing creation — buyers see exactly what they\'re getting',
          'Land-type and price-range filtering on a live map interface',
          'Lot detail pages with direct seller contact via Messenger, Viber, and phone',
          'Full seller dashboard — post lots, upload photos, manage inquiries, track listing status',
          'Buyer anonymous browsing — save favorites and send inquiries without an account',
          'Lot claim system — rightful owners can verify identity and take ownership of existing listings',
          'Admin panel for verification, duplicate detection, user management, and platform-wide stats',
          'Fully mobile-first and free — built entirely on free-tier infrastructure',
        ],
        techStack: ['React 19', 'TypeScript', 'Vite', 'React Router v7', 'Leaflet', 'Supabase', 'Node.js', 'Express', 'PostgreSQL', 'Vercel', 'PWA'],
        liveUrl: 'https://lot-atlas-ph.vercel.app/',
        challenge: 'OFWs and land buyers in the Philippines have no reliable way to verify lots remotely — listings are scattered across Facebook with vague descriptions, no maps, and no boundary data.',
        approach: 'Built a Leaflet-based map-first marketplace where sellers draw real lot boundaries during listing, buyers browse and inquire anonymously, and an admin panel handles verification and duplicate detection.',
        impact: 'Fully functional end-to-end marketplace live at lot-atlas-ph.vercel.app — solving a transparency problem in a market with over 2 million active land disputes. Next milestones: government cadastral data integration and OFW remote buying tools.',
        status: 'Live',
      },
      {
        id: 'ecj-sinoy-agri-venture',
        thumbUrl: '/images/ECJ-featured.png',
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
        thumbUrl: '/images/CarrierStreetChiropractic.png',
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
          impact: 'Delivered a professional healthcare website for a clinic with 2,300+ patients treated and a 5.0 Google rating — establishing their online credibility in the local market.',
          role: 'Full Stack WordPress Developer',
        },
      },
      {
        id: 'matt-papa-coaching',
        thumbUrl: '/images/MattPapaCoaching.png',
        title: 'Matt Papa Coaching',
        subTitle: 'Fitness • Australia • Live',
        status: 'Live',
        details: {
          title: 'Fitness Business Website - Matt Papa Coaching',
          description:
            '<strong>Client:</strong> Personal fitness coaching business by a certified trainer & 2x Pro Natural Bodybuilder in Australia<br><strong>Challenge:</strong> Build a conversion-focused website to showcase coaching packages and attract new clients<br><br><strong>Solution Delivered:</strong><br>• Developed a dynamic WordPress site highlighting trainer credentials and pro bodybuilding background<br>• Built client transformation gallery with real testimonials and measurable results<br>• Created tiered pricing pages for 4 coaching packages (Face to Face, Online, Couples, Competition Prep)<br>• Integrated call-to-action elements and inquiry forms for lead generation<br><br><strong>Result:</strong> Delivered a professional fitness website that effectively converts visitors into coaching clients, showcasing real client transformations like 12kg weight loss results.',
          type: 'Client Website',
          languages: 'PHP, Tailwind CSS, JavaScript',
          platform: 'WordPress',
          country: 'Australia',
          url: 'mattpapacoaching.com.au',
          challenge: 'A certified personal trainer and 2x Pro Natural Bodybuilder needed a conversion-focused website to showcase his coaching packages and attract new clients in Australia.',
          approach: 'Developed a dynamic WordPress site with a client transformation gallery, tiered pricing for 4 coaching packages (Face to Face, Online, Couples, Competition Prep), and integrated inquiry forms for lead generation.',
          impact: 'Professional fitness website showcasing real client transformations (12kg weight loss results), effectively converting visitors into coaching clients.',
          role: 'Full Stack WordPress Developer',
        },
      },
      {
        id: 'athru-creative',
        thumbUrl: '/images/Athru Creative.png',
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
        thumbUrl: '/images/hopevalleycare.png',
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
        thumbUrl: '/images/Miranda Bar.png',
        title: 'Miranda Bar',
        subTitle: 'Tequila Bar • Melbourne • Staging Phase',
        details: {
          title: 'Premium Tequila Bar Website - Miranda Bar',
          description:
            '<strong>Client:</strong> Premium tequila bar on Flinders Lane, Melbourne CBD<br><strong>Challenge:</strong> Create a vibrant online presence to showcase 100+ tequila selections, weekly events, and VIP experiences<br><br><strong>Solution Delivered:</strong><br>• Built a dynamic WordPress site capturing the venue\'s Latin nightlife energy<br>• Implemented weekly events calendar (Comedy Tuesdays, Latin Fridays, Social Saturdays)<br>• Created VIP booth booking and party package pages (birthdays, hens & bucks from $80pp)<br>• Designed happy hour promotions and bottle service showcases<br>• Mobile-responsive design for on-the-go nightlife discovery<br><br><strong>Result:</strong> Currently in staging — delivering a high-energy website for Melbourne\'s hottest tequila bar with seamless event and booking integration.',
          type: 'Bar & Nightlife Website',
          languages: 'PHP, HTML, Tailwind CSS, JS',
          platform: 'WordPress',
          country: 'Australia',
          url: 'mirandabar.thefeatherapp.com.au',
          challenge: 'A premium tequila bar on Flinders Lane, Melbourne CBD needed a vibrant online presence to showcase 100+ tequila selections, weekly events, and VIP experiences.',
          approach: 'Built a dynamic WordPress site with weekly events calendar (Comedy Tuesdays, Latin Fridays, Social Saturdays), VIP booth booking, party packages, and happy hour promotions.',
          impact: 'Currently in staging — delivering a high-energy website with seamless event and booking integration for Melbourne\'s premium tequila bar.',
          role: 'Full Stack WordPress Developer',
        },
      },
      {
        id: 'touchpoint-massage',
        thumbUrl: '/images/Touch Point Massage.png',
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
        thumbUrl: '/images/Alpha Rides.png',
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
        thumbUrl: '/images/dazi-scoops.png',
        title: 'Dazi Scoops',
        subTitle: 'Mystery Gift Box • Australia • Mockup',
        details: {
          title: 'Single-Page Marketing Site - Dazi Scoops',
          description:
            '<strong>Client:</strong> Australian mystery scoop gift box brand — tagline: "A Little Scoop of Happiness."<br><strong>Products:</strong> Bracelet Mystery Scoops, Mini Scoops, Stationery Packs, Plush & Accessories — all in mystery/surprise packaging<br><strong>Status:</strong> Mockup (Freshly started, no prior site)<br><br><strong>Mockup Deliverables:</strong><br>• Single-page marketing site with product showcase and pricing<br>• "How it Works" section guiding customers through the DM-to-order process<br>• New drops gallery featuring 28 product images<br>• Social media integration for Instagram and TikTok DM ordering<br>• Interactive Lucky Charm game section for brand engagement<br>• Gender-neutral pink + green/yellow/orange palette with Gluten display font and Poppins body text',
          type: 'Mockup',
          languages: 'HTML5, Tailwind CSS, JavaScript',
          platform: 'Static Mockup',
          country: 'Australia',
          url: '',
          challenge: 'A brand-new Australian mystery gift box brand with no prior website needed a fun, engaging single-page marketing site to drive DM-to-order sales via Instagram and TikTok — with no live checkout required.',
          approach: 'Designed a vibrant single-page site with a product showcase, "How it Works" flow, a 28-image new drops gallery, social media CTAs, and an interactive Lucky Charm game — using a gender-neutral pink/green/orange palette with Gluten and Poppins fonts.',
          role: 'Frontend Developer & UI Designer',
        },
      },
      {
        id: 'aero-supplements',
        thumbUrl: '/images/Aero.png',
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
          'High-converting websites built to grow your business. From sleek landing pages to full-featured platforms — delivered fast, built to last.',
        icon: 'bi:wordpress',
        ratings: 5,
      },
      {
        imgUrl: '/images/service-02.jpg',
        title: 'Custom Web Apps',
        subTitle:
          'Scalable applications engineered for performance. React, Next.js, PHP — the right stack for your unique requirements.',
        icon: 'bi:code-square',
        ratings: 5,
      },
      {
        imgUrl: '/images/service-03.jpg',
        title: 'Speed & SEO',
        subTitle:
          'Faster load times. Higher rankings. More traffic. Technical optimization that puts you ahead of the competition.',
        icon: 'bi:speedometer2',
        ratings: 5,
      },
      {
        imgUrl: '/images/service-04.jpg',
        title: 'Ongoing Support',
        subTitle:
          'Your site, always secure and up-to-date. Proactive maintenance so you can focus on what matters — running your business.',
        icon: 'bi:tools',
        ratings: 5,
      },
      {
        imgUrl: '/images/service-05.jpg',
        title: 'Digital Transformation',
        subTitle:
          'Take your business online. From brick-and-mortar to digital presence — I help you reach more customers and grow beyond physical boundaries.',
        icon: 'bi:globe',
        ratings: 5,
      },
    ],
  },
  experience: {
    sectionHeading: {
      miniTitle: 'Experience',
      title: 'Proven <span>Track Record</span>',
    },
    allExperience: [
      {
        designation: 'BAU Unit Manager',
        company: 'FALCON MEDIA AUSTRALIA | REMOTE',
        duration: 'SEP 2024 - PRESENT',
        jobType: 'Full Time',
        companyTitle: 'Key Achievements & Responsibilities',
        companyDescription:
          '• Sustain high-performance websites for more than 27 Australian businesses in varied industries—including digital services, nightlife & hospitality, travel/cruises, fitness & healthcare, childcare, legal practices, moving & relocation, property management, safety tools, productivity SaaS, professional careers, and home buyer platforms—through regular updates, security monitoring, speed optimizations, content refreshes, and responsive troubleshooting to minimize downtime and maximize client results. Bridge between Development & Growth departments for Australian digital media company<br>• <strong>Development:</strong> WordPress maintenance (updates, plugins, themes), site operations (uptime monitoring, security scans, backups), UI/design work, testing & QA, performance optimization (PageSpeed audits, image compression, caching)<br>• <strong>Technical SEO:</strong> Crawlability & indexing (robots.txt, XML sitemap, meta tags, noindex fixes), site speed optimization, mobile optimization, SSL/HTTPS status<br>• Coordinate remote team workflows across different time zones<br>• Technologies: WordPress, PHP, Tailwind CSS, JavaScript, SEO Tools',
      },
      {
        designation: 'Software Developer',
        company: 'SIMPLY EXPANDING | ON-SITE',
        duration: 'AUG 2024 - PRESENT',
        jobType: 'Full Time',
        companyTitle: 'Key Achievements & Responsibilities',
        companyDescription:
          '• Delivered 5+ client websites for Australian businesses across healthcare, fitness, creative agency, nightlife, wellness, and e-commerce industries<br>• Live Projects: Carrier Street Chiropractic, Matt Papa Coaching, Athru Creative<br>• Staging/Development: Miranda Bar, TouchPoint Massage<br>• Mockup: Alpha Rides, Aero Supplements<br>• Built responsive WordPress sites with custom Tailwind CSS implementations<br>• Implemented technical SEO strategies including schema markup and Core Web Vitals optimization<br>• Managed multiple client projects simultaneously using ManageWP for WordPress site management<br>• Technologies: PHP, WordPress, JavaScript, Tailwind CSS, MySQL, WooCommerce',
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
        gwa: '1.37',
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
      {
        reviewText:
          'Casey was a dedicated intern who showed strong technical abilities and willingness to learn. She collaborated well with the team and delivered quality work on assigned projects. Her professional attitude and problem-solving skills were valuable to our department.',
        avatarImg: '/images/avatar-1.jpg',
        avatarName: 'Team Supervisor',
        avatarCompany: 'TSP Marine Industries',
      },
      {
        reviewText:
          'Casey demonstrated academic excellence throughout her studies, earning Cum Laude honors. Her thesis project showed strong technical implementation and problem-solving capabilities. She was a reliable student committed to producing quality work.',
        avatarImg: '/images/avatar-2.jpg',
        avatarName: 'Academic Supervisor',
        avatarCompany: 'STI College',
      },
      {
        reviewText:
          'Casey provided reliable IT and administrative support for our conferences. She was organized, professional, and handled technical tasks efficiently. Her attention to detail and ability to manage multiple responsibilities made her a dependable team member.',
        avatarImg: '/images/avatar-3.jpg',
        avatarName: 'Event Coordinator',
        avatarCompany: 'Conference Secretariat Team',
      },
      {
        reviewText:
          'Casey has been an outstanding addition to Falcon Media from day one. Her growth and development have been truly impressive, and we\'re proud to have her on the team.',
        avatarImg: '/images/FalconMedia-logo.jpg',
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
    contactImg: '/images/contact-us.png',
    contactInfo: [
      { title: 'Email Me', email: 'casey.sinoy323@gmail.com' },
      { title: 'Call/WhatsApp', tel: '+63 975 831 9390' },
    ],
  },
}
