import { OG_SIZE, ogTitleImage } from "../components/ogTitleImage";

export const alt = "IBD Lab 웹사이트 관리자 매뉴얼";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogTitleImage(["IBD Lab 웹사이트", "관리자 매뉴얼"]);
}
