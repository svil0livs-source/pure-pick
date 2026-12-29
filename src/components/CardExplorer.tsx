"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import PerformanceCriteriaGrid, {
  PerformanceStatusChip,
} from "@/components/PerformanceCriteriaGrid";
import {
  CARD_PATTERNS,
  CARD_PATTERN_LABEL,
  CARDS_CASHBACK_BASIS,
  CARDS_PERFORMANCE_BASIS,
  CARDS_PICKING_BASIS,
  CREDIT_CARDS,
  type CardPatternId,
  type CreditCard,
  type PerformanceStatus,
} from "@/data/cards";

type SortMode = "picking" | "cashback";

/** 카드 목록의 눌린 상태 배지에 쓰는 할인건 실적 짧은 라벨 */
const DISCOUNT_TX_LABEL: Record<PerformanceStatus, string> = {
  included: "할인건 실적 포함",
  partial: "할인건 일부 포함",
  excluded: "할인건 실적 제외",
  unlisted: "할인건 제외 미명시",
  noSpend: "",
};

const CASHBACK_COUNT = CREDIT_CARDS.filter((card) => card.cashback).length;

const SORT_OPTIONS: { id: SortMode; label: string; hint: string }[] = [
  {
    id: "picking",
    label: "피킹률순",
    hint: "카드티라노 혜택최대(월 70만 원·조건 충족·연회비 반영) 높은 순",
  },
  {
    id: "cashback",
    label: "12월 캐시백 실수령순",
    hint: "12월 신규 발급 캐시백 − 연회비 실수령액 높은 순 · 12/31 응모 마감",
  },
];

function sortCards(cards: CreditCard[], sort: SortMode): CreditCard[] {
  return [...cards].sort((a, b) => {
    if (sort === "picking") {
      return b.pickingRate - a.pickingRate || a.name.localeCompare(b.name, "ko");
    }
    const aNet = a.cashback?.net ?? -1;
    const bNet = b.cashback?.net ?? -1;
    return bNet - aNet || b.pickingRate - a.pickingRate;
  });
}

function CardRow({
  card,
  rank,
  top,
  sort,
}: {
  card: CreditCard;
  rank: number;
  top: boolean;
  sort: SortMode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <article
      id={`card-${card.id}`}
      className={[
        "group relative scroll-mt-4 overflow-hidden rounded-xl transition-colors sm:scroll-mt-[76px]",
        top
          ? "border-2 border-forest/45 bg-paper-card shadow-[0_16px_34px_-28px_rgba(30,63,40,0.6)]"
          : "border border-line bg-paper-card",
      ].join(" ")}
    >
      <div className="flex flex-col gap-2.5 px-3 py-3 sm:flex-row sm:items-start sm:gap-4 sm:px-4">
        {/* 순위 */}
        <div className="flex items-center gap-2 sm:w-[68px] sm:shrink-0 sm:flex-col sm:items-start sm:gap-1">
          <span className="tnum font-serif text-[19px] sm:text-[21px] leading-none text-ink-faint">
            {String(rank).padStart(2, "0")}
          </span>
          {top && (
            <span className="whitespace-nowrap rounded-full bg-forest px-2 py-[2px] text-[9px] sm:text-[11px] font-medium tracking-[0.06em] text-paper">
              {sort === "picking" ? "피킹률 1위" : "실수령 1위"}
            </span>
          )}
        </div>

        {/* 카드 이름 · 패턴 · 핵심 혜택 */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
            <span className="text-[10.5px] sm:text-[12.5px] tracking-wide text-ink-faint">
              {card.issuer}
            </span>
            {card.brand && (
              <span className="whitespace-nowrap rounded-full border border-line bg-paper px-2 py-[1px] text-[9.5px] sm:text-[11px] text-ink-soft">
                {card.brand}
              </span>
            )}
            {card.patterns.map((pattern) => (
              <span
                key={pattern}
                className="whitespace-nowrap rounded-full border border-forest/20 bg-mint/50 px-2 py-[1px] text-[9.5px] sm:text-[11px] font-medium text-forest"
              >
                {CARD_PATTERN_LABEL[pattern]}
              </span>
            ))}
            {card.performance.discountTx !== "noSpend" && (
              <PerformanceStatusChip
                status={card.performance.discountTx}
                label={DISCOUNT_TX_LABEL[card.performance.discountTx]}
              />
            )}
            {card.availability && (
              <span className="whitespace-nowrap rounded-full border border-amber-line bg-amber-soft/70 px-2 py-[1px] text-[9.5px] sm:text-[11px] font-medium text-clay">
                <span aria-hidden="true">⚠</span> {card.availability}
              </span>
            )}
            {card.tier && (
              <span className="whitespace-nowrap rounded-full border border-price-line bg-price-soft px-2 py-[1px] text-[9.5px] sm:text-[11px] font-medium text-price-deep">
                피킹률 {card.tier}
              </span>
            )}
          </div>

          <h3 className="mt-1 font-serif text-[16px] leading-snug text-ink sm:text-[18.5px]">
            {card.name}
          </h3>
          <p className="mt-1 break-keep text-[11.5px] leading-[1.65] text-ink-soft sm:text-[13.5px]">
            {card.headline}
          </p>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[10px] sm:text-[12px] text-ink-faint">
            <span>전월 실적: {card.spendRequirement}</span>
            <span aria-hidden="true">·</span>
            <span>연회비 {card.annualFeeLabel}</span>
          </p>
        </div>

        {/* 핵심 숫자 2개: 피킹률 + 12월 캐시백 실수령 */}
        <div className="flex items-start justify-between gap-3 rounded-lg bg-paper-deep/40 px-2.5 py-2 sm:w-[184px] sm:shrink-0 sm:flex-col sm:items-end sm:gap-2 sm:bg-transparent sm:p-0">
          <div className="text-right">
            <p className="tnum whitespace-nowrap font-serif text-[22px] sm:text-[25px] leading-none text-price-deep">
              {card.pickingLabel}
            </p>
            <p className="mt-1 text-[9px] sm:text-[10.5px] leading-tight text-ink-faint">
              피킹률 · 월 70만 원 기준
            </p>
          </div>
          <div className="text-right">
            {card.cashback ? (
              <>
                <p className="tnum whitespace-nowrap text-[13px] sm:text-[15px] font-medium text-forest">
                  실수령 {card.cashback.netLabel}
                </p>
                <p className="mt-0.5 text-[9.5px] sm:text-[10.5px] leading-tight text-ink-faint">
                  {card.cashback.channel} · {card.cashback.amountLabel}
                </p>
                {card.altCashback && (
                  <p className="mt-0.5 text-[9.5px] sm:text-[10.5px] leading-tight text-clay">
                    {card.altCashback.channel} {card.altCashback.amountLabel}
                  </p>
                )}
              </>
            ) : (
              <p className="text-[10px] sm:text-[11px] leading-tight text-ink-faint">
                12월 신규 캐시백 —
              </p>
            )}
          </div>
        </div>
      </div>

      {/* 펼침 버튼 + 신청 */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line/70 px-3 py-2 sm:px-4">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls={`card-detail-${card.id}`}
          className="rounded-full border border-line-strong bg-paper px-3 py-1 text-[11px] sm:text-[12.5px] text-ink-soft transition-colors hover:border-forest hover:text-forest"
        >
          {open ? "혜택·조건 접기 ▴" : "혜택·조건 자세히 보기 ▾"}
        </button>
        <a
          href={card.applyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="buy !px-3 !py-1.5 text-[11.5px] sm:text-[13.5px]"
          title={card.applyNote}
        >
          {card.applyLabel}
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      {open && (
        <div
          id={`card-detail-${card.id}`}
          className="border-t border-line/70 bg-paper-deep/30 px-3 py-3 text-[11.5px] leading-[1.7] sm:px-4 sm:py-4 sm:text-[13.5px]"
        >
          <div className="rounded-xl border border-line bg-paper-card px-3 py-2.5">
            <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.14em] text-forest">
              전월 실적 인정 조건
            </p>
            <div className="mt-2">
              <PerformanceCriteriaGrid criteria={card.performance} />
            </div>
          </div>

          <ul className="mt-3 space-y-1.5 text-ink-soft">
            {card.benefits.map((benefit) => (
              <li key={benefit} className="flex gap-1.5">
                <span aria-hidden="true" className="mt-[2px] shrink-0 text-forest">
                  ·
                </span>
                <span className="break-keep">{benefit}</span>
              </li>
            ))}
          </ul>

          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <div className="rounded-xl border border-line bg-paper-card px-3 py-2.5">
              <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.14em] text-price-deep">
                피킹률 기준
              </p>
              <p className="tnum mt-1 text-[11.5px] sm:text-[13px] text-ink-soft">
                월 70만 원 기준 <span className="font-medium text-ink">{card.pickingLabel}</span>
                {card.pickingPeak && <> · {card.pickingPeak}</>}
              </p>
              <p className="mt-1 text-[10px] sm:text-[11.5px] text-ink-faint">
                (월 혜택 − 연회비 ÷ 12) ÷ 월 결제액 × 100 · 카드티라노 혜택최대
              </p>
            </div>

            <div className="rounded-xl border border-line bg-paper-card px-3 py-2.5">
              <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.14em] text-forest">
                12월 신규 발급 캐시백
              </p>
              {card.cashback ? (
                <>
                  <p className="mt-1 text-[11.5px] sm:text-[13px] text-ink-soft">
                    <span className="font-medium text-ink">{card.cashback.channel}</span> · {card.cashback.amountLabel}
                    {" → "}
                    <span className="font-medium text-forest">실수령 {card.cashback.netLabel}</span>
                  </p>
                  <p className="mt-1 text-[10px] sm:text-[11.5px] text-ink-faint">
                    {card.cashback.requireLabel}
                    {card.cashback.note ? ` · ${card.cashback.note}` : ""}
                  </p>
                  {card.altCashback && (
                    <p className="mt-1.5 rounded-lg border border-amber-line bg-amber-soft/60 px-2 py-1.5 text-[10px] sm:text-[11.5px] text-clay">
                      <span className="font-medium">{card.altCashback.channel}</span> {card.altCashback.amountLabel} ({card.altCashback.netLabel}) — {card.altCashback.note}
                    </p>
                  )}
                </>
              ) : (
                <p className="mt-1 text-[11px] sm:text-[12.5px] text-ink-faint">
                  12월 신규 발급 캐시백 목록({CASHBACK_COUNT}종)에는 없는 카드입니다. 상품 자체 혜택 기준으로
                  비교했습니다.
                </p>
              )}
            </div>
          </div>

          {card.caveat && (
            <p className="mt-2 break-keep rounded-xl border border-amber-line bg-amber-soft/60 px-3 py-2 text-[10.5px] sm:text-[12.5px] text-clay">
              주의 · {card.caveat}
            </p>
          )}

          <p className="mt-2 text-[10px] sm:text-[11.5px] text-ink-faint">
            신청 링크: {card.applyNote ?? "공식 홈페이지"} · 연회비 {card.annualFeeLabel} 기준
          </p>
        </div>
      )}
    </article>
  );
}

export default function CardExplorer() {
  const [sort, setSort] = useState<SortMode>("picking");
  const [pattern, setPattern] = useState<"all" | CardPatternId>("all");
  const [discountOnly, setDiscountOnly] = useState(false);

  const filtered = useMemo(
    () =>
      CREDIT_CARDS.filter((card) => {
        if (pattern !== "all" && !card.patterns.includes(pattern)) return false;
        if (discountOnly && card.performance.discountTx !== "included") return false;
        return true;
      }),
    [pattern, discountOnly],
  );
  const sorted = useMemo(() => sortCards(filtered, sort), [filtered, sort]);
  const sortHint = SORT_OPTIONS.find((item) => item.id === sort)?.hint ?? "";

  return (
    <section aria-labelledby="card-ranking-title" className="mx-auto max-w-6xl px-5 sm:px-8">
      {/* 정렬 · 필터 패널 */}
      <div className="rounded-2xl border border-line bg-paper-card px-3 py-3 sm:px-4 sm:py-3.5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
          <span className="mr-1 text-[10.5px] sm:text-[12.5px] font-medium tracking-[0.18em] text-forest">
            정렬 기준
          </span>
          {SORT_OPTIONS.map((option) => {
            const selected = option.id === sort;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={selected}
                title={option.hint}
                onClick={() => setSort(option.id)}
                className={[
                  "rounded-full border px-3 py-1.5 text-[12px] sm:text-[14px] transition-colors",
                  selected
                    ? "border-forest bg-forest text-paper"
                    : "border-line-strong bg-paper text-ink-soft hover:border-forest hover:text-forest",
                ].join(" ")}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1.5 border-t border-line pt-2 sm:gap-x-2">
          <span className="mr-1 text-[10.5px] sm:text-[12.5px] font-medium tracking-wider text-ink-faint">
            소비 패턴
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {CARD_PATTERNS.map((item) => {
              const selected = item.id === pattern;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setPattern(item.id)}
                  className={[
                    "whitespace-nowrap rounded-full border px-2.5 py-1 text-[11.5px] sm:text-[13.5px] transition-colors",
                    selected
                      ? "border-forest bg-mint/70 text-forest"
                      : "border-line bg-paper text-ink-soft hover:border-forest/60 hover:text-forest",
                  ].join(" ")}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-line-strong sm:inline-block"
          />
          <button
            type="button"
            aria-pressed={discountOnly}
            title="카드 할인·적립을 받은 결제금액도 다음 달 전월 실적에 포함되는 카드만 보기 (공식 제외 목록에 할인건이 없는 카드)"
            onClick={() => setDiscountOnly((prev) => !prev)}
            className={[
              "inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11.5px] sm:text-[13.5px] font-medium transition-colors",
              discountOnly
                ? "border-forest bg-forest text-paper"
                : "border-forest/30 bg-paper text-forest hover:border-forest hover:bg-mint/50",
            ].join(" ")}
          >
            <span aria-hidden="true">✅</span>
            <span>할인건 실적포함</span>
          </button>
          <Link
            href="/telecom?tab=cards"
            title="통신비 제휴카드 비교로 이동"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-price-line bg-price-soft px-2.5 py-1 text-[11.5px] sm:text-[13.5px] font-medium text-price-deep transition-colors hover:border-price-deep hover:bg-price-soft/70"
          >
            <span aria-hidden="true">📱</span>
            <span>통신비</span>
            <span aria-hidden="true">↗</span>
          </Link>
          <span className="tnum ml-auto text-[10.5px] sm:text-[12.5px] text-ink-faint">
            {sorted.length}개 카드
          </span>
        </div>

        <p className="mt-2 text-[10.5px] sm:text-[12.5px] leading-relaxed text-ink-faint">
          {sortHint}
        </p>
      </div>

      <h2 id="card-ranking-title" className="sr-only">
        소비 패턴별 신용카드 피킹률 순위
      </h2>

      {/* 카드 목록 */}
      <div className="mt-2.5 flex flex-col gap-1.5">
        {sorted.length === 0 && (
          <p className="rounded-xl border border-line bg-paper-card px-4 py-6 text-center text-[11.5px] sm:text-[13.5px] text-ink-soft">
            선택한 조건에 맞는 카드가 없습니다. 다른 소비 패턴이나 필터를 선택해 보세요.
          </p>
        )}
        {sorted.map((card, index) => (
          <CardRow
            key={`${sort}-${pattern}-${discountOnly ? "disc" : "all"}-${card.id}`}
            card={card}
            rank={index + 1}
            top={index === 0}
            sort={sort}
          />
        ))}
      </div>

      <div className="mt-3 space-y-1.5 rounded-xl border border-line bg-paper-deep/40 px-3 py-2.5 text-[10px] sm:px-4 sm:text-[11.5px] leading-relaxed text-ink-faint">
        <p>{CARDS_PERFORMANCE_BASIS}</p>
        <p>{CARDS_PICKING_BASIS}</p>
        <p>{CARDS_CASHBACK_BASIS}</p>
      </div>
    </section>
  );
}
