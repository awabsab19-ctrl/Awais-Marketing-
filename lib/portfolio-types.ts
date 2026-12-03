export type PortfolioCategory =
  | 'Social Media Designs'
  | 'Pinterest Pins'
  | 'Marketing Campaigns'
  | 'Canva Designs'
  | 'Content Writing Samples';

export type ServiceIconKey =
  | 'share'
  | 'bookmark'
  | 'trending'
  | 'palette'
  | 'pen';

export type SkillIconKey =
  | 'megaphone'
  | 'search'
  | 'target'
  | 'layers'
  | 'filetext'
  | 'compass';

export type SocialPlatform =
  | 'facebook'
  | 'instagram'
  | 'linkedin'
  | 'pinterest'
  | 'whatsapp';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
}

export interface SkillItem {
  id: string;
  title: string;
  detail: string;
  icon: SkillIconKey;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: PortfolioCategory;
  description: string;
  clientOrContext: string;
  imageUrl: string | null;
  sampleExcerpt?: string;
}

export interface WhyReason {
  id: string;
  title: string;
  description: string;
}

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  label: string;
  url: string;
}

export interface PortfolioContent {
  brandName: string;
  hero: {
    welcomeMessage: string;
    headline: string;
    professionalTitle: string;
    introduction: string;
    primaryCta: string;
    secondaryCta: string;
  };
  about: {
    heading: string;
    content: string;
  };
  education: {
    heading: string;
    courseTitle: string;
    instituteLabel: string;
    instituteName: string;
    focusLabel: string;
    focusContent: string;
  };
  services: {
    heading: string;
    subheading: string;
    items: ServiceItem[];
  };
  skills: {
    heading: string;
    subheading: string;
    items: SkillItem[];
  };
  portfolio: {
    heading: string;
    subheading: string;
    projects: PortfolioProject[];
  };
  whyMe: {
    heading: string;
    subheading: string;
    items: WhyReason[];
  };
  contact: {
    heading: string;
    subheading: string;
    name: string;
    email: string;
    whatsappDisplay: string;
    whatsappDigits: string;
  };
  footer: {
    copyright: string;
    socialLinks: SocialLink[];
  };
}
