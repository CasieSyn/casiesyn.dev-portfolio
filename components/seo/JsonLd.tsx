const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://casiesyn-dev-portfolio.vercel.app'

export function PersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${baseUrl}/#person`,
    name: 'Casey Sinoy',
    givenName: 'Casey',
    familyName: 'Sinoy',
    additionalName: 'CasieSyn',
    jobTitle: 'Software Developer',
    description:
      'Hire Casey Sinoy - Computer Science graduate and Software Developer specialized in PHP, JavaScript, WordPress, and modern web technologies. Available for freelance, contract, and full-time remote opportunities worldwide.',
    url: baseUrl,
    image: `${baseUrl}/images/home-banner-full.png`,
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
      'WordPress Development',
      'MySQL Database',
      'Laravel Framework',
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
        name: 'Simply Expanding Digital Marketing Services',
        url: 'https://simplyexpanding.com',
      },
      {
        '@type': 'Organization',
        name: 'Falcon Media Australia',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'General Santos City',
      addressRegion: 'South Cotabato',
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
      name: 'Software Developer',
      occupationalCategory: '15-1252.00',
      skills: 'PHP, WordPress, JavaScript, React, Next.js, Laravel, MySQL, Tailwind CSS',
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
    name: 'Casey Sinoy - Software Developer Portfolio',
    description:
      'Hire Casey Sinoy - PHP Developer, WordPress Developer, and Full Stack Web Developer based in the Philippines. Available for remote work and freelance projects.',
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
    name: 'Casey Sinoy - Software Developer Portfolio',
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
        name: 'About',
        item: `${baseUrl}/#about`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Projects',
        item: `${baseUrl}/#project`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'Experience',
        item: `${baseUrl}/#experience`,
      },
      {
        '@type': 'ListItem',
        position: 5,
        name: 'Contact',
        item: `${baseUrl}/#contactus`,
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
