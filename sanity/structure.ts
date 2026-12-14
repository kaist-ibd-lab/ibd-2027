import type { StructureResolver } from "sanity/structure";
import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";

/** Site Settings는 문서 하나만 존재하도록 고정. People은 드래그로 순서 변경. */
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
      orderableDocumentListDeskItem({ type: "person", title: "People", S, context }),
      ...["publication", "video"].map((type) => S.documentTypeListItem(type)),
    ]);
