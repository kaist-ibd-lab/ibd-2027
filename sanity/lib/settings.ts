import { cache } from "react";
import { sanityFetch } from "./client";
import { siteSettingsQuery } from "./queries";
import type { SiteSettings } from "./types";

/** Studio에서 비워 둔 항목은 이 기본 문구로 보여요. */
export const DEFAULT_SETTINGS = {
  peopleIntro: "A multidisciplinary team of designers, researchers, and technologists.",
  projectsIntro: "Funded research projects with government, industry, and academic partners.",
  publicationsIntro: "Journal articles and conference papers from the IBD Lab.",
  newsIntro: "IBD Events",
  contactIntro: "We are open to collaborations, research partnerships, and inquiries.",
  contactEmail: "jihyunlee@kaist.ac.kr",
  contactNote: "For project inquiries, collaboration proposals, or general questions about our lab.",
  address: "3321, N25, 291 Daehak-ro, Yuseong-gu,\nDaejeon, Republic of Korea",
  footerLabName: "Information Based Design Lab, GSCT Kaist",
  footerCopyright: "Copyright 2026 ibd Lab. All rights reserved.",
  footerContactText: "If you are interested in our lab, please do not hesitate to contact us.",
  footerLinks: [
    { label: "ibd Youtube", url: "https://www.youtube.com/channel/UC1EITs-W0fYgqrl819kKvvQ/featured" },
    { label: "Graduate School of Culture Technology", url: "https://ct.kaist.ac.kr/" },
    { label: "KAIST", url: "https://www.kaist.ac.kr/" },
  ],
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
