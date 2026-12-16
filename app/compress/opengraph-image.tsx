import { OG_SIZE, ogTitleImage } from "../components/ogTitleImage";

export const alt = "IBD Lab 이미지 용량 줄이기";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogTitleImage(["IBD Lab 웹사이트", "이미지 용량 줄이기"]);
}
