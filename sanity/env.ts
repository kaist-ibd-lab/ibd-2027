export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";

/** projectId가 없으면 Sanity 호출을 건너뛰고 페이지의 기본 데이터를 씁니다. */
export const isSanityConfigured = projectId.length > 0;
