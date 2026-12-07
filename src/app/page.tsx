import type { Metadata } from "next";
import Basis from "@/components/Basis";
import CategoryHub from "@/components/CategoryHub";
import { CategorySelectionProvider } from "@/components/CategorySelection";
import Hero from "@/components/Hero";
import Method from "@/components/Method";
import PartnerBanner from "@/components/PartnerBanner";
import ProductExplorer from "@/components/ProductExplorer";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import UnitPriceCalculator from "@/components/UnitPriceCalculator";
import { AFFILIATE_DISCLOSURE, products, primaryOffer } from "@/data/products";
import { SITE_NAME, SITE_TITLE } from "@/data/site";

export const metadata: Metadata = {
  // 공백 포함 40자 이내 (39자)
  title: { absolute: SITE_TITLE },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `${SITE_NAME} — 성분·함량·가격 비교`,
  itemListElement: products.map((product, index) => {
    const offer = primaryOffer(product);
    return {
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: product.name,
        brand: { "@type": "Brand", name: product.maker },
        offers: {
          "@type": "Offer",
          price: offer.price,
          priceCurrency: "KRW",
          url: product.buyUrl,
        },
      },
    };
  }),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <p className="border-b border-line bg-paper-deep px-5 py-2 text-center text-[10.5px] leading-relaxed text-ink-faint sm:px-8">
        {AFFILIATE_DISCLOSURE}
      </p>

      <SiteHeader />

      <PartnerBanner />

      <CategorySelectionProvider>
        <main>
          <Hero />
          <ProductExplorer />
          <CategoryHub />
          <Method />
          <UnitPriceCalculator />

          <section className="bg-forest-deep">
            <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 lg:py-20">
              <p className="text-[10px] tracking-[0.32em] text-mint/60">
                {SITE_NAME}의 세 가지 순위
              </p>
              <p className="mt-7 font-serif text-[1.6rem] leading-[1.6] text-paper sm:text-[2.1rem]">
                싼 것을 고르는 게 아니라,
                <br />
                같은 것을 <span className="text-mint">더 싸게</span> 사는 일.
              </p>
              <p className="mx-auto mt-7 max-w-md text-[12.5px] leading-[1.9] text-mint/70">
                표기와 총액이 헷갈리게 만들 때, 성분표와 단가로 되돌립니다. 최저가·고함량·진짜가성비, 세 가지 기준으로 다루는 상품군을 계속 넓혀 갑니다.
              </p>
            </div>
          </section>

          <Basis />
        </main>
      </CategorySelectionProvider>

      <SiteFooter />
    </>
  );
}
