import { defineArrayMember, defineField, defineType } from "sanity";
import { imageDescription, imageOptions, imageSizeRule } from "./imageLimit";
import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list";
import { PERSON_ROLES } from "./constants";

export const person = defineType({
  name: "person",
  title: "People",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name (EN)", type: "string", validation: (r) => r.required() }),
    defineField({ name: "nameKo", title: "Name (KO)", type: "string" }),
    defineField({ name: "photo", title: "Photo", type: "image", description: imageDescription, options: imageOptions, validation: (r) => imageSizeRule(r).required() }),
    defineField({
      name: "roles",
      title: "Roles",
      description: "여러 개 선택 가능 (예: PhD Student + MS Alumni)",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { list: PERSON_ROLES },
      validation: (r) => r.required().min(1),
    }),
    defineField({ name: "background", title: "Background (학위)", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "interests",
      title: "Research interests",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({ name: "currentPosition", title: "Current position (졸업생)", description: "졸업생 카드에 학위 대신 표시", type: "string" }),
    defineField({ name: "email", title: "E-mail", type: "string" }),
    defineField({ name: "cv", title: "Website / CV", description: "개인 웹사이트 또는 CV 주소", type: "url" }),
    orderRankField({ type: "person" }),
  ],
  orderings: [orderRankOrdering, { title: "Name", name: "nameAsc", by: [{ field: "name", direction: "asc" }] }],
  preview: {
    select: { title: "name", subtitle: "nameKo", roles: "roles", media: "photo" },
    prepare: ({ title, subtitle, roles, media }) => ({
      title,
      subtitle: [subtitle, roles?.join(", ")].filter(Boolean).join(" · "),
      media,
    }),
  },
});
