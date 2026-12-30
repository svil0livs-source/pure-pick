import {
  humidifierKeySpecs,
  humidifierPointChips,
  humidifierPoints,
  humidifierScore,
  humidifierSpecItems,
  type OliveOilPoint,
  type OliveOilSpecItem,
  type Product,
} from "@/data/products";

/**
 * 가습기 — 카드 안에 ① 방식(가열식 · 자연기화식 · 복합식 · 초음파식)과 스테인리스·살균 배지
 * ② 품질 점수(/10점)와 항목별 내역 ③ 핵심 스펙(방식·물통·가습량·수조)을 바로 보여 준다.
 * 점수는 제품 표기·정보 공개 충실도 기준이며 실제 살균력·소음·전기요금을 보증하지 않는다.
 */

const METHOD_TITLE: Record<string, string> = {
  heating: "물을 끓여 스팀으로 내보내는 가열식 — 백분 없음·살균에 강함, 소비전력 390~800W",
  evaporative: "필터에 물을 적셔 바람으로 말리는 자연기화식 — 전력 8~14W로 적지만 필터 관리 필요",
  hybrid: "초음파 진동자에 가열·UV·자동건조를 더한 복합식 — 전력 85~135W, 대용량 물통",
  ultrasonic: "진동자로 물방울을 분무하는 초음파식 — 가장 저렴하지만 백분·세균 분사 주의",
};

function SpecBadge({ label, title, tone }: { label: string; title: string; tone: "ok" | "warn" | "neutral" }) {
  return (
    <span
      title={title}
      className={[
        "inline-flex items-center gap-1 rounded-full border px-1.5 py-[1px] text-[9px] sm:text-[11px] font-medium",
        tone === "ok"
          ? "border-forest bg-mint text-forest"
          : tone === "warn"
            ? "border-amber-line bg-amber-soft text-clay"
            : "border-line-strong bg-paper-deep text-ink-soft",
      ].join(" ")}
    >
      {label}
    </span>
  );
}

/** 가습기 방식 · 수조 소재 · 필터 배지 */
function HumidifierBadges({ product }: { product: Product }) {
  const spec = product.humidifier;
  if (!spec) return null;
  return (
    <>
      <SpecBadge
        label={spec.methodLabel}
        title={METHOD_TITLE[spec.method] ?? spec.methodLabel}
        tone={spec.method === "heating" ? "ok" : spec.method === "ultrasonic" ? "warn" : "neutral"}
      />
      {spec.steelTier >= 1.5 ? (
        <SpecBadge
          label={spec.steelTier >= 2 ? "316 스테인리스" : "스테인리스 수조"}
          title={`물이 닿는 수조 소재 — ${spec.steelLabel}`}
          tone="ok"
        />
      ) : spec.steelTier >= 1 ? (
        <SpecBadge label="스테인리스 부분" title={spec.steelLabel} tone="neutral" />
      ) : (
        <SpecBadge label="수조 재질 미표기" title={spec.steelLabel} tone="warn" />
      )}
      {spec.filterTier >= 1 ? (
        <SpecBadge label="무필터" title="교체형 필터가 없어 주기 소모품비가 들지 않는다" tone="ok" />
      ) : (
        <SpecBadge label="필터 있음" title={spec.filterLabel} tone="neutral" />
      )}
      {spec.cleanTier >= 2 && (
        <SpecBadge label="완벽세척" title={spec.cleanLabel} tone="ok" />
      )}
    </>
  );
}

/** 카드(접힌 행)에 붙는 요약 — 방식 배지 · 품질 점수와 내역 · 핵심 스펙 한 줄 */
export function HumidifierSpecSummary({ product }: { product: Product }) {
  if (product.category !== "humidifier") return null;
  const spec = product.humidifier;
  if (!spec) return null;
  const score = humidifierScore(product).score;
  const chips = humidifierPointChips(product);
  const keySpecs = humidifierKeySpecs(product);

  return (
    <div className="mt-1.5">
      <div className="flex flex-wrap items-center gap-1">
        <HumidifierBadges product={product} />
        <span
          title="방식·살균(3점)·수조 소재(2점)·세척·건조(2점)·물통 용량(1점)·최대 분무량(0.5점)·필터·유지비(1점)·안전장치(0.5점)를 더한 품질 점수 (최대 10점)"
          className="inline-flex items-center gap-1 rounded-full border border-forest bg-forest px-1.5 py-[1px] text-[9px] sm:text-[11px] font-medium text-paper"
        >
          품질
          <span className="tnum opacity-90">{score}/10점</span>
        </span>
        {chips.map((chip) => (
          <span
            key={chip.label}
            className={[
              "rounded-full border px-1.5 py-[1px] text-[8.5px] sm:text-[10.5px] leading-tight",
              chip.missing
                ? "border-dashed border-amber-line bg-amber-soft/50 text-clay"
                : "border-mint-deep bg-mint/40 text-forest",
            ].join(" ")}
          >
            {chip.label} {chip.point}
          </span>
        ))}
      </div>
      <p className="mt-1 break-keep text-[10px] sm:text-[12px] leading-snug text-ink-soft">
        {keySpecs.map((item, index) => (
          <span key={item}>
            {index > 0 && <span className="mx-1 text-ink-faint">·</span>}
            {item}
          </span>
        ))}
      </p>
    </div>
  );
}

function PointsAndNote({
  points,
  score,
  note,
  source,
}: {
  points: OliveOilPoint[];
  score: number;
  note: string;
  source: string;
}) {
  return (
    <div className="border-t border-line px-3 py-2">
      <p className="text-[9.5px] sm:text-[11.5px] font-medium tracking-[0.14em] text-forest">
        품질 점수 {score} / 10점 내역
      </p>
      <div className="mt-1 flex flex-wrap gap-1">
        {points.map((point) => (
          <span
            key={point.label}
            className={[
              "rounded-full border px-2 py-[2px] text-[10px] sm:text-[12px]",
              point.missing
                ? "border-dashed border-amber-line bg-amber-soft/50 text-clay"
                : "border-mint-deep bg-mint/40 text-forest",
            ].join(" ")}
          >
            {point.label} +{point.point}
            <span className="ml-1 text-ink-faint">{point.detail}</span>
          </span>
        ))}
      </div>
      <p className="mt-2 text-[9px] sm:text-[11px] leading-relaxed text-ink-faint">{note}</p>
      <p className="mt-1 text-[9px] sm:text-[11px] leading-relaxed text-ink-faint">확인 근거 · {source}</p>
    </div>
  );
}

function SpecTable({ items, subtitle }: { items: OliveOilSpecItem[]; subtitle: string }) {
  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 border-b border-line bg-paper-deep/50 px-3 py-1.5">
        <p className="text-[9.5px] sm:text-[11.5px] font-medium tracking-[0.14em] text-forest">
          {subtitle}
        </p>
        <p className="text-[9px] sm:text-[11px] text-ink-faint">표기 확인된 값만 · 나머지는 미표기</p>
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
    </>
  );
}

/** 상세 펼침 — 스펙 표와 점수 내역을 항목별로 보여 준다 */
export function HumidifierSpecDetail({ product }: { product: Product }) {
  if (product.category !== "humidifier") return null;
  const spec = product.humidifier;
  if (!spec) return null;
  const { score } = humidifierScore(product);
  return (
    <div className="mt-2.5 overflow-hidden rounded-xl border border-line">
      <SpecTable items={humidifierSpecItems(product)} subtitle={`가습기 스펙 확인 · ${score}/10점`} />
      <PointsAndNote
        points={humidifierPoints(product)}
        score={score}
        note="품질 점수는 ① 방식·살균(가열식 3 · 복합식 2.5 · 자연기화식 2 · 초음파식 1.5, UV살균이 있으면 초음파식 2점) ② 수조 소재(316 스테인리스 2 · 스테인리스 수조 1.5 · 진동자·가열판 등 부분 1 · 미표기·플라스틱 0.5점) ③ 세척·건조(완벽세척+자동건조·자동세척 2 · 1개(+UV) 1.5 · 간편세척 1 · 표기 없음 0.5점) ④ 물통 용량(6L 이상 1 · 4~5.9L 0.75 · 3~3.9L 0.5 · 3L 미만 0.25점) ⑤ 최대 분무량(500cc/h 이상 0.5 · 400~499cc 0.4 · 300~399cc 0.3 · 미표기 0점) ⑥ 필터·유지비(필터 없음 1 · 세척용 필터 0.75 · 교체형 필터 0.5점) ⑦ 안전장치(3개 이상 0.5 · 2개 0.4 · 1개 0.25점)를 더한 최대 10점입니다. 제품 표기·정보 공개 충실도 기준이며 실제 살균력·소음·전기요금을 보증하지 않습니다."
        source={spec.source}
      />
    </div>
  );
}
