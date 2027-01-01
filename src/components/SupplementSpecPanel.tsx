import {
  formatAmount,
  supplementKeySpecs,
  supplementPoints,
  supplementScore,
  supplementSpecItems,
  type Category,
  type Product,
} from "@/data/products";

/**
 * 영양제 12개 품목 — 카드 안에 ① 100점 만점 ‘영양제 스펙 점수’와 4개 항목 내역
 * ② 핵심 스펙(1회 함량·순도·원료 브랜드·인증·첨가물)을 바로 보여 준다.
 * 점수는 기존 데이터에 표기된 사실만으로 매기며, 표기되지 않은 항목은 0점(미표기)이다.
 */

export function SupplementSpecSummary({ product, category }: { product: Product; category: Category }) {
  if (!product.supplement) return null;
  const { score } = supplementScore(product, category);
  const points = supplementPoints(product, category);
  const keySpecs = supplementKeySpecs(product, category);

  return (
    <div className="mt-1.5">
      <div className="flex flex-wrap items-center gap-1">
        <span
          title="1회분 유효성분 함량·순도(40점)·원료 브랜드·제조 투명성(25점)·제3자 품질 인증·시험(20점)·부원료·첨가물 클린도(15점)를 더한 100점 만점 영양제 스펙 점수"
          className="inline-flex items-center gap-1 rounded-full border border-clay bg-clay px-1.5 py-[1px] text-[9px] sm:text-[11px] font-medium text-paper"
        >
          영양제 스펙
          <span className="tnum opacity-90">{formatAmount(score)}/100점</span>
        </span>
        {points.map((point) => (
          <span
            key={point.key}
            title={`${point.detail} — ${formatAmount(point.point)}/${point.max}점`}
            className={[
              "rounded-full border px-1.5 py-[1px] text-[8.5px] sm:text-[10.5px] leading-tight",
              point.missing
                ? "border-dashed border-amber-line bg-amber-soft/50 text-clay"
                : "border-amber-line bg-amber-soft/70 text-clay",
            ].join(" ")}
          >
            {point.label} {formatAmount(point.point)}/{point.max}
          </span>
        ))}
      </div>
      {keySpecs.length > 0 && (
        <p className="mt-1 break-keep text-[10px] sm:text-[12px] leading-snug text-ink-soft">
          {keySpecs.slice(0, 5).map((item, index) => (
            <span key={`${index}-${item}`}>
              {index > 0 && <span className="mx-1 text-ink-faint">·</span>}
              {item}
            </span>
          ))}
        </p>
      )}
    </div>
  );
}

export function SupplementSpecDetail({ product, category }: { product: Product; category: Category }) {
  if (!product.supplement) return null;
  const { score, missing } = supplementScore(product, category);
  const points = supplementPoints(product, category);
  const items = supplementSpecItems(product, category);

  return (
    <div className="mt-2.5 overflow-hidden rounded-xl border border-line">
      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 border-b border-line bg-paper-deep/50 px-3 py-1.5">
        <p className="text-[9.5px] sm:text-[11.5px] font-medium tracking-[0.14em] text-clay">
          영양제 스펙 확인 · {formatAmount(score)}/100점
        </p>
        <p className="text-[9px] sm:text-[11px] text-ink-faint">
          기존 표기 데이터 기준 · 표기 없는 항목은 0점(미표기)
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
                {confirmed ? item.value : "미표기"}
              </dd>
            </div>
          );
        })}
      </dl>

      <div className="border-t border-line px-3 py-2">
        <p className="text-[9.5px] sm:text-[11.5px] font-medium tracking-[0.14em] text-forest">
          영양제 스펙 점수 {formatAmount(score)} / 100점 내역
        </p>
        <div className="mt-1 flex flex-wrap gap-1">
          {points.map((point) => (
            <span
              key={point.key}
              className={[
                "rounded-full border px-2 py-[2px] text-[10px] sm:text-[12px]",
                point.missing
                  ? "border-dashed border-amber-line bg-amber-soft/50 text-clay"
                  : "border-mint-deep bg-mint/40 text-forest",
              ].join(" ")}
            >
              {point.label} {formatAmount(point.point)}/{point.max}
              <span className="ml-1 text-ink-faint">{point.detail}</span>
            </span>
          ))}
        </div>
        <p className="mt-2 text-[9px] sm:text-[11px] leading-relaxed text-ink-faint">
          1회분 유효성분 함량·순도(40점: 1캡슐·1스쿱·1정 기준 순수 유효성분 30점 + 순도 % 10점, 로열젤리는
          10-HDA % 40점(수치 없이 ‘식약처 기준 125%’처럼 배수만 적으면 20점), 100% 품목은 배합 % 40점) · 원료 브랜드·제조 투명성(25점: 특허·글로벌 원료 브랜드 15점 +
          원산지·제조사 공개 10점) · 제3자 품질 인증·시험(20점: 건강기능식품·3자 검사 10점, cGMP·GMP·ISO 8점,
          중금속 검사·GRAS·식약처 공시 5점, 합계 20점까지) · 부원료·첨가물 클린도(15점: 첨가물·부형제 없음 15점,
          기능성 부원료만 10점, 첨가물 있음·정보 미표기 0점)를 더한 점수입니다. 동점이면 순수 함량(mg)이 높은
          순 → 인증 개수가 많은 순 → 그래도 같을 때만 판매 단가가 낮은 순입니다.
        </p>
        {missing.length > 0 && (
          <p className="mt-1 text-[9px] sm:text-[11px] leading-relaxed text-ink-faint">
            미표기로 0점 처리된 항목 · {missing.join(" · ")}
          </p>
        )}
        <p className="mt-1 text-[9px] sm:text-[11px] leading-relaxed text-ink-faint">
          확인 근거 · {product.supplement.source}
        </p>
      </div>
    </div>
  );
}
