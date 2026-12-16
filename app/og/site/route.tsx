/* eslint-disable @next/next/no-img-element -- ImageResponse 안에서는 next/image를 못 써요 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/** 사이트 링크 미리보기 이미지. 이미지를 바꾸면 layout.tsx의 OG_IMAGE ?v= 숫자도 올려요 */
export const dynamic = "force-static";
const size = { width: 1200, height: 630 };
/** 유리 효과 범위 (이미지 전체) */
const GLASS = { width: 1200, height: 630, top: 0, left: 0 };

/** public 폴더의 파일을 data URL로 (배경 사진 + 로고 2개) */
async function dataUrl(file: string, mime: string, recolor?: (text: string) => string) {
  let buf = await readFile(join(process.cwd(), "public", file));
  if (recolor) buf = Buffer.from(recolor(buf.toString("utf8")));
  return `data:${mime};base64,${buf.toString("base64")}`;
}

export async function GET() {
  const [bg, bgBlur, ibd, kaist] = await Promise.all([
    dataUrl("og-bg.jpg", "image/jpeg"),
    dataUrl("og-bg-blur.jpg", "image/jpeg"),
    dataUrl("logo.svg", "image/svg+xml"),
    // KAIST 로고는 원래 파란색(#005aab) → ibd 로고와 같은 검정으로
    dataUrl("kaist-logo.svg", "image/svg+xml", (t) => t.replace(/#005aab/gi, "#231815")),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative" }}>
        <img src={bg} width={1200} height={630} alt="" style={{ position: "absolute", top: 0, left: 0 }} />
        {/* 유리 효과: 흐리게 만든 배경 + 반투명 흰색
            (ImageResponse는 backdrop-filter를 지원하지 않아서 미리 흐린 이미지를 써요) */}
        <div
          style={{
            position: "absolute",
            top: GLASS.top,
            left: GLASS.left,
            width: GLASS.width,
            height: GLASS.height,
            display: "flex",
            overflow: "hidden",
          }}
        >
          <img
            src={bgBlur}
            width={1200}
            height={630}
            alt=""
            style={{ position: "absolute", top: -GLASS.top, left: -GLASS.left }}
          />
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: GLASS.width,
              height: GLASS.height,
              background: "linear-gradient(135deg, rgba(255,255,255,0.18), rgba(255,255,255,0.04))",
            }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 72,
          }}
        >
          <img src={ibd} width={240} height={130} alt="" />
          <img src={kaist} width={450} height={128} alt="" style={{ position: "relative", top: 24 }} />
        </div>
      </div>
    ),
    size,
  );
}
