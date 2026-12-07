import { products, primaryOffer, rankModes, unitPrice, formatWon } from "@/data/products";
import { SLOGAN_AXES, SLOGAN_BODY, SLOGAN_SUB } from "@/data/site";

function categoryStats() {
  const ratios: number[] = [];
  const counts: number[] = [];
  for (const category of ["aloe", "vitamin-c"] as const) {
    const basis = category === "aloe" ? 100 : 10;
    const prices = products
      .filter((product) => product.category === category && product.tone !== "caution")
      .map((product) => {
        const offer = primaryOffer(product);
        return unitPrice(offer.price, offer.size, basis);
      });
    if (prices.length > 1) {
      ratios.push(Math.max(...prices) / Math.min(...prices));
      counts.push(prices.length);
    }
  }
  return {
    ratio: Math.max(...ratios),
    compared: counts.reduce((sum, count) => sum + count, 0),
    waterFree: products.filter((product) => product.ingredients.waterFree).length,
  };
}

export default function Hero() {
  const stats = categoryStats();
  const pick = products.find((product) => product.id === "aromatica-aloe")!;
  const pickOffer = pick.offers[0];

  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      {/* 배경의 옅은 민트 번짐 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-mint/70 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 pt-12 pb-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:pt-20 lg:pb-24">
        <div>
          <p className="text-[10.5px] tracking-[0.32em] text-ink-faint">생활용품 가격 리서치 · 2026 겨울호</p>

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

          <p className="mt-7 max-w-xl font-serif text-[1.2rem] leading-[1.6] text-ink sm:text-[1.45rem]">
            {SLOGAN_SUB}
          </p>

          <p className="mt-5 max-w-xl text-[15px] leading-[1.85] text-ink-soft">
            {SLOGAN_BODY} ‘알로에 99%’, ‘순도 100%’ 같은 숫자는 성분표 앞에서 다시 읽고, 같은 양을
            100ml·10g당 단가로 환산해 광고 문구 대신 전성분 1번부터 봤습니다.
          </p>

          <div className="mt-7">
            <p className="text-[10px] tracking-[0.24em] text-ink-faint">순위 기준 3가지</p>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {rankModes.map((mode) => (
                <li key={mode.id}>
                  <a
                    href="#compare"
                    className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-paper-card px-3.5 py-1.5 text-[12.5px] text-ink-soft transition-colors hover:border-forest hover:text-forest"
                  >
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-forest" />
                    {mode.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#compare"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[14px] font-medium text-paper transition-colors hover:bg-forest"
            >
              비교 목록 보기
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
                {stats.compared}
                <span className="ml-0.5 font-sans text-[13px] text-ink-soft">종</span>
              </dd>
            </div>
            <div className="px-4">
              <dt className="text-[11px] tracking-wide text-ink-faint">정제수 0%</dt>
              <dd className="tnum mt-1.5 font-serif text-2xl text-ink">
                {stats.waterFree}
                <span className="ml-0.5 font-sans text-[13px] text-ink-soft">종</span>
              </dd>
            </div>
            <div className="pl-4">
              <dt className="text-[11px] tracking-wide text-ink-faint">단가 차이</dt>
              <dd className="tnum mt-1.5 font-serif text-2xl text-forest">
                {stats.ratio.toFixed(1)}
                <span className="ml-0.5 font-sans text-[13px] text-forest/70">배</span>
              </dd>
            </div>
          </dl>
        </div>

        {/* 이번 호의 픽 — 어두운 카드 하나로 시선을 잡는다 */}
        <div className="relative">
          <div className="grain relative overflow-hidden rounded-[26px] bg-forest-deep px-7 py-8 text-paper shadow-[0_40px_70px_-50px_rgba(9,63,46,0.9)] sm:px-9 sm:py-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-mint/15 blur-2xl"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 200 200"
              fill="none"
              className="pointer-events-none absolute -bottom-20 -right-16 h-64 w-64 text-paper/[0.08]"
            >
              <circle cx="100" cy="100" r="98" stroke="currentColor" />
              <circle cx="100" cy="100" r="72" stroke="currentColor" />
              <circle cx="100" cy="100" r="46" stroke="currentColor" />
            </svg>

            <div className="relative">
              <div className="flex items-center justify-between text-[10px] tracking-[0.3em] text-mint/70">
                <span>EDITOR&apos;S PICK</span>
                <span className="tnum">NO.01</span>
              </div>

              <p className="mt-9 text-[13px] text-mint/80">{pick.maker}</p>
              <h2 className="mt-1 font-serif text-[26px] leading-snug text-paper">{pick.name}</h2>

              <div className="mt-8 flex items-end gap-2">
                <span className="tnum font-serif text-[52px] leading-none tracking-[-0.02em]">
                  {formatWon(unitPrice(pickOffer.price, pickOffer.size, 100))}
                </span>
                <span className="pb-1.5 text-[13px] text-mint/75">원 / 100ml</span>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {pick.claims.map((claim) => (
                  <span
                    key={claim}
                    className="rounded-full border border-paper/20 px-2.5 py-1 text-[11px] text-paper/85"
                  >
                    {claim}
                  </span>
                ))}
              </div>

              <p className="mt-6 border-t border-paper/12 pt-4 text-[12px] leading-relaxed text-mint/70">
                {pickOffer.label} {formatWon(pickOffer.price)}원 · 본품 500ml 10,700원
                <br />
                2026년 12월 확인 가격
              </p>

              <a
                href={pick.buyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-paper px-5 py-2.5 text-[13px] font-medium text-forest-deep transition-transform hover:translate-y-[-1px]"
              >
                쿠팡에서 보기
                <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3 w-3" fill="none">
                  <path
                    d="M5 11 11 5M6 5h5v5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
