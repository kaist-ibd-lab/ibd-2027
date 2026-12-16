import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { ImageCompressor } from "./ImageCompressor";

/**
 * 이미지 용량 줄이기 도구.
 * 파일은 서버로 올라가지 않고 브라우저 안에서만 변환돼요.
 * 메뉴에는 노출하지 않고 /compress 주소로만 접근합니다.
 */

const TITLE = "IBD Lab 이미지 용량 줄이기";
const DESCRIPTION = "Studio에 올리기 전에 사진 크기와 용량을 줄여요.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  robots: { index: false, follow: false },
};

export default function CompressPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />
      <main className="pt-24">
        <section className="mx-auto max-w-6xl px-6 pt-8 pb-8 md:px-8 md:pt-24">
          <p className="mb-4 font-mono text-xs uppercase tracking-wide text-[var(--muted)]">Image Tool</p>
          <h1 className="max-w-3xl text-2xl font-medium tracking-tight md:text-3xl">이미지 용량 줄이기</h1>
        </section>
        <section className="mx-auto max-w-6xl px-6 pb-24 md:px-8">
          <ImageCompressor />
        </section>
      </main>
      <Footer className="mt-0" />
    </div>
  );
}
