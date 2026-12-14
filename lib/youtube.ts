/** YouTube 주소에서 영상 ID를 뽑아요 (watch?v=, youtu.be/, embed/, shorts/). */
export function getYouTubeId(url?: string): string | null {
  if (!url) return null;
  const m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

/**
 * 영상 썸네일 주소. 고화질(maxres)이 없는 옛 영상은 hqdefault로 대체해요.
 * 결과는 하루 동안 캐시돼요.
 */
export async function getYouTubeThumbnail(url?: string): Promise<string | null> {
  const id = getYouTubeId(url);
  if (!id) return null;
  const maxres = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  try {
    const res = await fetch(maxres, { method: "HEAD", next: { revalidate: 86400 } });
    if (res.ok) return maxres;
  } catch {
    // 네트워크 오류면 아래 기본 썸네일 사용
  }
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

/** 사진이 없고 영상이 있는 항목에 videoThumbnail을 채워요. */
export async function withVideoThumbnails<
  T extends { thumbnail?: unknown; videoUrl?: string; videoThumbnail?: string | null },
>(items: T[]): Promise<T[]> {
  return Promise.all(
    items.map(async (item) =>
      !item.thumbnail && item.videoUrl
        ? { ...item, videoThumbnail: await getYouTubeThumbnail(item.videoUrl) }
        : item,
    ),
  );
}
