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

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://ibd-lab-2027.vercel.app"),
  title: "IBD Lab, KAIST",
  description: "Information Based Design Lab at KAIST GSCT",
  keywords: ["design", "information", "data visualization", "research", "lab"],
  authors: [{ name: "IBD Lab" }],
  openGraph: {
    title: "IBD Lab, KAIST",
    description: "Information Based Design Lab at KAIST GSCT",
    type: "website",
  },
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
