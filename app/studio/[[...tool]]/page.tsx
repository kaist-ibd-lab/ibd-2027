import type { Metadata } from "next";
import { NextStudio } from "next-sanity/studio";
import { metadata as studioMetadata } from "next-sanity/studio";
import config from "../../../sanity.config";

export const dynamic = "force-static";
export { viewport } from "next-sanity/studio";

const TITLE = "IBD Lab 웹사이트 관리자 페이지";
const DESCRIPTION = "IBD Google 계정 로그인 필요";
const IMAGE = { url: "/og/studio?v=dark", // 주소를 바꾸면 메신저의 예전 미리보기 캐시를 피할 수 있어요
   width: 1200, height: 630, alt: TITLE };

export const metadata: Metadata = {
  ...studioMetadata,
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website", images: [IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [IMAGE] },
};

export default function StudioPage() {
  return <NextStudio config={config} />;
}
