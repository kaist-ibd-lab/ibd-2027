import type { StructureResolver } from "sanity/structure";

/** Site Settings는 문서 하나만 존재하도록 고정 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Site Settings")
        .id("siteSettings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.divider(),
      ...["post", "research", "person", "publication", "video"].map((type) => S.documentTypeListItem(type)),
    ]);
