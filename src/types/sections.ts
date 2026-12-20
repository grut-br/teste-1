import type { ReactNode } from "react";

export type ActionLink = {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "quiet";
};

export type HeroContent = {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ActionLink[];
  media?: ReactNode;
  complement?: ReactNode;
};

export type FeatureItem = {
  title: string;
  description: string;
  eyebrow?: string;
};

export type StepItem = {
  title: string;
  description: string;
};

export type TestimonialItem = {
  quote: string;
  name: string;
  role?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type GalleryItem = {
  label: string;
  description?: string;
  image?: { src: string; alt: string };
};
