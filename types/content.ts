export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type CtaLink = {
  label: string;
  href: string;
};

export type StatItem = {
  value: string;
  label: string;
};

export type Metric = {
  value: string;
  label: string;
};

export type ExperienceItem = {
  period: string;
  role: string;
  company: string;
  summary: string;
};

export type EducationItem = {
  period: string;
  degree: string;
  institution: string;
  summary: string;
};

export type SiteConfig = {
  name: string;
  role: string;
  title: string;
  subtitle: string;
  location: string;
  intro: string;
  email: string;
  profileImage: string;
  navItems: NavItem[];
  socialLinks: SocialLink[];
  ctaLinks: {
    primary: CtaLink;
    secondary: CtaLink;
    resume: CtaLink;
  };
  capabilities: string[];
  stats: StatItem[];
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  year: string;
  roles: string[];
  stack: string[];
  metrics: Metric[];
  coverImage: string;
  accentColor: string;
  featured: boolean;
  challenge: string;
  approach: string;
  outcome: string;
};

export type AboutContent = {
  bio: string[];
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
  tools: string[];
};
