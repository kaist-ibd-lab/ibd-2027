import { defineField, defineType } from "sanity";

export const research = defineType({
  name: "research",
  title: "Research",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "description", title: "Description", type: "text", rows: 5 }),
    defineField({ name: "year", title: "Year", type: "string" }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: { list: ["Ongoing", "Completed"], layout: "radio" },
      initialValue: "Ongoing",
    }),
    defineField({ name: "orderRank", title: "Order (작을수록 앞)", type: "number" }),
  ],
  preview: { select: { title: "title", subtitle: "status" } },
});
