import { VisualKey } from "@/components/services-components/ServiceVisuals";

export type FooterLink = {
  label: string;
  href: string;
};

export type FooterRow = {
  title: string;
  links: FooterLink[];
};

export type NavLink = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export interface Service {
  label: string;
  detail: string;
  includes: string[];
}

export type ProjectStatus = "live" | "in-development";

export type Project = {
  title: string;
  category: string;
  url: string;
  summary: string;
  about: string;
  built: string;
  highlights: string[];
  tags: string[];
  visual: VisualKey;      // keep your existing type for this
  image?: string;
  status: ProjectStatus;  // new
};

export type Status = "idle" | "sending" | "success" | "error";

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  photo?: string;
  logo?: string;
};


// Extra visuals defined in this file (no need to touch ServiceVisuals).
export type LocalVisualKey = "robotics";
export type AnyVisualKey = VisualKey | LocalVisualKey;

export type VisualProps = { dark?: boolean };