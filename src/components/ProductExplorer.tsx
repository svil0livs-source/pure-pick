"use client";

import { useMemo, useState } from "react";
import {
  AFFILIATE_DISCLOSURE,
  activeUnitPrice,
  categories,
  formatWon,
  measureUnit,
  primaryOffer,
  products,
  rankModes,
  rankScore,
  unitPrice,
  type Category,
  type CategoryId,
  type Product,
  type RankModeId,
} from "@/data/products";

const IF_CHEAPER =
  "정제수 기반 제품까지 모두 올렸습니다. 단가는 묶음 구성이 낮추지만, 전성분을 먼저 보면 ‘정제수 0%’ 목록의 1위가 답입니다.";

const TOP_LABEL: Record<RankModeId, string> = {
  price: "최저가 1위",
  content: "고함량 1위",
  value: "가성비 1위",
};

function matches(product: Product, filter: string) {
  if (filter === "all") return true;
  if (filter === "powder") return product.tags.includes("powder");
  return product.tags.includes(filter);
}

function filterNote(category: Category, filter: string) {
  if (category.id === "vitamin-c") {
    return filter === "powder"
      ? "분말 타입만 남기고 10g당 가격이 낮은 순서로 정렬했습니다."
      : "스틱 개별포장까지 포함해 10g당 가격이 낮은 순서로 정렬했습니다.";
  }
  if (filter === "water-free") return "정제수 0% 제품만 100ml당 가격이 낮은 순서로 정렬했습니다.";
  if (filter === "clean") return "무향료·무에탄올을 모두 만족하는 제품만 남겼습니다.";
  return IF_CHEAPER;
}

/** 순위 기준이 바뀌면 아래 설명도 바뀐다 */
function bottomNote(category: Category, filter: string, mode: RankModeId) {
  if (mode === "content") {
    return `${category.content.label}이 높은 순, 같으면 단가가 낮은 순입니다. 필터에 걸린 제품만 대상으로 줄을 세웠습니다.`;
  }
  if (mode === "value") {
    const base = `${category.content.short} ${category.basis}${measureUnit(category.unit)}당 가격이 낮은 순입니다.`;
    return category.id === "aloe"
      ? `${base} 표기 함량 기준이라, 전성분 1번이 정제수인 제품은 카드에 함께 적었습니다.`
      : `${base}함량이 100%라 단위당 가격과 같은 값입니다.`;
  }
  return filterNote(category, filter);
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
  const lead = primaryOffer(product);
  const unit = unitPrice(lead.price, lead.size, category.basis);
  const activePrice = activeUnitPrice(lead.price, lead.size, category.basis, product.active.percent);

  const bigNumber =
    mode === "content" ? String(product.active.percent) : formatWon(mode === "value" ? activePrice : unit);
  const bigSuffix = mode === "content" ? "%" : "원";
  const bigLabel =
    mode === "content"
      ? category.content.label
      : mode === "value"
        ? `${category.content.short} ${category.basis}${measureUnit(category.unit)}당`
        : category.unitLabel;
  const subLine =
    mode === "content"
      ? `${formatWon(unit)}원 / ${category.unitLabel}`
      : mode === "value"
        ? `${formatWon(unit)}원 / ${category.unitLabel} · 함량 ${product.active.percent}%`
        : `표기 함량 ${product.active.percent}%`;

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

          {product.caution && (
            <p className="mt-3 border-l-2 border-clay/60 bg-paper-card/80 px-3.5 py-2.5 text-[12px] leading-relaxed text-clay">
              {product.caution}
            </p>
          )}

          <ul className="mt-4 border-t border-line">
            {product.offers.map((offer) => (
              <li
                key={offer.label}
                className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 border-b border-line py-2 last:border-b-0 sm:grid-cols-[1fr_auto_132px]"
              >
                <span className="text-[12.5px] text-ink-soft">{offer.label}</span>
                <span className="tnum text-right text-[12.5px] text-ink">
                  {formatWon(offer.price)}원
                </span>
                <span className="tnum col-span-2 text-right text-[11px] text-ink-faint sm:col-span-1">
                  {formatWon(unitPrice(offer.price, offer.size, category.basis))}원 / {category.unitLabel}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* 순위 기준 값 + 구매 */}
        <div className="flex shrink-0 items-end justify-between gap-4 border-t border-line pt-4 sm:w-[176px] sm:flex-col sm:items-end sm:justify-between sm:border-t-0 sm:border-l sm:border-line sm:pl-6 sm:pt-0">
          <div className="sm:text-right">
            <div
              className={[
                "tnum whitespace-nowrap font-serif text-[27px] leading-none",
                isCaution ? "text-clay" : "text-forest",
              ].join(" ")}
            >
              {bigNumber}
              <span className="ml-1 font-sans text-[12px] text-forest/70">{bigSuffix}</span>
            </div>
            <p className="mt-2 text-[11px] tracking-wide text-ink-faint">{bigLabel}</p>
            <p className="tnum mt-1 text-[10px] leading-tight text-ink-faint">{subLine}</p>
            {product.active.caveatShort && (
              <p className="mt-1 text-[9.5px] leading-tight text-clay">{product.active.caveatShort}</p>
            )}
          </div>

          <div className="text-right sm:mt-4">
            <a
              href={product.buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="buy"
              aria-label={`${product.name} 쿠팡에서 보기`}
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
            <p className="mt-2 text-[9.5px] leading-tight text-ink-faint">쿠팡 파트너스 활동</p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProductExplorer() {
  const [active, setActive] = useState<CategoryId>("aloe");
  const [mode, setMode] = useState<RankModeId>("value");
  const [filterBy, setFilterBy] = useState<Record<string, string>>({
    aloe: "all",
    "vitamin-c": "all",
  });

  const category = categories.find((item) => item.id === active)!;
  const filter = filterBy[active];

  const { ranked, cautions, hidden } = useMemo(() => {
    const visible = products.filter(
      (product) => product.category === active && matches(product, filter),
    );
    const priced = visible.map((product) => {
      const offer = primaryOffer(product);
      return { product, unit: unitPrice(offer.price, offer.size, category.basis) };
    });
    const sortable = priced
      .filter((entry) => entry.product.tone !== "caution")
      .sort((a, b) => {
        const diff = rankScore(a.product, mode, category.basis) - rankScore(b.product, mode, category.basis);
        return diff !== 0 ? diff : a.unit - b.unit;
      });
    return {
      ranked: sortable,
      cautions: priced.filter((entry) => entry.product.tone === "caution"),
      hidden: products.filter(
        (product) => product.category === active && !matches(product, filter),
      ).length,
    };
  }, [active, filter, mode, category.basis]);

  const count = ranked.length + cautions.length;

  return (
    <section id="compare" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-end">
        <div>
          <p className="eyebrow">이번 호의 비교</p>
          <h2 className="mt-5 font-serif text-[2rem] leading-tight tracking-[-0.01em] text-ink sm:text-[2.6rem]">
            두 품목, 세 가지 기준
          </h2>
        </div>
        <p className="max-w-lg text-[14px] leading-[1.85] text-ink-soft lg:justify-self-end">
          순위 기준을 먼저 고르세요. 같은 제품이라도 최저가·고함량·진짜 가성비에서 순서가 달라집니다.
          필터를 바꾸면 비교 대상도 함께 바뀝니다.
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
              onClick={() => setActive(item.id)}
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
            {category.kicker.toUpperCase()} · {category.unitLabel} 기준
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
                onClick={() => setFilterBy((prev) => ({ ...prev, [active]: item.id }))}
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

      <p className="mt-4 flex items-start gap-1.5 text-[10.5px] leading-relaxed text-ink-faint">
        <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-[2px] h-3 w-3 shrink-0" fill="none">
          <circle cx="8" cy="8" r="6.4" stroke="currentColor" strokeWidth="1.1" />
          <path d="M8 7v4M8 5.2v.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        {AFFILIATE_DISCLOSURE}
      </p>

      {/* 목록 */}
      <div className="mt-6 flex flex-col gap-3">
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
            onClick={() => setFilterBy((prev) => ({ ...prev, [active]: "all" }))}
            className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-paper-card px-5 py-2.5 text-[12.5px] text-ink-soft transition-colors hover:border-forest hover:text-forest"
          >
            {active === "aloe" ? "정제수 포함 제품까지" : "스틱 포장까지"} {hidden}종 더 비교하기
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
    </section>
  );
}
