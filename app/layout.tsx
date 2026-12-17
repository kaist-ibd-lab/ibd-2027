import type { Metadata } from "next";
import { Google_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";

const googleSans = Google_Sans({
  variable: "--font-google-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 링크 미리보기 이미지 (app/og/site/route.tsx). 메신저 캐시를 피하려면 v 숫자를 올려요
const OG_IMAGE = { url: "/og/site?v=3", width: 1200, height: 630, alt: "IBD Lab | KAIST GSCT" };

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://ibd-lab-2027.vercel.app"),
  title: "IBD Lab | KAIST GSCT",
  description: "Information Based Design Lab at KAIST GSCT",
  // 탭 아이콘: 밝은 테마는 검정 로고, 다크 모드는 흰 로고 (배경 투명)
  icons: {
    icon: [
      { url: "/icon-light.png", type: "image/png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark.png", type: "image/png", media: "(prefers-color-scheme: dark)" },
    ],
    apple: "/apple-icon.png",
  },
  keywords: ["design", "information", "data visualization", "research", "lab"],
  authors: [{ name: "IBD Lab" }],
  openGraph: {
    title: "IBD Lab | KAIST GSCT",
    description: "Information Based Design Lab at KAIST GSCT",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE] },
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${googleSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        {modal}
      </body>
    </html>
  );
}
