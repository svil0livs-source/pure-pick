import { availableCategories, categories, products, sellingUnit } from "@/data/products";
import { RANK_CRITERIA, SLOGAN_AXES, SLOGAN_BODY, SLOGAN_ORIGIN, SLOGAN_SUB } from "@/data/site";
import { HeroWinnerCard } from "./WinnerCard";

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

export default function Hero() {
  const numbers = stats();

  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      {/* 배경의 옅은 민트 번짐 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-mint/70 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 pt-12 pb-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:pt-20 lg:pb-24">
        <div>
          <p className="text-[10.5px] tracking-[0.32em] text-ink-faint">
            성분·함량·가격 비교 플랫폼
          </p>

          <p className="mt-4 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-line-strong bg-paper-card px-3.5 py-1.5 text-[11.5px] font-medium text-forest">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-forest" />
            {SLOGAN_AXES.join(" · ")}
          </p>

          <h1 className="mt-6 font-serif text-[2.4rem] leading-[1.14] tracking-[-0.02em] text-ink sm:text-[3.3rem] lg:text-[3.6rem]">
            무조건 싼 제품은
            <br />
            <span className="relative inline-block text-forest">
              NO!
              <svg
                aria-hidden="true"
                viewBox="0 0 220 12"
                className="absolute -bottom-2 left-0 h-2.5 w-full text-forest/35"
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

          <p className="mt-7 max-w-xl break-keep font-serif text-[1.2rem] leading-[1.6] text-ink sm:text-[1.45rem]">
            {SLOGAN_SUB}
          </p>

          <p className="mt-5 max-w-xl break-keep text-[15px] leading-[1.85] text-ink-soft">
            {SLOGAN_BODY} ‘알로에 99%’, ‘순도 100%’, ‘비타민C 1kg’ 같은 표기는 성분표 앞에서 다시
            읽고, 병에 든 양과 유효성분까지 같은 저울에 올립니다.
          </p>

          <p className="mt-5 max-w-xl break-keep border-l-2 border-forest/45 pl-4 text-[13.5px] leading-[1.8] text-ink-soft">
            <span className="mb-1 block text-[10px] tracking-[0.2em] text-forest">만든 이유</span>
            {SLOGAN_ORIGIN}
          </p>

          {/* 3가지 기준 요약 */}
          <div className="mt-7">
            <p className="text-[10px] tracking-[0.24em] text-ink-faint">순위 기준 3가지</p>
            <ul className="mt-2.5 grid gap-2 sm:grid-cols-3">
              {RANK_CRITERIA.map((criterion) => (
                <li
                  key={criterion.label}
                  className="rounded-xl border border-line-strong bg-paper-card px-3.5 py-2.5"
                >
                  <a href="#compare" className="block hover:text-forest">
                    <span className="font-serif text-[14px] text-ink">{criterion.label}</span>
                    <span className="mt-0.5 block text-[11px] text-ink-faint">
                      {criterion.detail}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#catalog"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[14px] font-medium text-paper transition-colors hover:bg-forest"
            >
              비교 품목 고르기
              <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5" fill="none">
                <path
                  d="M8 3v9M3.5 7.5 8 12l4.5-4.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a
              href="#calculator"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-[14px] text-ink-soft transition-colors hover:border-forest hover:text-forest"
            >
              내 제품 단가 계산하기
            </a>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 divide-x divide-line border-t border-line pt-6">
            <div className="pr-4">
              <dt className="text-[11px] tracking-wide text-ink-faint">비교 상품</dt>
              <dd className="tnum mt-1.5 font-serif text-2xl text-ink">
                {numbers.compared}
                <span className="ml-0.5 font-sans text-[13px] text-ink-soft">종</span>
              </dd>
            </div>
            <div className="px-4">
              <dt className="text-[11px] tracking-wide text-ink-faint">비교 품목</dt>
              <dd className="tnum mt-1.5 font-serif text-2xl text-ink">
                {numbers.items}
                <span className="ml-0.5 font-sans text-[13px] text-ink-soft">개</span>
              </dd>
            </div>
            <div className="pl-4">
              <dt className="text-[11px] tracking-wide text-ink-faint">품목 내 단가 차이</dt>
              <dd className="tnum mt-1.5 font-serif text-2xl text-forest">
                {numbers.ratio.toFixed(1)}
                <span className="ml-0.5 font-sans text-[13px] text-forest/70">배</span>
              </dd>
            </div>
          </dl>
        </div>

        {/* 세 기준 1위 — 품목을 바꾸면 데이터에서 다시 계산된다 */}
        <div className="relative">
          <HeroWinnerCard />
        </div>
      </div>
    </section>
  );
}
