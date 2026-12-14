import type { StructureResolver } from "sanity/structure";
import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";
import { PUBLICATION_CATEGORIES } from "./schemaTypes/publication";

/** 사이트 People 페이지와 같은 그룹 */
const PEOPLE_GROUPS = [
  { id: "professor", title: "Professor", role: "Professor" },
  { id: "post-doc", title: "Post-Doc", role: "Post-Doc" },
  { id: "phd-students", title: "PhD Students", role: "PhD Student" },
  { id: "ms-students", title: "MS Students", role: "MS Student" },
  { id: "phd-alumni", title: "PhD Alumni", role: "PhD Alumni" },
  { id: "ms-alumni", title: "MS Alumni", role: "MS Alumni" },
];

/** Site Settings는 문서 하나만 존재하도록 고정. People은 그룹별로 드래그 정렬. */
export const structure: StructureResolver = (S, context) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Site Settings")
        .id("siteSettings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.divider(),
      ...["post", "research"].map((type) => S.documentTypeListItem(type)),
      S.listItem()
        .title("People")
        .id("people")
        .schemaType("person")
        .child(
          S.list()
            .title("People")
            .items([
              ...PEOPLE_GROUPS.map((g) =>
                orderableDocumentListDeskItem({
                  type: "person",
                  id: `people-${g.id}`,
                  title: g.title,
                  filter: "$role in roles",
                  params: { role: g.role },
                  S,
                  context,
                }),
              ),
              S.divider(),
              S.documentTypeListItem("person").title("All people"),
            ]),
        ),
      S.listItem()
        .title("Publications")
        .id("publications")
        .schemaType("publication")
        .child(
          S.list()
            .title("Publications")
            .items([
              ...PUBLICATION_CATEGORIES.map((category, i) =>
                orderableDocumentListDeskItem({
                  type: "publication",
                  id: `publications-${i}`,
                  title: category,
                  filter: "category == $category",
                  params: { category },
                  S,
                  context,
                }),
              ),
              S.divider(),
              S.documentTypeListItem("publication").title("All publications"),
            ]),
        ),
      S.documentTypeListItem("video"),
    ]);
