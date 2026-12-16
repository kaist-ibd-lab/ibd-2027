import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

/** 기본 OG 폰트에는 한글이 없어서, 쓰이는 글자만 담은 Noto Sans KR을 받아와요. */
async function loadFont(text: string) {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@500&text=${encodeURIComponent(text)}`,
  ).then((r) => r.text());
  const url = css.match(/src: url\((.+?)\) format/)?.[1];
  if (!url) throw new Error("font url not found");
  return fetch(url).then((r) => r.arrayBuffer());
}

/** 회색(dark면 검정) 배경 왼쪽 위에 제목 (줄은 lines로 직접 나눠서 단어 중간에서 끊기지 않게) */
export async function ogTitleImage(lines: string[], { dark = false }: { dark?: boolean } = {}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: 80,
          background: dark ? "#1a1a1a" : "#e6e6e6",
          color: dark ? "#ffffff" : "#1a1a1a",
          fontFamily: "Noto Sans KR",
          fontSize: 76,
          lineHeight: 1.2,
          letterSpacing: -1.5,
        }}
      >
        {lines.map((l) => (
          <div key={l} style={{ display: "flex" }}>
            {l}
          </div>
        ))}
      </div>
    ),
    { ...OG_SIZE, fonts: [{ name: "Noto Sans KR", data: await loadFont(lines.join("")), weight: 500 }] },
  );
}
