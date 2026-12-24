"use client";

import Image from "next/image";
import { useState } from "react";
import { formatWon } from "@/data/products";

type Mode = "volume" | "weight" | "count" | "length";

const presets: Record<Mode, { a: { price: string; size: string }; b: { price: string; size: string } }> = {
  volume: { a: { price: "18500", size: "1000" }, b: { price: "5400", size: "300" } },
  weight: { a: { price: "13400", size: "1000" }, b: { price: "30600", size: "500" } },
  // 알약·캡슐: 한 통 가격을 총 정·캡슐 수로 나눠 1정당 단가를 본다
  count: { a: { price: "18900", size: "60" }, b: { price: "32900", size: "120" } },
  // 화장지: 같은 30롤·같은 값이라도 1롤이 25m인지 30m인지에 따라 총 길이가 달라진다
  length: { a: { price: "13900", size: "750" }, b: { price: "13900", size: "900" } },
};

const EMPTY_SIDE = { price: "", size: "" };

const MODE_CONFIG: Record<
  Mode,
  {
    tab: string;
    /** 모바일에서 한 줄에 들어가도록 짧게 쓰는 이름 */
    shortTab: string;
    basis: number;
    unitLabel: string;
    bulkLabel: string;
    bulkFactor: number;
    sizeLabel: string;
    sizeUnit: string;
    priceExample: string;
    sizeExample: string;
  }
> = {
  volume: {
    tab: "ml (액체·젤)",
    shortTab: "ml",
    basis: 100,
    unitLabel: "100ml당",
    bulkLabel: "1,000ml 기준",
    bulkFactor: 10,
    sizeLabel: "총 용량",
    sizeUnit: "ml",
    priceExample: "예) 18,500",
    sizeExample: "예) 1,000",
  },
  weight: {
    tab: "g (분말)",
    shortTab: "g",
    basis: 10,
    unitLabel: "10g당",
    bulkLabel: "100g 기준",
    bulkFactor: 10,
    sizeLabel: "총 용량",
    sizeUnit: "g",
    priceExample: "예) 13,400",
    sizeExample: "예) 500",
  },
  count: {
    tab: "정·개 (알약)",
    shortTab: "정·개",
    basis: 1,
    unitLabel: "1정당",
    bulkLabel: "100정 기준",
    bulkFactor: 100,
    sizeLabel: "총 개수",
    sizeUnit: "정·캡슐",
    priceExample: "예) 18,900",
    sizeExample: "예) 60",
  },
  length: {
    tab: "m (화장지)",
    shortTab: "m",
    basis: 10,
    unitLabel: "10m당",
    bulkLabel: "100m 기준",
    bulkFactor: 10,
    sizeLabel: "총 길이",
    sizeUnit: "m (롤 수 × 1롤 m)",
    priceExample: "예) 13,900",
    sizeExample: "예) 750",
  },
};

const MODE_ORDER: Mode[] = ["volume", "weight", "count", "length"];

function toNumber(value: string) {
  const cleaned = value.replace(/[^\d.]/g, "");
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
}

function Field({
  id,
  label,
  value,
  placeholder,
  unit,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  unit: string;
  onChange: (next: string) => void;
}) {
  const shown = value.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return (
    <label htmlFor={id} className="block">
      <span className="text-[11px] sm:text-[13px] tracking-wide text-ink-soft">{label}</span>
      <span className="mt-2 flex items-baseline gap-2 border-b-2 border-line-strong pb-2 transition-colors focus-within:border-forest">
        <input
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={shown}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value.replace(/[^\d]/g, "").slice(0, 9))}
          className="tnum w-full min-w-0 bg-transparent font-serif text-[24px] sm:text-[28px] text-ink outline-none placeholder:font-sans placeholder:text-[14px] sm:placeholder:text-[16px] placeholder:text-ink-faint/55"
        />
        <span className="shrink-0 whitespace-nowrap text-[11px] sm:text-[13px] text-ink-faint">{unit}</span>
      </span>
    </label>
  );
}

export default function UnitPriceCalculator() {
  const [mode, setMode] = useState<Mode>("volume");
  const [a, setA] = useState({ ...EMPTY_SIDE });
  const [b, setB] = useState({ ...EMPTY_SIDE });

  const config = MODE_CONFIG[mode];
  const { basis, unitLabel, bulkLabel, bulkFactor, sizeLabel, sizeUnit } = config;

  const priceA = toNumber(a.price);
  const sizeA = toNumber(a.size);
  const priceB = toNumber(b.price);
  const sizeB = toNumber(b.size);

  const unitA = sizeA > 0 && priceA > 0 ? (priceA / sizeA) * basis : 0;
  const unitB = sizeB > 0 && priceB > 0 ? (priceB / sizeB) * basis : 0;

  const complete = unitA > 0 && unitB > 0;
  const cheaper = complete ? (unitA < unitB ? "A" : unitB < unitA ? "B" : "same") : null;
  const diff = complete ? Math.abs(unitA - unitB) : 0;
  const diffPct = complete && Math.max(unitA, unitB) > 0 ? (diff / Math.max(unitA, unitB)) * 100 : 0;

  function switchMode(next: Mode) {
    setMode(next);
    // 모드마다 단위가 달라서, 바꾸면 빈 입력에서 다시 시작한다
    setA({ ...EMPTY_SIDE });
    setB({ ...EMPTY_SIDE });
  }

  function fillExample() {
    setA({ ...presets[mode].a });
    setB({ ...presets[mode].b });
  }

  function swap() {
    setA(b);
    setB(a);
  }

  function clearAll() {
    setA({ ...EMPTY_SIDE });
    setB({ ...EMPTY_SIDE });
  }

  /** 미리 넣어 둔 예시 그대로인지 — 그렇면 ‘예시 값’ 배지를 보여 준다 */
  const isExample =
    a.price === presets[mode].a.price &&
    a.size === presets[mode].a.size &&
    b.price === presets[mode].b.price &&
    b.size === presets[mode].b.size;

  return (
    <section id="calculator" className="border-y border-line bg-paper-card/70">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-end">
          <div className="flex items-start gap-3 sm:gap-3.5">
            <Image
              src="/mascot/picky_02_laptop.png"
              width={368}
              height={325}
              alt="노트북으로 단가를 함께 계산하는 순수픽 마스코트 픽이"
              sizes="(min-width: 640px) 64px, 56px"
              className="h-12 w-auto shrink-0 rounded-2xl border border-line-strong/60 shadow-[0_16px_32px_-22px_rgba(30,63,40,0.6)] sm:h-14"
            />
            <div>
              <p className="eyebrow">단가 계산기</p>
              <h2 className="mt-3 break-keep font-serif text-[1.45rem] leading-tight tracking-[-0.01em] text-ink sm:text-[2.3rem]">
                두 제품, 어느 쪽이 싼가요
              </h2>
            </div>
          </div>
          <p className="max-w-lg text-[14px] sm:text-[16px] leading-[1.85] text-ink-soft lg:justify-self-end">
            빈칸에 지금 사려는 두 제품의 결제금액(배송비 포함)과 용량·개수·총 길이를 넣어 보세요. 100ml·10g·1정·10m당
            단가와 차이를 바로 계산합니다. 회색 글씨는 입력 예시일 뿐, 값이 미리 들어가 있지 않습니다.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-line bg-paper shadow-[0_28px_60px_-52px_rgba(30,63,40,0.55)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-7">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex flex-wrap rounded-2xl border border-line bg-paper-card p-1 sm:rounded-full">
                {MODE_ORDER.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={mode === item}
                    aria-label={MODE_CONFIG[item].tab}
                    onClick={() => switchMode(item)}
                    className={[
                      "rounded-full px-3 py-1.5 text-[12px] sm:px-3.5 sm:text-[14px] transition-colors",
                      mode === item ? "bg-ink text-paper" : "text-ink-soft hover:text-forest",
                    ].join(" ")}
                  >
                    <span className="sm:hidden">{MODE_CONFIG[item].shortTab}</span>
                    <span className="hidden sm:inline">{MODE_CONFIG[item].tab}</span>
                  </button>
                ))}
              </div>
              {isExample && (
                <span className="rounded-full border border-amber-line bg-amber-soft px-2.5 py-1 text-[10.5px] sm:text-[12.5px] text-clay">
                  예시 값으로 계산 중
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3 text-[12px] sm:text-[14px]">
              <button
                type="button"
                onClick={fillExample}
                className="rounded-full border border-forest/30 bg-mint/50 px-2.5 py-1 text-forest transition-colors hover:border-forest hover:bg-mint"
              >
                예시 값 넣어 보기
              </button>
              <button
                type="button"
                onClick={swap}
                className="text-ink-soft underline decoration-line-strong underline-offset-4 transition-colors hover:text-forest"
              >
                A ↔ B 바꾸기
              </button>
              <button
                type="button"
                onClick={clearAll}
                className="rounded-full border border-line-strong px-2.5 py-1 text-ink-soft transition-colors hover:border-forest hover:text-forest"
              >
                입력 초기화
              </button>
            </div>
          </div>

          <div className="grid gap-px bg-line sm:grid-cols-2">
            {[
              {
                key: "A" as const,
                side: a,
                setSide: setA,
                unit: unitA,
                price: priceA,
                size: sizeA,
              },
              {
                key: "B" as const,
                side: b,
                setSide: setB,
                unit: unitB,
                price: priceB,
                size: sizeB,
              },
            ].map((item) => {
              const hasResult = item.unit > 0;
              const best = complete && cheaper === item.key;
              return (
                <div
                  key={item.key}
                  className={["px-5 py-6 sm:px-7 sm:py-7", best ? "bg-mint/55" : "bg-paper"].join(" ")}
                >
                  <div className="mb-5 flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2">
                      <span className="tnum flex h-7 w-7 items-center justify-center rounded-full border-2 border-line-strong bg-paper-card text-[12px] sm:text-[14px] font-medium text-ink-soft">
                        {item.key}
                      </span>
                      <span className="text-[13px] sm:text-[15px] font-medium text-ink">제품 {item.key}</span>
                    </span>
                    <span className="text-[10px] sm:text-[12px] text-ink-faint">결제금액과 {sizeLabel}만 입력</span>
                  </div>

                  <div className="grid grid-cols-2 gap-5">
                    <Field
                      id={`${mode}-${item.key}-price`}
                      label="결제금액"
                      unit="원"
                      value={item.side.price}
                      placeholder={config.priceExample}
                      onChange={(next) => item.setSide((prev) => ({ ...prev, price: next }))}
                    />
                    <Field
                      id={`${mode}-${item.key}-size`}
                      label={sizeLabel}
                      unit={sizeUnit}
                      value={item.side.size}
                      placeholder={config.sizeExample}
                      onChange={(next) => item.setSide((prev) => ({ ...prev, size: next }))}
                    />
                  </div>

                  {/* 계산 결과 — 시각적으로 가장 크게 보이도록 별도 박스로 강조 */}
                  <div
                    className={[
                      "mt-6 rounded-2xl border-2 px-4 py-4 transition-all sm:px-5 sm:py-5",
                      hasResult
                        ? best
                          ? "border-forest bg-forest-deep text-paper shadow-[0_24px_46px_-30px_rgba(30,63,40,0.9)]"
                          : "border-line-strong bg-paper-deep text-ink"
                        : "border-dashed border-line-strong bg-paper-deep/40",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p
                        className={[
                          "text-[10px] sm:text-[12px] font-medium tracking-[0.18em]",
                          best ? "text-mint/80" : hasResult ? "text-forest" : "text-ink-faint",
                        ].join(" ")}
                      >
                        {hasResult ? "계산 결과" : "계산 결과 · 입력 대기"}
                      </p>
                      {best && (
                        <span className="rounded-full bg-paper px-2.5 py-1 text-[10px] sm:text-[12px] font-medium text-forest-deep">
                          더 저렴
                        </span>
                      )}
                    </div>
                    <p className="mt-2 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                      <span
                        className={[
                          "tnum font-serif text-[38px] sm:text-[46px] leading-none",
                          hasResult ? (best ? "text-paper" : "text-forest-deep") : "text-ink-faint/70",
                        ].join(" ")}
                      >
                        {hasResult ? formatWon(item.unit) : "—"}
                      </span>
                      <span
                        className={[
                          "text-[12px] sm:text-[14px]",
                          best ? "text-mint/85" : hasResult ? "text-ink-soft" : "text-ink-faint",
                        ].join(" ")}
                      >
                        원 / {unitLabel}
                      </span>
                    </p>
                    {hasResult ? (
                      <p
                        className={[
                          "tnum mt-2 text-[11px] sm:text-[12.5px]",
                          best ? "text-mint/75" : "text-ink-faint",
                        ].join(" ")}
                      >
                        {formatWon(item.price)}원 ÷ {formatWon(item.size)}
                        {sizeUnit.split(" ")[0]} · {bulkLabel}으로 환산하면{" "}
                        <span className={best ? "font-medium text-paper" : "font-medium text-ink-soft"}>
                          {formatWon(item.unit * bulkFactor)}원
                        </span>
                      </p>
                    ) : (
                      <p className="mt-2 text-[11px] sm:text-[12.5px] leading-relaxed text-ink-faint">
                        위에 결제금액과 {sizeLabel}({sizeUnit})을 넣으면 여기에 {unitLabel} 단가가 크게 표시됩니다.
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="border-t border-line bg-paper-deep/60 px-5 py-6 sm:px-7 sm:py-7">
            {complete && cheaper ? (
              <div>
                <div className="rounded-2xl border-2 border-forest/25 bg-forest-deep px-5 py-5 text-paper sm:px-7 sm:py-6">
                  <p className="text-[10px] sm:text-[12px] tracking-[0.24em] text-mint/70">비교 결과</p>
                  {cheaper === "same" ? (
                    <p className="mt-2 font-serif text-[22px] sm:text-[30px] leading-snug text-paper">
                      두 제품의 {unitLabel} 단가가 같습니다.
                    </p>
                  ) : (
                    <>
                      <p className="mt-2 break-keep font-serif text-[22px] sm:text-[32px] leading-[1.3] text-paper">
                        <span className="font-bold text-mint">{cheaper} 제품</span>이 {unitLabel}{" "}
                        <span className="tnum font-bold text-mint">{formatWon(diff)}원</span> 더 쌉니다
                      </p>
                      <p className="mt-2 text-[12px] sm:text-[14px] text-mint/75">
                        같은 양을 살 때{" "}
                        <span className="tnum font-medium text-paper">{diffPct.toFixed(1)}%</span> 차이입니다.
                      </p>
                    </>
                  )}
                  <div className="mt-4 grid gap-2 border-t border-paper/15 pt-4 sm:grid-cols-2">
                    <div className="rounded-xl bg-paper/10 px-3.5 py-2.5">
                      <p className="text-[10px] sm:text-[12px] text-mint/70">{bulkLabel} 같은 양이면 · A</p>
                      <p className="tnum mt-1 font-serif text-[20px] sm:text-[24px] leading-none text-paper">
                        {formatWon(unitA * bulkFactor)}원
                      </p>
                    </div>
                    <div className="rounded-xl bg-paper/10 px-3.5 py-2.5">
                      <p className="text-[10px] sm:text-[12px] text-mint/70">{bulkLabel} 같은 양이면 · B</p>
                      <p className="tnum mt-1 font-serif text-[20px] sm:text-[24px] leading-none text-paper">
                        {formatWon(unitB * bulkFactor)}원
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border-2 border-dashed border-line-strong bg-paper px-5 py-5 text-center sm:px-7 sm:py-6">
                <p className="break-keep text-[12.5px] sm:text-[14.5px] leading-relaxed text-ink-soft">
                  A·B 두 제품의 결제금액과 {sizeLabel}을 모두 넣으면{" "}
                  <span className="font-medium text-forest">{unitLabel} 단가 차이</span>를 크게 보여 드립니다.
                </p>
                <p className="mt-1.5 text-[11px] sm:text-[12.5px] text-ink-faint">
                  처음 시작할 때는 비어 있고, 어디를 넣을지 모르겠으면 위의{" "}
                  <span className="font-medium text-forest">예시 값 넣어 보기</span>를 눌러 보세요.
                </p>
              </div>
            )}
          </div>
        </div>

        <p className="mt-4 text-[11px] sm:text-[13px] text-ink-faint">
          결제금액 칸에는 배송비를 더한 실제 결제금액(판매가 + 배송비)을 넣어 주세요. 쿠폰·카드 할인은 조건이
          사람마다 달라 계산에 넣지 않았습니다. 단가가 비슷하면 배송 조건과 실제 사용량을 함께 보세요.
        </p>
      </div>
    </section>
  );
}
