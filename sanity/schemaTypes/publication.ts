import { defineArrayMember, defineField, defineType } from "sanity";

export const PUBLICATION_CATEGORIES = [
  "Refereed Journals (SCI(E), SSCI)",
  "International Journals",
  "Domestic Journals",
  "Conference Articles",
];

export const publication = defineType({
  name: "publication",
  title: "Publications",
  type: "document",
  fields: [
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: { list: PUBLICATION_CATEGORIES },
      validation: (r) => r.required(),
    }),
    defineField({ name: "year", title: "Year", type: "number" }),
    defineField({ name: "authors", title: "Authors", type: "string" }),
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "venue", title: "Venue & details", description: "학술지/학회명, 권호, 페이지", type: "string" }),
    defineField({ name: "index", title: "Index", description: "예: SCIE (IF=3.4)", type: "string" }),
    defineField({
      name: "citation",
      title: "Full citation",
      description: "원문 그대로의 인용문. 위 필드와 다를 경우 이것을 기준으로 확인하세요.",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "citationRich",
      title: "Citation (서식)",
      description: "사이트에 표시되는 인용문. 학술지명은 이탤릭(Ctrl/Cmd+I). 여기 건 링크는 본문이 아니라 끝의 Link ↗ 버튼으로 표시돼요. 비어 있으면 Full citation을 그대로 보여줍니다.",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [{ title: "Normal", value: "normal" }],
          lists: [],
          marks: {
            decorators: [
              { title: "Italic", value: "em" },
              { title: "Bold", value: "strong" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [{ name: "href", type: "url", title: "URL" }],
              },
            ],
          },
        }),
      ],
    }),
    defineField({ name: "link", title: "Link / DOI", description: "DOI 주소(doi.org)가 있으면 이걸 우선해서 DOI ↗ 버튼으로 표시해요.", type: "url" }),

    defineField({ name: "order", title: "Order (같은 카테고리 안에서 작을수록 앞)", type: "number" }),
  ],
  orderings: [{ title: "Year (최신순)", name: "yearDesc", by: [{ field: "year", direction: "desc" }] }],
  preview: {
    select: { title: "title", citation: "citation", year: "year", category: "category" },
    prepare: ({ title, citation, year, category }) => ({
      title: title || citation,
      subtitle: [year, category].filter(Boolean).join(" · "),
    }),
  },
});
