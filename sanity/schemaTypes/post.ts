import { defineField, defineType } from "sanity";
import { imageDescription, imageOptions, imageSizeRule } from "./imageLimit";

export const post = defineType({
  name: "post",
  title: "Latest News",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Slug", description: "제목 입력 후 Generate를 눌러요", type: "slug", options: { source: "title", maxLength: 96 }, validation: (r) => r.required() }),
    // 새 소식을 만들면 오늘 날짜가 미리 채워져요. 필요하면 바꿀 수 있어요 (목록·메인 정렬 기준)
    defineField({
      name: "date",
      title: "Date",
      type: "date",
      description: "오늘 날짜가 자동으로 채워져요. 지난 행사면 행사 날짜로 바꿔 주세요",
      initialValue: () => new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" }),
      validation: (r) => r.required(),
    }),
    defineField({ name: "thumbnail", title: "Thumbnail", type: "image", description: imageDescription, options: imageOptions, validation: (r) => imageSizeRule(r).required() }),
    defineField({ name: "body", title: "Body", type: "blockContent", validation: (r) => r.required() }),
  ],
  orderings: [{ title: "Date (최신순)", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "date", media: "thumbnail" } },
});
