import { defineArrayMember, defineField, defineType } from "sanity";

const linkItem = defineArrayMember({
  type: "object",
  fields: [
    { name: "label", title: "Label", type: "string" },
    { name: "url", title: "URL", type: "url" },
  ],
  preview: { select: { title: "label", subtitle: "url" } },
});

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  groups: [
    { name: "pages", title: "페이지 소개 문구", default: true },
    { name: "contact", title: "연락처" },
    { name: "footer", title: "푸터" },
    { name: "main", title: "메인" },
  ],
  fields: [
    // 페이지 상단 소개 문구 (비워 두면 기본 문구가 보여요)
    defineField({ name: "peopleIntro", title: "People 페이지", type: "text", rows: 2, group: "pages" }),
    defineField({ name: "projectsIntro", title: "Projects 페이지", type: "text", rows: 2, group: "pages" }),
    defineField({ name: "publicationsIntro", title: "Publications 페이지", type: "text", rows: 2, group: "pages" }),
    defineField({ name: "newsIntro", title: "News 페이지", type: "text", rows: 2, group: "pages" }),
    defineField({ name: "contactIntro", title: "Contact 페이지", type: "text", rows: 2, group: "pages" }),

    // 연락처 (Contact 페이지와 푸터에 함께 쓰여요)
    defineField({ name: "contactEmail", title: "Contact e-mail", type: "string", group: "contact" }),
    defineField({
      name: "contactNote",
      title: "Inquiries 설명",
      description: "Contact 페이지 이메일 아래 문구",
      type: "text",
      rows: 2,
      group: "contact",
    }),
    defineField({
      name: "address",
      title: "Address",
      description: "줄바꿈은 Contact 페이지에 그대로 보이고, 푸터에서는 한 줄로 이어져요.",
      type: "text",
      rows: 2,
      group: "contact",
    }),

    // 푸터
    defineField({ name: "footerLabName", title: "Lab name", type: "string", group: "footer" }),
    defineField({ name: "footerCopyright", title: "Copyright", type: "string", group: "footer" }),
    defineField({ name: "footerContactText", title: "Contact 문구", type: "text", rows: 2, group: "footer" }),
    defineField({
      name: "footerLinks",
      title: "Links",
      description: "푸터 오른쪽 링크 목록 (드래그로 순서 변경)",
      type: "array",
      of: [linkItem],
      group: "footer",
    }),

    // 메인 / 기타
    defineField({
      name: "researchAreas",
      title: "Research areas (메인 노출 순서)",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      group: "main",
    }),
    defineField({ name: "recruitNotice", title: "Recruit notice (학생 모집 공지)", type: "text", rows: 3, group: "main" }),
    defineField({
      name: "collaborators",
      title: "Collaborators",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      group: "main",
    }),
    defineField({ name: "socialLinks", title: "Social links", type: "array", of: [linkItem], group: "main" }),
  ],
  preview: { prepare: () => ({ title: "Site Settings" }) },
});
