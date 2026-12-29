import {
  PERFORMANCE_ITEMS,
  PERFORMANCE_STATUS_META,
  type PerformanceCriteria,
  type PerformanceStatus,
} from "@/data/cards";

/**
 * 전월 실적 인정 조건 6칸 그리드.
 * ✅ 포함 / ◐ 일부·조건부 / ❌ 제외(공식 명시) / △ 제외 미명시(포함 해석·확인 권장) / — 무실적
 * 카드 상세(클라이언트)와 단종 카드 섹션(서버)에서 함께 쓰는 순수 표시용 컴포넌트.
 */
export default function PerformanceCriteriaGrid({
  criteria,
  showLegend = true,
}: {
  criteria: PerformanceCriteria;
  showLegend?: boolean;
}) {
  return (
    <div>
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
        {PERFORMANCE_ITEMS.map((item) => {
          const status = criteria[item.key];
          const meta = PERFORMANCE_STATUS_META[status];
          return (
            <div
              key={item.key}
              title={item.hint}
              className={`rounded-lg border px-2.5 py-2 ${meta.boxClass}`}
            >
              <p className="text-[9.5px] sm:text-[11px] leading-tight text-ink-faint">{item.label}</p>
              <p
                className={`mt-0.5 whitespace-nowrap text-[11.5px] sm:text-[13px] font-medium leading-tight ${meta.textClass}`}
              >
                <span aria-hidden="true">{meta.symbol}</span> {meta.label}
              </p>
            </div>
          );
        })}
      </div>

      {criteria.note && (
        <p className="mt-2 break-keep text-[10.5px] sm:text-[12px] leading-relaxed text-ink-soft">
          {criteria.note}
        </p>
      )}

      {showLegend && (
        <p className="mt-1.5 break-keep text-[9.5px] sm:text-[10.5px] leading-relaxed text-ink-faint">
          ✅ 포함 · ◐ 일부·조건부 · ❌ 제외(공식 명시) · △ 제외 미명시(제외 목록에 없어 포함으로 해석 · 카드사 확인 권장) ·
          — 무실적 · 2026-12-29 카드사 공식 상품 안내·상품설명서 원문 기준
        </p>
      )}
    </div>
  );
}

/** 실적 인정 상태 배지 (한 줄 칩) */
export function PerformanceStatusChip({
  status,
  label,
}: {
  status: PerformanceStatus;
  label: string;
}) {
  const meta = PERFORMANCE_STATUS_META[status];
  return (
    <span
      className={`whitespace-nowrap rounded-full border px-2 py-[1px] text-[9.5px] sm:text-[11px] font-medium ${meta.chipClass}`}
    >
      <span aria-hidden="true">{meta.symbol}</span> {label}
    </span>
  );
}
