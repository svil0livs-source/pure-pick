import {
  BEAUTY_SCORE_NOTE,
  beautyKeySpecs,
  beautyPointChips,
  beautyPoints,
  beautyScore,
  beautyScoreLabel,
  beautySpecItems,
  isBeautyDeviceCategory,
  type BeautyCategoryId,
  type OliveOilPoint,
  type OliveOilSpecItem,
  type Product,
} from "@/data/products";

/**
 * 뷰티·케어 3품목(선크림·샴푸·트리트먼트)과 뷰티기기 7품목(고주파·EMS·LED 마스크·물방울 초음파 LDM·집중초음파 HIFU·갈바닉·워터필링) —
 * 카드 안에 ① 성분·스펙 점수(/10점)와 항목별 내역 ② 핵심 스펙 한 줄을 보여 주고,
 * 펼치면 스펙 표와 점수 산정 기준을 보여 준다.
 * 점수는 제품 표기·정보 공개 충실도 기준이며 효능을 보증하지 않는다.
 */

const CATEGORY_TITLE: Record<BeautyCategoryId, string> = {
  sunscreen: "선크림",
  shampoo: "샴푸",
  treatment: "트리트먼트",
  "rf-lifting": "고주파/RF 리프팅",
  "ems-mask": "EMS·미세전류",
  "led-mask": "LED 마스크",
  "ultrasonic-ldm": "초음파 물방울 리프팅(LDM)",
  "hifu-lifting": "집중초음파(HIFU)",
  galvanic: "갈바닉·이온토",
  "ultrasonic-peeler": "워터필링(피지제거)",
};

/** 카드(접힌 행)에 붙는 요약 — 점수와 항목별 내역 · 핵심 스펙 한 줄 */
export function BeautySpecSummary({
  product,
  categoryId,
}: {
  product: Product;
  categoryId: BeautyCategoryId;
}) {
  const { score } = beautyScore(product, categoryId);
  const chips = beautyPointChips(product, categoryId);
  const keySpecs = beautyKeySpecs(product, categoryId);
  const label = beautyScoreLabel(categoryId);

  return (
    <div className="mt-1.5">
      <div className="flex flex-wrap items-center gap-1">
        <span
          title={`${label} (최대 10점) — 품목별 항목 배점 합`}
          className="inline-flex items-center gap-1 rounded-full border border-forest bg-forest px-1.5 py-[1px] text-[9px] sm:text-[11px] font-medium text-paper"
        >
          {isBeautyDeviceCategory(categoryId) ? "스펙" : "성분·스펙"}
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
  label,
}: {
  points: OliveOilPoint[];
  score: number;
  note: string;
  source: string;
  label: string;
}) {
  return (
    <div className="border-t border-line px-3 py-2">
      <p className="text-[9.5px] sm:text-[11.5px] font-medium tracking-[0.14em] text-forest">
        {label} {score} / 10점 내역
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
        <p className="text-[9.5px] sm:text-[11.5px] font-medium tracking-[0.14em] text-forest">{subtitle}</p>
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
export function BeautySpecDetail({
  product,
  categoryId,
}: {
  product: Product;
  categoryId: BeautyCategoryId;
}) {
  const { score } = beautyScore(product, categoryId);
  const label = beautyScoreLabel(categoryId);
  const source =
    categoryId === "sunscreen"
      ? product.sunscreen?.source
      : categoryId === "shampoo"
        ? product.shampoo?.source
        : categoryId === "treatment"
          ? product.treatment?.source
          : product.device?.source;

  return (
    <div className="mt-2.5 overflow-hidden rounded-xl border border-line">
      <SpecTable
        items={beautySpecItems(product, categoryId)}
        subtitle={`${CATEGORY_TITLE[categoryId]} 스펙 확인 · ${score}/10점`}
      />
      <PointsAndNote
        points={beautyPoints(product, categoryId)}
        score={score}
        note={BEAUTY_SCORE_NOTE[categoryId]}
        source={source ?? "제품 표기"}
        label={label}
      />
    </div>
  );
}
