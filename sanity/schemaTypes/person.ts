import { defineArrayMember, defineField, defineType } from "sanity";
import { PERSON_ROLES } from "./constants";

export const person = defineType({
  name: "person",
  title: "People",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name (EN)", type: "string", validation: (r) => r.required() }),
    defineField({ name: "nameKo", title: "Name (KO)", type: "string" }),
    defineField({ name: "photo", title: "Photo", type: "image", options: { hotspot: true } }),
    defineField({
      name: "roles",
      title: "Roles",
      description: "여러 개 선택 가능 (예: PhD Student + MS Alumni)",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { list: PERSON_ROLES },
    }),
    defineField({ name: "background", title: "Background (학위)", type: "string" }),
    defineField({ name: "graduatedAt", title: "Graduated at", type: "date" }),
    defineField({
      name: "interests",
      title: "Research interests",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({ name: "currentPosition", title: "Current position (졸업생)", type: "string" }),
    defineField({ name: "email", title: "E-mail", type: "string" }),
    defineField({ name: "website", title: "Website", type: "url" }),
    defineField({ name: "bio", title: "Bio", type: "blockContent" }),
    defineField({ name: "order", title: "Order (작을수록 앞)", type: "number" }),
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: {
    select: { title: "name", subtitle: "nameKo", roles: "roles", media: "photo" },
    prepare: ({ title, subtitle, roles, media }) => ({
      title,
      subtitle: [subtitle, roles?.join(", ")].filter(Boolean).join(" · "),
      media,
    }),
  },
});
