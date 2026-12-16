/* eslint-disable @next/next/no-img-element -- ImageResponse 안에서는 next/image를 못 써요 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/** 사이트 링크 미리보기 이미지. 이미지를 바꾸면 layout.tsx의 OG_IMAGE ?v= 숫자도 올려요 */
export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

/** public 폴더의 파일을 data URL로 (배경 사진 + 로고 2개) */
async function dataUrl(file: string, mime: string) {
  const buf = await readFile(join(process.cwd(), "public", file));
  return `data:${mime};base64,${buf.toString("base64")}`;
}

export async function GET() {
  const [bg, ibd, kaist] = await Promise.all([
    dataUrl("og-bg.jpg", "image/jpeg"),
    dataUrl("logo.svg", "image/svg+xml"),
    dataUrl("kaist-logo.svg", "image/svg+xml"),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative" }}>
        <img src={bg} width={1200} height={630} alt="" style={{ position: "absolute", top: 0, left: 0 }} />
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
