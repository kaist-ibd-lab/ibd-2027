import { defineArrayMember, defineField, defineType } from "sanity";

export const post = defineType({
  name: "post",
  title: "Blog + Events",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 } }),
    defineField({ name: "date", title: "Date", type: "date" }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { list: ["Congratulations", "Moment", "Speech", "Event"] },
    }),
    defineField({ name: "description", title: "Summary", type: "string" }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({ name: "thumbnail", title: "Thumbnail", type: "image", options: { hotspot: true } }),
    defineField({
      name: "people",
      title: "Related people",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "person" }] })],
    }),
    defineField({ name: "featured", title: "Featured (메인 노출)", type: "boolean", initialValue: false }),
    defineField({ name: "body", title: "Body", type: "blockContent" }),
  ],
  orderings: [{ title: "Date (최신순)", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "date", media: "thumbnail" } },
});
