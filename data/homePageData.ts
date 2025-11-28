import type { HomePageData } from '@/types'

export const homePageData: HomePageData = {
  hero: {
    imgUrl: '/images/home-banner.png',
    name: 'Casey Sinoy',
    heading: 'HIRE SOFTWARE DEVELOPER',
    typingText: ['PHP Developer', 1500, 'Web Developer', 1500, 'BAU Manager', 1500],
    description:
      'Computer Science graduate currently working as Junior Software Developer at Simply Expanding Digital Marketing Services and BAU Unit Manager at Falcon Media Australia. Specialized in PHP development, system implementation, and digital marketing solutions.',
    statusBadge: '✅ Currently Employed | Open to New Opportunities',
    buttons: [
      {
        text: 'Download Resume',
        url: '/resume/casey-sinoy-resume.pdf',
        type: 'primary',
        isDownload: true,
      },
    ],
  },
  socialBtns: [
    {
      icon: 'fa-brands:facebook-f',
      iconBgClass: 'facebook',
      href: 'https://www.facebook.com/casiesyn',
    },
    {
      icon: 'fa-brands:linkedin-in',
      iconBgClass: 'linkedin',
      href: 'https://www.linkedin.com/in/sinoycs/',
    },
    {
      icon: 'fa-brands:github',
      iconBgClass: 'github',
      href: 'https://github.com/CasieSyn',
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
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
      alt: 'Python',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
      alt: 'Java',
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
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
      alt: 'Bootstrap',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
      alt: 'Next.js',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
      alt: 'MySQL',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg',
      alt: 'SQL Server',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
      alt: 'Git',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
      alt: 'GitHub',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
      alt: 'VS Code',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/visualstudio/visualstudio-plain.svg',
      alt: 'Visual Studio',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
      alt: 'React',
    },
    {
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
      alt: 'Node.js',
    },
  ],
  about: {
    imgSrc: '/images/about-banner.png',
    miniTitle: 'About Me',
    title: 'I AM AVAILABLE FOR <span>WEB DEVELOPMENT</span> PROJECTS',
    description:
      'I am a Computer Science graduate from STI College with a GWA of 1.37 and Cum Laude honors, currently working as Junior Software Developer at Simply Expanding Digital Marketing Services and BAU Unit Manager at Falcon Media Australia. I develop web applications using PHP, JavaScript, Next.js, and VB.NET. With hands-on experience from my internship at TSP Marine Industries and a Best Thesis nomination for DermoCura, I am continuously expanding my technical capabilities and committed to delivering quality solutions.',
    funfacts: [
      {
        title: 'GWA | Cum Laude Graduate',
        number: '1.37',
        showPlus: false,
      },
      {
        title: 'Roles | Currently Employed',
        number: 2,
        showPlus: false,
      },
      {
        title: 'Certs | Continuous Learning',
        number: 8,
      },
    ],
    btnText: 'Get in touch',
    btnUrl: 'contactus',
  },
  projects: {
    sectionHeading: {
      miniTitle: 'My Work',
      title: 'RECENT PROJECT',
    },
    allProjects: [
      {
        thumbUrl: '/images/CarrierStreetChiropractic.png',
        title: 'Carrier Street Chiropractic',
        subTitle: 'Healthcare, Web Development',
        details: {
          title: 'Carrier Street Chiropractic Website',
          description:
            'Developed a professional website for Carrier Street Chiropractic, a healthcare clinic in Benalla, Victoria, Australia. The website showcases their comprehensive chiropractic services including spinal health assessments, pregnancy and pediatric care, sporting injury treatment, and healthy aging programs. <br><br>Features include an intuitive service showcase, team profiles highlighting Dr. Michelle Lloyd\'s 28+ years of experience, patient testimonials integration, and multiple booking options for enhanced user experience.',
          type: 'Website',
          langages: 'PHP, HTML, Tailwind CSS, JS',
          platform: 'WordPress',
          country: 'Australia',
          url: 'dev.carrierstreetchiro.com.au',
        },
      },
      {
        thumbUrl: '/images/MattPapaCoaching.png',
        title: 'Matt Papa Coaching',
        subTitle: 'Fitness, Web Development',
        details: {
          title: 'Matt Papa Coaching Website',
          description:
            'Built a dynamic website for Matt Papa Coaching, a personal training and fitness coaching business in Australia. The platform highlights Matt\'s credentials as a Certified Personal Trainer and Pro Natural Bodybuilder with 2x Pro Card achievements. <br><br>Key features include client transformation gallery with before/after showcases, coaching package tiers, testimonial sections, and integration for online coaching programs with mobile app access and progress tracking capabilities.',
          type: 'Website',
          langages: 'PHP, HTML, Tailwind CSS, JS',
          platform: 'WordPress',
          country: 'Australia',
          url: 'mattpapacoaching.com.au',
        },
      },
      {
        thumbUrl: '/images/popup-project-3.jpg',
        title: 'Dashboard Design',
        subTitle: 'Web Design, App Design',
        details: {
          title: 'Website Design for Marketing Agency Startup',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. <br><br>xcepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
          type: 'Website',
          langages: 'PHP, HTML, CSS, JS',
          platform: 'WordPress',
          country: 'USA',
          url: 'www.example.com',
        },
      },
      {
        thumbUrl: '/images/popup-project-4.jpg',
        title: 'Mobile App Design',
        subTitle: 'Web Design, App Design',
        details: {
          title: 'Website Design for Marketing Agency Startup',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. <br><br>xcepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
          type: 'Website',
          langages: 'PHP, HTML, CSS, JS',
          platform: 'WordPress',
          country: 'USA',
          url: 'www.example.com',
        },
      },
      {
        thumbUrl: '/images/popup-project-5.jpg',
        title: 'Website Design',
        subTitle: 'Web Design, App Design',
        details: {
          title: 'Website Design for Marketing Agency Startup',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. <br><br>xcepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
          type: 'Website',
          langages: 'PHP, HTML, CSS, JS',
          platform: 'WordPress',
          country: 'USA',
          url: 'www.example.com',
        },
      },
      {
        thumbUrl: '/images/popup-project-6.jpg',
        title: 'Website Design',
        subTitle: 'Web Design, App Design',
        details: {
          title: 'Website Design for Marketing Agency Startup',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. <br><br>xcepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
          type: 'Website',
          langages: 'PHP, HTML, CSS, JS',
          platform: 'WordPress',
          country: 'USA',
          url: 'www.example.com',
        },
      },
    ],
  },
  certificates: {
    sectionHeading: {
      miniTitle: 'Credentials',
      title: 'Certifications & <span>Achievements</span>',
    },
    allCertificates: [
      {
        title: 'Sample Certificate 1',
        issuer: 'Certification Provider',
        date: 'January 2024',
        credentialId: 'CERT-2024-001',
        credentialUrl: 'https://example.com/verify',
        thumbUrl: '/images/certificates/cert-1.jpg',
        description:
          'This certificate demonstrates proficiency in web development technologies and best practices.',
      },
      {
        title: 'Sample Certificate 2',
        issuer: 'Professional Organization',
        date: 'December 2023',
        credentialId: 'CERT-2023-002',
        credentialUrl: 'https://example.com/verify',
        thumbUrl: '/images/certificates/cert-2.jpg',
        description: 'Completed advanced training in software development methodologies.',
      },
      {
        title: 'Sample Certificate 3',
        issuer: 'Online Learning Platform',
        date: 'November 2023',
        credentialId: 'CERT-2023-003',
        credentialUrl: 'https://example.com/verify',
        thumbUrl: '/images/certificates/cert-3.jpg',
        description: 'Successfully completed comprehensive course in modern web technologies.',
      },
    ],
  },
  service: {
    sectionHeading: {
      miniTitle: 'SERVICES',
      title: 'Design <span>services</span> I am providing',
    },
    allService: [
      {
        imgUrl: '/images/service-01.jpg',
        title: 'Website Design',
        subTitle:
          'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore.',
        icon: 'bi:brush-fill',
        ratings: 5,
      },
      {
        imgUrl: '/images/service-02.jpg',
        title: 'Website Design',
        subTitle:
          'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore.',
        icon: 'bi:code-square',
        ratings: 4.5,
      },
      {
        imgUrl: '/images/service-03.jpg',
        title: 'SEO Marketing',
        subTitle:
          'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore.',
        icon: 'bi:speedometer2',
        ratings: 5,
      },
      {
        imgUrl: '/images/service-04.jpg',
        title: 'Graphic Design',
        subTitle:
          'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore.',
        icon: 'bi:palette',
        ratings: 5,
      },
    ],
  },
  experience: {
    sectionHeading: {
      miniTitle: 'Experience',
      title: 'My Work <span>Experience</span>',
    },
    allExperience: [
      {
        designation: 'Junior Software Developer',
        company: 'SIMPLY EXPANDING | ON-SITE',
        duration: 'AUG 2024 - PRESENT',
        jobType: 'Full Time',
        companyTitle: 'About Simply Expanding Digital Marketing Services',
        companyDescription:
          'Simply Expanding is a digital marketing agency based in General Santos City specializing in web development, SEO, and digital solutions for businesses. As Junior Software Developer, I develop web applications and digital marketing solutions using PHP, JavaScript, and modern web technologies. My responsibilities include implementing technical SEO strategies, managing WordPress sites with ManageWP, and collaborating with the team to deliver client projects that enhance online presence and business performance.',
      },
      {
        designation: 'BAU Unit Manager',
        company: 'FALCON MEDIA AUSTRALIA | REMOTE',
        duration: 'SEP 2024 - PRESENT',
        jobType: 'Full Time',
        companyTitle: 'About Falcon Media Australia',
        companyDescription:
          "Falcon Media Australia is a digital media company delivering business solutions and operational management services. As BAU Unit Manager, I oversee Business-As-Usual operations, ensuring smooth workflows and operational efficiency. My role involves coordinating with team members, monitoring processes, maintaining service quality standards, and implementing improvements to support the company's operational objectives. This position has strengthened my project management and organizational capabilities.",
      },
      {
        designation: 'Management Information System Intern',
        company: 'TSP MARINE INDUSTRIES | ON-SITE',
        duration: 'JAN 2025 - MAY 2025',
        jobType: 'Internship',
        companyTitle: 'About TSP Marine Industries',
        companyDescription:
          'TSP Marine Industries is a leading marine and industrial company in General Santos City. During my internship, I gained valuable experience in Management Information Systems and business operations. I developed internal systems using VB.NET and Next.js, implementing MVC architecture. I enhanced UI/UX with DevExpress components and improved database management using SQL Express and SQL Server. This role provided hands-on experience in system development, troubleshooting technical issues, and collaborating with development teams in a professional environment.',
      },
      {
        designation: 'Secretariat / IT Assistant',
        company: 'NATIONAL CONFERENCES | ON-SITE',
        duration: 'SEP 2023 - FEB 2025',
        jobType: 'Seasonal',
        companyTitle: 'About National Conferences (NTC, MINBIZCON, PIFTC)',
        companyDescription:
          'I assisted as part of the Secretariat Team for major national and international conferences including the National Tuna Congress, Mindanao Business Conference, and Philippine International Farm Tourism Conference in General Santos City. I delivered critical administrative and logistical support for events with 500+ participants. My responsibilities included handling registration processes, encoding participant data, monitoring attendance, preparing event kits and certificates, and providing technical assistance during sessions. This experience strengthened my organizational skills, technical support capabilities, and ability to work under pressure.',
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
    ],
  },
  contact: {
    sectionHeading: {
      title: "Let's Discuss Your Project",
      subTitle:
        'Always available for freelancing if the right project comes along, Feel free to contact me.',
    },
    contactImg: '/images/contact-us.png',
    contactInfo: [
      { title: 'Write an e-mail', email: 'casey.sinoy323@gmail.com' },
      { title: 'Call me', tel: '+63 975 831 9390' },
    ],
  },
}
