"use client";

import { useState } from "react";

const PRESETS = [
  { label: "롯데 LOCA 365 · 월 50만 원", spend: 500000, benefit: 36500, fee: 20000 },
  { label: "신한 Mr.Life · 월 70만 원", spend: 700000, benefit: 34833, fee: 15000 },
  { label: "신한 Deep Oil · 월 70만 원", spend: 700000, benefit: 55000, fee: 10000 },
];

const onlyDigits = (value: string) => Number(value.replace(/[^0-9]/g, "")) || 0;

function formatNumber(value: number) {
  return value.toLocaleString("ko-KR");
}

/**
 * 피킹률 계산 안내 — 공식과 함께 월 결제액·월 혜택·연회비를 넣어 바로 계산해 본다.
 * 계산식은 카드고릴라·카드티라노와 같은
 *   피킹률(%) = (월 혜택 − 연회비 ÷ 12) ÷ 월 결제액 × 100
 */
export default function CardPickingCalculator() {
  const [spend, setSpend] = useState(500000);
  const [benefit, setBenefit] = useState(36500);
  const [fee, setFee] = useState(20000);

  const monthlyFee = fee / 12;
  const net = benefit - monthlyFee;
  const rate = spend > 0 ? (net / spend) * 100 : 0;
  const positive = rate >= 0 && spend > 0;

  return (
    <section
      id="picking-calculator"
      aria-labelledby="picking-calculator-title"
      className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16"
    >
      <p className="eyebrow">피킹률 계산 안내</p>
      <h2
        id="picking-calculator-title"
        className="mt-4 font-serif text-[1.5rem] leading-tight tracking-[-0.01em] text-ink sm:text-[2rem]"
      >
        카드도 ‘피킹률’로 따져보세요
      </h2>
      <p className="mt-3 max-w-2xl break-keep text-[13px] leading-[1.8] text-ink-soft sm:text-[15px]">
        피킹률은 한 달 카드 결제액 가운데 <span className="font-medium text-ink">연회비를 빼고 실제로 돌려받는 혜택의 비율</span>입니다.
        신규 발급 캐시백은 한 번 받고 끝나지만, 피킹률은 카드를 쓰는 내내 따라옵니다.
      </p>

      <div className="mt-6 grid gap-3 lg:grid-cols-[1.05fr_0.95fr]">
        {/* 계산 공식 + 예시 */}
        <div className="rounded-2xl border border-line bg-paper-card px-4 py-5 sm:px-6 sm:py-6">
          <p className="text-[10px] sm:text-[12px] font-medium tracking-[0.16em] text-price-deep">
            피킹률 공식
          </p>
          <p className="tnum mt-3 rounded-xl border border-price-line bg-price-soft/70 px-3 py-3 font-serif text-[14px] sm:text-[17px] leading-snug text-price-deep">
            피킹률(%) = (월 혜택 − 연회비 ÷ 12) ÷ 월 결제액 × 100
          </p>
          <p className="mt-3 text-[11.5px] sm:text-[13.5px] leading-[1.75] text-ink-soft">
            예) 월 50만 원을 쓰고 월 3만 6,500원 할인, 연회비 2만 원인 카드 →
            <span className="tnum block font-medium text-ink">
              (36,500 − 1,667) ÷ 500,000 × 100 = 6.97%
            </span>
          </p>

          <div className="mt-4 border-t border-line pt-4">
            <p className="text-[10px] sm:text-[12px] font-medium tracking-[0.16em] text-forest">
              실수령 캐시백 공식
            </p>
            <p className="tnum mt-2 rounded-xl border border-forest/20 bg-mint/40 px-3 py-2.5 font-serif text-[13.5px] sm:text-[16px] text-forest-deep">
              실수령 = 신규 발급 캐시백 − 연회비
            </p>
            <p className="mt-2 text-[11.5px] sm:text-[13.5px] leading-[1.75] text-ink-soft">
              예) 신한 KaPick 캐시백 25만 원 − 연회비 1만 9,000원 ={" "}
              <span className="font-medium text-forest">실수령 23.1만 원</span>
            </p>
          </div>

          <p className="mt-4 text-[10px] sm:text-[11.5px] leading-relaxed text-ink-faint">
            표의 피킹률은 카드티라노 ‘혜택최대’(월 70만 원 결제·조건 충족·연회비 반영, 2026-12-27~28 기준)를 따랐습니다.
            실제 소비 업종·금액에 따라 달라집니다.
          </p>
        </div>

        {/* 직접 계산해 보기 */}
        <div className="rounded-2xl border border-forest/20 bg-paper-card px-4 py-5 shadow-[0_18px_40px_-32px_rgba(23,33,28,0.45)] sm:px-6 sm:py-6">
          <p className="text-[10px] sm:text-[12px] font-medium tracking-[0.16em] text-forest">
            내 카드로 직접 계산
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setSpend(preset.spend);
                  setBenefit(preset.benefit);
                  setFee(preset.fee);
                }}
                className="rounded-full border border-line bg-paper px-2.5 py-1 text-[10px] sm:text-[11.5px] text-ink-soft transition-colors hover:border-forest hover:text-forest"
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <label className="block">
              <span className="text-[10.5px] sm:text-[12px] text-ink-faint">한 달 카드 사용액 (원)</span>
              <input
                type="text"
                inputMode="numeric"
                value={formatNumber(spend)}
                onChange={(event) => setSpend(onlyDigits(event.target.value))}
                className="tnum mt-1 w-full rounded-xl border border-line-strong bg-paper px-3 py-2 text-right text-[14px] sm:text-[15.5px] text-ink outline-none focus:border-forest"
              />
            </label>
            <label className="block">
              <span className="text-[10.5px] sm:text-[12px] text-ink-faint">한 달 혜택 (원)</span>
              <input
                type="text"
                inputMode="numeric"
                value={formatNumber(benefit)}
                onChange={(event) => setBenefit(onlyDigits(event.target.value))}
                className="tnum mt-1 w-full rounded-xl border border-line-strong bg-paper px-3 py-2 text-right text-[14px] sm:text-[15.5px] text-ink outline-none focus:border-forest"
              />
            </label>
            <label className="block">
              <span className="text-[10.5px] sm:text-[12px] text-ink-faint">연회비 (원)</span>
              <input
                type="text"
                inputMode="numeric"
                value={formatNumber(fee)}
                onChange={(event) => setFee(onlyDigits(event.target.value))}
                className="tnum mt-1 w-full rounded-xl border border-line-strong bg-paper px-3 py-2 text-right text-[14px] sm:text-[15.5px] text-ink outline-none focus:border-forest"
              />
            </label>
          </div>

          <div className="mt-4 rounded-2xl border border-price-line bg-price-soft/60 px-4 py-4">
            <p className="text-[10px] sm:text-[12px] tracking-[0.14em] text-price-deep">예상 피킹률</p>
            <p className="tnum mt-1 font-serif text-[34px] sm:text-[42px] leading-none text-price-deep">
              {spend > 0 ? `${rate.toFixed(2)}%` : "—"}
            </p>
            <p className="tnum mt-2 text-[11px] sm:text-[12.5px] leading-relaxed text-ink-soft">
              {spend > 0 ? (
                <>
                  ({formatNumber(benefit)} − {formatNumber(Math.round(monthlyFee))}) ÷ {formatNumber(spend)} × 100
                  {" = "}
                  <span className="font-medium text-price-deep">{rate.toFixed(2)}%</span>
                </>
              ) : (
                "한 달 카드 사용액을 입력하면 피킹률을 계산합니다."
              )}
            </p>
            <p
              className={[
                "tnum mt-1 text-[11px] sm:text-[12.5px]",
                positive ? "text-forest" : "text-clay",
              ].join(" ")}
            >
              연회비를 뺀 월 실질 혜택 {formatNumber(Math.round(net))}원
              {!positive && spend > 0 ? " · 연회비가 혜택보다 큽니다" : ""}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
