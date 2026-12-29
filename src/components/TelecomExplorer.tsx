"use client";

import { useMemo, useState } from "react";
import TelecomBundlePanel from "./TelecomBundlePanel";
import TelecomPlansPanel from "./TelecomPlansPanel";
import {
  CARRIER_PLANS,
  INTERNET_BUNDLES,
  MVNO_PLANS,
  MVNO_SEGMENTS,
  MVNO_SEGMENT_LABEL,
  TELECOM_CARDS,
  TELECOM_CARD_BASIS,
  TELECOM_CARD_FILTERS,
  TELECOM_CARD_GROUP_LABEL,
  TELECOM_MVNO_BASIS,
  TELECOM_SPEND_OPTIONS,
  cardNetMonthly,
  cardPickingRate,
  mvnoAfterLabel,
  mvnoMonthlyAvg,
  mvnoTotal,
  rankMvnoPlans,
  rankTelecomCards,
  telecomCardGroup,
  tierForSpend,
  type MvnoPlan,
  type MvnoSegmentId,
  type TelecomCard,
  type TelecomCardFilter,
  type TelecomCardTier,
} from "@/data/telecom";

export type TelecomTabId = "plans" | "mvno" | "cards" | "bundle";

const TABS: { id: TelecomTabId; no: string; emoji: string; label: string; count: number }[] = [
  { id: "plans", no: "1", emoji: "📡", label: "일반 통신사 요금", count: CARRIER_PLANS.length },
  { id: "mvno", no: "2", emoji: "📶", label: "알뜰폰 요금", count: MVNO_PLANS.length },
  { id: "cards", no: "3", emoji: "💳", label: "제휴카드 비교", count: TELECOM_CARDS.length },
  { id: "bundle", no: "4", emoji: "🏠", label: "인터넷+TV 결합", count: INTERNET_BUNDLES.length },
];

function won(value: number): string {
  return Math.round(value).toLocaleString("ko-KR");
}

function spendLabel(value: number): string {
  return `${Math.round(value / 10000)}만 원`;
}

function postPromoText(tier: TelecomCardTier): string {
  if (!tier.promoMonths) return "상시 동일";
  if (tier.postPromoRate != null) {
    return `${tier.postPromoRate}% (한도 ${won(tier.postPromoCap ?? tier.monthly)}원)`;
  }
  return `${won(tier.postPromo)}원`;
}

function tierComposition(card: TelecomCard, tier: TelecomCardTier): string {
  if (tier.rate != null) {
    return `${tier.rate}% 정률${tier.promoMonths ? ` · ${tier.promoMonths}개월` : ""} · 한도 ${won(tier.monthly)}원`;
  }
  if (tier.promo) {
    return `기본 ${won(tier.base)}원${tier.baseMax ? `~${won(tier.baseMax)}원` : ""} + 프로모션 ${won(tier.promo)}원`;
  }
  return `기본 ${won(tier.base)}원${tier.baseMax ? `~${won(tier.baseMax)}원` : ""}`;
}

/* ────────────────────────────── 카드 행 ────────────────────────────── */

function CardRow({
  card,
  spend,
  rank,
  top,
}: {
  card: TelecomCard;
  spend: number;
  rank: number;
  top: boolean;
}) {
  const [open, setOpen] = useState(false);
  const tier = tierForSpend(card, spend);
  const qualified = tier !== null;
  const net = tier ? cardNetMonthly(card, tier) : 0;
  const rate = tier ? cardPickingRate(card, tier, spend) : 0;
  const annualMonthly = card.annualFee / 12;
  const hasPromo = card.tiers.some((item) => Boolean(item.promoMonths));

  return (
    <article
      id={`tcard-${card.id}`}
      className={[
        "group relative scroll-mt-4 overflow-hidden rounded-xl transition-colors sm:scroll-mt-[76px]",
        top
          ? "border-2 border-forest/45 bg-paper-card shadow-[0_16px_34px_-28px_rgba(30,63,40,0.6)]"
          : "border border-line bg-paper-card",
      ].join(" ")}
    >
      <div className="flex flex-col gap-2.5 px-3 py-3 sm:flex-row sm:items-start sm:gap-4 sm:px-4">
        {/* 순위 */}
        <div className="flex items-center gap-2 sm:w-[72px] sm:shrink-0 sm:flex-col sm:items-start sm:gap-1">
          <span className="tnum font-serif text-[19px] sm:text-[21px] leading-none text-ink-faint">
            {qualified ? String(rank).padStart(2, "0") : "–"}
          </span>
          {top && (
            <span className="whitespace-nowrap rounded-full bg-forest px-2 py-[2px] text-[9px] sm:text-[11px] font-medium tracking-[0.06em] text-paper">
              실할인 1위
            </span>
          )}
          {!qualified && (
            <span className="whitespace-nowrap rounded-full border border-line-strong bg-paper px-2 py-[2px] text-[9px] sm:text-[10.5px] text-ink-faint">
              실적 미달
            </span>
          )}
        </div>

        {/* 카드 이름 · 조건 */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
            <span className="text-[10.5px] sm:text-[12.5px] tracking-wide text-ink-faint">
              {card.issuer}
            </span>
            <span className="whitespace-nowrap rounded-full border border-line bg-paper px-2 py-[1px] text-[9.5px] sm:text-[11px] text-ink-soft">
              {card.carrierLabel}
            </span>
            <span
              className={[
                "whitespace-nowrap rounded-full border px-2 py-[1px] text-[9.5px] sm:text-[11px] font-medium",
                telecomCardGroup(card) === "mvno"
                  ? "border-amber-line bg-amber-soft/70 text-clay"
                  : telecomCardGroup(card) === "both"
                    ? "border-forest/25 bg-mint/60 text-forest"
                    : "border-price-line bg-price-soft text-price-deep",
              ].join(" ")}
            >
              {TELECOM_CARD_GROUP_LABEL[telecomCardGroup(card)]}
            </span>
            {card.mode === "rate" && (
              <span className="whitespace-nowrap rounded-full border border-forest/20 bg-mint/50 px-2 py-[1px] text-[9.5px] sm:text-[11px] font-medium text-forest">
                {card.rate}% 정률
              </span>
            )}
            {hasPromo && (
              <span className="whitespace-nowrap rounded-full border border-amber-line bg-amber-soft/70 px-2 py-[1px] text-[9.5px] sm:text-[11px] text-clay">
                프로모션 있음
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
            <span>연회비 {card.annualFeeLabel}</span>
            <span aria-hidden="true">·</span>
            <span>
              {qualified && tier
                ? `전월 ${spendLabel(tier.minSpend)} 구간`
                : `전월 ${spendLabel(card.tiers[0].minSpend)} 이상 필요`}
            </span>
          </p>
        </div>

        {/* 핵심 숫자: 진짜 월 체감 할인 + 피킹률 */}
        <div className="flex items-start justify-between gap-3 rounded-lg bg-paper-deep/40 px-2.5 py-2 sm:w-[196px] sm:shrink-0 sm:flex-col sm:items-end sm:gap-1.5 sm:bg-transparent sm:p-0">
          {qualified && tier ? (
            <>
              <div className="text-right">
                <p className="tnum whitespace-nowrap font-serif text-[22px] sm:text-[25px] leading-none text-price-deep">
                  {net >= 0 ? "+" : "−"}
                  {won(Math.abs(net))}원
                </p>
                <p className="mt-1 text-[9px] sm:text-[10.5px] leading-tight text-ink-faint">
                  진짜 월 체감 할인 · 연회비 차감
                </p>
              </div>
              <div className="text-right">
                <p className="tnum whitespace-nowrap text-[12.5px] sm:text-[14px] font-medium text-forest">
                  피킹률 {rate.toFixed(2)}%
                </p>
                <p className="tnum mt-0.5 text-[9.5px] sm:text-[10.5px] leading-tight text-ink-faint">
                  월 할인 {won(tier.monthly)}원 − 연회비 월 {won(annualMonthly)}원
                </p>
              </div>
            </>
          ) : (
            <div className="text-right">
              <p className="font-serif text-[15px] sm:text-[17px] leading-tight text-ink-faint">
                실적 미달
              </p>
              <p className="tnum mt-1 text-[10px] sm:text-[11px] leading-tight text-ink-faint">
                전월 {spendLabel(card.tiers[0].minSpend)} 이상 써야 할인
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 펼침 버튼 + 공식 안내 */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line/70 px-3 py-2 sm:px-4">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls={`tcard-detail-${card.id}`}
          className="rounded-full border border-line-strong bg-paper px-3 py-1 text-[11px] sm:text-[12.5px] text-ink-soft transition-colors hover:border-forest hover:text-forest"
        >
          {open ? "구간별 할인·조건 접기 ▴" : "구간별 할인·조건 자세히 보기 ▾"}
        </button>
        <a
          href={card.infoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="buy !px-3 !py-1.5 text-[11.5px] sm:text-[13.5px]"
          title={card.infoNote}
        >
          {card.infoLabel}
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      {open && (
        <div
          id={`tcard-detail-${card.id}`}
          className="border-t border-line/70 bg-paper-deep/30 px-3 py-3 text-[11.5px] leading-[1.7] sm:px-4 sm:py-4 sm:text-[13.5px]"
        >
          {/* 전월 실적 구간별 표 */}
          <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.14em] text-price-deep">
            전월 실적 구간별 월 할인
          </p>
          <div className="mt-1.5 overflow-hidden rounded-xl border border-line bg-paper-card">
            <div className="hidden grid-cols-[0.8fr_1.25fr_1fr] gap-2 border-b border-line bg-paper-deep/60 px-2.5 py-1.5 text-[9.5px] sm:grid sm:text-[11px] text-ink-faint">
              <span>전월 실적</span>
              <span>월 할인 (프로모션 포함)</span>
              <span>프로모션 종료 후</span>
            </div>
            {card.tiers.map((item) => {
              const current = qualified && tier && tier.minSpend === item.minSpend;
              return (
                <div
                  key={item.minSpend}
                  className={[
                    "grid grid-cols-1 gap-x-2 gap-y-0.5 border-t border-line px-2.5 py-2 text-[10.5px] first:border-t-0 sm:grid-cols-[0.8fr_1.25fr_1fr] sm:text-[12px]",
                    current ? "bg-mint/40" : "",
                  ].join(" ")}
                >
                  <span className="tnum font-medium text-ink">
                    {spendLabel(item.minSpend)} 이상
                    {current && (
                      <span className="ml-1 rounded-full bg-forest px-1.5 py-[1px] text-[8.5px] font-medium text-paper">
                        현재
                      </span>
                    )}
                  </span>
                  <span className="text-ink-soft">
                    <span className="tnum block font-medium text-ink">
                      {won(item.monthly)}원
                      {item.monthlyMax ? `~${won(item.monthlyMax)}원` : ""}
                    </span>
                    <span className="block text-[9.5px] sm:text-[11px] text-ink-faint">
                      {tierComposition(card, item)}
                    </span>
                  </span>
                  <span className="tnum text-ink-soft">
                    {item.promoMonths ? (
                      <>
                        <span className="font-medium text-ink">{postPromoText(item)}</span>
                        <span className="block text-[9.5px] sm:text-[11px] text-ink-faint">
                          {item.promoMonths}개월 후부터
                        </span>
                      </>
                    ) : (
                      <span className="text-ink-faint">상시 동일</span>
                    )}
                  </span>
                  {item.note && (
                    <span className="col-span-full text-[9.5px] sm:text-[11px] leading-snug text-ink-faint">
                      {item.note}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {qualified && tier && (
            <p className="tnum mt-2 text-[10.5px] sm:text-[12px] leading-relaxed text-ink-soft">
              지금 선택한 전월 {spendLabel(spend)} 구간에서는 월 할인 {won(tier.monthly)}원 − 연회비 월{" "}
              {won(annualMonthly)}원 ={" "}
              <span className="font-medium text-price-deep">
                월 {won(net)}원(연 {won(net * 12)}원)
              </span>
              {card.mode === "rate" && tier.rate
                ? ` · 통신요금 × ${tier.rate}%가 한도(${won(tier.monthly)}원) 안에서 적용됩니다.`
                : ""}
            </p>
          )}

          <ul className="mt-3 space-y-1.5 text-ink-soft">
            {card.conditions.map((condition) => (
              <li key={condition} className="flex gap-1.5">
                <span aria-hidden="true" className="mt-[2px] shrink-0 text-forest">
                  ·
                </span>
                <span className="break-keep">{condition}</span>
              </li>
            ))}
          </ul>

          {card.mvnoNote && (
            <p className="mt-2 break-keep rounded-xl border border-forest/20 bg-mint/40 px-3 py-2 text-[10.5px] sm:text-[12.5px] text-forest-deep">
              알뜰폰 대상 · {card.mvnoNote}
            </p>
          )}

          {card.caveat && (
            <p className="mt-2 break-keep rounded-xl border border-amber-line bg-amber-soft/60 px-3 py-2 text-[10.5px] sm:text-[12.5px] text-clay">
              주의 · {card.caveat}
            </p>
          )}

          <p className="mt-2 text-[10px] sm:text-[11.5px] text-ink-faint">
            공식 안내: {card.infoNote ?? card.infoLabel} · 확인일 {card.checkedAt} · 본인 실물카드 연회비{" "}
            {won(card.annualFee)}원 기준
          </p>
        </div>
      )}
    </article>
  );
}

/* ────────────────────────────── 알뜰폰 행 ────────────────────────────── */

function mvnoFormula(plan: MvnoPlan, months: number): string {
  const avg = mvnoMonthlyAvg(plan, months);
  const total = mvnoTotal(plan, months);
  if (plan.lifetime || plan.promoMonths <= 0) {
    return `${won(plan.promoPrice)}원 × ${months}개월(평생 할인) = ${won(total)}원 ÷ ${months} = ${won(avg)}원`;
  }
  const promoMonths = Math.min(plan.promoMonths, months);
  const rest = months - promoMonths;
  if (rest === 0) {
    return `${won(plan.promoPrice)}원 × ${months}개월 = ${won(total)}원 ÷ ${months} = ${won(avg)}원`;
  }
  return `${won(plan.promoPrice)}원 × ${promoMonths}개월 + ${won(plan.regularPrice)}원 × ${rest}개월 = ${won(total)}원 ÷ ${months} = ${won(avg)}원`;
}

function MvnoRow({
  plan,
  months,
  rank,
  top,
}: {
  plan: MvnoPlan;
  months: number;
  rank: number;
  top: boolean;
}) {
  const [open, setOpen] = useState(false);
  const avg = mvnoMonthlyAvg(plan, months);
  const avg12 = mvnoMonthlyAvg(plan, 12);
  const avg24 = mvnoMonthlyAvg(plan, 24);
  const savingVsRegular = plan.lifetime ? 0 : plan.regularPrice - plan.promoPrice;

  return (
    <article
      id={`mvno-${plan.id}`}
      className={[
        "group relative scroll-mt-4 overflow-hidden rounded-xl transition-colors sm:scroll-mt-[76px]",
        top
          ? "border-2 border-forest/45 bg-paper-card shadow-[0_16px_34px_-28px_rgba(30,63,40,0.6)]"
          : "border border-line bg-paper-card",
      ].join(" ")}
    >
      <div className="flex flex-col gap-2.5 px-3 py-3 sm:flex-row sm:items-start sm:gap-4 sm:px-4">
        {/* 순위 */}
        <div className="flex items-center gap-2 sm:w-[72px] sm:shrink-0 sm:flex-col sm:items-start sm:gap-1">
          <span className="tnum font-serif text-[19px] sm:text-[21px] leading-none text-ink-faint">
            {String(rank).padStart(2, "0")}
          </span>
          {top && (
            <span className="whitespace-nowrap rounded-full bg-forest px-2 py-[2px] text-[9px] sm:text-[11px] font-medium tracking-[0.06em] text-paper">
              {months}개월 1위
            </span>
          )}
        </div>

        {/* 요금제 이름 · 조건 */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
            <span className="text-[10.5px] sm:text-[12.5px] tracking-wide text-ink-faint">
              {plan.carrier}
            </span>
            <span className="whitespace-nowrap rounded-full border border-price-line bg-price-soft px-2 py-[1px] text-[9.5px] sm:text-[11px] font-medium text-price-deep">
              {plan.network}망
            </span>
            <span className="whitespace-nowrap rounded-full border border-line bg-paper px-2 py-[1px] text-[9.5px] sm:text-[11px] text-ink-soft">
              {MVNO_SEGMENT_LABEL[plan.segment]}
            </span>
            <span
              className={[
                "whitespace-nowrap rounded-full px-2 py-[1px] text-[9.5px] sm:text-[11px] font-medium",
                plan.lifetime
                  ? "border border-forest/25 bg-mint/60 text-forest"
                  : "border border-amber-line bg-amber-soft/70 text-clay",
              ].join(" ")}
            >
              {plan.promoTypeLabel}
            </span>
          </div>

          <h3 className="mt-1 font-serif text-[16px] leading-snug text-ink sm:text-[18.5px]">
            <span className="text-ink-faint">{plan.carrier}</span> {plan.name}
          </h3>
          <p className="mt-1 break-keep text-[11.5px] leading-[1.65] text-ink-soft sm:text-[13.5px]">
            {plan.dataLabel} · {plan.callLabel}
          </p>
          <p className="tnum mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[10px] sm:text-[12px] text-ink-faint">
            {plan.lifetime ? (
              <span className="font-medium text-forest">
                평생 {won(plan.promoPrice)}원 (할인 종료 없음)
              </span>
            ) : (
              <>
                <span className="font-medium text-forest">
                  1~{plan.promoMonths}개월 {won(plan.promoPrice)}원
                </span>
                <span aria-hidden="true">→</span>
                <span>{mvnoAfterLabel(plan)}</span>
              </>
            )}
            {plan.listPrice && (
              <>
                <span aria-hidden="true">·</span>
                <span>정가 {won(plan.listPrice)}원</span>
              </>
            )}
          </p>
        </div>

        {/* 핵심 숫자: 선택 기간 월평균 실부담 */}
        <div className="flex items-start justify-between gap-3 rounded-lg bg-paper-deep/40 px-2.5 py-2 sm:w-[196px] sm:shrink-0 sm:flex-col sm:items-end sm:gap-1.5 sm:bg-transparent sm:p-0">
          <div className="text-right">
            <p className="tnum whitespace-nowrap font-serif text-[22px] sm:text-[25px] leading-none text-price-deep">
              {won(avg)}원
            </p>
            <p className="mt-1 text-[9px] sm:text-[10.5px] leading-tight text-ink-faint">
              {months}개월 월평균 실부담
            </p>
          </div>
          <div className="text-right">
            <p className="tnum whitespace-nowrap text-[10px] sm:text-[11.5px] leading-tight text-ink-soft">
              12개월 {won(avg12)}원
            </p>
            <p className="tnum mt-0.5 whitespace-nowrap text-[10px] sm:text-[11.5px] leading-tight text-ink-soft">
              24개월 {won(avg24)}원
            </p>
          </div>
        </div>
      </div>

      {/* 펼침 버튼 + 공식 확인 */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line/70 px-3 py-2 sm:px-4">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls={`mvno-detail-${plan.id}`}
          className="rounded-full border border-line-strong bg-paper px-3 py-1 text-[11px] sm:text-[12.5px] text-ink-soft transition-colors hover:border-forest hover:text-forest"
        >
          {open ? "요금 계산·조건 접기 ▴" : "요금 계산·조건 자세히 보기 ▾"}
        </button>
        <a
          href={plan.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="buy !px-3 !py-1.5 text-[11.5px] sm:text-[13.5px]"
        >
          요금 출처 보기
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      {open && (
        <div
          id={`mvno-detail-${plan.id}`}
          className="border-t border-line/70 bg-paper-deep/30 px-3 py-3 text-[11.5px] leading-[1.7] sm:px-4 sm:py-4 sm:text-[13.5px]"
        >
          <div className="grid gap-2 sm:grid-cols-2">
            <div
              className={[
                "rounded-xl border px-3 py-2.5",
                months === 12 ? "border-forest/30 bg-mint/40" : "border-line bg-paper-card",
              ].join(" ")}
            >
              <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.14em] text-forest">
                12개월 월평균 실부담
              </p>
              <p className="tnum mt-1 font-serif text-[19px] sm:text-[22px] leading-none text-forest-deep">
                {won(avg12)}원
              </p>
              <p className="tnum mt-1.5 text-[10px] sm:text-[11.5px] leading-relaxed text-ink-soft">
                {mvnoFormula(plan, 12)}
              </p>
            </div>
            <div
              className={[
                "rounded-xl border px-3 py-2.5",
                months === 24 ? "border-forest/30 bg-mint/40" : "border-line bg-paper-card",
              ].join(" ")}
            >
              <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.14em] text-forest">
                24개월 월평균 실부담
              </p>
              <p className="tnum mt-1 font-serif text-[19px] sm:text-[22px] leading-none text-forest-deep">
                {won(avg24)}원
              </p>
              <p className="tnum mt-1.5 text-[10px] sm:text-[11.5px] leading-relaxed text-ink-soft">
                {mvnoFormula(plan, 24)}
              </p>
            </div>
          </div>

          {savingVsRegular > 0 && (
            <p className="tnum mt-2 text-[10.5px] sm:text-[12px] text-ink-soft">
              프로모션 기간 동안 정가 대비 월 {won(savingVsRegular)}원 저렴 · 프로모션이 끝나면 월 요금이{" "}
              {won(plan.promoPrice)}원 → {won(plan.regularPrice)}원으로 오릅니다.
            </p>
          )}

          <ul className="mt-3 space-y-1.5 text-ink-soft">
            {plan.benefits.map((benefit) => (
              <li key={benefit} className="flex gap-1.5">
                <span aria-hidden="true" className="mt-[2px] shrink-0 text-forest">
                  ·
                </span>
                <span className="break-keep">{benefit}</span>
              </li>
            ))}
          </ul>

          {plan.caveat && (
            <p className="mt-2 break-keep rounded-xl border border-amber-line bg-amber-soft/60 px-3 py-2 text-[10.5px] sm:text-[12.5px] text-clay">
              주의 · {plan.caveat}
            </p>
          )}

          <p className="mt-2 text-[10px] sm:text-[11.5px] text-ink-faint">
            출처: {plan.sourceLabel}
          </p>
        </div>
      )}
    </article>
  );
}

/* ────────────────────────────── 탐색기 본체 ────────────────────────────── */

export default function TelecomExplorer({
  initialTab = "plans",
}: {
  /** URL의 ?tab= 값 — /telecom?tab=cards처럼 특정 탭으로 바로 들어온다 */
  initialTab?: TelecomTabId;
}) {
  const [tab, setTab] = useState<TelecomTabId>(initialTab);

  // ① 제휴카드 필터
  const [carrier, setCarrier] = useState<TelecomCardFilter>("all");
  const [spend, setSpend] = useState<number>(500000);

  // ② 알뜰폰 필터
  const [segment, setSegment] = useState<"all" | MvnoSegmentId>("all");
  const [months, setMonths] = useState<12 | 24>(12);

  const cardRanking = useMemo(() => rankTelecomCards(carrier, spend), [carrier, spend]);
  const qualifiedCount = cardRanking.filter((item) => item.tier).length;

  const mvnoRanking = useMemo(() => rankMvnoPlans(segment, months), [segment, months]);

  const mvnoInsight = useMemo(() => {
    const large = MVNO_PLANS.filter((plan) => plan.segment === "large");
    const by = (period: number) =>
      [...large].sort((a, b) => mvnoMonthlyAvg(a, period) - mvnoMonthlyAvg(b, period))[0];
    const cheapestPromo = [...large].sort((a, b) => a.promoPrice - b.promoPrice)[0];
    return {
      best12: by(12),
      best24: by(24),
      cheap: cheapestPromo,
    };
  }, []);

  return (
    <section aria-labelledby="telecom-explorer-title" className="mx-auto max-w-6xl px-5 sm:px-8">
      <h2 id="telecom-explorer-title" className="sr-only">
        2026년 12월 통신비 비교 — 일반 통신사 요금 · 알뜰폰 요금 · 제휴카드 · 인터넷+TV 결합
      </h2>

      {/* 탭 */}
      <div
        role="tablist"
        aria-label="통신비 비교 탭"
        className="grid grid-cols-2 gap-1.5 rounded-2xl border border-line bg-paper-card p-1.5 sm:grid-cols-4"
      >
        {TABS.map((item) => {
          const selected = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`telecom-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`telecom-panel-${item.id}`}
              onClick={() => setTab(item.id)}
              className={[
                "flex items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 text-[11.5px] sm:text-[13.5px] lg:text-[14.5px] font-medium transition-colors",
                selected
                  ? "bg-forest text-paper shadow-[0_10px_20px_-16px_rgba(23,33,28,0.8)]"
                  : "bg-paper text-ink-soft hover:bg-mint/50 hover:text-forest",
              ].join(" ")}
            >
              <span aria-hidden="true">{item.emoji}</span>
              <span className="whitespace-nowrap">
                {item.no}. {item.label}
              </span>
              <span
                className={[
                  "tnum rounded-full px-1.5 py-[1px] text-[9.5px] sm:text-[11px]",
                  selected ? "bg-paper/20 text-paper" : "bg-paper-deep text-ink-faint",
                ].join(" ")}
              >
                {item.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* ─────────────── 1. 일반 통신사 요금 패널 ─────────────── */}
      {tab === "plans" && (
        <div
          role="tabpanel"
          id="telecom-panel-plans"
          aria-labelledby="telecom-tab-plans"
          className="mt-2.5"
        >
          <TelecomPlansPanel />
        </div>
      )}

      {/* ─────────────── 4. 인터넷+TV 결합 패널 ─────────────── */}
      {tab === "bundle" && (
        <div
          role="tabpanel"
          id="telecom-panel-bundle"
          aria-labelledby="telecom-tab-bundle"
          className="mt-2.5"
        >
          <TelecomBundlePanel />
        </div>
      )}

      {/* ─────────────── 3. 제휴카드 패널 ─────────────── */}
      {tab === "cards" && (
        <div
          role="tabpanel"
          id="telecom-panel-cards"
          aria-labelledby="telecom-tab-cards"
          className="mt-2.5"
        >
          <div className="rounded-2xl border border-line bg-paper-card px-3 py-3 sm:px-4 sm:py-3.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
              <span className="mr-1 text-[10.5px] sm:text-[12.5px] font-medium tracking-[0.18em] text-forest">
                통신사
              </span>
              {TELECOM_CARD_FILTERS.map((item) => {
                const selected = item.id === carrier;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setCarrier(item.id)}
                    className={[
                      "rounded-full border px-2.5 py-1.5 text-[11.5px] sm:text-[13.5px] transition-colors",
                      selected
                        ? "border-forest bg-forest text-paper"
                        : "border-line-strong bg-paper text-ink-soft hover:border-forest hover:text-forest",
                    ].join(" ")}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1.5 border-t border-line pt-2">
              <span className="mr-1 text-[10.5px] sm:text-[12.5px] font-medium tracking-wider text-ink-faint">
                전월 실적
              </span>
              {TELECOM_SPEND_OPTIONS.map((option) => {
                const selected = option === spend;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSpend(option)}
                    className={[
                      "tnum rounded-full border px-2.5 py-1 text-[11.5px] sm:text-[13.5px] transition-colors",
                      selected
                        ? "border-forest bg-mint/70 text-forest"
                        : "border-line bg-paper text-ink-soft hover:border-forest/60 hover:text-forest",
                    ].join(" ")}
                  >
                    {spendLabel(option)}
                  </button>
                );
              })}
              <span className="tnum ml-auto text-[10.5px] sm:text-[12.5px] text-ink-faint">
                {qualifiedCount}개 카드 · 연회비 차감 실할인 순
              </span>
            </div>

            <p className="mt-2 text-[10.5px] sm:text-[12.5px] leading-relaxed text-ink-faint">
              전월 {spendLabel(spend)}을 쓴다고 가정하고, 연회비를 12로 나눠 뺀{" "}
              <span className="font-medium text-price-deep">진짜 월 체감 할인액</span>이 큰 순서입니다.
              정률(10%·25%) 카드는 한도를 다 채웠을 때 기준입니다.{" "}
              {cardRanking.length - qualifiedCount > 0 &&
                `실적이 모자란 카드 ${cardRanking.length - qualifiedCount}종은 맨 아래에 '실적 미달'로 표시했습니다.`}
            </p>
          </div>

          <div className="mt-2.5 flex flex-col gap-1.5">
            {cardRanking.map((item, index) => (
              <CardRow
                key={`${carrier}-${spend}-${item.card.id}`}
                card={item.card}
                spend={spend}
                rank={item.tier ? index + 1 : 0}
                top={Boolean(item.tier) && index === 0}
              />
            ))}
          </div>

          <div className="mt-3 space-y-1.5 rounded-xl border border-line bg-paper-deep/40 px-3 py-2.5 text-[10px] sm:px-4 sm:text-[11.5px] leading-relaxed text-ink-faint">
            <p>{TELECOM_CARD_BASIS}</p>
            <p>
              카드 할인은 통신요금 자동납부를 등록해야 적용됩니다. 프로모션 금액·기간은 카드사 사정으로
              매월 바뀌며, 직전 6개월 무실적 등 대상 조건이 붙습니다.
            </p>
          </div>
        </div>
      )}

      {/* ─────────────── 2. 알뜰폰 패널 ─────────────── */}
      {tab === "mvno" && (
        <div
          role="tabpanel"
          id="telecom-panel-mvno"
          aria-labelledby="telecom-tab-mvno"
          className="mt-2.5"
        >
          <div className="rounded-2xl border border-line bg-paper-card px-3 py-3 sm:px-4 sm:py-3.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
              <span className="mr-1 text-[10.5px] sm:text-[12.5px] font-medium tracking-[0.18em] text-forest">
                데이터 구간
              </span>
              {MVNO_SEGMENTS.map((item) => {
                const selected = item.id === segment;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    title={item.hint}
                    onClick={() => setSegment(item.id)}
                    className={[
                      "rounded-full border px-2.5 py-1.5 text-[11.5px] sm:text-[13.5px] transition-colors",
                      selected
                        ? "border-forest bg-forest text-paper"
                        : "border-line-strong bg-paper text-ink-soft hover:border-forest hover:text-forest",
                    ].join(" ")}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1.5 border-t border-line pt-2">
              <span className="mr-1 text-[10.5px] sm:text-[12.5px] font-medium tracking-wider text-ink-faint">
                유지 기간
              </span>
              {([12, 24] as const).map((option) => {
                const selected = option === months;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setMonths(option)}
                    className={[
                      "tnum rounded-full border px-3 py-1 text-[11.5px] sm:text-[13.5px] transition-colors",
                      selected
                        ? "border-forest bg-mint/70 text-forest"
                        : "border-line bg-paper text-ink-soft hover:border-forest/60 hover:text-forest",
                    ].join(" ")}
                  >
                    {option}개월
                  </button>
                );
              })}
              <span className="tnum ml-auto text-[10.5px] sm:text-[12.5px] text-ink-faint">
                {mvnoRanking.length}개 요금제 · {months}개월 월평균 실부담 낮은 순
              </span>
            </div>

            <p className="mt-2 text-[10.5px] sm:text-[12.5px] leading-relaxed text-ink-faint">
              프로모션 개월이 지나면 정상 요금으로 오르는 것을 반영해 {months}개월 동안의{" "}
              <span className="font-medium text-price-deep">월평균 실부담</span>으로 줄 세웠습니다. 유심비·eSIM
              발급비·가입비는 넣지 않았습니다.
              {segment !== "all" &&
                ` ${MVNO_SEGMENTS.find((item) => item.id === segment)?.hint}.`}
            </p>
          </div>

          {/* 한눈에: 12개월 vs 24개월 1위 */}
          <div className="mt-2.5 grid gap-2 rounded-2xl border border-forest/20 bg-mint/35 px-3 py-3 sm:grid-cols-2 sm:px-4">
            <div>
              <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.14em] text-forest">
                대용량 71GB+ · 초기 할인만 보면
              </p>
              <p className="mt-1 break-keep text-[12px] sm:text-[14px] text-ink">
                <span className="font-medium">{mvnoInsight.best12.carrier} {mvnoInsight.best12.name}</span>
                <span className="tnum block font-serif text-[19px] sm:text-[22px] leading-tight text-forest-deep">
                  12개월 월평균 {won(mvnoMonthlyAvg(mvnoInsight.best12, 12))}원
                </span>
                <span className="tnum block text-[10px] sm:text-[11.5px] text-ink-soft">
                  {won(mvnoInsight.best12.promoPrice)}원 × {mvnoInsight.best12.promoMonths}개월 → 이후 월{" "}
                  {won(mvnoInsight.best12.regularPrice)}원
                </span>
              </p>
            </div>
            <div className="border-t border-forest/15 pt-2.5 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
              <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.14em] text-forest">
                대용량 71GB+ · 길게 쓰면
              </p>
              <p className="mt-1 break-keep text-[12px] sm:text-[14px] text-ink">
                <span className="font-medium">{mvnoInsight.best24.carrier} {mvnoInsight.best24.name}</span>
                <span className="tnum block font-serif text-[19px] sm:text-[22px] leading-tight text-forest-deep">
                  24개월 월평균 {won(mvnoMonthlyAvg(mvnoInsight.best24, 24))}원
                </span>
                <span className="tnum block text-[10px] sm:text-[11.5px] text-ink-soft">
                  {mvnoInsight.best24.promoTypeLabel} · 25개월째부터 월{" "}
                  {won(mvnoInsight.best24.regularPrice)}원
                </span>
              </p>
            </div>
          </div>

          <div className="mt-2.5 flex flex-col gap-1.5">
            {mvnoRanking.map((plan, index) => (
              <MvnoRow
                key={`${segment}-${months}-${plan.id}`}
                plan={plan}
                months={months}
                rank={index + 1}
                top={index === 0}
              />
            ))}
          </div>

          <div className="mt-3 space-y-1.5 rounded-xl border border-line bg-paper-deep/40 px-3 py-2.5 text-[10px] sm:px-4 sm:text-[11.5px] leading-relaxed text-ink-faint">
            <p>{TELECOM_MVNO_BASIS}</p>
            <p>
              {mvnoInsight.cheap.carrier} {won(mvnoInsight.cheap.promoPrice)}원처럼 7개월짜리 초저가 요금제는 8개월째{" "}
              {won(mvnoInsight.cheap.regularPrice)}원으로 오릅니다. 할인 종료 전에 요금제를 바꾸거나 해지하면 오른
              요금을 내지 않습니다.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
