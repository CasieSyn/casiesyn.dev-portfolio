// Hero Section Types
export interface HeroButton {
  text: string
  url: string
  type: 'primary' | 'secondary'
  isDownload?: boolean
  isRoute?: boolean
}

export interface HeroData {
  imgUrl: string
  name: string
  heading: string
  typingText: (string | number)[]
  description: string
  statusBadge?: string
  location?: string
  buttons: HeroButton[]
}

// Social Button Types
export interface SocialButton {
  icon: string
  iconBgClass: string
  href: string
}

// Brand Types
export interface Brand {
  src: string
  alt: string
}

// Technical Skills logo, grouped on screen by category
export interface SkillLogo extends Brand {
  category: string
}

// About Section Types
export interface FunFact {
  title: string
  number: number | string
}

export interface AboutData {
  imgSrc: string
  miniTitle: string
  title: string
  description: string
  philosophy?: string
  funfacts: FunFact[]
  btnText: string
  btnUrl: string
}

// Project Types
export interface ProjectDetail {
  title: string
  description: string
  type: string
  languages: string
  platform: string
  country: string
  url: string
  challenge?: string
  approach?: string
  impact?: string
  role?: string
}

export interface Project {
  id: string
  thumbUrl: string
  title: string
  subTitle: string
  status?: 'Live' | 'Staging' | 'Mockup' | 'Taken Over'
  details: ProjectDetail
}

export interface ProjectsData {
  sectionHeading: SectionHeading
  allProjects: Project[]
}

// Personal Project Types
export interface PersonalProject {
  id: string
  thumbUrl: string
  title: string
  tagline: string
  // Casey's part in the project, shown on the project page
  role?: string
  description: string
  features: string[]
  techStack: string[]
  liveUrl: string
  githubUrl?: string
  // "owner/repo" used to fetch the commit count; works for private repos, never shown as a link
  githubRepo?: string
  challenge?: string
  approach?: string
  impact?: string
  status: 'Live' | 'In Development' | 'Beta' | 'Coming Soon' | 'Offline'
  featured?: boolean
  hiddenFromHome?: boolean
}

export interface PersonalProjectsData {
  sectionHeading: SectionHeading
  allProjects: PersonalProject[]
}

export type ProjectCategory = 'Side Project' | 'Client Work'

export interface UnifiedProject {
  id: string
  thumbUrl: string
  title: string
  description: string
  fullDescription: string
  category: ProjectCategory
  techStack: string[]
  liveUrl: string
  githubUrl?: string
  challenge?: string
  approach?: string
  impact?: string
  features: string[]
  status?: string
  role?: string
  platform?: string
  country?: string
}

// Certificate Types
export interface Certificate {
  title: string
  issuer: string
  date: string
  credentialId?: string
  credentialUrl?: string
  thumbUrl: string
  description?: string
}

export interface CertificatesData {
  sectionHeading: SectionHeading
  allCertificates: Certificate[]
}

// Service Types
export interface Service {
  imgUrl: string
  title: string
  subTitle: string
  icon: string
  subject?: string
}

export interface ServiceData {
  sectionHeading: SectionHeading
  allService: Service[]
}

// Experience Types
export interface Experience {
  designation: string
  company: string
  duration: string
  jobType: string
  companyTitle: string
  companyDescription: string
}

export interface ExperienceLogo extends Brand {
  href?: string
  // Real pixel size of the file, so the page can reserve the right shape
  width?: number
  height?: number
  // Dark logo: show it in white on the dark background
  mono?: boolean
}

export interface ExperienceLogoGroup {
  title: string
  logos: ExperienceLogo[]
  marquee?: boolean
}

export interface ExperienceData {
  sectionHeading: SectionHeading
  allExperience: Experience[]
  logos?: {
    sectionHeading: SectionHeading
    groups: ExperienceLogoGroup[]
  }
}

// Education Types
export interface Education {
  icon?: string
  degree: string
  school: string
  location?: string
  duration: string
  honors?: string
  award?: string
  gwa?: string
  description?: string
}

export interface EducationData {
  sectionHeading: SectionHeading
  allEducation: Education[]
}

// Testimonial Types
export interface Testimonial {
  reviewText: string
  avatarImg: string
  avatarName: string
  avatarCompany: string
}

export interface TestimonialData {
  sectionHeading: SectionHeading
  allTestimonial: Testimonial[]
}

// Contact Types
export interface ContactInfo {
  title: string
  email?: string
  tel?: string
}

export interface ContactSectionHeading {
  title: string
  subTitle: string
}

export interface ContactData {
  sectionHeading: ContactSectionHeading
  contactImg: string
  contactInfo: ContactInfo[]
}

// Common Types
export interface SectionHeading {
  miniTitle: string
  title: string
}

// Root Data Type
export interface HomePageData {
  hero: HeroData
  socialBtns: SocialButton[]
  brands: SkillLogo[]
  about: AboutData
  personalProjects: PersonalProjectsData
  projects: ProjectsData
  certificates: CertificatesData
  service: ServiceData
  experience: ExperienceData
  education: EducationData
  testimonial: TestimonialData
  contact: ContactData
}

// Blog Types
export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  coverImage: string
  date: string
  readTime: string
  category: string
  tags: string[]
  content: BlogSection[]
  sourceUrl?: string
  // Words before the source link; "Originally featured on" when left out
  sourcePrefix?: string
  sourceLabel?: string
}

export interface BlogSection {
  type: 'paragraph' | 'heading' | 'quote' | 'list' | 'image' | 'recognition'
  content: string
  items?: string[]
  alt?: string
  // Who said a quote. Name a person only with their permission.
  attribution?: string
  // Small label on a recognition card; "Featured In" when left out
  eyebrow?: string
  outlet?: string
  outletUrl?: string
  outletDate?: string
  ctaLabel?: string
}

// Form Types
export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

export interface FormSubmitResult {
  success: boolean
  message?: string
}
