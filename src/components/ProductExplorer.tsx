"use client";

import {
  AFFILIATE_DISCLOSURE,
  activePriceFormula,
  activePriceLabel,
  activeShort,
  buyButtonLabel,
  buyCaption,
  categories,
  evaluate,
  formatAmount,
  formatWon,
  isPartnerLink,
  offerUnit,
  offerUnitLabel,
  primaryOffer,
  products,
  rankModes,
  rankProducts,
  sellingPriceFormula,
  sellingPriceLabel,
  type Category,
  type Product,
  type RankModeId,
  type ScoredProduct,
} from "@/data/products";
import { useSelection } from "./CategorySelection";
import { WinnerSummary } from "./WinnerCard";

const TOP_LABEL: Record<RankModeId, string> = {
  price: "최저가 1위",
  content: "고함량 1위",
  value: "진짜가성비 1위",
};

/** 정렬 설명 — 품목마다 필터·기준의 의미가 달라 카테고리 데이터에서 가져온다 */
function bottomNote(category: Category, filter: string, mode: RankModeId) {
  if (mode === "content") {
    const base =
      category.contentSortNote ??
      `${category.content.label}이(가) 높은 순입니다. 같으면 무첨가(무향료·무에탄올)가 많은 순이고, 그것까지 같을 때만 판매 단가를 봅니다.`;
    return `${base} 필터에 걸린 제품만 대상으로 줄을 세웠습니다.`;
  }
  if (mode === "value") {
    const base = `${activePriceLabel(category)}가 낮은 순입니다.`;
    return category.valueNote ? `${base} ${category.valueNote}` : base;
  }
  return category.filterNotes[filter] ?? category.filterNotes.all;
}

function RankBadge({ rank, topLabel }: { rank: number | null; topLabel: string }) {
  if (rank === null) {
    return <span className="text-[11px] tracking-widest text-clay">참고</span>;
  }
  return (
    <>
      <span className="tnum block font-serif text-[21px] leading-none text-ink-faint">
        {String(rank).padStart(2, "0")}
      </span>
      {rank === 1 && (
        <span className="mt-2 block whitespace-nowrap rounded-full bg-forest/10 px-2 py-[3px] text-[9px] font-medium tracking-[0.12em] text-forest">
          {topLabel}
        </span>
      )}
    </>
  );
}

/** 판매 단가 · 유효성분 기준 단가를 이름과 계산식까지 같이 보여 준다 */
function MetricTable({
  category,
  product,
  entry,
}: {
  category: Category;
  product: Product;
  entry: ScoredProduct;
}) {
  // 함량(%)만 다른 제품(비타민C 100%)에서만 ‘판매 단가와 같다’고 적는다.
  // 콜라겐처럼 판매 중량을 콜라겐 양으로 대신한 제품은 나눗셈식을 그대로 보여 준다.
  const sameValue =
    entry.unit === entry.activeUnit && entry.activeUnit > 0 && product.active.contentUnit === "%";

  return (
    <dl className="mt-4 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
      <div className="bg-paper-deep/50 px-4 py-3">
        <dt className="text-[10.5px] leading-tight text-ink-faint">{sellingPriceLabel(category)}</dt>
        <dd className="tnum mt-1.5 font-serif text-[19px] leading-none text-ink">
          {formatWon(entry.unit)}
          <span className="ml-0.5 font-sans text-[11px] text-ink-soft">원</span>
        </dd>
        <p className="mt-1.5 text-[9.5px] leading-tight text-ink-faint">
          {sellingPriceFormula(category)} · {primaryOffer(product).label}
        </p>
      </div>
      <div className="bg-paper-card px-4 py-3">
        <dt className="text-[10.5px] leading-tight text-forest">{activePriceLabel(category)}</dt>
        {entry.activeUnit > 0 ? (
          <>
            <dd className="tnum mt-1.5 font-serif text-[19px] leading-none text-forest">
              {formatWon(entry.activeUnit)}
              <span className="ml-0.5 font-sans text-[11px] text-forest/70">원</span>
            </dd>
            <p className="mt-1.5 text-[9.5px] leading-tight text-ink-faint">
              {sameValue
                ? `${category.content.short} ${formatAmount(product.active.contentValue)}${product.active.contentUnit} — 판매 단가와 같습니다`
                : activePriceFormula(category, product)}
            </p>
          </>
        ) : (
          <>
            <dd className="mt-1.5 font-serif text-[14px] leading-snug text-clay">
              {product.active.priceNote ?? "산출 불가"}
            </dd>
            <p className="mt-1.5 text-[9.5px] leading-tight text-ink-faint">
              {product.active.activeTotal > 0
                ? "이 배합으로 나눈 단가는 의미가 없어 숫자를 표시하지 않았습니다"
                : "순수 유효성분량을 확인할 수 없어 나누지 않았습니다"}
            </p>
          </>
        )}
      </div>
    </dl>
  );
}

function ProductRow({
  product,
  rank,
  category,
  mode,
}: {
  product: Product;
  rank: number | null;
  category: Category;
  mode: RankModeId;
}) {
  const isCaution = product.tone === "caution";
  const top = rank === 1;
  const scored = evaluate(product, category);
  const hasActiveValue = scored.activeUnit > 0;

  const bigNumber =
    mode === "content"
      ? product.active.contentValue > 0
        ? formatAmount(product.active.contentValue)
        : "—"
      : mode === "value"
        ? hasActiveValue
          ? formatWon(scored.activeUnit)
          : "—"
        : formatWon(scored.unit);
  const bigSuffix =
    mode === "content"
      ? product.active.contentValue > 0
        ? product.active.contentUnit
        : ""
      : mode === "value" && !hasActiveValue
        ? ""
        : "원";
  const bigLabel =
    mode === "content"
      ? category.content.label
      : mode === "value"
        ? `유효성분 기준 단가 · ${activeShort(category)} ${category.activeBasis.label}`
        : sellingPriceLabel(category);

  return (
    <article
      className={[
        "group relative rounded-2xl border px-5 py-5 transition-all duration-200 sm:px-7 sm:py-6",
        isCaution
          ? "border-amber-line bg-amber-soft/50"
          : top
            ? "border-forest/30 bg-mint/45"
            : "card hover:-translate-y-0.5 hover:border-line-strong hover:shadow-[0_24px_45px_-38px_rgba(23,33,28,0.55)]",
      ].join(" ")}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:gap-6">
        {/* 순위 */}
        <div className="hidden w-12 shrink-0 pt-1 sm:block">
          <RankBadge rank={rank} topLabel={TOP_LABEL[mode]} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-2.5 flex items-center gap-2.5 sm:hidden">
            <RankBadge rank={rank} topLabel={TOP_LABEL[mode]} />
          </div>

          <p className="text-[11px] tracking-wide text-ink-faint">{product.maker}</p>
          <h4 className="mt-0.5 font-serif text-[19px] leading-snug text-ink sm:text-[20px]">
            {product.name}
          </h4>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {product.claims.map((claim) => {
              const negative = claim.includes("포함") || claim.includes("1번");
              return (
                <span
                  key={claim}
                  className={[
                    "rounded-full border px-2.5 py-[3px] text-[11px]",
                    negative
                      ? "border-amber-line bg-paper/70 text-clay"
                      : "border-mint-deep bg-paper/70 text-forest",
                  ].join(" ")}
                >
                  {claim}
                </span>
              );
            })}
          </div>

          <p className="mt-3 text-[13px] leading-[1.7] text-ink-soft">{product.note}</p>

          {product.active.blendNote && (
            <p className="mt-3 rounded-xl border border-amber-line bg-paper-card/80 px-3.5 py-2.5 text-[11.5px] leading-[1.7] text-ink-soft">
              <span className="mr-1 font-medium text-clay">표기와 배합</span>
              {product.active.blendNote}
            </p>
          )}

          {product.caution && (
            <div className="mt-3 rounded-xl border border-amber-line bg-amber-soft/70 px-3.5 py-3">
              <p className="text-[10px] font-medium tracking-[0.14em] text-clay">
                {product.cautionLabel ?? "주의"}
              </p>
              <p className="mt-1 text-[12px] leading-[1.75] text-ink-soft">{product.caution}</p>
            </div>
          )}

          <div className="mt-4 border-t border-line pt-2">
            <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 pb-1 sm:grid-cols-[1fr_auto_140px]">
              <span className="text-[9.5px] tracking-wide text-ink-faint">구성</span>
              <span className="text-right text-[9.5px] tracking-wide text-ink-faint">판매가</span>
              <span className="tnum col-span-2 text-right text-[9.5px] tracking-wide text-ink-faint sm:col-span-1">
                {offerUnitLabel(category)}
              </span>
            </div>
            <ul>
              {product.offers.map((offer) => (
                <li
                  key={offer.label}
                  className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 border-b border-line py-2 last:border-b-0 sm:grid-cols-[1fr_auto_140px]"
                >
                  <span className="text-[12.5px] text-ink-soft">{offer.label}</span>
                  <span className="tnum text-right text-[12.5px] text-ink">
                    {formatWon(offer.price)}원
                  </span>
                  <span className="tnum col-span-2 text-right text-[11px] text-ink-faint sm:col-span-1">
                    {offerUnit(offer, product, category) > 0
                      ? `${formatWon(offerUnit(offer, product, category))}원`
                      : "—"}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <MetricTable category={category} product={product} entry={scored} />
        </div>

        {/* 순위 기준 값 + 구매 */}
        <div className="flex shrink-0 items-end justify-between gap-4 border-t border-line pt-4 sm:w-[188px] sm:flex-col sm:items-end sm:justify-between sm:border-t-0 sm:border-l sm:border-line sm:pl-6 sm:pt-0">
          <div className="min-w-0 sm:w-full sm:text-right">
            <div
              className={[
                "tnum whitespace-nowrap font-serif text-[27px] leading-none",
                isCaution ? "text-clay" : "text-forest",
              ].join(" ")}
            >
              {bigNumber}
              <span className="ml-1 font-sans text-[12px] text-forest/70">{bigSuffix}</span>
            </div>
            <p className="mt-2 text-[10px] leading-tight tracking-wide text-ink-faint">{bigLabel}</p>
            {product.active.claimNote && (
              <p className="mt-1 text-[9.5px] leading-tight text-clay">{product.active.claimNote}</p>
            )}
          </div>

          <div className="text-right sm:mt-4">
            <a
              href={product.buyUrl}
              target="_blank"
              rel={isPartnerLink(product) ? "noopener noreferrer sponsored" : "noopener noreferrer"}
              className="buy"
              aria-label={`${product.name} ${buyButtonLabel(product)}`}
            >
              {buyButtonLabel(product)}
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
            <p className="mt-2 text-[9.5px] leading-tight text-ink-faint">{buyCaption(product)}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProductExplorer() {
  const { active, select, mode, setMode, filters, setFilter } = useSelection();

  const category = categories.find((item) => item.id === active)!;
  const filter = filters[active] ?? "all";

  const { ranked, cautions, hidden } = rankProducts(category, filter, mode);
  const count = ranked.length + cautions.length;

  return (
    <section id="compare" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-end">
        <div>
          <p className="eyebrow">전체 상품 비교</p>
          <h2 className="mt-5 font-serif text-[2rem] leading-tight tracking-[-0.01em] text-ink sm:text-[2.6rem]">
            카테고리별 비교
          </h2>
        </div>
        <p className="max-w-lg text-[14px] leading-[1.85] text-ink-soft lg:justify-self-end">
          순위 기준을 먼저 고르세요. 같은 제품이라도 최저가·고함량·진짜가성비에서 순서가 달라집니다.
          필터를 바꾸면 비교 대상과 위쪽 1위 요약도 함께 바뀝니다.
        </p>
      </div>

      {/* 카테고리 탭 */}
      <div
        role="tablist"
        aria-label="품목 선택"
        className="mt-10 flex flex-col gap-2 rounded-2xl border border-line bg-paper-card p-2 sm:inline-flex sm:flex-row"
      >
        {categories.map((item) => {
          const selected = item.id === active;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => select(item.id)}
              className={[
                "flex items-center gap-3 rounded-xl px-4 py-3 text-left transition-colors sm:w-[254px] sm:px-5",
                selected
                  ? "bg-ink text-paper"
                  : "text-ink-soft hover:bg-mint/50 hover:text-forest",
              ].join(" ")}
            >
              <span
                className={[
                  "tnum font-serif text-[12px] tracking-[0.18em]",
                  selected ? "text-mint/80" : "text-ink-faint",
                ].join(" ")}
              >
                {item.index}
              </span>
              <span>
                <span className="block text-[10px] tracking-[0.18em] uppercase opacity-70">
                  {item.kicker}
                </span>
                <span className="mt-0.5 block font-serif text-[15px]">{item.title}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* 카테고리 소개 */}
      <div className="mt-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div>
          <p className="text-[11px] tracking-[0.22em] text-forest">
            {category.kicker.toUpperCase()} · {category.selling.label} 기준
          </p>
          <h3 className="mt-3 font-serif text-[24px] leading-snug text-ink sm:text-[28px]">
            {category.title}
          </h3>
          <p className="mt-3 max-w-xl text-[14px] leading-[1.85] text-ink-soft">{category.intro}</p>
        </div>

        <div
          className={[
            "relative overflow-hidden rounded-2xl border px-5 py-5 sm:px-6",
            category.banner.tone === "warn"
              ? "border-amber-line bg-amber-soft/80"
              : "border-mint-deep bg-mint/60",
          ].join(" ")}
        >
          <div
            aria-hidden="true"
            className={[
              "absolute inset-y-0 left-0 w-1",
              category.banner.tone === "warn" ? "bg-clay/70" : "bg-forest/50",
            ].join(" ")}
          />
          <p
            className={[
              "text-[11px] font-medium tracking-[0.16em]",
              category.banner.tone === "warn" ? "text-clay" : "text-forest",
            ].join(" ")}
          >
            {category.banner.tone === "warn" ? "확인 포인트" : "읽기 전에"}
          </p>
          <p className="mt-2 font-serif text-[17px] leading-snug text-ink">{category.banner.title}</p>
          <p className="mt-2 text-[12.5px] leading-[1.75] text-ink-soft">{category.banner.body}</p>
        </div>
      </div>

      {/* 순위 기준 */}
      <div className="mt-10 border-t border-line pt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="text-[11px] font-medium tracking-[0.22em] text-forest">순위 기준</p>
          <p className="text-[11px] text-ink-faint">{category.content.label} 데이터로 계산</p>
        </div>

        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {rankModes.map((item) => {
            const selected = item.id === mode;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setMode(item.id)}
                className={[
                  "rounded-xl border px-4 py-3 text-left transition-colors",
                  selected
                    ? "border-forest bg-forest text-paper"
                    : "border-line-strong bg-paper-card text-ink-soft hover:border-forest hover:text-forest",
                ].join(" ")}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="font-serif text-[15px]">{item.label}</span>
                  {selected && (
                    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5" fill="none">
                      <path
                        d="m3.5 8.5 3 3 6-7"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>
                <span
                  className={[
                    "mt-0.5 block text-[11px]",
                    selected ? "text-mint/80" : "text-ink-faint",
                  ].join(" ")}
                >
                  {item.summary}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 grid gap-1.5 text-[11px] leading-relaxed text-ink-faint sm:grid-cols-2">
          <p>
            <span className="text-ink-soft">{sellingPriceLabel(category)}</span>
            <br />
            {sellingPriceFormula(category)} — 병에 든 양 전체 기준
          </p>
          <p>
            <span className="text-ink-soft">{activePriceLabel(category)}</span>
            <br />
            판매가 ÷ 순수 유효성분 총량 × {category.activeBasis.basis}
            {category.activeBasis.measure} — 그 성분만 같은 양으로 샀을 때
          </p>
        </div>

        <p className="mt-3 text-[11.5px] leading-relaxed text-ink-faint">{category.content.note}</p>
      </div>

      {/* 필터 + 고지 */}
      <div className="mt-6 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[11px] tracking-wider text-ink-faint">필터</span>
          {category.filters.map((item) => {
            const selected = item.id === filter;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(active, item.id)}
                className={[
                  "rounded-full border px-3.5 py-1.5 text-[12px] transition-colors",
                  selected
                    ? "border-forest bg-forest text-paper"
                    : "border-line-strong bg-paper-card text-ink-soft hover:border-forest hover:text-forest",
                ].join(" ")}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-[11px] text-ink-faint sm:mt-0">{count}개 상품</p>
      </div>

      {/* 지금 필터·품목 기준 1위 요약 — 목록과 같은 계산을 쓴다 */}
      <div className="mt-5">
        <WinnerSummary category={category} />
      </div>

      <p className="mt-4 flex items-start gap-1.5 text-[10.5px] leading-relaxed text-ink-faint">
        <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-[2px] h-3 w-3 shrink-0" fill="none">
          <circle cx="8" cy="8" r="6.4" stroke="currentColor" strokeWidth="1.1" />
          <path d="M8 7v4M8 5.2v.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        {AFFILIATE_DISCLOSURE}
      </p>

      {/* 목록 */}
      <div className="mt-4 flex flex-col gap-3">
        {ranked.map((entry, index) => (
          <ProductRow
            key={entry.product.id}
            product={entry.product}
            rank={index + 1}
            category={category}
            mode={mode}
          />
        ))}

        {cautions.map((entry) => (
          <ProductRow
            key={entry.product.id}
            product={entry.product}
            rank={null}
            category={category}
            mode={mode}
          />
        ))}
      </div>

      <p className="mt-5 text-[11.5px] leading-relaxed text-ink-faint">
        {bottomNote(category, filter, mode)}
      </p>

      {filter !== "all" && hidden > 0 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setFilter(active, "all")}
            className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-paper-card px-5 py-2.5 text-[12.5px] text-ink-soft transition-colors hover:border-forest hover:text-forest"
          >
            {category.expandLabel} {hidden}종 더 비교하기
            <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3 w-3" fill="none">
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      )}

      <p className="mt-8 text-[11px] leading-relaxed text-ink-faint">
        지금은 {categories.length}개 품목, 상품{" "}
        {products.filter((product) => product.tone !== "caution").length}종을 비교하고 있습니다. 참고
        상품은 순위에서 빼고 카드로만 보여 줍니다. 같은 기준으로 상품군을 계속 넓혀 갑니다.
      </p>
    </section>
  );
}
