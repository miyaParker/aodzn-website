export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  type: 'Branding' | 'Product Design';
  domain: string;
  description: string;
  tags: string[];
  client: string;
  year: string;
  role: string;
  metrics: { label: string; value: string }[];
  image: string;
  logo?: string;
  primaryColor: string;
  accentColor: string;
  mockupType: 'twin-mobile' | 'desktop-tablet' | '3d-card';
  screens: {
    title: string;
    subtitle: string;
    type: 'wallet' | 'ride' | 'analytics' | 'ai-editor';
  }[];
  caseStudy: {
    overview: string;
    challengeHeadline: string;
    challenge: string;
    solutionHeadline: string;
    solution: string;
    quote: string;
    principle: string;
    growthHeadline: string;
    growth: string;
    outcomes: string[];
    features: string[];
    gallery: string[];
    video?: string;
  };
  brandIdentity?: {
    story?: string;
    storyDetail?: string;
    storyClosing?: string;
    storyClosingDetail?: string;
    storyHeadline?: string;
    missionStatement?: string;
    missionBandColor?: string;
    principles?: { title: string; description: string }[];
    pillars?: { label: string; description: string; color?: string }[];
    identityHeadline?: string;
    logoConcept?: string;
    logoConceptDetail?: string;
    logoConstruction?: string;
    logoMeaning?: { keyword: string; description: string }[];
    colorPalette?: { name: string; hex: string; role?: string }[];
    accentBandColor?: string;
    accentBandTextColor?: string;
    typography?: { typefaceName?: string; description?: string; attributes?: string[] };
    toneOfVoice?: { trait: string; description: string }[];
  };
}

export type CursorMode = 'default' | 'hover' | 'drag' | 'view' | 'video' | 'hidden';

export interface JournalArticle {
  id: string;
  title: string;
  date: string;
  previewTitle: string;
  previewSubtitle: string;
  gradient: string;
  category?: string;
  tags?: string[];
  heroImage?: string;
  body?: string;
  gallery?: string[];
  galleryCaption?: string;
}

export interface ProcessStepContent {
  number: string;
  title: string;
  description: string;
  phase: string;
  gradient: string;
}

export interface SpeakingEvent {
  id: string;
  name: string;
  topic?: string;
  location?: string;
  date?: string;
  role?: string;
  description?: string;
  photos?: string[];
  videoClips?: string[];
  videoLinks?: string[];
  eventLink?: string;
}

export interface MentorshipTestimonial {
  quote: string;
  name: string;
  role?: string;
  photo?: string;
  /** e.g. "Portfolio Review", "Career Guidance" — shown as pills on the mentee's carousel card. */
  areas?: string[];
}

export interface MentorshipStory {
  name: string;
  outcome?: string;
  photo?: string;
}

export interface MentorshipStat {
  value: string;
  label: string;
}

export interface BootcampStat {
  value: string;
  label: string;
  description?: string;
  photo?: string;
}

export interface AboutGalleryImage {
  src: string;
  alt?: string;
  focalPosition?: string;
}

export interface AboutServiceItem {
  number: string;
  name: string;
  description: string;
  image: string;
}

export interface MentorshipModalContent {
  progressOptions?: string[];
  heading?: string;
  progressQuestion?: string;
  nameLabel?: string;
  namePlaceholder?: string;
  emailLabel?: string;
  emailPlaceholder?: string;
  portfolioLabel?: string;
  portfolioPlaceholder?: string;
  messageLabel?: string;
  messagePlaceholder?: string;
  submitLabel?: string;
  successHeading?: string;
  successMessage?: string;
}

export interface AboutPageContent {
  hero?: { headlineLine1?: string; headlineLine2?: string; intro?: string };
  gallery?: { images?: AboutGalleryImage[] };
  story?: { paragraph?: string; tags?: string[] };
  services?: { eyebrowLabel?: string; heading?: string; intro?: string; items?: AboutServiceItem[] };
  mentorshipModal?: MentorshipModalContent;
  speakingSection?: { eyebrowLabel?: string; heading?: string };
  mentorship?: {
    eyebrowLabel?: string;
    heading?: string;
    description?: string;
    designersMentoredCount?: number;
    areas?: string[];
    stats?: MentorshipStat[];
    testimonials?: MentorshipTestimonial[];
    featuredStories?: MentorshipStory[];
    images?: string[];
    ctaLabel?: string;
    ctaLink?: string;
    ctaVisible?: boolean;
  };
  bootcamp?: {
    eyebrowLabel?: string;
    heading?: string;
    description?: string;
    stats?: BootcampStat[];
    ctaLabel?: string;
    ctaLink?: string;
    ctaVisible?: boolean;
  };
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: 'Instagram' | 'LinkedIn' | 'X' | 'Website';
  href: string;
}

export interface SiteSettings {
  logo: string;
  logoAlt: string;
  navItems: NavLink[];
  availabilityBadgeText: string;
  navbarShowreelLabel: string;
  navbarCtaLabel: string;
  footerMenuLinks: NavLink[];
  footerLogoTagline: string;
  footerMenuColumnLabel: string;
  footerContactColumnLabel: string;
  footerSocialColumnLabel: string;
  footerLegalLinks: NavLink[];
  socialLinks: SocialLink[];
  footerContactEmail: string;
  projectContactEmail: string;
  copyrightName: string;
}

export interface HomePageContent {
  loader: { cyclingWords: string[]; backgroundWords: string[] };
  hero: {
    topWordLeft: string;
    topWordRight: string;
    bottomWord: string;
    tagline: string;
    ctaLabel: string;
    video: string;
    sticker: string;
  };
  processTimeline: { headingLines: string[]; illustrations: string[] };
  processSection: { eyebrowLabel: string; heading: string };
  strategySection?: {
    stickerLabel?: string;
    steps?: {
      questionStart: string;
      word: string;
      tag: string;
      description: string;
      accent: string;
      bgAccent: string;
    }[];
  };
  testimonialsSection?: {
    eyebrowLabel?: string;
    headingLine1?: string;
    headingLine2?: string;
    readReviewsLabel?: string;
    reviewsUrl?: string;
    items?: {
      name: string;
      company: string;
      quote: string;
      rating: number;
      photo: string;
      bgAccent: string;
    }[];
  };
  portfolioSection: {
    eyebrowLabel: string;
    introText: string;
    viewAllLabel: string;
    caseStudyCtaLabel: string;
    clientLabel: string;
  };
  journalSection: { eyebrowLabel: string; sectionTitle: string; viewAllLabel?: string };
  footerCta: { heading: string; headingHighlight: string; subtext: string; ctaLabel: string };
  contactModal: {
    eyebrow: string;
    heading: string;
    introText: string;
    projectTypes: string[];
    budgets: string[];
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    projectScopeLabel: string;
    budgetLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    successHeading: string;
    successMessage: string;
  };
  showreelModal: { title: string; video: string; posterImage: string };
}
