import { defineArrayMember, defineField, defineType } from "sanity";
import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list";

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
      name: "citationRich",
      title: "Citation",
      description: "사이트에 표시되는 인용문. 학술지명은 이탤릭(Ctrl/Cmd+I). 여기 건 링크는 본문이 아니라 끝의 Link ↗ 버튼으로 표시",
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
    // 새 논문은 목록 맨 위(최신)로 들어가요
    orderRankField({ type: "publication", newItemPosition: "before" }),
  ],
  orderings: [orderRankOrdering, { title: "Year (최신순)", name: "yearDesc", by: [{ field: "year", direction: "desc" }] }],
  preview: {
    select: { title: "title", citation: "citationRich", year: "year", category: "category" },
    prepare: ({ title, citation, year, category }) => ({
      title:
        title ||
        (citation as { children?: { text?: string }[] }[] | undefined)
          ?.flatMap((b) => b.children?.map((c) => c.text) ?? [])
          .join("") ||
        "Untitled",
      subtitle: [year, category].filter(Boolean).join(" · "),
    }),
  },
});
