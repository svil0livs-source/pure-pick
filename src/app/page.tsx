import type { Metadata } from "next";
import { BlogHomeBanner } from "@/components/BlogBanner";
import Basis from "@/components/Basis";
import CardsCorner from "@/components/CardsCorner";
import CategoryHub from "@/components/CategoryHub";
import CategoryNavigator from "@/components/CategoryNavigator";
import { CategorySelectionProvider } from "@/components/CategorySelection";
import Hero from "@/components/Hero";
import ItemRequest from "@/components/ItemRequest";
import Method from "@/components/Method";
import PartnerBanner from "@/components/PartnerBanner";
import ProductExplorer from "@/components/ProductExplorer";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import UnitPriceCalculator from "@/components/UnitPriceCalculator";
import { AFFILIATE_DISCLOSURE, categories } from "@/data/products";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_NAME_EN,
  SITE_SUBTITLE,
  SITE_TITLE,
  SITE_URL,
  SLOGAN_MAIN,
} from "@/data/site";

export const metadata: Metadata = {
  // 공백 포함 40자 이내 (39자)
  title: { absolute: SITE_TITLE },
};

/**
 * 구조화된 데이터 — 사이트·비교 품목 목록까지만 표기합니다.
 *
 * 예전에는 상품마다 `Product` + `Offer`(price)를 넣었는데, 이 사이트는 직접 파는
 * 쇼핑몰이 아니라 여러 판매처의 상품을 비교·큐레이션하는 페이지라서 구글
 * 판매자 목록(Merchant listings) 검사에서 image·description·availability·
 * shippingDetails·hasMerchantReturnPolicy 누락 문제가 계속 떴습니다.
 * 배송·반품 정책은 판매처마다 다르고 우리가 만드는 값이 아니라서 채워 넣을 수 없고,
 * 상품 사진도 각 판매처 것이므로 대표 이미지 한 장으로 대신할 수 없습니다.
 * 그래서 가격 Offer 스키마를 걷어내고, 실제 화면에 있는 정보(사이트 소개와
 * 비교 품목 전체)만 `WebSite` + `ItemList`로 남겨 판매자 목록 오류가 생기지 않게 했습니다.
 */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: [SITE_NAME_EN, SITE_SUBTITLE],
      slogan: SLOGAN_MAIN,
      description: SITE_DESCRIPTION,
      inLanguage: "ko-KR",
      publisher: { "@id": `${SITE_URL}/#publisher` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#publisher`,
      name: SITE_NAME,
      url: SITE_URL,
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#compare-list`,
      name: `${SITE_NAME} 비교 품목`,
      description:
        "성분·함량·용량·단위당 가격을 같은 기준으로 비교하는 품목 목록입니다.",
      numberOfItems: categories.length,
      itemListElement: categories.map((category, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: category.title,
        description: `${category.content.label} · ${category.selling.label} 기준 비교`,
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <p className="border-b border-line bg-paper-deep px-5 py-2 text-center text-[10.5px] sm:text-[12.5px] leading-relaxed text-ink-faint sm:px-8">
        {AFFILIATE_DISCLOSURE}
      </p>

      <SiteHeader />

      <PartnerBanner />

      <CategorySelectionProvider>
        <main>
          <Hero />
          <CategoryNavigator />
          {/* 품목 탐색 카드(13~26 · 카드/통신비 타일) 바로 아래 · 상품 비교 바로 위 — 블로그 2장 배너.
              CategoryNavigator(max-w-6xl px-5 sm:px-8)와 ProductExplorer(max-w-6xl px-5 sm:px-8)와 같은 좌우 폭·여백. */}
          <div className="mx-auto max-w-6xl px-5 pt-1.5 pb-1 sm:px-8 sm:pt-1 sm:pb-2">
            <BlogHomeBanner />
          </div>
          <ProductExplorer />
          <CategoryHub />
          <CardsCorner />
          <Method />
          <UnitPriceCalculator />

          <section className="bg-forest-deep">
            <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 lg:py-20">
              <p className="text-[10px] sm:text-[12px] tracking-[0.32em] text-mint/60">
                {SITE_NAME}의 세 가지 순위
              </p>
              <p className="mt-7 font-serif text-[1.6rem] leading-[1.6] text-paper sm:text-[2.1rem]">
                싼 것을 고르는 게 아니라,
                <br />
                같은 것을 <span className="text-mint">더 싸게</span> 사는 일.
              </p>
              <p className="mx-auto mt-7 max-w-md text-[12.5px] sm:text-[14.5px] leading-[1.9] text-mint/70">
                표기와 총액이 헷갈리게 만들 때, 성분표와 단가로 되돌립니다. 최저가·고함량·진짜가성비, 세 가지 기준으로 다루는 상품군을 계속 넓혀 갑니다.
              </p>
            </div>
          </section>

          <Basis />
          <ItemRequest className="pt-0 sm:pt-0" />
        </main>
      </CategorySelectionProvider>

      <SiteFooter />
    </>
  );
}
