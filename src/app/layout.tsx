import type { Metadata, Viewport } from "next";
import "@fontsource/noto-sans-kr/400.css";
import "@fontsource/noto-sans-kr/500.css";
import "@fontsource/noto-sans-kr/700.css";
import "@fontsource/gowun-batang/400.css";
import "@fontsource/gowun-batang/700.css";
import "./globals.css";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import ScrollTopButton from "@/components/ScrollTopButton";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_NAME_EN,
  SITE_SUBTITLE,
  SITE_TITLE,
  SITE_URL,
  SLOGAN_MAIN,
  SLOGAN_SUB,
} from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    SITE_NAME,
    SITE_NAME_EN,
    SITE_SUBTITLE,
    "성분함량 비교",
    "성분 함량 비교",
    "진짜 가성비 추천",
    "진짜가성비",
    "고함량 비교",
    "순위 비교",
    "알로에 수딩젤 추천",
    "무정제수 알로에",
    "알로에 100ml당 가격",
    "비타민C 분말 가격 비교",
    "콜라겐 함량 비교",
    "콜라겐 1일 함량",
    "단위당 최저가",
    "전성분 비교",
    "신용카드 추천",
    "신용카드 피킹률",
    "피킹률 높은 카드",
    "12월 신규 발급 캐시백",
    "무실적 신용카드",
    "통신비 비교",
    "통신비 제휴카드",
    "통신비 할인 카드",
    "알뜰폰 요금제 추천",
    "알뜰폰 프로모션",
    "인터넷 TV 결합",
  ],
  authors: [{ name: `${SITE_NAME} 편집실` }],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — ${SLOGAN_MAIN} | ${SLOGAN_SUB}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: `${SITE_URL}/` },
  verification: {
    google: "iXORxPsI2CyNAySl4x8Ck5fojzv5GHnjM_8MZ3M5pD0",
    other: {
      "naver-site-verification": "b2018d6642ac0a6916e7ec021a1e0147fb664287",
      "google-adsense-account": "ca-pub-2394973074291595",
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
      <head>
        {/* Google AdSense(순수픽 사이트용) — cherryjubilate@gmail.com, pub-2394973074291595 */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2394973074291595"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen bg-paper text-ink">
        {children}
        <ScrollTopButton />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
