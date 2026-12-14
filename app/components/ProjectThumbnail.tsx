import { urlFor } from "@/sanity/lib/image";
import type { Research } from "@/sanity/lib/types";
import { DefaultThumbnail } from "./DefaultThumbnail";

/** 프로젝트 썸네일: 사진 → 영상 썸네일 → 기본 썸네일 순서로 보여줘요. */
export function ProjectThumbnail({
  project,
  width,
  height,
}: {
  project: Research;
  width: number;
  height: number;
}) {
  const src = project.thumbnail
    ? urlFor(project.thumbnail).width(width).height(height).fit("crop").auto("format").url()
    : project.videoThumbnail;

  if (!src) return <DefaultThumbnail className="h-full w-full" />;

  // 저화질 YouTube 썸네일(hqdefault)은 4:3 안에 16:9 영상 + 위아래 검은 띠라서,
  // 4:3 칸에 넣을 때는 확대해서 띠를 잘라내요. (16:9 칸은 object-cover로 이미 잘림)
  const letterboxCrop = !project.thumbnail && src.includes("hqdefault") && width / height < 1.5;

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className={`h-full w-full object-cover ${letterboxCrop ? "scale-[1.34]" : ""}`} />
      {/* 어두운 반투명 레이어 */}
      <div className="absolute inset-0 bg-black/30" />
    </>
  );
}
