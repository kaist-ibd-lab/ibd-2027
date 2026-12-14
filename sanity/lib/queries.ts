import { groq } from "next-sanity";

export const projectsQuery = groq`*[_type == "project"] | order(orderRank asc, year desc) {
  title, category, year, description, image
}`;

export const researchQuery = groq`*[_type == "research"] | order(orderRank asc, year desc) {
  title, description, year, status
}`;

export const peopleQuery = groq`*[_type == "person"] | order(orderRank asc) {
  name, role, bio, photo
}`;

export const collaboratorsQuery = groq`*[_type == "collaborator"] | order(orderRank asc).name`;
