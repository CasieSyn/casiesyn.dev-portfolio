import { blogPosts } from '@/data/blogData'

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://caseysinoy.dev'

export function PersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${baseUrl}/#person`,
    name: 'Casey Sinoy',
    givenName: 'Casey',
    familyName: 'Sinoy',
    additionalName: 'CasieSyn',
    jobTitle: 'Full Stack Developer',
    description:
      'Hire Casey Sinoy - Computer Science graduate and Full Stack Developer specialized in PHP, JavaScript, WordPress, and modern web technologies. Available for freelance, contract, and full-time remote opportunities worldwide.',
    url: baseUrl,
    image: `${baseUrl}/images/banners/home-banner-full.png`,
    email: 'casey.sinoy323@gmail.com',
    telephone: '+63-975-831-9390',
    sameAs: [
      'https://www.linkedin.com/in/sinoycs/',
      'https://github.com/CasieSyn',
      'https://www.facebook.com/casiesyn',
    ],
    knowsAbout: [
      'PHP Development',
      'JavaScript',
      'TypeScript',
      'WordPress Development',
      'MySQL Database',
      'React.js',
      'Next.js',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'Git Version Control',
      'SQL Server',
      'VB.NET',
      'Full Stack Web Development',
      'Technical SEO',
      'RESTful APIs',
      'Responsive Web Design',
      'Flutter Development',
      'Dart',
      'Python',
      'Flask',
      'Computer Vision',
      'AI Integration',
      'Mobile App Development',
      'PostgreSQL',
      'Supabase',
      'Docker',
      'Prisma',
      'Bun',
      'shadcn/ui',
      'Radix UI',
      'Zod',
      'Resend',
      'GSAP',
      'Framer Motion',
      'OpenAI API',
      'Playwright',
      'End-to-End Testing',
      'GitHub Actions',
      'CI/CD',
      'Vercel',
    ],
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      name: 'Bachelor of Science in Computer Science',
      credentialCategory: 'degree',
      educationalLevel: 'Bachelor',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'STI College',
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'PH',
      },
    },
    worksFor: [
      {
        '@type': 'Organization',
        name: 'Realty ONE Group Philippines',
        url: 'https://www.realtyonegroup.ph/',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Alabel',
      addressRegion: 'Sarangani',
      addressCountry: 'PH',
    },
    nationality: {
      '@type': 'Country',
      name: 'Philippines',
    },
    // Job seeker specific fields for recruiter platforms
    seeks: {
      '@type': 'Demand',
      name: 'Software Development Opportunities',
      description:
        'Seeking full-time, contract, or freelance software development positions. Open to remote work globally.',
    },
    hasOccupation: {
      '@type': 'Occupation',
      name: 'Full Stack Developer',
      occupationalCategory: '15-1252.00',
      skills: 'PHP, WordPress, JavaScript, TypeScript, React, Next.js, Supabase, PostgreSQL, MySQL, Tailwind CSS',
      responsibilities:
        'Full stack web development, WordPress customization, PHP application development, database management, technical SEO implementation',
      qualifications: 'Bachelor of Science in Computer Science',
    },
  }
}

export function WebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    url: baseUrl,
    name: 'Casey Sinoy - Full Stack Developer Portfolio',
    description:
      'Hire Casey Sinoy - Full Stack Developer based in the Philippines. Available for remote work and freelance projects.',
    publisher: {
      '@id': `${baseUrl}/#person`,
    },
    inLanguage: 'en-US',
  }
}

export function ProfilePageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${baseUrl}/#profilepage`,
    url: baseUrl,
    name: 'Casey Sinoy - Full Stack Developer Portfolio',
    description:
      'Professional portfolio of Casey Sinoy showcasing web development projects, skills, and experience.',
    mainEntity: {
      '@id': `${baseUrl}/#person`,
    },
    dateCreated: '2024-01-01',
    dateModified: new Date().toISOString().split('T')[0],
  }
}

export function BreadcrumbSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Projects',
        item: `${baseUrl}/projects`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Experience',
        item: `${baseUrl}/experience`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'Blog',
        item: `${baseUrl}/blog`,
      },
    ],
  }
}

export function OrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${baseUrl}/#service`,
    name: 'Casey Sinoy - Web Development Services',
    description:
      'Professional web development services including PHP development, WordPress development, and full-stack web applications.',
    url: baseUrl,
    provider: {
      '@id': `${baseUrl}/#person`,
    },
    areaServed: {
      '@type': 'GeoCircle',
      name: 'Worldwide (Remote)',
    },
    serviceType: [
      'Web Development',
      'WordPress Development',
      'PHP Development',
      'Full Stack Development',
      'SEO Services',
    ],
    priceRange: '$$',
  }
}

export function PersonalProjectsSchema() {
  return [
    {
      '@type': 'SoftwareApplication',
      '@id': `${baseUrl}/#sahod-io`,
      name: 'Sahod.io',
      description:
        'Free Philippine salary tracker and financial dashboard. Auto-computes SSS, PhilHealth, and Pag-IBIG deductions using current government tables. Budget planning with the 50/30/20 rule, 13th month pay projection, and investment tracking.',
      url: 'https://sahod-io.vercel.app',
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Web',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'PHP',
      },
      author: {
        '@id': `${baseUrl}/#person`,
      },
      image: `${baseUrl}/images/projects/sahod-io-featured.png`,
      keywords:
        'Philippine salary tracker, SSS calculator, PhilHealth calculator, Pag-IBIG calculator, 13th month pay, budget planner Philippines',
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${baseUrl}/#eatease`,
      name: 'EatEase',
      description:
        'AI-powered ingredient detection and recipe recommendation app. Uses Google Cloud Vision API with almost 400 label-to-ingredient mappings to identify ingredients from photos, recommends recipes based on detected and pantry ingredients, and features a self-improving feedback system.',
      url: 'https://casiesyn.github.io/EatEase/',
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'Android, iOS, Web',
      author: {
        '@id': `${baseUrl}/#person`,
      },
      image: `${baseUrl}/images/projects/eatease-featured.png`,
      keywords:
        'AI ingredient detection, Google Cloud Vision, recipe recommendation, pantry management, Flutter app, ingredient recognition, shopping list generator',
    },
    {
      '@type': 'WebApplication',
      '@id': `${baseUrl}/#asfwatchph`,
      name: 'ASFWatchPH',
      description:
        'Independent website tracking African Swine Fever (ASF) in the Philippines from official DA-BAI reports, in English and Filipino: zones by city/municipality, active cases by barangay, an outbreak replay, a zone map with a timeline, 85 province pages, guidance by zone, and PSA pig and price data.',
      url: 'https://asfwatchph.com/',
      image: `${baseUrl}/images/projects/asfwatchph.png`,
      applicationCategory: 'ReferenceApplication',
      operatingSystem: 'Web',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'PHP',
      },
      author: {
        '@id': `${baseUrl}/#person`,
      },
      keywords:
        'African Swine Fever Philippines, ASF zoning map, ASF cases by barangay, DA-BAI ASF data, hog prices Philippines, what to do about ASF, ASF vaccine Philippines',
    },
  ]
}

export function ClientProjectsSchema() {
  return [
    {
      '@type': 'CreativeWork',
      '@id': `${baseUrl}/#carrier-street-chiropractic`,
      name: 'Carrier Street Chiropractic - Healthcare Website',
      description:
        'Professional WordPress website for a family chiropractic practice in Benalla, Victoria, Australia. SEO-optimized service pages, booking integration, and responsive design.',
      url: 'https://www.carrierstreetchiro.com.au',
      image: `${baseUrl}/images/projects/carrier-street-chiropractic.png`,
      author: { '@id': `${baseUrl}/#person` },
      genre: 'Healthcare Website',
      inLanguage: 'en-AU',
      keywords: 'chiropractic website, healthcare web design, WordPress Australia',
    },
    {
      '@type': 'CreativeWork',
      '@id': `${baseUrl}/#matt-papa-coaching`,
      name: 'Matt Papa Coaching - Fitness Business Website',
      description:
        'Conversion-focused WordPress website for a certified personal trainer and Pro Natural Bodybuilder (2x Pro Card Holder) in Australia. Client transformation gallery, tiered coaching packages, and lead generation.',
      url: 'https://mattpapacoaching.com.au',
      image: `${baseUrl}/images/projects/matt-papa-coaching.png`,
      author: { '@id': `${baseUrl}/#person` },
      genre: 'Fitness Business Website',
      inLanguage: 'en-AU',
      keywords: 'fitness coaching website, personal trainer website, WordPress Australia',
    },
    {
      '@type': 'CreativeWork',
      '@id': `${baseUrl}/#athru-creative`,
      name: 'athrú Creative - Web Design Agency Website',
      description:
        'Professional WordPress website for a user-focused web design agency serving small businesses in Australia. Tiered service packages and accessible design.',
      url: 'https://athrucreative.com.au',
      image: `${baseUrl}/images/projects/athru-creative.png`,
      author: { '@id': `${baseUrl}/#person` },
      genre: 'Agency Website',
      inLanguage: 'en-AU',
      keywords: 'creative agency website, web design agency, WordPress Australia',
    },
    {
      '@type': 'CreativeWork',
      '@id': `${baseUrl}/#hope-valley-care`,
      name: 'Hope Valley Care - Nurse-Led Care Website',
      description:
        'Redesigned WordPress website for a nurse-led home and community care provider in Perth, Western Australia. Service pages, enquiry forms, and an accessible, mobile-responsive layout.',
      url: `${baseUrl}/projects/hope-valley-care`,
      image: `${baseUrl}/images/projects/hopevalleycare.png`,
      author: { '@id': `${baseUrl}/#person` },
      genre: 'Healthcare Website',
      inLanguage: 'en-AU',
      keywords: 'home care website, nurse-led care, healthcare web design, WordPress Australia',
    },
    {
      '@type': 'CreativeWork',
      '@id': `${baseUrl}/#miranda-bar`,
      name: 'Miranda Bar - Premium Tequila Bar Website',
      description:
        'Dynamic WordPress website for a premium tequila bar on Flinders Lane, Melbourne CBD. Events calendar, VIP booth booking, and party package pages.',
      url: 'https://mirandabar.com.au',
      image: `${baseUrl}/images/projects/miranda-bar.png`,
      author: { '@id': `${baseUrl}/#person` },
      genre: 'Bar & Nightlife Website',
      inLanguage: 'en-AU',
      keywords: 'bar website, nightlife website, Melbourne bar, WordPress Australia',
    },
    {
      '@type': 'CreativeWork',
      '@id': `${baseUrl}/#touchpoint-massage`,
      name: 'TouchPoint Massage - Wellness Website',
      description:
        'Professional wellness website for a massage therapy business in Australia. Service offerings, online booking integration, and therapist profiles.',
      url: 'https://touchpointmassage.thefeatherapp.com.au',
      image: `${baseUrl}/images/projects/touch-point-massage.png`,
      author: { '@id': `${baseUrl}/#person` },
      genre: 'Wellness Website',
      inLanguage: 'en-AU',
      keywords: 'massage therapy website, wellness website, WordPress Australia',
    },
  ]
}

export function ProjectCollectionSchema() {
  return {
    '@type': 'ItemList',
    '@id': `${baseUrl}/#project-collection`,
    name: 'Portfolio Projects by Casey Sinoy',
    description: 'Collection of personal and client web development projects.',
    numberOfItems: 9,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Sahod.io - Philippine Salary Tracker',
        url: 'https://sahod-io.vercel.app',
        item: { '@id': `${baseUrl}/#sahod-io` },
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'EatEase - AI Ingredient Detection & Recipe App',
        url: 'https://casiesyn.github.io/EatEase/',
        item: { '@id': `${baseUrl}/#eatease` },
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'ASFWatchPH - African Swine Fever Monitoring Dashboard',
        url: 'https://asfwatchph.com/',
        item: { '@id': `${baseUrl}/#asfwatchph` },
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'Carrier Street Chiropractic',
        url: 'https://www.carrierstreetchiro.com.au',
        item: { '@id': `${baseUrl}/#carrier-street-chiropractic` },
      },
      {
        '@type': 'ListItem',
        position: 5,
        name: 'Matt Papa Coaching',
        url: 'https://mattpapacoaching.com.au',
        item: { '@id': `${baseUrl}/#matt-papa-coaching` },
      },
      {
        '@type': 'ListItem',
        position: 6,
        name: 'athrú Creative',
        url: 'https://athrucreative.com.au',
        item: { '@id': `${baseUrl}/#athru-creative` },
      },
      {
        '@type': 'ListItem',
        position: 7,
        name: 'Hope Valley Care',
        url: `${baseUrl}/projects/hope-valley-care`,
        item: { '@id': `${baseUrl}/#hope-valley-care` },
      },
      {
        '@type': 'ListItem',
        position: 8,
        name: 'Miranda Bar',
        url: 'https://mirandabar.com.au',
        item: { '@id': `${baseUrl}/#miranda-bar` },
      },
      {
        '@type': 'ListItem',
        position: 9,
        name: 'TouchPoint Massage',
        url: 'https://touchpointmassage.thefeatherapp.com.au',
        item: { '@id': `${baseUrl}/#touchpoint-massage` },
      },
    ],
  }
}

export function BlogPostingsSchema() {
  return blogPosts.map((post) => ({
    '@type': 'BlogPosting',
    '@id': `${baseUrl}/blog/${post.slug}`,
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage ? `${baseUrl}${post.coverImage}` : `${baseUrl}/images/og-image.png`,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      '@id': `${baseUrl}/#person`,
    },
    publisher: {
      '@id': `${baseUrl}/#person`,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${baseUrl}/blog/${post.slug}`,
    },
    keywords: post.tags.join(', '),
    inLanguage: 'en-US',
  }))
}

// Combined schema for all structured data
export function generateJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      PersonSchema(),
      WebSiteSchema(),
      ProfilePageSchema(),
      BreadcrumbSchema(),
      OrganizationSchema(),
      ...PersonalProjectsSchema(),
      ...ClientProjectsSchema(),
      ProjectCollectionSchema(),
      ...BlogPostingsSchema(),
    ],
  }
}

// Component to render JSON-LD
export default function JsonLd() {
  const schema = generateJsonLd()

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema, null, 0) }}
    />
  )
}
