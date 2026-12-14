import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({ name: "recruitNotice", title: "Recruit notice (학생 모집 공지)", type: "text", rows: 3 }),
    defineField({
      name: "researchAreas",
      title: "Research areas (메인 노출 순서)",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({ name: "contactEmail", title: "Contact e-mail", type: "string" }),
    defineField({
      name: "collaborators",
      title: "Collaborators",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "socialLinks",
      title: "Social links",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            { name: "label", title: "Label", type: "string" },
            { name: "url", title: "URL", type: "url" },
          ],
          preview: { select: { title: "label", subtitle: "url" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Site Settings" }) },
});
