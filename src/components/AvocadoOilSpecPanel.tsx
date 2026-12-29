import {
  avocadoOilKeySpecs,
  avocadoOilPointChips,
  avocadoOilPoints,
  avocadoOilScore,
  avocadoOilSpecItems,
  type OliveOilPoint,
  type OliveOilSpecItem,
  type Product,
} from "@/data/products";

/**
 * 아보카도유 — 카드 안에 ① 엑스트라버진(비정제·냉압착) / 퓨어(정제) / 혼합유(참고) 구분
 * ② 성분·스펙 점수(/10점)와 항목별 내역 ③ 핵심 스펙(유형·원산지·가공·용기)을 바로 보여 준다.
 * 점수는 제품 표기·정보 공개 충실도 기준이며 건강 효과를 보증하지 않는다.
 */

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

/** 아보카도유 유형·용기·인증 배지 */
function AvocadoBadges({ product }: { product: Product }) {
  const spec = product.avocado;
  if (!spec) return null;
  const isEvoo = spec.type === "extra-virgin" || spec.type === "virgin";
  const isBlend = spec.type === "blend";
  return (
    <>
      <SpecBadge
        label={
          isBlend
            ? "혼합유(아보카도 51%)"
            : spec.type === "extra-virgin"
              ? "엑스트라버진(비정제)"
              : spec.type === "virgin"
                ? "버진"
                : "정제(퓨어)"
        }
        title={
          isBlend
            ? "아보카도 100%가 아닌 혼합식용유 — 순위에서 뺀 참고 상품"
            : spec.type === "extra-virgin"
              ? "열을 가하지 않고 짜낸 비정제·냉압착 아보카도유 — 생식·드레싱용"
              : spec.type === "virgin"
                ? "버진 등급 아보카도유"
                : "압착 후 정제한 아보카도유 — 발연점이 높아 튀김·부침 등 고열 조리용"
        }
        tone={isBlend ? "warn" : isEvoo ? "ok" : "neutral"}
      />
      <SpecBadge
        label={spec.containerLabel}
        title={
          spec.container === "dark-glass"
            ? "짙은 차광 유리병 — 빛 차단에 유리"
            : spec.container === "glass"
              ? "유리병 — 녹색·투명이거나 색이 옅어 차광 점수 일부만 반영"
              : spec.container === "can"
                ? "빛을 막는 캔·스프레이 용기"
                : spec.container === "plastic"
                  ? "플라스틱(PET) 용기 — 빛·산소에 취약해 감점"
                  : "용기 재질·색 미확인"
        }
        tone={spec.container === "dark-glass" ? "ok" : spec.container === "unknown" || spec.container === "plastic" ? "warn" : "neutral"}
      />
      {spec.certification && (
        <SpecBadge label={spec.certification} title="제품에 표기된 인증·표기" tone="ok" />
      )}
    </>
  );
}

/** 카드(접힌 행)에 붙는 요약 — 구분 배지 · 성분·스펙 점수와 내역 · 핵심 스펙 한 줄 */
export function AvocadoOilSpecSummary({ product }: { product: Product }) {
  if (product.category !== "avocado-oil") return null;
  const spec = product.avocado;
  if (!spec) return null;
  const score = avocadoOilScore(product).score;
  const chips = avocadoOilPointChips(product);
  const keySpecs = avocadoOilKeySpecs(product);

  return (
    <div className="mt-1.5">
      <div className="flex flex-wrap items-center gap-1">
        <AvocadoBadges product={product} />
        <span
          title="유형(3점)·원물·가공(2점)·원산지·품종(2점)·용기(2점)·인증(1점)을 더한 성분·스펙 점수 (최대 10점)"
          className="inline-flex items-center gap-1 rounded-full border border-forest bg-forest px-1.5 py-[1px] text-[9px] sm:text-[11px] font-medium text-paper"
        >
          성분·스펙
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
        성분·스펙 점수 {score} / 10점 내역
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
export function AvocadoOilSpecDetail({ product }: { product: Product }) {
  if (product.category !== "avocado-oil") return null;
  const spec = product.avocado;
  if (!spec) return null;
  const { score } = avocadoOilScore(product);
  return (
    <div className="mt-2.5 overflow-hidden rounded-xl border border-line">
      <SpecTable
        items={avocadoOilSpecItems(product)}
        subtitle={`아보카도유 스펙 확인 · ${score}/10점${
          spec.type === "blend" ? " · 혼합유(순위 제외)" : ""
        }`}
      />
      <PointsAndNote
        points={avocadoOilPoints(product)}
        score={score}
        note="성분·스펙 점수는 유형·등급(엑스트라버진 3 · 버진 2.5 · 퓨어(정제) 2 · 혼합 0점) · 원물·가공 표기(아보카도 100% + 냉압착·비정제 또는 정제 표기 2 · 100%만 1.5 · 미표기 0.5점) · 원산지·품종(단일 품종 2 · 단일 원산지 1.5 · 혼합·미표기 1점) · 용기(짙은 차광 유리 2 · 녹색·투명 유리·캔 1.5 · 플라스틱 0.5점) · 인증·표기(1점)의 합이며, 제품 표기·정보 공개 충실도 기준입니다. 건강 효과를 보증하지 않습니다."
        source={spec.source}
      />
    </div>
  );
}
