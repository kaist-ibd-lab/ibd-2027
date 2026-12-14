import type { SanityImageSource } from "@sanity/image-url";

export type Post = {
  _id: string;
  title: string;
  date?: string;
  description?: string;
  thumbnail?: SanityImageSource;
  slug?: string;
};

export type Research = {
  _id: string;
  title: string;
  type?: "Project" | "Thesis/Dissertation";
  status?: "Ongoing" | "Finished";
  startDate?: string;
  endDate?: string;
  funder?: string;
  keywords?: string[];
  researchAreas?: string[];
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
};

export type Publication = {
  _id: string;
  category: string;
  citation: string;
  link?: string;
};

export type SiteSettings = {
  researchAreas?: string[];
  contactEmail?: string;
  recruitNotice?: string;
};
