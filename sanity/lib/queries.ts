import { groq } from "next-sanity";

export const latestPostsQuery = groq`*[_type == "post" && defined(date)] | order(date desc)[0...4] {
  _id, title, date, description, thumbnail, "slug": slug.current
}`;

export const projectsQuery = groq`*[_type == "research"] | order(startDate desc) {
  _id, title, status, startDate, endDate, funder, keywords, thumbnail, "slug": slug.current
}`;

export const peopleQuery = groq`*[_type == "person"] | order(name asc) {
  _id, name, nameKo, roles, background, interests, currentPosition, photo, email, website, bio
}`;

export const publicationsQuery = groq`*[_type == "publication"] | order(order asc) {
  _id, category, citation, citationRich, link
}`;

export const siteSettingsQuery = groq`*[_type == "siteSettings"][0] {
  researchAreas, contactEmail, recruitNotice,
  peopleIntro, projectsIntro, publicationsIntro, newsIntro, contactIntro,
  contactNote, address,
  footerLabName, footerCopyright, footerContactText, footerLinks[]{ label, url }
}`;

export const postBySlugQuery = groq`*[_type == "post" && slug.current == $slug][0] {
  _id, title, date, description, location, thumbnail, body, "slug": slug.current
}`;

export const allPostsQuery = groq`*[_type == "post"] | order(date desc) {
  _id, title, date, description, thumbnail, "slug": slug.current
}`;

/** 메인 Research Projects: 진행 중인 프로젝트 + Studio에서 Featured 체크한 프로젝트 */
export const selectedProjectsQuery = groq`*[_type == "research" && (status == "Ongoing" || featured == true)]
  | order(status desc, startDate desc) {
  _id, title, status, startDate, endDate, funder, thumbnail
}`;

/** 메인 Publications 미리보기: SCI(E)/SSCI 저널 최신 5편 */
export const latestPublicationsQuery = groq`*[_type == "publication" && category == "Refereed Journals (SCI(E), SSCI)"]
  | order(order asc)[0...5] {
  _id, category, citation, citationRich, link
}`;
