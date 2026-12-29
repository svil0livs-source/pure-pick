"use client";

import { useMemo, useState } from "react";
import {
  MVNO_PLANS,
  MVNO_SEGMENTS,
  MVNO_SEGMENT_LABEL,
  PLAN_BUCKETS,
  PLAN_KIND_LABEL,
  TELECOM_CARDS,
  bestCarrierPlan,
  cardMonthlyDiscount,
  mvnoMonthlyAvg,
  tierForSpend,
  type MvnoNetwork,
  type MvnoPlan,
  type MvnoSegmentId,
  type PlanDataBucket,
  type TelecomCarrierId,
} from "@/data/telecom";

const CARRIER_OPTIONS: { id: TelecomCarrierId; label: string }[] = [
  { id: "skt", label: "SKT" },
  { id: "kt", label: "KT" },
  { id: "lgu", label: "LG U+" },
  { id: "mvno", label: "알뜰폰" },
];

const NETWORK_BY_CARRIER: Record<Exclude<TelecomCarrierId, "mvno">, MvnoNetwork> = {
  skt: "SKT",
  kt: "KT",
  lgu: "LGU+",
};

const BILL_PRESETS = [50000, 70000, 100000];
const SPEND_PRESETS = [300000, 500000, 700000, 1000000, 1200000];

const onlyDigits = (value: string) => Number(value.replace(/[^0-9]/g, "")) || 0;
const fmt = (value: number) => Math.round(value).toLocaleString("ko-KR");

interface CardResult {
  id: string;
  name: string;
  issuer: string;
  carrierLabel: string;
  monthly: number;
  net: number;
  annualFee: number;
  tierMonthly: number;
  mode: "flat" | "rate";
  rate?: number;
  mvnoNote?: string;
}

export default function TelecomSimulator() {
  const [carrier, setCarrier] = useState<TelecomCarrierId>("skt");
  const [bill, setBill] = useState(70000);
  const [spend, setSpend] = useState(500000);
  const [period, setPeriod] = useState<12 | 24>(12);
  const [segment, setSegment] = useState<MvnoSegmentId>("large");
  const [bucket, setBucket] = useState<PlanDataBucket>("mid");

  /** ① 같은 통신사 일반 요금제(선택약정 25% 적용) 중 해당 데이터 구간 최저 */
  const planResult = useMemo(() => {
    if (carrier === "mvno") return null;
    return bestCarrierPlan(carrier, bucket);
  }, [carrier, bucket]);

  // 요금제를 바꾸면 바뀐 통신요금 기준으로 카드 할인을 계산한다
  const cardBaseBill = planResult ? Math.min(bill, planResult.fee) : bill;

  const cardResult = useMemo<CardResult | null>(() => {
    const candidates = TELECOM_CARDS.filter((card) => card.carriers.includes(carrier));
    const results: CardResult[] = [];
    for (const card of candidates) {
      const tier = tierForSpend(card, spend);
      if (!tier) continue;
      const monthly = cardMonthlyDiscount(card, tier, cardBaseBill);
      results.push({
        id: card.id,
        name: card.name,
        issuer: card.issuer,
        carrierLabel: card.carrierLabel,
        monthly,
        net: monthly - card.annualFee / 12,
        annualFee: card.annualFee,
        tierMonthly: tier.monthly,
        mode: card.mode,
        rate: tier.rate ?? card.rate,
        mvnoNote: card.mvnoNote,
      });
    }
    results.sort((a, b) => b.net - a.net);
    return results[0] ?? null;
  }, [carrier, spend, cardBaseBill]);

  const mvnoResult = useMemo<{ plan: MvnoPlan; avg: number } | null>(() => {
    const plans = MVNO_PLANS.filter(
      (plan) =>
        plan.segment === segment &&
        (carrier === "mvno" || plan.network === NETWORK_BY_CARRIER[carrier]),
    );
    if (plans.length === 0) return null;
    const sorted = [...plans].sort(
      (a, b) => mvnoMonthlyAvg(a, period) - mvnoMonthlyAvg(b, period),
    );
    const plan = sorted[0];
    return { plan, avg: mvnoMonthlyAvg(plan, period) };
  }, [carrier, period, segment]);

  const planSavingMonthly = planResult ? bill - planResult.fee : 0;
  const planAnnual = planSavingMonthly * 12;
  const cardAnnual = cardResult ? cardResult.net * 12 : 0;
  const regularAnnual = (planResult ? planAnnual : 0) + cardAnnual;

  const mvnoMonthlySaving = mvnoResult ? bill - mvnoResult.avg : 0;
  const mvnoAnnual = Math.max(mvnoMonthlySaving, 0) * 12;

  const bestAnnual = Math.max(regularAnnual, mvnoAnnual);
  const verdict =
    bestAnnual <= 0
      ? "지금 조건에서는 절약액이 없습니다."
      : regularAnnual > mvnoAnnual
        ? `일반 요금제${planResult ? " + 제휴카드" : " 제휴카드"} 조합이 연 ${fmt(regularAnnual - mvnoAnnual)}원 더 절약합니다.`
        : mvnoAnnual > regularAnnual
          ? `알뜰폰 이동이 연 ${fmt(mvnoAnnual - regularAnnual)}원 더 절약합니다.`
          : "두 방법의 연간 절약액이 같습니다.";

  return (
    <section
      id="telecom-simulator"
      aria-labelledby="telecom-simulator-title"
      className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16"
    >
      <p className="eyebrow">통신비 절약 시뮬레이터</p>
      <h2
        id="telecom-simulator-title"
        className="mt-4 font-serif text-[1.5rem] leading-tight tracking-[-0.01em] text-ink sm:text-[2rem]"
      >
        요금제를 바꿀까, 제휴카드를 붙일까, 알뜰폰으로 옮길까
      </h2>
      <p className="mt-3 max-w-2xl break-keep text-[13px] leading-[1.8] text-ink-soft sm:text-[15px]">
        지금 쓰는 통신사·월 통신비와 카드로 채울 수 있는 전월 실적을 넣으면, ① 같은 통신사 일반
        요금제(선택약정 25% 적용)로 바꿀 때, ② 통신비 제휴카드를 붙일 때, ③ 알뜰폰으로 옮길 때의 연간
        절약액을 나란히 계산해 드립니다. 일반 요금제와 제휴카드는 함께 쓸 수 있고, 알뜰폰 이동은 따로
        비교합니다.
      </p>

      <div className="mt-6 grid gap-3 lg:grid-cols-[1fr_1.05fr]">
        {/* 입력 */}
        <div className="rounded-2xl border border-line bg-paper-card px-4 py-5 sm:px-6 sm:py-6">
          <p className="text-[10px] sm:text-[12px] font-medium tracking-[0.16em] text-forest">
            지금 내 조건
          </p>

          <div className="mt-3">
            <p className="text-[10.5px] sm:text-[12px] text-ink-faint">지금 쓰는 통신사</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {CARRIER_OPTIONS.map((option) => {
                const selected = option.id === carrier;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setCarrier(option.id)}
                    className={[
                      "rounded-full border px-3 py-1.5 text-[11.5px] sm:text-[13.5px] transition-colors",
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
          </div>

          <div className="mt-4 border-t border-line pt-3">
            <p className="text-[10.5px] sm:text-[12px] text-ink-faint">
              쓰는 데이터 구간
              <span className="ml-1.5 text-[9.5px] sm:text-[11px] text-ink-faint">
                (일반 요금제 선택약정 25% 후 최저 비교)
              </span>
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {PLAN_BUCKETS.map((item) => {
                const selected = item.id === bucket;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    title={item.hint}
                    onClick={() => setBucket(item.id as PlanDataBucket)}
                    className={[
                      "whitespace-nowrap rounded-full border px-2.5 py-1.5 text-[11px] sm:text-[13px] transition-colors",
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
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-[10.5px] sm:text-[12px] text-ink-faint">
                현재 월 통신비 (원)
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={fmt(bill)}
                onChange={(event) => setBill(Math.min(onlyDigits(event.target.value), 2000000))}
                className="tnum mt-1 w-full rounded-xl border border-line-strong bg-paper px-3 py-2 text-right text-[14px] sm:text-[15.5px] text-ink outline-none focus:border-forest"
              />
            </label>
            <label className="block">
              <span className="text-[10.5px] sm:text-[12px] text-ink-faint">
                카드로 채울 수 있는 전월 실적 (원)
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={fmt(spend)}
                onChange={(event) => setSpend(Math.min(onlyDigits(event.target.value), 5000000))}
                className="tnum mt-1 w-full rounded-xl border border-line-strong bg-paper px-3 py-2 text-right text-[14px] sm:text-[15.5px] text-ink outline-none focus:border-forest"
              />
            </label>
          </div>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            <span className="mr-1 text-[10px] sm:text-[11.5px] text-ink-faint">통신비</span>
            {BILL_PRESETS.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setBill(value)}
                className="tnum rounded-full border border-line bg-paper px-2.5 py-1 text-[10px] sm:text-[11.5px] text-ink-soft transition-colors hover:border-forest hover:text-forest"
              >
                {fmt(value)}원
              </button>
            ))}
          </div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            <span className="mr-1 text-[10px] sm:text-[11.5px] text-ink-faint">실적</span>
            {SPEND_PRESETS.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setSpend(value)}
                className="tnum rounded-full border border-line bg-paper px-2.5 py-1 text-[10px] sm:text-[11.5px] text-ink-soft transition-colors hover:border-forest hover:text-forest"
              >
                {Math.round(value / 10000)}만 원
              </button>
            ))}
          </div>

          <div className="mt-4 border-t border-line pt-3">
            <p className="text-[10.5px] sm:text-[12px] text-ink-faint">
              알뜰폰으로 바꿀 때 쓸 데이터 구간
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {MVNO_SEGMENTS.filter((item) => item.id !== "all").map((item) => {
                const selected = item.id === segment;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSegment(item.id as MvnoSegmentId)}
                    className={[
                      "whitespace-nowrap rounded-full border px-2.5 py-1.5 text-[11px] sm:text-[13px] transition-colors",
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
          </div>

          <div className="mt-3 border-t border-line pt-3">
            <p className="text-[10.5px] sm:text-[12px] text-ink-faint">알뜰폰 유지 기간</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              {([12, 24] as const).map((option) => {
                const selected = option === period;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setPeriod(option)}
                    className={[
                      "tnum whitespace-nowrap rounded-full border px-3 py-1.5 text-[11.5px] sm:text-[13.5px] transition-colors",
                      selected
                        ? "border-forest bg-mint/70 text-forest"
                        : "border-line-strong bg-paper text-ink-soft hover:border-forest hover:text-forest",
                    ].join(" ")}
                  >
                    {option}개월
                  </button>
                );
              })}
              <span className="min-w-0 flex-1 text-[10px] sm:text-[11.5px] leading-snug text-ink-faint">
                알뜰폰 요금제의 월평균을 이 기간으로 계산합니다
              </span>
            </div>
          </div>
        </div>

        {/* 결과 */}
        <div className="flex flex-col gap-2.5">
          <div className="grid gap-2.5 sm:grid-cols-2">
            {/* ① 일반 통신사 요금제 */}
            <div className="flex flex-col rounded-2xl border border-price-line bg-price-soft/60 px-4 py-4 sm:col-span-2 sm:px-5 sm:py-4">
              <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.14em] text-price-deep">
                ① 일반 통신사 요금제 (선택약정 25% 적용)
              </p>
              {planResult ? (
                <div className="mt-1.5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
                  <div className="min-w-0">
                    <p className="break-keep font-serif text-[15px] sm:text-[17px] leading-snug text-ink">
                      {planResult.plan.name}
                      <span className="ml-1.5 text-[10px] sm:text-[11.5px] text-ink-faint">
                        {PLAN_KIND_LABEL[planResult.plan.kind]}
                      </span>
                    </p>
                    <p className="tnum mt-0.5 text-[10px] sm:text-[11.5px] text-ink-faint">
                      {planResult.plan.dataLabel} · {planResult.plan.callLabel}
                    </p>
                  </div>
                  <div className="shrink-0 sm:text-right">
                    <p className="tnum font-serif text-[24px] sm:text-[30px] leading-none text-price-deep">
                      월 {fmt(planResult.fee)}원
                    </p>
                    <p className="tnum mt-1 text-[10px] sm:text-[11.5px] text-ink-soft">
                      {planSavingMonthly > 0
                        ? `현재 통신비 대비 월 ${fmt(planSavingMonthly)}원 · 연 ${fmt(planAnnual)}원 절약`
                        : planSavingMonthly === 0
                          ? "지금 통신비와 같습니다"
                          : `현재 통신비보다 월 ${fmt(-planSavingMonthly)}원 비쌉니다`}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="mt-2 text-[11.5px] sm:text-[13px] leading-relaxed text-ink-soft">
                  지금 알뜰폰을 쓰고 있다면 일반 통신사 요금제 비교는 지금 쓰는 통신사를 SKT·KT·LG U+로
                  골라서 보세요.
                </p>
              )}
            </div>

            {/* ② 제휴카드 */}
            <div className="flex flex-col rounded-2xl border border-price-line bg-price-soft/70 px-4 py-4 sm:px-5 sm:py-5">
              <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.14em] text-price-deep">
                ② 통신비 제휴카드
              </p>
              {cardResult ? (
                <>
                  <p className="mt-1.5 break-keep font-serif text-[15px] sm:text-[17px] leading-snug text-ink">
                    {cardResult.name}
                  </p>
                  <p className="mt-0.5 text-[10px] sm:text-[11.5px] text-ink-faint">
                    {cardResult.issuer} · {cardResult.carrierLabel}
                  </p>
                  <p className="tnum mt-3 font-serif text-[28px] sm:text-[34px] leading-none text-price-deep">
                    {cardResult.net >= 0 ? "연 +" : "연 −"}
                    {fmt(Math.abs(cardResult.net) * 12)}원
                  </p>
                  <p className="mt-1 text-[10px] sm:text-[11.5px] text-ink-faint">
                    연회비 차감 기준
                    {planResult && planResult.fee < bill ? ` · 바뀐 요금 ${fmt(cardBaseBill)}원 기준` : ""}
                  </p>
                  <ul className="tnum mt-3 space-y-1 border-t border-price-line pt-2.5 text-[10.5px] sm:text-[12.5px] text-ink-soft">
                    <li>
                      월 할인 {fmt(cardResult.monthly)}원
                      {cardResult.mode === "rate" && cardResult.rate
                        ? ` (통신요금 × ${cardResult.rate}%, 한도 ${fmt(cardResult.tierMonthly)}원)`
                        : ` (한도 ${fmt(cardResult.tierMonthly)}원)`}
                    </li>
                    <li>− 연회비 월 {fmt(cardResult.annualFee / 12)}원</li>
                    <li className="font-medium text-price-deep">
                      = 월 {fmt(cardResult.net)}원 · 연 {fmt(cardResult.net * 12)}원
                    </li>
                  </ul>
                  {cardResult.mvnoNote && (
                    <p className="mt-2 break-keep text-[10px] sm:text-[11.5px] leading-snug text-ink-faint">
                      알뜰폰 대상 · {cardResult.mvnoNote}
                    </p>
                  )}
                </>
              ) : (
                <p className="mt-2 text-[11.5px] sm:text-[13px] leading-relaxed text-ink-soft">
                  전월 실적 {fmt(spend)}원으로는 이 통신사에서 할인되는 제휴카드가 없습니다. 실적 구간을
                  올려 보세요.
                </p>
              )}
            </div>

            {/* ③ 알뜰폰 */}
            <div className="flex flex-col rounded-2xl border border-forest/25 bg-mint/40 px-4 py-4 sm:px-5 sm:py-5">
              <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.14em] text-forest">
                ③ 알뜰폰 이동 ({period}개월 유지)
              </p>
              {mvnoResult ? (
                <>
                  <p className="mt-1.5 break-keep font-serif text-[15px] sm:text-[17px] leading-snug text-ink">
                    {mvnoResult.plan.carrier} {mvnoResult.plan.name}
                  </p>
                  <p className="mt-0.5 text-[10px] sm:text-[11.5px] text-ink-faint">
                    {mvnoResult.plan.network}망 · {mvnoResult.plan.dataLabel}
                  </p>
                  <p className="tnum mt-3 font-serif text-[28px] sm:text-[34px] leading-none text-forest-deep">
                    연 {mvnoMonthlySaving > 0 ? "+" : mvnoMonthlySaving < 0 ? "−" : ""}
                    {fmt(Math.abs(mvnoMonthlySaving) * 12)}원
                  </p>
                  <p className="mt-1 text-[10px] sm:text-[11.5px] text-ink-faint">
                    {MVNO_SEGMENT_LABEL[segment]} · {period}개월 월평균 실부담 기준
                  </p>
                  <ul className="tnum mt-3 space-y-1 border-t border-forest/20 pt-2.5 text-[10.5px] sm:text-[12.5px] text-ink-soft">
                    <li>{period}개월 월평균 실부담 {fmt(mvnoResult.avg)}원</li>
                    <li>현재 월 통신비 {fmt(bill)}원</li>
                    <li className="font-medium text-forest-deep">
                      = 월 {mvnoMonthlySaving >= 0 ? "" : "−"}
                      {fmt(Math.abs(mvnoMonthlySaving))}원 · 연{" "}
                      {mvnoMonthlySaving >= 0 ? "+" : "−"}
                      {fmt(Math.abs(mvnoMonthlySaving) * 12)}원
                    </li>
                  </ul>
                  <p className="mt-2 break-keep text-[10px] sm:text-[11.5px] leading-snug text-ink-faint">
                    {mvnoResult.plan.lifetime
                      ? "평생 할인 요금제라 기간이 지나도 요금이 오르지 않습니다."
                      : `${mvnoResult.plan.promoMonths}개월 프로모션 이후 월 ${fmt(mvnoResult.plan.regularPrice)}원으로 오르는 것을 반영했습니다.`}
                  </p>
                </>
              ) : (
                <p className="mt-2 text-[11.5px] sm:text-[13px] leading-relaxed text-ink-soft">
                  비교할 알뜰폰 요금제가 없습니다.
                </p>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-paper-card px-4 py-3.5 sm:px-5">
            <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.14em] text-ink-faint">
              비교 결과
            </p>
            <p className="mt-1 break-keep font-serif text-[15.5px] sm:text-[18.5px] leading-snug text-ink">
              {verdict}
            </p>
            <p className="mt-2 break-keep text-[10.5px] sm:text-[12px] leading-relaxed text-ink-faint">
              일반 요금제와 제휴카드는 함께 쓸 수 있습니다(카드 할인은 바뀐 요금제 기준으로 계산). 다만
              통신사 제휴카드는 해당 통신사 요금에만 적용되고, 알뜰폰으로 옮기면 알뜰폰 전용 카드(KT
              마이알뜰폰 BC 바로카드, U+알뜰폰 파트너스 삼성카드 등)나 삼성 iD ON(일부 알뜰폰
              사업자)을 따로 써야 합니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
