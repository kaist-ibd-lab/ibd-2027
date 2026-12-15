import { groq } from "next-sanity";

export const latestPostsQuery = groq`*[_type == "post" && defined(date)] | order(date desc)[0...4] {
  _id, title, date, thumbnail, "slug": slug.current
}`;

export const projectsQuery = groq`*[_type == "research"] | order(startDate desc) {
  _id, title, status, startDate, endDate, funder, keywords, thumbnail, videoUrl, "slug": slug.current
}`;

export const peopleQuery = groq`*[_type == "person"] | order(orderRank asc, name asc) {
  _id, name, nameKo, roles, background, interests, currentPosition, photo, email, cv
}`;

export const publicationsQuery = groq`*[_type == "publication"] | order(orderRank asc, year desc) {
  _id, category, citationRich, link
}`;

export const siteSettingsQuery = groq`*[_type == "siteSettings"][0] {
  researchAreas, contactEmail,
  peopleIntro, projectsIntro, publicationsIntro, newsIntro, contactIntro,
  contactNote, address, professorBio,
  "socialLinks": socialLinks[defined(label) && defined(url)]{ label, url }
}`;

export const postBySlugQuery = groq`*[_type == "post" && slug.current == $slug][0] {
  _id, title, date, location, thumbnail, body, "slug": slug.current
}`;

export const allPostsQuery = groq`*[_type == "post"] | order(date desc) {
  _id, title, date, thumbnail, "slug": slug.current
}`;

/** 메인 Research Projects: 진행 중인 프로젝트 + Studio에서 Featured 체크한 프로젝트 */
export const selectedProjectsQuery = groq`*[_type == "research" && (status == "Ongoing" || featured == true)]
  | order(status desc, startDate desc) {
  _id, title, status, startDate, endDate, funder, thumbnail, videoUrl
}`;

/** 메인 Publications 미리보기: SCI(E)/SSCI 저널 최신 5편 */
export const latestPublicationsQuery = groq`*[_type == "publication" && category == "Refereed Journals (SCI(E), SSCI)"]
  | order(orderRank asc, year desc)[0...5] {
  _id, category, citationRich, link
}`;
