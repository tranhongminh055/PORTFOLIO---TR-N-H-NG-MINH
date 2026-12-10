export type Language = 'en' | 'vi';

export type ProjectCategory = 'all' | 'web' | 'ai' | 'ecommerce' | 'game';

export interface ProfileInfo {
  name: string;
  shortName: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  githubUrl: string;
  githubHandle: string;
  university: string;
  major: string;
  gradPeriod: string;
  availability: string;
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  role: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  highlights: string[];
  tech: string[];
  image: string;
  repoUrl?: string;
  liveUrl?: string;
  accentGradient: string;
  featured: boolean;
}

export interface ExpertiseCard {
  id: string;
  icon: 'layout' | 'server' | 'database' | 'sparkles';
  title: string;
  description: string;
  tags: string[];
}

export interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  type: string;
  description: string;
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  name: string;
  description: string;
  items: { name: string; level: string }[];
}

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
  summary: string;
  courses: string[];
  skills: string[];
  credentialUrl: string;
}

export interface ActivityItem {
  title: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ApproachItem {
  title: string;
  projectRef: string;
  description: string;
}

export interface PortfolioLocaleData {
  meta: {
    title: string;
    description: string;
  };
  profile: ProfileInfo;
  nav: {
    home: string;
    story: string;
    about: string;
    projects: string;
    skills: string;
    contact: string;
    more: string;
    megaWorkTitle: string;
    megaResourcesTitle: string;
    megaConnectTitle: string;
    megaQuickTitle: string;
    megaItems: {
      projectsDesc: string;
      skillsDesc: string;
      aboutDesc: string;
      contactDesc: string;
      researchTitle: string;
      researchDesc: string;
      certTitle: string;
      certDesc: string;
      faqTitle: string;
      faqDesc: string;
      githubDesc: string;
      emailDesc: string;
      phoneTitle: string;
      phoneDesc: string;
    };
    quickLinks: {
      viewProjects: string;
      checkSkills: string;
      readAbout: string;
      sendMessage: string;
    };
  };
  home: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    heroCardTag: string;
    heroCardTitle: string;
    heroCardMeta: string;
    statsTagline: string;
    statsTitle: string;
    statsSubtitle: string;
    statsAction: string;
    statsLearnMore: string;
    stats: StatItem[];
    projectsTagline: string;
    projectsTitle: string;
    projectsSubtitle: string;
    projectsViewCase: string;
    projectsAllWork: string;
    expertiseTagline: string;
    expertiseTitle: string;
    expertiseSubtitle: string;
    expertiseExplore: string;
    expertise: ExpertiseCard[];
    philosophyTagline: string;
    philosophyQuote: string;
    philosophyAuthor: string;
    philosophyRole: string;
    philosophyPoints: string[];
    ctaTitle: string;
    ctaSubtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  about: {
    tagline: string;
    title: string;
    subtitle: string;
    bioTitle: string;
    bioParagraphs: string[];
    educationTagline: string;
    educationTitle: string;
    courseworkLabel: string;
    coursework: string[];
    timelineTagline: string;
    timelineTitle: string;
    timelineSubtitle: string;
    timeline: TimelineEntry[];
    strengthsTagline: string;
    strengthsTitle: string;
    strengths: { title: string; description: string }[];
    interestsTagline: string;
    interestsTitle: string;
    interests: string[];
  };
  projectsPage: {
    tagline: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    filterTitle: string;
    filterSubtitle: string;
    categories: {
      id: ProjectCategory;
      label: string;
      description: string;
    }[];
    featuredTagline: string;
    featuredTitle: string;
    featuredSubtitle: string;
    liveDemoLabel: string;
    sourceCodeLabel: string;
    approachTitle: string;
    approachSubtitle: string;
    approaches: ApproachItem[];
  };
  projects: ProjectItem[];
  skillsPage: {
    tagline: string;
    title: string;
    subtitle: string;
    stackTagline: string;
    stackTitle: string;
    stackSubtitle: string;
    skillGroups: SkillGroup[];
    certTagline: string;
    certTitle: string;
    certSubtitle: string;
    certVerifyLabel: string;
    certCoursesLabel: string;
    certSkillsLabel: string;
    certificates: CertificateItem[];
    activitiesTagline: string;
    activitiesTitle: string;
    activitiesSubtitle: string;
    activities: ActivityItem[];
    ctaTitle: string;
    ctaSubtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  contactPage: {
    tagline: string;
    title: string;
    subtitle: string;
    formTagline: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    successTitle: string;
    successBody: string;
    directTagline: string;
    directTitle: string;
    directSubtitle: string;
    emailCardTitle: string;
    phoneCardTitle: string;
    locationCardTitle: string;
    githubCardTitle: string;
    faqTagline: string;
    faqTitle: string;
    faqSubtitle: string;
    faqs: FaqItem[];
  };
  footer: {
    tagline: string;
    newsletterPlaceholder: string;
    newsletterButton: string;
    newsletterSuccess: string;
    newsletterNote: string;
    navTitle: string;
    resourcesTitle: string;
    connectTitle: string;
    copyright: string;
    builtWith: string;
  };
}

export type PortfolioDictionary = Record<Language, PortfolioLocaleData>;

