import { defineArrayMember, defineField, defineType } from "sanity";
import { imageDescription, imageOptions, imageSizeRule } from "./imageLimit";

export const research = defineType({
  name: "research",
  title: "Project",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 } }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: { list: ["Ongoing", "Finished"], layout: "radio" },
      initialValue: "Ongoing",
    }),
    defineField({ name: "startDate", title: "Start", type: "date" }),
    defineField({ name: "endDate", title: "End", type: "date" }),
    defineField({ name: "funder", title: "Granted by", type: "string" }),
    defineField({
      name: "keywords",
      title: "Keywords",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({ name: "thumbnail", title: "Thumbnail", type: "image", description: imageDescription, options: imageOptions, validation: imageSizeRule }),
    defineField({
      name: "videoUrl",
      title: "Video (YouTube URL)",
      description: "Thumbnail이 없으면 영상 썸네일을 대신 사용",
      type: "url",
    }),
    defineField({
      name: "featured",
      title: "Featured (메인 Research Projects 노출)",
      description: "진행 중(Ongoing)인 프로젝트는 체크하지 않아도 메인에 나옵니다. 종료된 프로젝트 중 메인에 보여줄 것만 체크하세요.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({ name: "body", title: "Body", type: "blockContent" }),
  ],
  orderings: [{ title: "Start (최신순)", name: "startDesc", by: [{ field: "startDate", direction: "desc" }] }],
  preview: {
    select: { title: "title", status: "status", funder: "funder", media: "thumbnail" },
    prepare: ({ title, status, funder, media }) => ({ title, subtitle: [status, funder].filter(Boolean).join(" · "), media }),
  },
});
