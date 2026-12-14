import { defineArrayMember, defineField, defineType } from "sanity";

export const video = defineType({
  name: "video",
  title: "Videos",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "date", title: "Date", type: "date" }),
    defineField({
      name: "categories",
      title: "Categories",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { list: ["Papers", "Projects", "Course"] },
    }),
    defineField({ name: "youtubeUrl", title: "YouTube URL", type: "url" }),
    defineField({ name: "thumbnail", title: "Thumbnail", type: "image", options: { hotspot: true } }),
    defineField({ name: "relatedResearch", title: "Related research", type: "reference", to: [{ type: "research" }] }),
    defineField({ name: "featured", title: "Featured (메인 노출)", type: "boolean", initialValue: false }),
  ],
  orderings: [{ title: "Date (최신순)", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "date", media: "thumbnail" } },
});
