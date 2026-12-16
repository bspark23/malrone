import { SiteContent } from '@/models/content';
import { SystemSettings } from '@/models/settings';

export const WEBSITE_DOMAIN = 'malrone.com.ng';

export const THEME_COLOR = '#03106d';

export const SITE_CONTENT: SiteContent = {
  home: {
    section1: {
      title:
        'Indigenous engineering excellence delivering complex engineering solutions',
      body: 'Malrone Consolidated Limited delivers EPC and leasing solutions across complex engineering, infrastructure development and marine logistics in Sub-Saharan Africa.',
      image: '/assets/malrone-hero.webp',
    },
  },
  about: {
    section1: {
      title: 'About Malrone',
      body: 'Learn more about Malrone Consolidated Limited, our integrated capabilities, and the values that guide our project delivery.',
    },
  },
  contact: {
    section1: {
      title: 'Contact Malrone',
      body: 'Start a conversation about your next engineering project. Our team brings the engineering, assets and accountability to move it forward.',
    },
  },
  blog: {
    section1: {
      title: 'Insights & Updates',
      body: 'Follow company updates, project insights, and engineering perspectives from Malrone.',
    },
  },
  termsOfService: {
    section1: {
      title: 'Terms of Service',
      body: 'Review the terms that govern access to and use of the Malrone website.',
    },
  },
  privacyPolicy: {
    section1: {
      title: 'Privacy Policy',
      body: 'Understand how Malrone handles visitor information and website-related data.',
    },
  },
};

export const SYSTEM_SETTINGS: SystemSettings = {
  siteName: 'Malrone Consolidated Limited',
  siteDescription:
    'Indigenous engineering excellence delivering EPC and leasing solutions across complex engineering, infrastructure development and marine logistics in Sub-Saharan Africa.',
  siteLogo: `https://${WEBSITE_DOMAIN}/assets/malrone-logo-blue.png`,
  siteIcon: `https://${WEBSITE_DOMAIN}/images/icon.svg`,
  siteUrl: `https://${WEBSITE_DOMAIN}`,
  siteSlogan:
    'Innovate more. Achieve more.',
  siteGraphImage: `https://${WEBSITE_DOMAIN}/images/og-image.jpg`,
  siteKeywords: [
    'Malrone',
    'engineering',
    'construction',
    'fabrication',
    'marine logistics',
    'civil construction',
    'mechanical engineering',
    'electrical engineering',
    'water treatment',
    'scaffolding',
    'equipment leasing',
    'oil and gas',
    'maritime',
    'Nigeria',
    'Sub-Saharan Africa',
  ],
  siteAuthor: 'Malrone Consolidated Limited',
  siteLocale: 'en_NG',
  siteType: 'website',
  ogTitle: 'Malrone Consolidated Limited | Engineering Progress',
  ogDescription:
    'Indigenous engineering company delivering EPC and leasing solutions across complex engineering, infrastructure development and marine logistics in Sub-Saharan Africa.',
  ogImage: `https://${WEBSITE_DOMAIN}/images/og-image.jpg`,
  ogImageAlt: 'Malrone Consolidated Limited',
  twitterCard: 'summary_large_image',
  twitterSite: '',
  twitterCreator: '',
  twitterTitle: 'Malrone Consolidated Limited | Engineering Progress',
  twitterDescription:
    'Indigenous engineering excellence. EPC and leasing solutions across Sub-Saharan Africa.',
  twitterImage: `https://${WEBSITE_DOMAIN}/images/og-image.jpg`,
  maintenanceMode: false,
  headerLinks: [
    {
      label: 'Home',
      href: '/',
    },
    {
      label: 'About',
      href: '#about',
    },
    {
      label: 'Services',
      href: '#services',
    },
    {
      label: 'Capabilities',
      href: '#capabilities',
    },
    {
      label: 'Our values',
      href: '#values',
    },
    {
      label: 'Start a conversation',
      href: '#contact',
      isButton: true,
    },
  ],
  footerLinks: [
    {
      section: 'Head office',
      links: [],
    },
    {
      section: 'Lagos',
      links: [],
    },
    {
      section: 'Navigate',
      links: [
        {
          label: 'About us',
          href: '#about',
        },
        {
          label: 'Services',
          href: '#services',
        },
        {
          label: 'Capabilities',
          href: '#capabilities',
        },
        {
          label: 'Contact',
          href: '#contact',
        },
      ],
    },
  ],
  socialLinks: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/malrone-consolidated-limited',
      target: '_blank',
    },
  ],
  contact: {
    email: 'info@malrone.com.ng',
    phones: ['+2347033578650'],
    whatsappPhone: '',
    addresses: [
      {
        country: 'Nigeria',
        phone: '+2347033578650',
        address: '#202, G.U. Ake Road, Eligbolo, Eliozu, Port Harcourt, Rivers State, Nigeria',
      },
      {
        country: 'Nigeria',
        phone: '+2347033578650',
        address: '#8B, Ogbunike Street, Lekki Phase 1, Lagos',
      },
    ],
    map: '',
  },
};
