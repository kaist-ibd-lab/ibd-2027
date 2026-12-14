import { defineArrayMember, defineField, defineType } from "sanity";
import { RESEARCH_AREAS } from "./constants";

export const research = defineType({
  name: "research",
  title: "Research",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 } }),
    defineField({
      name: "type",
      title: "Type",
      type: "string",
      options: { list: ["Project", "Thesis/Dissertation"], layout: "radio" },
      initialValue: "Project",
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: { list: ["Ongoing", "Finished"], layout: "radio" },
      initialValue: "Ongoing",
    }),
    defineField({ name: "startDate", title: "Start", type: "date" }),
    defineField({ name: "endDate", title: "End", type: "date" }),
    defineField({ name: "funder", title: "Granted by", type: "string" }),
    defineField({
      name: "researchAreas",
      title: "Research areas",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { list: RESEARCH_AREAS },
    }),
    defineField({
      name: "keywords",
      title: "Keywords",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "team",
      title: "Team",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "person" }] })],
    }),
    defineField({ name: "thumbnail", title: "Thumbnail", type: "image", options: { hotspot: true } }),
    defineField({
      name: "featured",
      title: "Featured (메인 Research Projects 노출)",
      description: "진행 중(Ongoing)인 프로젝트는 체크하지 않아도 메인에 나옵니다. 종료된 프로젝트 중 메인에 보여줄 것만 체크하세요.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({ name: "body", title: "Body", type: "blockContent" }),
  ],
  orderings: [{ title: "Start (최신순)", name: "startDesc", by: [{ field: "startDate", direction: "desc" }] }],
  preview: {
    select: { title: "title", status: "status", type: "type", media: "thumbnail" },
    prepare: ({ title, status, type, media }) => ({ title, subtitle: [status, type].filter(Boolean).join(" · "), media }),
  },
});
