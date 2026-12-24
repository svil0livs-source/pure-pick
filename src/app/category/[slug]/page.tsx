import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CategoryPriceGuide from "@/components/CategoryPriceGuide";
import { CategorySelectionProvider } from "@/components/CategorySelection";
import ItemRequest from "@/components/ItemRequest";
import PartnerBanner from "@/components/PartnerBanner";
import ProductExplorer from "@/components/ProductExplorer";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { categoryPath } from "@/data/categoryPaths";
import { CATEGORY_SEO, categoryAnswer, relatedCategories } from "@/data/categorySeo";
import { priceCheckedRange } from "@/data/priceDates";
import {
  AFFILIATE_DISCLOSURE,
  categories,
  primaryOffer,
  products,
  type Category,
  type CategoryId,
} from "@/data/products";
import { SITE_NAME, SITE_URL } from "@/data/site";

/** 21개 품목 개별 페이지를 모두 정적으로 생성한다 */
export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.id }));
}

function findCategory(slug: string): Category | undefined {
  return categories.find((category) => category.id === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = findCategory(slug);
  if (!category) return {};
  const seo = CATEGORY_SEO[category.id];
  const path = categoryPath(category.id);
  const fullTitle = `${seo.title} · ${SITE_NAME}`;
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      url: `${SITE_URL}${path}`,
      siteName: SITE_NAME,
      title: fullTitle,
      description: seo.description,
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: `${seo.title} — ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: seo.description,
      images: ["/og.png"],
    },
  };
}

function categoryStructuredData(category: Category, answer: string) {
  const seo = CATEGORY_SEO[category.id];
  const pageUrl = `${SITE_URL}${categoryPath(category.id)}`;
  const categoryProducts = products.filter((product) => product.category === category.id);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "홈",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: category.title,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#item-list`,
        name: `${category.title} 비교 상품`,
        description: `${category.content.label}과 ${category.selling.label} 기준으로 비교한 ${category.title} 상품 목록입니다.`,
        numberOfItems: categoryProducts.length,
        itemListElement: categoryProducts.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: product.name,
          description: `${product.maker} · ${primaryOffer(product).label}`,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: seo.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: answer,
            },
          },
        ],
      },
    ],
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = findCategory(slug);
  if (!category) notFound();

  const seo = CATEGORY_SEO[category.id];
  const answer = categoryAnswer(category);
  const related = relatedCategories(category);
  const categoryProducts = products.filter((product) => product.category === category.id);
  const range = priceCheckedRange(category.id);
  const structuredData = categoryStructuredData(category, answer);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <p className="border-b border-line bg-paper-deep px-5 py-2 text-center text-[10.5px] sm:text-[12.5px] leading-relaxed text-ink-faint sm:px-8">
        {AFFILIATE_DISCLOSURE}
      </p>

      <SiteHeader homePrefix="/" />

      <PartnerBanner />

      <CategorySelectionProvider initialCategory={category.id}>
        <main>
          <section className="mx-auto max-w-6xl px-5 pt-5 pb-1 sm:px-8 sm:pt-7">
            <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-[13px] text-ink-faint">
              <Link href="/" className="hover:text-forest">
                홈
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/#catalog" className="hover:text-forest">
                비교 품목
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink-soft">{category.shortTitle}</span>
            </nav>

            <p className="eyebrow mt-4">
              {category.index} · {category.kicker}
            </p>
            <h1 className="mt-2 font-serif text-[1.65rem] leading-[1.2] tracking-[-0.01em] text-ink sm:text-[2.3rem]">
              {seo.h1}
            </h1>
            <p className="mt-3 max-w-2xl break-keep text-[13px] leading-[1.8] text-ink-soft sm:text-[15px]">
              {seo.lead}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-1.5 text-[10.5px] sm:text-[12.5px] text-ink-soft">
              <span className="rounded-full border border-line bg-paper-card px-2.5 py-1">
                비교 상품 {categoryProducts.length}종
              </span>
              <span className="rounded-full border border-line bg-paper-card px-2.5 py-1">
                {category.selling.label} 기준
              </span>
              {range && (
                <span className="tnum rounded-full border border-line bg-paper-card px-2.5 py-1">
                  가격 확인일 {range}
                </span>
              )}
            </div>
          </section>

          <ProductExplorer categoryId={category.id} />

          <section
            className="mx-auto max-w-6xl px-5 pb-10 sm:px-8"
            aria-labelledby="category-faq-title"
          >
            <div className="rounded-2xl border border-line bg-paper-card px-4 py-5 sm:px-6 sm:py-6">
              <p className="eyebrow">핵심 질문 · 비교 요약</p>
              <h2
                id="category-faq-title"
                className="mt-3 font-serif text-[1.25rem] leading-snug text-ink sm:text-[1.55rem]"
              >
                {seo.question}
              </h2>
              <p className="mt-3 text-[12.5px] leading-[1.85] text-ink-soft sm:text-[14.5px]">
                {answer}
              </p>
              <p className="mt-3 text-[11px] sm:text-[13px] leading-relaxed text-ink-faint">
                위 요약은 이 페이지의 기본 필터에서 주의 상품을 제외하고 계산한 1위입니다. 순위 기준과 필터를 바꾸면
                비교 목록의 1위도 함께 바뀝니다.
              </p>
            </div>
          </section>

          {related.length > 0 && (
            <section
              className="mx-auto max-w-6xl px-5 pb-12 sm:px-8"
              aria-labelledby="related-categories-title"
            >
              <div className="border-t border-line pt-8">
                <p className="eyebrow">함께 보는 품목</p>
                <h2
                  id="related-categories-title"
                  className="mt-3 font-serif text-[1.4rem] leading-tight text-ink sm:text-[1.75rem]"
                >
                  관련 품목 비교
                </h2>
                <div className="mt-4 grid gap-2 sm:grid-cols-3">
                  {related.map((item) => {
                    const itemSeo = CATEGORY_SEO[item.id];
                    return (
                      <Link
                        key={item.id}
                        href={categoryPath(item.id as CategoryId)}
                        className="group rounded-2xl border border-line bg-paper-card px-4 py-4 transition-colors hover:border-forest"
                      >
                        <span className="tnum font-serif text-[10px] sm:text-[12px] tracking-[0.18em] text-ink-faint">
                          {item.index}
                        </span>
                        <span className="mt-1 block font-serif text-[15px] sm:text-[17px] leading-snug text-ink group-hover:text-forest">
                          {item.title}
                        </span>
                        <span className="mt-1.5 block text-[11px] sm:text-[13px] leading-relaxed text-ink-faint">
                          {itemSeo.lead}
                        </span>
                        <span className="mt-2 block text-[11px] sm:text-[13px] font-medium text-forest">
                          {item.shortTitle} 비교 보기 →
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          <CategoryPriceGuide category={category} />

          <section className="border-t border-line bg-forest-deep">
            <div className="mx-auto max-w-4xl px-5 py-12 text-center sm:px-8 lg:py-16">
              <p className="text-[10px] sm:text-[12px] tracking-[0.32em] text-mint/60">
                {SITE_NAME}의 세 가지 순위
              </p>
              <p className="mt-5 font-serif text-[1.3rem] leading-[1.6] text-paper sm:text-[1.7rem]">
                싼 것을 고르는 게 아니라,
                <br />
                같은 것을 <span className="text-mint">더 싸게</span> 사는 일.
              </p>
              <Link
                href="/#catalog"
                className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-paper px-5 py-2.5 text-[12.5px] sm:text-[14.5px] font-medium text-forest-deep transition-transform hover:translate-y-[-1px]"
              >
                전체 {categories.length}개 품목 비교하기 →
              </Link>
            </div>
          </section>

          <ItemRequest />
        </main>
      </CategorySelectionProvider>

      <SiteFooter homePrefix="/" />
    </>
  );
}
