import { ApiService } from './api.service';

export interface SiteContent {
  site: {
    name: string;
    tagline: string;
    description: string;
    email: string;
    phone: string;
    foundedYear: number;
  };
  hero: {
    eyebrow: { text: string; suffix: string };
    heading: string;
    headingOutline: string;
    description: string;
    cta: {
      primary: { text: string; link: string };
      secondary: { text: string; link: string };
    };
    rail: string[];
  };
  metrics: Array<{
    value?: string;
    label: string;
    highlight?: boolean;
    description?: string;
  }>;
  about: {
    sectionNumber: string;
    sectionTitle: string;
    eyebrow: string;
    heading: string;
    headingEmphasis: string;
    leadText: string;
    bodyText: string;
    ctaText: string;
  };
  services: {
    sectionNumber: string;
    sectionTitle: string;
    eyebrow: string;
    heading: string;
    description: string;
    items: Array<{
      icon: string;
      title: string;
      description: string;
    }>;
    cta: {
      eyebrow: string;
      heading: string;
      buttonText: string;
    };
  };
  capabilities: {
    sectionNumber: string;
    sectionTitle: string;
    eyebrow: string;
    heading: string;
    leadText: string;
    imageCaption: { highlight: string; text: string };
    checklistItems: string[];
  };
  vision: {
    sectionNumber: string;
    sectionTitle: string;
    quote: string;
    note: { label: string; text: string };
  };
  values: {
    sectionNumber: string;
    sectionTitle: string;
    eyebrow: string;
    heading: string;
    description: string;
    items: Array<{
      number: string;
      name: string;
      text: string;
    }>;
  };
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
    email: string;
    phone: string;
  };
  footer: {
    tagline: string;
    locations: Array<{ name: string; address: string }>;
    navigation: Array<{ text: string; link: string }>;
    copyright: string;
    taglineBottom: string;
  };
}

export const contentAPI = {
  // Get site content
  getContent: async (): Promise<SiteContent> => {
    return ApiService.request<SiteContent>('/content');
  },

  // Update site content (admin only)
  updateContent: async (content: Partial<SiteContent>): Promise<SiteContent> => {
    return ApiService.request<SiteContent>('/content', {
      method: 'PUT',
      body: JSON.stringify(content),
    });
  },
};
