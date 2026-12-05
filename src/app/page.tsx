import type { Metadata } from "next";
import Basis from "@/components/Basis";
import Hero from "@/components/Hero";
import Method from "@/components/Method";
import ProductExplorer from "@/components/ProductExplorer";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import UnitPriceCalculator from "@/components/UnitPriceCalculator";
import { AFFILIATE_DISCLOSURE, products, primaryOffer } from "@/data/products";

export const metadata: Metadata = {
  title: "순수픽 — 표기 말고 전성분, 총액 말고 단위당 최저가",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "순수픽 — 성분·단위당 최저가 비교",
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

      <main>
        <Hero />
        <Method />
        <ProductExplorer />
        <UnitPriceCalculator />

        <section className="bg-forest-deep">
          <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 lg:py-20">
            <p className="text-[10px] tracking-[0.32em] text-mint/60">순수픽의 기준</p>
            <p className="mt-7 font-serif text-[1.6rem] leading-[1.6] text-paper sm:text-[2.1rem]">
              싼 것을 고르는 게 아니라,
              <br />
              같은 것을 <span className="text-mint">더 싸게</span> 사는 일.
            </p>
            <p className="mx-auto mt-7 max-w-md text-[12.5px] leading-[1.9] text-mint/70">
              표기와 총액이 헷갈리게 만들 때, 성분표와 단가로 되돌립니다. 매달 두 품목씩, 같은 방식으로.
            </p>
          </div>
        </section>

        <Basis />
      </main>

      <SiteFooter />
    </>
  );
}
