import type { SanityImageSource } from "@sanity/image-url";
import type { PortableTextBlock } from "next-sanity";

export type Post = {
  _id: string;
  title: string;
  date?: string;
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
  videoUrl?: string;
  /** 서버에서 채움: 사진이 없을 때 쓸 영상 썸네일 */
  videoThumbnail?: string | null;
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
  cv?: string;
};

export type Publication = {
  _id: string;
  category: string;
  citationRich?: PortableTextBlock[];
  link?: string;
};

export type SiteSettings = {
  researchAreas?: string[];
  researchIntro?: string;
  contactEmail?: string;
  peopleIntro?: string;
  projectsIntro?: string;
  publicationsIntro?: string;
  newsIntro?: string;
  contactIntro?: string;
  contactNote?: string;
  address?: string;
  professorBio?: PortableTextBlock[];
  socialLinks?: { label: string; url: string }[];
};
