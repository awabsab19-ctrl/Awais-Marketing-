import socialCampaignImg from '@/src/assets/images/portfolio_social_campaign_1796294727921.jpg';
import pinterestBoardImg from '@/src/assets/images/portfolio_pinterest_board_1796294730284.jpg';
import canvaBrandingImg from '@/src/assets/images/portfolio_canva_branding_1796294729128.jpg';
import affiliateStrategyImg from '@/src/assets/images/portfolio_affiliate_strategy_1796294728988.jpg';
import type { PortfolioCategory, PortfolioContent } from './portfolio-types';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'Social Media Designs',
  'Pinterest Pins',
  'Marketing Campaigns',
  'Canva Designs',
  'Content Writing Samples',
];

export const DEFAULT_PORTFOLIO_CONTENT: PortfolioContent = {
  brandName: 'Muhammad Awais Awan',
  hero: {
    welcomeMessage: 'Welcome to My Digital World',
    headline: "Hi, I'm Muhammad Awais Awan",
    professionalTitle:
      'Digital Marketing Specialist | Social Media Marketer | Content Creator',
    introduction:
      'I help businesses build their online presence, reach the right audience and grow through creative digital marketing strategies.',
    primaryCta: 'Hire Me',
    secondaryCta: 'Explore My Services',
  },
  about: {
    heading: 'About Me',
    content:
      'My name is Muhammad Awais Awan. I am passionate about Digital Marketing, online business growth, social media strategies and creative content development. My goal is to help businesses improve their digital presence through effective marketing solutions.',
  },
  education: {
    heading: 'My Education & Training',
    courseTitle: 'Digital Marketing Course',
    instituteLabel: 'Training Institute',
    instituteName: 'One Skill Academy',
    focusLabel: 'Focus',
    focusContent:
      'Digital Marketing, Social Media Marketing, Pinterest Marketing, Affiliate Marketing and Content Creation.',
  },
  services: {
    heading: 'My Professional Services',
    subheading:
      'Focused digital growth solutions tailored to build visibility, engage your ideal audience, and drive measurable results.',
    items: [
      {
        id: 'service-social-media',
        title: 'Social Media Marketing',
        description:
          'Social media management, content planning, audience engagement and brand growth.',
        icon: 'share',
      },
      {
        id: 'service-pinterest',
        title: 'Pinterest Marketing',
        description:
          'Pinterest account management, SEO optimization, pin design and organic traffic strategies.',
        icon: 'bookmark',
      },
      {
        id: 'service-affiliate',
        title: 'Affiliate Marketing',
        description:
          'Affiliate product promotion, marketing strategies and online audience targeting.',
        icon: 'trending',
      },
      {
        id: 'service-canva',
        title: 'Canva Designing',
        description:
          'Professional social media posts, promotional graphics, banners and creative designs using Canva.',
        icon: 'palette',
      },
      {
        id: 'service-content',
        title: 'Content Writing',
        description:
          'Engaging captions, promotional content, website content and marketing copywriting.',
        icon: 'pen',
      },
    ],
  },
  skills: {
    heading: 'My Skills',
    subheading:
      'Practical capabilities honed through structured training and hands-on digital campaign execution.',
    items: [
      {
        id: 'skill-social',
        title: 'Social Media Marketing',
        detail: 'Content calendars, community building & channel growth',
        icon: 'megaphone',
      },
      {
        id: 'skill-pinterest-seo',
        title: 'Pinterest SEO',
        detail: 'Keyword-rich pin architecture & board indexing',
        icon: 'search',
      },
      {
        id: 'skill-affiliate',
        title: 'Affiliate Marketing',
        detail: 'Product positioning & targeted audience funnels',
        icon: 'target',
      },
      {
        id: 'skill-canva',
        title: 'Canva Designing',
        detail: 'Brand-consistent social graphics, banners & carousels',
        icon: 'layers',
      },
      {
        id: 'skill-writing',
        title: 'Content Writing',
        detail: 'Conversion-focused captions, web copy & brand storytelling',
        icon: 'filetext',
      },
      {
        id: 'skill-strategy',
        title: 'Digital Marketing Strategy',
        detail: 'End-to-end audience reach & organic growth planning',
        icon: 'compass',
      },
    ],
  },
  portfolio: {
    heading: 'My Portfolio & Projects',
    subheading:
      'Selected campaign concepts and creative work. Upload your own designs, pins, campaigns, and writing samples anytime.',
    projects: [
      {
        id: 'proj-social-campaign',
        title: 'Multi-Channel Social Growth Framework',
        category: 'Social Media Designs',
        description:
          'Structured monthly content calendar, visual post series, and engagement hooks built to elevate brand recall and consistent follower growth.',
        clientOrContext: 'Social Media Campaign Showcase',
        imageUrl: socialCampaignImg.src,
      },
      {
        id: 'proj-pinterest-pins',
        title: 'High-Intent Pinterest SEO Pin Collection',
        category: 'Pinterest Pins',
        description:
          'Keyword-optimized vertical pin designs paired with curated board descriptions engineered to capture steady organic search traffic.',
        clientOrContext: 'Pinterest Organic Traffic Strategy',
        imageUrl: pinterestBoardImg.src,
      },
      {
        id: 'proj-canva-kit',
        title: 'Cohesive Brand Visual & Canva Post Kit',
        category: 'Canva Designs',
        description:
          'Custom promotional graphics, carousel layouts, and branded banners designed in Canva for crisp cross-platform visual consistency.',
        clientOrContext: 'Brand Identity & Promotional Graphics',
        imageUrl: canvaBrandingImg.src,
      },
      {
        id: 'proj-affiliate-funnel',
        title: 'Targeted Affiliate Promotion Funnel',
        category: 'Marketing Campaigns',
        description:
          'Audience-aligned affiliate product promotion strategy combining value-driven content angles with clear conversion pathways.',
        clientOrContext: 'Affiliate Marketing Campaign',
        imageUrl: affiliateStrategyImg.src,
      },
      {
        id: 'proj-copywriting-sample',
        title: 'Conversion Copy & Brand Storytelling Samples',
        category: 'Content Writing Samples',
        description:
          'Persuasive social captions, landing page headlines, and promotional copy crafted to turn passive readers into active inquiries.',
        clientOrContext: 'Marketing Copywriting Portfolio',
        imageUrl: null,
        sampleExcerpt:
          '"Your brand deserves more than empty impressions—it deserves a clear voice that connects with the right audience and turns everyday attention into lasting trust."',
      },
    ],
  },
  whyMe: {
    heading: 'Why Work With Me?',
    subheading:
      'A disciplined approach combining creative execution, clear communication, and genuine focus on your business outcomes.',
    items: [
      {
        id: 'why-ideas',
        title: 'Creative Marketing Ideas',
        description:
          'Fresh visual concepts and campaign angles designed to make your brand stand out in crowded feeds.',
      },
      {
        id: 'why-communication',
        title: 'Professional Communication',
        description:
          'Clear timelines, transparent updates, and responsive collaboration from kickoff to delivery.',
      },
      {
        id: 'why-growth',
        title: 'Business Growth Mindset',
        description:
          'Every post, pin, and campaign is aligned with reaching qualified audiences and supporting real growth.',
      },
      {
        id: 'why-quality',
        title: 'Quality Content',
        description:
          'Polished Canva visuals and persuasive copywriting held to international presentation standards.',
      },
      {
        id: 'why-client',
        title: 'Client-Focused Strategies',
        description:
          'Tailored marketing plans built around your specific niche, audience, and business objectives.',
      },
    ],
  },
  contact: {
    heading: "Let's Work Together",
    subheading:
      'Ready to strengthen your online presence and reach the right audience? Reach out directly via email, WhatsApp, or the inquiry form below.',
    name: 'Muhammad Awais Awan',
    email: '444awaisawan@gmail.com',
    whatsappDisplay: '+92 307 4341885',
    whatsappDigits: '923074341885',
  },
  footer: {
    copyright: '© 2026 Muhammad Awais Awan. All Rights Reserved.',
    socialLinks: [
      {
        id: 'social-facebook',
        platform: 'facebook',
        label: 'Facebook',
        url: 'https://www.facebook.com/',
      },
      {
        id: 'social-instagram',
        platform: 'instagram',
        label: 'Instagram',
        url: 'https://www.instagram.com/',
      },
      {
        id: 'social-linkedin',
        platform: 'linkedin',
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/',
      },
      {
        id: 'social-pinterest',
        platform: 'pinterest',
        label: 'Pinterest',
        url: 'https://www.pinterest.com/',
      },
      {
        id: 'social-whatsapp',
        platform: 'whatsapp',
        label: 'WhatsApp',
        url: 'https://wa.me/923074341885',
      },
    ],
  },
};
