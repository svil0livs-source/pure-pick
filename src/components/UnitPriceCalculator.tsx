"use client";

import { useState } from "react";
import { formatWon } from "@/data/products";

type Mode = "volume" | "weight" | "length";

const presets: Record<Mode, { a: { price: string; size: string }; b: { price: string; size: string } }> = {
  volume: { a: { price: "18500", size: "1000" }, b: { price: "5400", size: "300" } },
  weight: { a: { price: "13400", size: "1000" }, b: { price: "30600", size: "500" } },
  // 화장지: 같은 30롤·같은 값이라도 1롤이 25m인지 30m인지에 따라 총 길이가 달라진다
  length: { a: { price: "13900", size: "750" }, b: { price: "13900", size: "900" } },
};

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
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  onChange: (next: string) => void;
}) {
  const shown = value.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return (
    <label htmlFor={id} className="block">
      <span className="text-[11px] sm:text-[13px] tracking-wide text-ink-faint">{label}</span>
      <span className="mt-2 flex items-baseline gap-2 border-b border-line-strong pb-2 transition-colors focus-within:border-forest">
        <input
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={shown}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value.replace(/[^\d]/g, "").slice(0, 9))}
          className="tnum w-full bg-transparent font-serif text-[22px] sm:text-[24px] text-ink outline-none placeholder:font-sans placeholder:text-[15px] sm:placeholder:text-[17px] placeholder:text-ink-faint/60"
        />
      </span>
    </label>
  );
}

export default function UnitPriceCalculator() {
  const [mode, setMode] = useState<Mode>("volume");
  const [a, setA] = useState(presets.volume.a);
  const [b, setB] = useState(presets.volume.b);

  const basis = mode === "volume" ? 100 : 10;
  const unitLabel = mode === "volume" ? "100ml당" : mode === "weight" ? "10g당" : "10m당";
  const bulkLabel = mode === "volume" ? "1,000ml 기준" : mode === "weight" ? "100g 기준" : "100m 기준";
  const sizeLabel = mode === "volume" ? "총 용량 (ml)" : mode === "weight" ? "총 용량 (g)" : "총 길이 (m)";
  const pricePlaceholder = mode === "volume" ? "18,500" : mode === "weight" ? "13,400" : "20,500";
  const sizePlaceholder = mode === "volume" ? "1,000" : mode === "weight" ? "500" : "1,800 (롤 수 × 1롤 m)";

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
    setA(presets[next].a);
    setB(presets[next].b);
  }

  function swap() {
    setA(b);
    setB(a);
  }

  function clearAll() {
    setA({ price: "", size: "" });
    setB({ price: "", size: "" });
  }

  /** 미리 넣어 둔 예시 그대로인지 — 그렇면 ‘예시 값’ 배지를 보여 준다 */
  const isSample =
    a.price === presets[mode].a.price &&
    a.size === presets[mode].a.size &&
    b.price === presets[mode].b.price &&
    b.size === presets[mode].b.size;

  return (
    <section id="calculator" className="border-y border-line bg-paper-card/70">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-end">
          <div>
            <p className="eyebrow">단가 계산기</p>
            <h2 className="mt-5 font-serif text-[2rem] leading-tight tracking-[-0.01em] text-ink sm:text-[2.6rem]">
              두 제품, 어느 쪽이 싼가요
            </h2>
          </div>
          <p className="max-w-lg text-[14px] sm:text-[16px] leading-[1.85] text-ink-soft lg:justify-self-end">
            지금 사려는 두 제품의 가격과 용량·총 길이를 넣어 보세요. 100ml·10g·10m당 단가와 차이를 바로
            계산합니다.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-line bg-paper">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-7">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-full border border-line bg-paper-card p-1">
                {(
                  [
                    { id: "volume", label: "ml (액체·젤)" },
                    { id: "weight", label: "g (분말)" },
                    { id: "length", label: "m (화장지)" },
                  ] as { id: Mode; label: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={mode === item.id}
                    onClick={() => switchMode(item.id)}
                    className={[
                      "rounded-full px-3.5 py-1.5 text-[12px] sm:text-[14px] transition-colors",
                      mode === item.id ? "bg-ink text-paper" : "text-ink-soft hover:text-forest",
                    ].join(" ")}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              {isSample && (
                <span className="rounded-full border border-amber-line bg-amber-soft px-2.5 py-1 text-[10.5px] sm:text-[12.5px] text-clay">
                  예시 값으로 계산 중
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 text-[12px] sm:text-[14px]">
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
              },
              {
                key: "B" as const,
                side: b,
                setSide: setB,
                unit: unitB,
              },
            ].map((item) => {
              const best = complete && cheaper === item.key;
              return (
                <div
                  key={item.key}
                  className={["px-5 py-6 sm:px-7", best ? "bg-mint/50" : "bg-paper"].join(" ")}
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <span className="tnum flex h-6 w-6 items-center justify-center rounded-full border border-line-strong text-[11px] sm:text-[13px] text-ink-soft">
                        {item.key}
                      </span>
                      <span className="text-[12px] sm:text-[14px] text-ink-soft">제품 {item.key}</span>
                    </span>
                    {best && (
                      <span className="rounded-full bg-forest px-2.5 py-1 text-[10px] sm:text-[12px] tracking-wide text-paper">
                        더 저렴
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-5">
                    <Field
                      id={`${mode}-${item.key}-price`}
                      label="가격 (원)"
                      value={item.side.price}
                      placeholder={pricePlaceholder}
                      onChange={(next) => item.setSide((prev) => ({ ...prev, price: next }))}
                    />
                    <Field
                      id={`${mode}-${item.key}-size`}
                      label={sizeLabel}
                      value={item.side.size}
                      placeholder={sizePlaceholder}
                      onChange={(next) => item.setSide((prev) => ({ ...prev, size: next }))}
                    />
                  </div>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="tnum font-serif text-[25px] sm:text-[27px] leading-none text-forest">
                      {item.unit > 0 ? formatWon(item.unit) : "—"}
                    </span>
                    <span className="text-[11px] sm:text-[13px] text-ink-faint">
                      {item.unit > 0 ? `원 / ${unitLabel}` : `${unitLabel} 단가`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="border-t border-line bg-paper-deep/60 px-5 py-6 sm:px-7">
            {complete && cheaper ? (
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[14px] sm:text-[16px] leading-relaxed text-ink">
                  {cheaper === "same" ? (
                    <>두 제품의 단가가 같습니다.</>
                  ) : (
                    <>
                      <strong className="font-medium text-forest">{cheaper} 제품</strong>이 {unitLabel}{" "}
                      <strong className="tnum font-medium text-forest">{formatWon(diff)}원</strong> 더
                      쌉니다.
                      <span className="text-ink-soft">
                        {" "}
                        같은 양을 살 때 {diffPct.toFixed(1)}% 차이입니다.
                      </span>
                    </>
                  )}
                </p>
                <div className="rounded-xl border border-line bg-paper px-4 py-3">
                  <p className="text-[10.5px] sm:text-[12.5px] tracking-wide text-ink-faint">{bulkLabel} 같은 양이면</p>
                  <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                    <span className="tnum flex items-baseline justify-center gap-1 rounded-lg bg-paper-deep/80 px-2 py-1.5 text-[12px] sm:text-[14px] text-ink">
                      <span className="font-sans text-[10px] sm:text-[12px] text-ink-faint">A</span>
                      {formatWon(unitA * 10)}원
                    </span>
                    <span className="tnum flex items-baseline justify-center gap-1 rounded-lg bg-paper-deep/80 px-2 py-1.5 text-[12px] sm:text-[14px] text-ink">
                      <span className="font-sans text-[10px] sm:text-[12px] text-ink-faint">B</span>
                      {formatWon(unitB * 10)}원
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-[13px] sm:text-[15px] text-ink-faint">
                두 제품의 가격과 용량·총 길이를 모두 채우면 차이를 계산해 드립니다.
              </p>
            )}
          </div>
        </div>

        <p className="mt-4 text-[11px] sm:text-[13px] text-ink-faint">
          배송비·쿠폰·카드 할인은 계산에 넣지 않았습니다. 단가가 비슷하면 배송 조건과 실제 사용량을 함께
          보세요.
        </p>
      </div>
    </section>
  );
}
