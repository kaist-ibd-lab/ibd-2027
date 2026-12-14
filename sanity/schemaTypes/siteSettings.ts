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
  fields: [
    defineField({
      name: "professorBio",
      title: "Professor bio",
      description: "People 페이지 교수님 프로필 오른쪽 소개글",
      type: "blockContent",
    }),

    // 연락처 (Contact 페이지와 푸터에 함께 쓰여요)
    defineField({ name: "contactEmail", title: "Contact e-mail", type: "string" }),
    defineField({
      name: "contactNote",
      title: "Inquiries 설명",
      description: "Contact 페이지 이메일 아래 문구",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "address",
      title: "Address",
      description: "줄바꿈은 Contact 페이지에 그대로 보이고, 푸터에서는 한 줄로 이어져요.",
      type: "text",
      rows: 2,
    }),

    // 메인 / 기타
    defineField({
      name: "researchAreas",
      title: "Research areas (메인 노출 순서)",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({ name: "recruitNotice", title: "Recruit notice (학생 모집 공지)", type: "text", rows: 3 }),
    defineField({
      name: "collaborators",
      title: "Collaborators",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({ name: "socialLinks", title: "Social links", type: "array", of: [linkItem] }),

    // 페이지 상단 소개 문구 (비워 두면 기본 문구가 보여요)
    defineField({ name: "peopleIntro", title: "People 페이지 상단 문구", type: "text", rows: 2 }),
    defineField({ name: "projectsIntro", title: "Projects 페이지 상단 문구", type: "text", rows: 2 }),
    defineField({ name: "publicationsIntro", title: "Publications 페이지 상단 문구", type: "text", rows: 2 }),
    defineField({ name: "newsIntro", title: "News 페이지 상단 문구", type: "text", rows: 2 }),
    defineField({ name: "contactIntro", title: "Contact 페이지 상단 문구", type: "text", rows: 2 }),
  ],
  preview: { prepare: () => ({ title: "Site Settings" }) },
});
