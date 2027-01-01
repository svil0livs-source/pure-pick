import {
  isSkincareCategory,
  skincareKeySpecs,
  skincarePointChips,
  skincarePoints,
  skincareScore,
  skincareSpecItems,
  type CategoryId,
  type OliveOilPoint,
  type OliveOilSpecItem,
  type Product,
  type SkincareCategoryId,
  type SkincareSpec,
} from "@/data/products";

/**
 * 스킨케어 4품목(토너·에센스·수분크림·유분크림) — 카드 안에
 * ① 제형·향료·에탄올 배지 ② 성분·스펙 점수(/10점)와 항목별 내역 ③ 핵심 성분·향료·에탄올 한 줄을 보여 준다.
 * 점수는 제품 표기·전성분 공개 충실도 기준이며 효능을 보증하지 않는다.
 */

const SCORE_NOTE: Record<SkincareCategoryId, string> = {
  toner:
    "성분·스펙 점수는 ① 진정·보습 핵심 성분 함량·배치(3) ② 보습·장벽 성분(2) ③ 클린 처방: 무향료·무에탄올(2) ④ 각질·모공 성분(1.5) ⑤ 기능성·저자극 표기(1.5)의 합이며, 제품 표기·정보 공개 충실도 기준입니다. 효능을 보증하지 않습니다.",
  essence:
    "성분·스펙 점수는 ① 핵심 활성 함량·배치(3.5) ② 보습·장벽·항산화 성분(2) ③ 클린 처방(1.5) ④ 기능성(1.5) ⑤ 저자극·비건·원료사 표기(1.5)의 합이며, 제품 표기·정보 공개 충실도 기준입니다. 효능을 보증하지 않습니다.",
  moisturizer:
    "성분·스펙 점수는 ① 수분 공급 성분(3) ② 장벽 성분(2.5) ③ 클린 처방(1.5) ④ 저자극·비건·기능성 표기(1.5) ⑤ 수분 제형 적합도(1.5)의 합이며, 제품 표기·정보 공개 충실도 기준입니다. 효능을 보증하지 않습니다.",
  "oil-cream":
    "성분·스펙 점수는 ① 보습 지질(3) ② 장벽·재생 성분(2.5) ③ 클린 처방(1.5) ④ 저자극·기능성·인증 표기(1.5) ⑤ 고보습·장벽 표기(1.5)의 합이며, 제품 표기·정보 공개 충실도 기준입니다. 효능을 보증하지 않습니다.",
};

const FORM_LABEL: Record<SkincareSpec["form"], string> = {
  water: "토너(워터)",
  essence: "에센스·앰플",
  gel: "젤·수딩크림",
  cream: "수분크림",
  rich: "고지질 크림",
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

function categoryOf(product: Product): SkincareCategoryId | null {
  const id: CategoryId = product.category;
  return isSkincareCategory(id) ? id : null;
}

/** 제형·향료·에탄올 배지 */
function SkincareBadges({ product }: { product: Product }) {
  const spec = product.skincare;
  if (!spec) return null;
  const ethanolTone = spec.ethanol === false ? "ok" : spec.ethanol === true ? "warn" : "neutral";
  const ethanolLabel =
    spec.ethanol === false ? "에탄올 없음" : spec.ethanol === true ? "에탄올 있음" : "에탄올 미확인";
  return (
    <>
      <SpecBadge label={FORM_LABEL[spec.form]} title="전성분·제품 표기로 확인한 제형" tone="neutral" />
      <SpecBadge
        label={spec.fragrance ? "향료 있음" : "무향료"}
        title={spec.fragrance ? (spec.fragranceNote ?? "전성분에 향료(에센셜오일 포함) 표기 있음") : "전성분에 향료·에센셜오일 표기 없음"}
        tone={spec.fragrance ? "warn" : "ok"}
      />
      <SpecBadge
        label={ethanolLabel}
        title={
          spec.ethanol === false
            ? "전성분에 에탄올·변성알코올 표기 없음"
            : spec.ethanol === true
              ? "전성분에 에탄올·변성알코올 표기 있음"
              : "전성분에서 에탄올 표기를 확인하지 못해 클린 처방 점수에서 제외"
        }
        tone={ethanolTone}
      />
    </>
  );
}

/** 카드(접힌 행)에 붙는 요약 — 배지 · 성분·스펙 점수와 내역 · 핵심 스펙 한 줄 */
export function SkincareSpecSummary({ product }: { product: Product }) {
  const categoryId = categoryOf(product);
  if (!categoryId) return null;
  const spec = product.skincare;
  if (!spec) return null;
  const score = skincareScore(product, categoryId).score;
  const chips = skincarePointChips(product, categoryId);
  const keySpecs = skincareKeySpecs(product);

  return (
    <div className="mt-1.5">
      <div className="flex flex-wrap items-center gap-1">
        <SkincareBadges product={product} />
        <span
          title="핵심 성분·보습 성분·클린 처방·기능성 표기 등을 항목별로 더한 성분·스펙 점수 (최대 10점)"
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
export function SkincareSpecDetail({ product }: { product: Product }) {
  const categoryId = categoryOf(product);
  if (!categoryId) return null;
  const spec = product.skincare;
  if (!spec) return null;
  const { score } = skincareScore(product, categoryId);
  return (
    <div className="mt-2.5 overflow-hidden rounded-xl border border-line">
      <SpecTable
        items={skincareSpecItems(product)}
        subtitle={`${product.category === "oil-cream" ? "유분크림" : product.category === "moisturizer" ? "수분크림" : product.category === "toner" ? "토너" : "에센스"} 스펙 확인 · ${score}/10점`}
      />
      <PointsAndNote
        points={skincarePoints(product, categoryId)}
        score={score}
        note={SCORE_NOTE[categoryId]}
        source={spec.source}
      />
    </div>
  );
}
