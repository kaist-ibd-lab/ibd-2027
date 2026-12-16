import { cache } from "react";
import { sanityFetch } from "./client";
import { siteSettingsQuery } from "./queries";
import type { SiteSettings } from "./types";

/** Studio에서 비워 둔 항목은 이 기본 문구로 보여요. */
export const DEFAULT_SETTINGS = {
  researchIntro: "We focus on the Computational Design research field that aims to explore ways of juxtaposing computational approaches and applications with professional practice and theory in design. Therefore, the researchers are investigating to make the design environment more intelligent and easy to use through applying computational approaches such as artificial intelligence (AI) and human-computer interaction (HCI) on the basis of three related foundation fields: cognitive science, mathematics, and design theory. These explorations result in computer-based frameworks or systems contributing to the enhancement of calculability using algorithmic and/or heuristic computational methods. In other words, the IBD research focus is on 'computational culture' as an extension of computational design.",
  peopleIntro: "A multidisciplinary team of designers, researchers, and technologists.",
  projectsIntro: "Funded research projects with government, industry, and academic partners.",
  publicationsIntro: "Journal articles and conference papers from the IBD Lab.",
  newsIntro: "Latest News", // 고정 문구 (Studio에서 수정 불가)
  contactIntro: "We are open to collaborations, research partnerships, and inquiries.",
  contactEmail: "jihyunlee@kaist.ac.kr",
  contactNote: "For project inquiries, collaboration proposals, or general questions about our lab.",
  address: "3321, N25, 291 Daehak-ro, Yuseong-gu,\nDaejeon, Republic of Korea",
  /** 푸터 링크 (Studio Social links가 비어 있을 때만) */
  socialLinks: [
    { label: "IBD YouTube", url: "https://www.youtube.com/channel/UC1EITs-W0fYgqrl819kKvvQ" },
    { label: "Graduate School of Culture Technology, KAIST", url: "https://ct.kaist.ac.kr/" },
    { label: "KAIST", url: "https://www.kaist.ac.kr/" },
  ] as { label: string; url: string }[],
};

export type ResolvedSettings = typeof DEFAULT_SETTINGS & SiteSettings;

/** 한 요청 안에서는 한 번만 가져와요 (페이지 + 푸터가 함께 써도). */
export const getSiteSettings = cache(async (): Promise<ResolvedSettings> => {
  const data = await sanityFetch<SiteSettings | null>(siteSettingsQuery, null);
  const merged: Record<string, unknown> = { ...DEFAULT_SETTINGS };
  for (const [k, v] of Object.entries(data ?? {})) {
    if (v == null) continue;
    if (typeof v === "string" && !v.trim()) continue;
    if (Array.isArray(v) && v.length === 0) continue;
    merged[k] = v;
  }
  return merged as ResolvedSettings;
});
