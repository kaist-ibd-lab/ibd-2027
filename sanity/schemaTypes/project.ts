import { defineField, defineType } from "sanity";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: ["Data Visualization", "Research", "Exhibition Design", "Publication", "Digital Product"],
      },
    }),
    defineField({ name: "year", title: "Year", type: "string" }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    defineField({ name: "image", title: "Image", type: "image", options: { hotspot: true } }),
    defineField({ name: "orderRank", title: "Order (작을수록 앞)", type: "number" }),
  ],
  orderings: [{ title: "Order", name: "orderRank", by: [{ field: "orderRank", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "year", media: "image" } },
});
