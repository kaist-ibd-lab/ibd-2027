import { ogTitleImage } from "../../components/ogTitleImage";

/** /studio 링크 미리보기 이미지 (studio는 catch-all 경로라 이미지를 따로 둬요) */
export const dynamic = "force-static";

export function GET() {
  return ogTitleImage(["IBD Lab 웹사이트", "관리자 페이지"], { dark: true });
}
