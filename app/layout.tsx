import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import "./search-dropdown.css";
import "./detail-pages.css";
import "./form-pages.css";
import "./instant-navigation.css";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RE:PAINT — 믿을 수 있는 피규어 리페인터를 만나보세요",
  description:
    "검증된 리페인터의 전후 포트폴리오를 비교하고, 작업 범위와 진행 과정을 확인하며 안전하게 의뢰하세요.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "RE:PAINT — 소중한 피규어, 믿을 수 있는 리페인터에게",
    description: "내 피규어를 새롭게 만들어줄 리페인터를 만나보세요.",
    images: [{ url: "/og-v2.png", width: 1200, height: 630, alt: "RE:PAINT 작업 레퍼런스 피드" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "RE:PAINT",
    description: "소중한 피규어, 믿을 수 있는 리페인터에게.",
    images: ["/og-v2.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={notoSansKr.variable}>{children}</body>
    </html>
  );
}
