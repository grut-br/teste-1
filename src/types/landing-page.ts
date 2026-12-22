import type { FaqItem, StepItem } from "@/types/sections";

export type LandingNavLink = {
  label: string;
  href: string;
};

export type ProblemCardItem = {
  code: string;
  title: string;
  description: string;
};

export type SpecialistCredential = {
  label: string;
  value: string;
};

export type DemoMetricItem = {
  value: string;
  label: string;
};

export type DemoTestimonialItem = {
  id: string;
  quote: string;
  name: string;
  role: string;
  resultTag: string;
};

export type AgendaBlockItem = {
  minute: string;
  title: string;
  description: string;
};

export type FooterGroupItem = {
  title: string;
  links: Array<{ label: string; href: string }>;
};

export type LandingPageContent = {
  announcement: {
    badge: string;
    text: string;
    linkLabel: string;
    linkHref: string;
  };
  navigation: LandingNavLink[];
  hero: {
    eyebrow: string;
    title: string;
    highlight: string;
    subtitle: string;
    meta: string[];
    formTitle: string;
    formDescription: string;
  };
  marqueePrimary: string[];
  problem: {
    eyebrow: string;
    title: string;
    description: string;
    items: ProblemCardItem[];
    callout: {
      title: string;
      text: string;
    };
  };
  steps: {
    eyebrow: string;
    title: string;
    description: string;
    items: StepItem[];
  };
  marqueeSecondary: string[];
  specialist: {
    eyebrow: string;
    name: string;
    role: string;
    bio: string[];
    principles: string[];
    credentials: SpecialistCredential[];
  };
  socialProof: {
    eyebrow: string;
    title: string;
    description: string;
    notice: string;
    metrics: DemoMetricItem[];
    testimonials: DemoTestimonialItem[];
  };
  faq: {
    title: string;
    items: FaqItem[];
  };
  finalCta: {
    eyebrow: string;
    title: string;
    description: string;
    bullets: string[];
    agendaButtonLabel: string;
    formTitle: string;
    formDescription: string;
  };
  agendaModal: {
    title: string;
    subtitle: string;
    blocks: AgendaBlockItem[];
    note: string;
  };
  profileOptions: string[];
  footer: {
    description: string;
    groups: FooterGroupItem[];
    legalNotice: string;
  };
};
