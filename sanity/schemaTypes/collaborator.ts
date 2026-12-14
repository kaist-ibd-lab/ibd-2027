import { defineField, defineType } from "sanity";

export const collaborator = defineType({
  name: "collaborator",
  title: "Collaborator",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "orderRank", title: "Order (작을수록 앞)", type: "number" }),
  ],
});
