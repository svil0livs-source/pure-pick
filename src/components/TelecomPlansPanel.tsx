"use client";

import { useMemo, useState } from "react";
import {
  CARRIER_PLANS,
  GENERAL_CARRIERS,
  GENERAL_CARRIER_LABEL,
  PLAN_BUCKETS,
  TELECOM_PLAN_BASIS,
  planMonthlyWithContract,
  rankCarrierPlans,
  type CarrierPlan,
  type GeneralCarrierId,
  type GeneralPlanKind,
  type PlanDataBucket,
} from "@/data/telecom";

function won(value: number): string {
  return Math.round(value).toLocaleString("ko-KR");
}

const KIND_OPTIONS: { id: "all" | GeneralPlanKind; label: string }[] = [
  { id: "all", label: "전체" },
  { id: "regular", label: "일반 요금제 (선택약정)" },
  { id: "direct", label: "온라인 다이렉트 (무약정)" },
];

function PlanRow({
  plan,
  applyContract,
  rank,
  top,
}: {
  plan: CarrierPlan;
  applyContract: boolean;
  rank: number;
  top: boolean;
}) {
  const [open, setOpen] = useState(false);
  const isDirect = plan.kind === "direct";
  const effective = planMonthlyWithContract(plan, applyContract);
  const contractApplied = applyContract && plan.contractFee != null;
  const savingPerMonth = plan.monthlyFee - effective;
  const saving24 = savingPerMonth * 24;

  return (
    <article
      id={`plan-${plan.id}`}
      className={[
        "group relative scroll-mt-4 overflow-hidden rounded-xl transition-colors sm:scroll-mt-[76px]",
        top
          ? "border-2 border-forest/45 bg-paper-card shadow-[0_16px_34px_-28px_rgba(30,63,40,0.6)]"
          : "border border-line bg-paper-card",
      ].join(" ")}
    >
      <div className="flex flex-col gap-2.5 px-3 py-3 sm:flex-row sm:items-start sm:gap-4 sm:px-4">
        <div className="flex items-center gap-2 sm:w-[72px] sm:shrink-0 sm:flex-col sm:items-start sm:gap-1">
          <span className="tnum font-serif text-[19px] sm:text-[21px] leading-none text-ink-faint">
            {String(rank).padStart(2, "0")}
          </span>
          {top && (
            <span className="whitespace-nowrap rounded-full bg-forest px-2 py-[2px] text-[9px] sm:text-[11px] font-medium tracking-[0.06em] text-paper">
              월 실부담 최저
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
            <span className="text-[10.5px] sm:text-[12.5px] tracking-wide text-ink-faint">
              {GENERAL_CARRIER_LABEL[plan.carrier]}
            </span>
            <span
              className={[
                "whitespace-nowrap rounded-full border px-2 py-[1px] text-[9.5px] sm:text-[11px] font-medium",
                isDirect
                  ? "border-amber-line bg-amber-soft/70 text-clay"
                  : "border-forest/25 bg-mint/60 text-forest",
              ].join(" ")}
            >
              {isDirect ? "온라인 전용 · 무약정 · 선택약정 불가" : "일반 요금제 · 선택약정 25% 가능"}
            </span>
          </div>

          <h3 className="mt-1 font-serif text-[16px] leading-snug text-ink sm:text-[18.5px]">
            <span className="text-ink-faint">{GENERAL_CARRIER_LABEL[plan.carrier]}</span> {plan.name}
          </h3>
          <p className="tnum mt-1 break-keep text-[11.5px] leading-[1.65] text-ink-soft sm:text-[13.5px]">
            {plan.dataLabel} · {plan.callLabel}
          </p>
          <p className="tnum mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[10px] sm:text-[12px] text-ink-faint">
            <span>정가 월 {won(plan.monthlyFee)}원</span>
            {plan.contractFee != null ? (
              <>
                <span aria-hidden="true">→</span>
                <span className="font-medium text-forest">
                  선택약정 25% 월 {won(plan.contractFee)}원
                </span>
                <span aria-hidden="true">·</span>
                <span>월 {won(plan.monthlyFee - plan.contractFee)}원 절약</span>
              </>
            ) : (
              <>
                <span aria-hidden="true">·</span>
                <span>온라인 전용 무약정 (선택약정 25%·단말 지원금 없음)</span>
              </>
            )}
          </p>
        </div>

        <div className="flex items-start justify-between gap-3 rounded-lg bg-paper-deep/40 px-2.5 py-2 sm:w-[196px] sm:shrink-0 sm:flex-col sm:items-end sm:gap-1.5 sm:bg-transparent sm:p-0">
          <div className="text-right">
            <p className="tnum whitespace-nowrap font-serif text-[22px] sm:text-[25px] leading-none text-price-deep">
              {won(effective)}원
            </p>
            <p className="mt-1 text-[9px] sm:text-[10.5px] leading-tight text-ink-faint">
              {contractApplied
                ? "선택약정 25% 적용 월 요금"
                : isDirect
                  ? "무약정 월 요금 (선택약정 불가)"
                  : "월 정가 (선택약정 미적용)"}
            </p>
          </div>
          <div className="text-right">
            {contractApplied ? (
              <>
                <p className="tnum whitespace-nowrap text-[10.5px] sm:text-[12px] font-medium text-forest">
                  24개월 {won(saving24)}원 절약
                </p>
                <p className="tnum mt-0.5 text-[9.5px] sm:text-[10.5px] leading-tight text-ink-faint">
                  정가 {won(plan.monthlyFee)}원 기준
                </p>
              </>
            ) : isDirect ? (
              <p className="tnum whitespace-nowrap text-[10.5px] sm:text-[12px] leading-tight text-ink-soft">
                약정 없음 · 언제든 변경
              </p>
            ) : (
              <p className="tnum whitespace-nowrap text-[10.5px] sm:text-[12px] leading-tight text-ink-faint">
                선택약정 시 월 {won(plan.contractFee ?? plan.monthlyFee)}원
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line/70 px-3 py-2 sm:px-4">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls={`plan-detail-${plan.id}`}
          className="rounded-full border border-line-strong bg-paper px-3 py-1 text-[11px] sm:text-[12.5px] text-ink-soft transition-colors hover:border-forest hover:text-forest"
        >
          {open ? "요금제 조건 접기 ▴" : "요금제 조건 자세히 보기 ▾"}
        </button>
        <a
          href={plan.linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="buy !px-3 !py-1.5 text-[11.5px] sm:text-[13.5px]"
        >
          {plan.linkLabel}
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      {open && (
        <div
          id={`plan-detail-${plan.id}`}
          className="border-t border-line/70 bg-paper-deep/30 px-3 py-3 text-[11.5px] leading-[1.7] sm:px-4 sm:py-4 sm:text-[13.5px]"
        >
          <ul className="space-y-1.5 text-ink-soft">
            <li className="flex gap-1.5">
              <span aria-hidden="true" className="mt-[2px] shrink-0 text-forest">
                ·
              </span>
              <span className="break-keep">
                {isDirect
                  ? "온라인 전용 무약정 요금제입니다. 단말 지원금(공시지원금)과 선택약정 25% 할인을 받을 수 없고, 약정이 없어 중도 해지 위약금도 없습니다."
                  : "일반 요금제입니다. 선택약정 25%는 12개월 또는 24개월 약정 시 월정액의 25%를 할인하며, 공시지원금(단말기 할인)과는 중복 선택할 수 없습니다."}
              </span>
            </li>
            <li className="flex gap-1.5">
              <span aria-hidden="true" className="mt-[2px] shrink-0 text-forest">
                ·
              </span>
              <span className="break-keep">
                선택약정 할인가를 받으려면 12·24개월 약정이 필요하고, 약정 중 해지하면 할인반환금이 청구될 수 있습니다.
              </span>
            </li>
            <li className="flex gap-1.5">
              <span aria-hidden="true" className="mt-[2px] shrink-0 text-forest">
                ·
              </span>
              <span className="break-keep">
                가족결합·요금할인(결합)은 반영하지 않은 금액입니다. 실제 청구액은 결합·부가서비스에 따라 달라집니다.
              </span>
            </li>
            {plan.note && (
              <li className="flex gap-1.5">
                <span aria-hidden="true" className="mt-[2px] shrink-0 text-forest">
                  ·
                </span>
                <span className="break-keep">{plan.note}</span>
              </li>
            )}
          </ul>
          <p className="mt-2 text-[10px] sm:text-[11.5px] text-ink-faint">
            공식 안내: {plan.linkLabel} · 확인일 {plan.checkedAt}
          </p>
        </div>
      )}
    </article>
  );
}

export default function TelecomPlansPanel() {
  const [carrier, setCarrier] = useState<"all" | GeneralCarrierId>("all");
  const [kind, setKind] = useState<"all" | GeneralPlanKind>("all");
  const [applyContract, setApplyContract] = useState(true);

  const ranking = useMemo(
    () => rankCarrierPlans(carrier, kind, applyContract),
    [carrier, kind, applyContract],
  );

  /** 구간별 최저 — 일반 요금제(선택약정 25% 후) vs 온라인 다이렉트(무약정) */
  const bucketBest = useMemo(() => {
    const buckets: PlanDataBucket[] = ["small", "mid", "unlimited"];
    const min = (bucket: PlanDataBucket, planKind: GeneralPlanKind) =>
      CARRIER_PLANS.filter((p) => p.bucket === bucket && p.kind === planKind).sort(
        (a, b) => planMonthlyWithContract(a, true) - planMonthlyWithContract(b, true),
      )[0];
    return buckets.map((bucket) => ({
      bucket,
      label: PLAN_BUCKETS.find((item) => item.id === bucket)?.label ?? bucket,
      regular: min(bucket, "regular"),
      direct: min(bucket, "direct"),
    }));
  }, []);

  const cheapest = ranking[0];
  const contractCount = ranking.filter((p) => p.kind === "regular").length;
  const directCount = ranking.filter((p) => p.kind === "direct").length;

  return (
    <>
      <div className="rounded-2xl border border-line bg-paper-card px-3 py-3 sm:px-4 sm:py-3.5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
          <span className="mr-1 text-[10.5px] sm:text-[12.5px] font-medium tracking-[0.18em] text-forest">
            통신사
          </span>
          {GENERAL_CARRIERS.map((item) => {
            const selected = item.id === carrier;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setCarrier(item.id)}
                className={[
                  "rounded-full border px-3 py-1.5 text-[12px] sm:text-[14px] transition-colors",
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
            요금 유형
          </span>
          {KIND_OPTIONS.map((option) => {
            const selected = option.id === kind;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setKind(option.id)}
                className={[
                  "rounded-full border px-2.5 py-1 text-[11.5px] sm:text-[13.5px] transition-colors",
                  selected
                    ? "border-forest bg-mint/70 text-forest"
                    : "border-line bg-paper text-ink-soft hover:border-forest/60 hover:text-forest",
                ].join(" ")}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line pt-2.5">
          <button
            type="button"
            role="switch"
            aria-checked={applyContract}
            onClick={() => setApplyContract((prev) => !prev)}
            className={[
              "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11.5px] sm:text-[13.5px] font-medium transition-colors",
              applyContract
                ? "border-forest bg-forest text-paper"
                : "border-line-strong bg-paper text-ink-soft hover:border-forest hover:text-forest",
            ].join(" ")}
          >
            <span
              aria-hidden="true"
              className={[
                "relative inline-flex h-[16px] w-[28px] items-center rounded-full transition-colors",
                applyContract ? "bg-paper/35" : "bg-line-strong",
              ].join(" ")}
            >
              <span
                className={[
                  "absolute top-[2px] h-[12px] w-[12px] rounded-full bg-paper shadow transition-transform",
                  applyContract ? "translate-x-[14px]" : "translate-x-[2px]",
                ].join(" ")}
              />
            </span>
            선택약정 25% 할인 적용
          </button>
          <span className="text-[10.5px] sm:text-[12.5px] leading-snug text-ink-faint">
            {applyContract
              ? "일반 요금제는 25% 할인가로, 온라인 다이렉트는 약정이 없어 정가 그대로 비교합니다."
              : "모든 요금제를 정가(월정액) 그대로 비교합니다."}
          </span>
          <span className="tnum ml-auto text-[10.5px] sm:text-[12.5px] text-ink-faint">
            {ranking.length}개 요금제 · 일반 {contractCount} · 다이렉트 {directCount}
          </span>
        </div>

        <p className="mt-2 text-[10.5px] sm:text-[12.5px] leading-relaxed text-ink-faint">
          2026년 7월 SKT(베스트·라이트), 6월 LG U+(데이터플랜·플러스플랜)가 5G·LTE 통합 요금제로 개편되어
          기존 5G 요금제 상당수는 신규 가입이 끝났습니다. 아래는 지금 신규 가입할 수 있는 대표 구간을{" "}
          <span className="font-medium text-price-deep">
            {applyContract ? "선택약정 25% 적용 후 월 요금" : "정가"}
          </span>
          이 낮은 순으로 줄 세운 것입니다.
        </p>
      </div>

      {/* 한눈에: 구간별 최저 — 일반(25% 후) vs 다이렉트 */}
      <div className="mt-2.5 rounded-2xl border border-forest/20 bg-mint/35 px-3 py-3 sm:px-4">
        <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.14em] text-forest">
          구간별 최저 월 요금 · 일반 요금제(선택약정 25% 후) vs 온라인 다이렉트(무약정)
        </p>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          {bucketBest.map((item) => (
            <div
              key={item.bucket}
              className="rounded-xl border border-forest/15 bg-paper-card/80 px-3 py-2.5"
            >
              <p className="text-[10px] sm:text-[12px] font-medium text-ink">{item.label}</p>
              <div className="mt-1.5 space-y-1">
                <p className="tnum break-keep text-[10.5px] sm:text-[12px] leading-snug text-ink-soft">
                  <span className="rounded-full bg-mint/70 px-1.5 py-[1px] text-[9px] sm:text-[10px] font-medium text-forest">
                    일반 25%
                  </span>{" "}
                  {item.regular ? (
                    <>
                      {GENERAL_CARRIER_LABEL[item.regular.carrier]} {item.regular.name}
                      <span className="ml-1 font-serif text-[15px] sm:text-[17px] text-forest-deep">
                        {won(item.regular.contractFee ?? item.regular.monthlyFee)}원
                      </span>
                    </>
                  ) : (
                    "—"
                  )}
                </p>
                <p className="tnum break-keep text-[10.5px] sm:text-[12px] leading-snug text-ink-soft">
                  <span className="rounded-full bg-amber-soft/80 px-1.5 py-[1px] text-[9px] sm:text-[10px] font-medium text-clay">
                    다이렉트
                  </span>{" "}
                  {item.direct ? (
                    <>
                      {GENERAL_CARRIER_LABEL[item.direct.carrier]} {item.direct.name}
                      <span className="ml-1 font-serif text-[15px] sm:text-[17px] text-price-deep">
                        {won(item.direct.monthlyFee)}원
                      </span>
                    </>
                  ) : (
                    "—"
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-2 break-keep text-[10px] sm:text-[11.5px] leading-relaxed text-ink-faint">
          소량·중간 구간은 온라인 다이렉트가 더 싸고, 무제한도 다이렉트가 조금 더 낮은 경우가 있습니다.
          다만 일반 요금제는 휴대폰 구매 시 단말 지원금·가족결합·제휴카드 할인을 함께 받을 수 있어{" "}
          <span className="font-medium text-ink-soft">단말 지원금까지 합친 총액</span>으로 비교해야 합니다.
          {cheapest && applyContract && (
            <>
              {" "}
              지금 필터의 최저는 {GENERAL_CARRIER_LABEL[cheapest.carrier]} {cheapest.name} 월{" "}
              {won(planMonthlyWithContract(cheapest, applyContract))}원입니다.
            </>
          )}
        </p>
      </div>

      <div className="mt-2.5 flex flex-col gap-1.5">
        {ranking.map((plan, index) => (
          <PlanRow
            key={`${carrier}-${kind}-${applyContract}-${plan.id}`}
            plan={plan}
            applyContract={applyContract}
            rank={index + 1}
            top={index === 0}
          />
        ))}
      </div>

      <div className="mt-3 space-y-1.5 rounded-xl border border-line bg-paper-deep/40 px-3 py-2.5 text-[10px] sm:px-4 sm:text-[11.5px] leading-relaxed text-ink-faint">
        <p>{TELECOM_PLAN_BASIS}</p>
        <p>
          일반 요금제의 선택약정 25%는 약정 기간이 필요하고, 다이렉트 요금제는 약정이 없는 대신 선택약정과
          단말 지원금이 없습니다. 가입 전 각 통신사 공식 페이지에서 최신 요금·가입 조건을 확인하세요.
        </p>
      </div>
    </>
  );
}
