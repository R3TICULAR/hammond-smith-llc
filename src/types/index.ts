import type { ReactNode } from "react";

export interface SocialLink {
  platform: string;
  url: string;
  label: string;
}

export interface OfficeHours {
  days: string;
  hours: string;
}

export interface SiteConfig {
  businessName: string;
  phone: string;
  email: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  officeHours: OfficeHours[];
  taxDomeUrl: string;
  socialLinks: SocialLink[];
  tagline: string;
  siteUrl: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface ContactFormErrors {
  [key: string]: string | undefined;
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export type FormStatus = "idle" | "submitting" | "success" | "error";

export interface NavItem {
  label: string;
  href: string;
}

export interface PageSEO {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  benefits: string[];
}

export interface ServiceCardProps {
  title: string;
  description: string;
  benefits: string[];
  ctaHref: string;
  ctaLabel?: string;
}

export interface SectionWrapperProps {
  children: ReactNode;
  id?: string;
  className?: string;
}

export interface CTAButtonProps {
  href: string;
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "lg";
  external?: boolean;
  children: ReactNode;
}
