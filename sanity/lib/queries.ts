import { groq } from "next-sanity";

export const latestPostsQuery = groq`*[_type == "post" && defined(date)] | order(date desc)[0...3] {
  _id, title, date, description, thumbnail, "slug": slug.current
}`;

export const researchQuery = groq`*[_type == "research"] | order(status desc, startDate desc) {
  _id, title, type, status, startDate, endDate, funder, keywords, researchAreas, thumbnail, "slug": slug.current
}`;

export const projectsQuery = groq`*[_type == "research" && type == "Project"] | order(startDate desc) {
  _id, title, status, startDate, endDate, funder, keywords, thumbnail, "slug": slug.current
}`;

export const peopleQuery = groq`*[_type == "person"] | order(order asc) {
  _id, name, nameKo, roles, background, interests, currentPosition, photo
}`;

export const publicationsQuery = groq`*[_type == "publication"] | order(order asc) {
  _id, category, citation, link
}`;

export const siteSettingsQuery = groq`*[_type == "siteSettings"][0] {
  researchAreas, contactEmail, recruitNotice
}`;
