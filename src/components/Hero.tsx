import { availableCategories, categories, products, sellingUnit } from "@/data/products";
import {
  SLOGAN_AXES,
  SLOGAN_STORY,
  SLOGAN_STORY_CLOSING,
  SLOGAN_STORY_TITLE,
  SLOGAN_SUB,
} from "@/data/site";

/** 품목 안에서 가장 비싼 단가와 가장 싼 단가의 차이 */
function stats() {
  const compared = products.filter((product) => product.tone !== "caution").length;
  const ratios = categories.map((category) => {
    const prices = products
      .filter((product) => product.category === category.id && product.tone !== "caution")
      .map((product) => sellingUnit(product, category));
    return prices.length > 1 ? Math.max(...prices) / Math.min(...prices) : 0;
  });
  return {
    compared,
    items: availableCategories().length,
    ratio: Math.max(...ratios),
  };
}

/**
 * 첫 화면 상단 — 브랜드 한 줄 + 슬로건 + 접힌 스토리.
 * 스토리는 기본으로 접어 두고, 품목 탭·1위 카드·순위표가 첫 화면에 바로 보이게 한다.
 */
export default function Hero() {
  const numbers = stats();

  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      {/* 배경의 옅은 민트 번짐 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 right-[-12%] h-[420px] w-[420px] rounded-full bg-mint/60 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 pt-6 pb-6 sm:px-8 sm:pt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="text-[10px] tracking-[0.3em] text-ink-faint">성분·함량·가격 비교 플랫폼</p>
          <p className="tnum text-[10.5px] text-ink-faint">
            상품 {numbers.compared}종 · 품목 {numbers.items}개 · 품목 내 단가 차이 최대{" "}
            {numbers.ratio.toFixed(1)}배
          </p>
        </div>

        <h1 className="mt-2.5 font-serif text-[2rem] leading-[1.14] tracking-[-0.02em] text-ink sm:text-[2.6rem]">
          무조건 싼 제품은{" "}
          <span className="relative inline-block text-forest">
            NO!
            <svg
              aria-hidden="true"
              viewBox="0 0 220 12"
              className="absolute -bottom-1.5 left-0 h-2 w-full text-forest/35"
              preserveAspectRatio="none"
            >
              <path
                d="M2 8c48-6 108-7 216-3"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        <p className="mt-2.5 max-w-xl break-keep text-[13px] leading-[1.7] text-ink-soft sm:text-[14.5px]">
          {SLOGAN_SUB}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-paper-card px-3 py-1 text-[11px] font-medium text-forest">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-forest" />
            {SLOGAN_AXES.join(" · ")}
          </span>

          <details className="group w-full">
            <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-full border border-line-strong bg-paper-card px-3.5 py-1.5 text-[11.5px] text-ink-soft transition-colors hover:border-forest hover:text-forest [&::-webkit-details-marker]:hidden">
              만든 이유 스토리 보기
              <span aria-hidden="true" className="transition-transform group-open:rotate-180">
                ▾
              </span>
            </summary>

            <div className="mt-3 max-w-2xl rounded-2xl border border-line-strong bg-paper-card/90 px-4 py-4 sm:px-6 sm:py-5">
              <p className="text-[9.5px] tracking-[0.24em] text-forest">만든 이유</p>
              <p className="mt-2 break-keep font-serif text-[17px] leading-[1.45] tracking-[-0.01em] text-ink sm:text-[19px]">
                {SLOGAN_STORY_TITLE}
              </p>

              <div className="mt-3 space-y-2.5 break-keep text-[12.5px] leading-[1.8] text-ink-soft sm:text-[13.5px]">
                {SLOGAN_STORY.map((paragraph) => (
                  <p key={paragraph} className="whitespace-pre-line">
                    {paragraph}
                  </p>
                ))}
              </div>

              <p className="mt-4 break-keep border-t border-line pt-3 font-serif text-[13.5px] leading-[1.6] text-ink sm:text-[14.5px]">
                {SLOGAN_STORY_CLOSING[0]}
                <br />
                <span className="text-forest">{SLOGAN_STORY_CLOSING[1]}</span>
              </p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
