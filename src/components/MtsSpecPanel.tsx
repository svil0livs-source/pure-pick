import {
  MTS_MAX_SCORE,
  mtsSafety,
  mtsSpecItems,
  type Product,
} from "@/data/products";

/**
 * MTS 롤러 스펙 6항목 — 접기 전에도 보이게 카드 안에 붙인다.
 * 판매 페이지에서 확인한 값만 초록으로, 확인하지 못한 항목은 ‘미확인’ 주황으로 표기한다.
 * (추정으로 채우지 않는 것이 이 품목의 비교 원칙)
 */

function GradeBadge({ grade, score }: { grade: string; score: number }) {
  const tone =
    grade === "A"
      ? "border-forest bg-forest text-paper"
      : grade === "B"
        ? "border-forest/40 bg-mint text-forest"
        : "border-amber-line bg-amber-soft text-clay";
  return (
    <span
      title="스펙·정보 공개 점수 — 제품 표기·정보 공개 충실도 기준이며, 의료적·시술 안전성을 보증하지 않습니다"
      className={`inline-flex items-center gap-1 rounded-full border px-1.5 py-[1px] text-[9px] sm:text-[11px] font-medium ${tone}`}
    >
      정보 공개 {grade}
      <span className="tnum opacity-80">
        {score}/{MTS_MAX_SCORE}
      </span>
    </span>
  );
}

export function MtsSpecSummary({ product }: { product: Product }) {
  const spec = product.mts;
  if (!spec) return null;
  const safety = mtsSafety(product);
  const items = mtsSpecItems(product);

  return (
    <div className="mt-1.5">
      <div className="flex flex-wrap items-center gap-1">
        <GradeBadge grade={safety.grade} score={safety.score} />
        {!safety.rankable && (
          <span className="rounded-full border border-amber-line bg-amber-soft px-1.5 py-[1px] text-[9px] sm:text-[11px] font-medium text-clay">
            순위 제외 · {safety.reasons.join(" · ")}
          </span>
        )}
        {safety.rankable && safety.sterilizationUnknown && (
          <span className="rounded-full border border-amber-line bg-amber-soft px-1.5 py-[1px] text-[9px] sm:text-[11px] font-medium text-clay">
            ⚠️ 멸균 미확인
          </span>
        )}
        {safety.rankable && !safety.sterilizationUnknown && (
          <span className="rounded-full border border-mint-deep bg-mint px-1.5 py-[1px] text-[9px] sm:text-[11px] font-medium text-forest">
            멸균 확인
          </span>
        )}
      </div>

      <dl className="mt-1 grid grid-cols-3 gap-1 sm:grid-cols-6">
        {items.map((item) => {
          const confirmed = item.value !== null;
          return (
            <div
              key={item.label}
              className={[
                "min-w-0 rounded-lg border px-1.5 py-1",
                confirmed
                  ? "border-mint-deep bg-mint/30"
                  : "border-dashed border-amber-line bg-amber-soft/40",
              ].join(" ")}
            >
              <dt className="truncate text-[8.5px] sm:text-[10.5px] leading-tight text-ink-faint">{item.label}</dt>
              <dd
                className={[
                  "mt-0.5 break-keep text-[10px] sm:text-[11px] leading-tight",
                  confirmed ? "font-medium text-forest" : "text-clay",
                ].join(" ")}
                title={item.value ?? "미확인"}
              >
                {confirmed ? item.value : "미확인"}
              </dd>
            </div>
          );
        })}
      </dl>
      <p className="mt-1.5 text-[9px] sm:text-[11px] leading-relaxed text-ink-faint">
        스펙·정보 공개 점수는 제품 표기·정보 공개 충실도 기준이며, 의료적·시술 안전성을 보증하지 않습니다.
      </p>
    </div>
  );
}

export function MtsSpecDetail({ product }: { product: Product }) {
  const spec = product.mts;
  if (!spec) return null;
  const safety = mtsSafety(product);
  const items = mtsSpecItems(product);

  return (
    <div className="mt-2.5 overflow-hidden rounded-xl border border-line">
      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 border-b border-line bg-paper-deep/50 px-3 py-1.5">
        <p className="text-[9.5px] sm:text-[11.5px] font-medium tracking-[0.14em] text-forest">
          스펙 확인 · 스펙·정보 공개 점수
        </p>
        <p className="tnum text-[9px] sm:text-[11px] text-ink-faint">
          스펙 {spec.specCheckedOn} · 가격 {spec.priceCheckedOn} 확인
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3">
        {items.map((item) => {
          const confirmed = item.value !== null;
          return (
            <div key={item.label} className="bg-paper-card px-3 py-2">
              <dt className="text-[9.5px] sm:text-[11.5px] leading-tight text-ink-faint">{item.label}</dt>
              <dd
                className={[
                  "mt-0.5 break-keep text-[11.5px] sm:text-[13.5px] leading-snug",
                  confirmed ? "font-medium text-ink" : "text-clay",
                ].join(" ")}
              >
                {confirmed ? item.value : "미확인"}
                {confirmed && (
                  <span className="ml-1 rounded-full bg-mint px-1.5 py-[1px] text-[8.5px] sm:text-[10.5px] text-forest">
                    확인
                  </span>
                )}
              </dd>
            </div>
          );
        })}
      </dl>

      <div className="border-t border-line px-3 py-2">
        <p className="text-[9.5px] sm:text-[11.5px] font-medium tracking-[0.14em] text-forest">
          스펙·정보 공개 점수 {safety.score} / {MTS_MAX_SCORE}점 · 등급 {safety.grade}
        </p>
        <p className="mt-1 text-[9.5px] sm:text-[11.5px] leading-relaxed text-ink-soft">
          이 점수는 제품 표기·정보 공개 충실도 기준이며, 의료적·시술 안전성을 보증하지 않습니다.
        </p>
        <p className="mt-0.5 text-[10px] sm:text-[12px] leading-tight text-ink-faint">
          헤드 교체 ·{" "}
          <span className="text-ink-soft">
            {spec.headReplaceable === null
              ? "미확인"
              : spec.headReplaceable
                ? "교체형(헤드만 따로 구매 가능)"
                : "일체형"}
          </span>
        </p>
        <div className="mt-1 flex flex-wrap gap-1">
          {safety.points.map((point) => (
            <span
              key={point.label}
              className="rounded-full border border-mint-deep bg-mint/40 px-2 py-[2px] text-[10px] sm:text-[12px] text-forest"
            >
              {point.label} +{point.point}
              <span className="ml-1 text-ink-faint">{point.detail}</span>
            </span>
          ))}
          {safety.missing.map((label) => (
            <span
              key={label}
              className="rounded-full border border-dashed border-amber-line bg-amber-soft/50 px-2 py-[2px] text-[10px] sm:text-[12px] text-clay"
            >
              {label} +0
            </span>
          ))}
        </div>

        {!safety.rankable && (
          <p className="mt-2 rounded-lg border border-amber-line bg-amber-soft/70 px-2.5 py-1.5 text-[10.5px] sm:text-[12.5px] leading-relaxed text-ink-soft">
            <span className="mr-1 font-medium text-clay">순위 제외</span>
            {safety.reasons.join(" · ")} — 이 항목이 확인되어야 스펙을 견줄 수 있어 순위표에 올리지
            않았습니다.
          </p>
        )}
        <p className="mt-2 text-[9px] sm:text-[11px] leading-relaxed text-ink-faint">확인 근거 · {spec.specSource}</p>
      </div>
    </div>
  );
}

/** 순위표에서 뺀 상품의 한 줄 사유 — 하단 섹션 카드에 쓴다 */
export function mtsExclusionText(product: Product): string | null {
  const safety = mtsSafety(product);
  if (safety.rankable) return null;
  return safety.reasons.join(" · ");
}
