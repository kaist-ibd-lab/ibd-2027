import type { SanityImageSource } from "@sanity/image-url";
import type { PortableTextBlock } from "next-sanity";

export type Post = {
  _id: string;
  title: string;
  date?: string;
  description?: string;
  location?: string;
  thumbnail?: SanityImageSource;
  body?: PortableTextBlock[];
  slug?: string;
};

export type Research = {
  _id: string;
  title: string;
  status?: "Ongoing" | "Finished";
  startDate?: string;
  endDate?: string;
  funder?: string;
  keywords?: string[];
  thumbnail?: SanityImageSource;
  slug?: string;
};

export type Person = {
  _id: string;
  name: string;
  nameKo?: string;
  roles?: string[];
  background?: string;
  interests?: string[];
  currentPosition?: string;
  photo?: SanityImageSource;
  email?: string;
  website?: string;
  bio?: PortableTextBlock[];
};

export type Publication = {
  _id: string;
  category: string;
  citation: string;
  citationRich?: PortableTextBlock[];
  link?: string;
};

export type SiteSettings = {
  researchAreas?: string[];
  contactEmail?: string;
  recruitNotice?: string;
  peopleIntro?: string;
  projectsIntro?: string;
  publicationsIntro?: string;
  newsIntro?: string;
  contactIntro?: string;
  contactNote?: string;
  address?: string;
  footerLabName?: string;
  footerCopyright?: string;
  footerContactText?: string;
  footerLinks?: { label?: string; url?: string }[];
};
