import { defineArrayMember, defineType } from "sanity";
import { imageOptions, imageSizeRule } from "./imageLimit";

/** 본문(리치텍스트) — 문단, 제목, 목록, 링크, 이미지 */
export const blockContent = defineType({
  name: "blockContent",
  title: "Body",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Normal", value: "normal" },
        { title: "H2", value: "h2" },
        { title: "H3", value: "h3" },
        { title: "Quote", value: "blockquote" },
      ],
    }),
    defineArrayMember({
      type: "image",
      options: imageOptions,
      validation: imageSizeRule,
      fields: [{ name: "caption", title: "Caption", type: "string" }],
    }),
  ],
});
