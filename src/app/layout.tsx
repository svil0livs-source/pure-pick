import type { Metadata, Viewport } from "next";
import "@fontsource/noto-sans-kr/400.css";
import "@fontsource/noto-sans-kr/500.css";
import "@fontsource/noto-sans-kr/700.css";
import "@fontsource/gowun-batang/400.css";
import "@fontsource/gowun-batang/700.css";
import "./globals.css";

const siteUrl = "https://pure-pick-seven.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "순수픽 PurePick — 표기 말고 전성분, 총액 말고 단위당 최저가",
    template: "%s · 순수픽",
  },
  description:
    "순수픽 — 전성분·단위당 최저가 비교. 물 들지 않은 알로에 젤과 비타민C 분말을 100ml·10g당 가격으로 다시 봅니다.",
  keywords: [
    "알로에 수딩젤 추천",
    "무정제수 알로에",
    "알로에 100ml당 가격",
    "비타민C 분말 가격 비교",
    "단위당 최저가",
    "전성분 비교",
    "순수픽",
  ],
  authors: [{ name: "순수픽 편집실" }],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: siteUrl,
    siteName: "순수픽 PurePick",
    title: "순수픽 — 표기 말고 전성분, 총액 말고 단위당 최저가",
    description:
      "‘순도 100%’는 물 99.5%일 수 있습니다. 전성분과 단위당 가격으로 다시 비교한 알로에 수딩젤·비타민C 분말 리서치.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "순수픽 — 표기 말고 전성분, 총액 말고 단위당 최저가",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "순수픽 — 표기 말고 전성분, 총액 말고 단위당 최저가",
    description:
      "‘순도 100%’는 물 99.5%일 수 있습니다. 전성분과 단위당 가격으로 다시 비교한 리서치.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  verification: {
    google: "iXORxPsI2CyNAySl4x8Ck5fojzv5GHnjM_8MZ3M5pD0",
    other: {
      "naver-site-verification": "b2018d6642ac0a6916e7ec021a1e0147fb664287",
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf9f4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-paper text-ink">{children}</body>
    </html>
  );
}
