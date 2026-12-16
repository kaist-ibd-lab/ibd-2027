import type { ImageRule, ImageValue } from "sanity";

/** 이미지 한 장의 최대 용량(MB). 넘으면 Publish가 막혀요. */
export const MAX_IMAGE_MB = 10;

/** 올릴 수 있는 형식 (용량 큰 TIFF·HEIC 등 차단) */
const ACCEPT = "image/jpeg,image/png,image/webp";

/** 모든 이미지 필드에 공통으로 붙이는 설정 */
export const imageOptions = { hotspot: true, accept: ACCEPT };

/** 이미지 칸 아래 안내 (용량 줄이기 페이지 링크 포함, 새 탭) */
export const imageDescription = (
  <>
    JPG·PNG·WebP, {MAX_IMAGE_MB}MB 이하. 사진이 크면{" "}
    <a href="/compress" target="_blank" rel="noreferrer">
      이미지 용량 줄이기 ↗
    </a>
    에서 줄여서 올려 주세요.
  </>
);

export const imageSizeRule = (rule: ImageRule) =>
  rule.custom(async (value: ImageValue | undefined, context) => {
    const ref = value?.asset?._ref;
    if (!ref) return true;
    const size = await context
      .getClient({ apiVersion: "2024-01-01" })
      .fetch<number | null>(`*[_id == $id][0].size`, { id: ref });
    if (size && size > MAX_IMAGE_MB * 1024 * 1024) {
      return `이미지가 ${(size / 1024 / 1024).toFixed(1)}MB예요. ${MAX_IMAGE_MB}MB 이하로 줄여서 다시 올려 주세요.`;
    }
    return true;
  });
