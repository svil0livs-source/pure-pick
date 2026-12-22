import {
  POTATO_CHIP_TEXTURE_NOTE,
  potatoChipForm,
  potatoChipKeySpecs,
  potatoChipPointChips,
  potatoChipPoints,
  potatoChipScore,
  potatoChipSpecItems,
  potatoChipTexture,
  type Product,
} from "@/data/products";

/**
 * 감자칩 — 카드 안에 ① 생감자/성형감자 구분 ② 성분·스펙 점수(/10점)와 항목별 내역
 * ③ 핵심 스펙(감자 함량·오일·나트륨)을 바로 보여 준다.
 * 점수는 제품 표기·정보 공개 충실도 기준이며 건강 효과를 보증하지 않는다.
 */

function FormBadge({ product }: { product: Product }) {
  const form = potatoChipForm(product);
  if (!form) return null;
  const fresh = form === "생감자";
  return (
    <span
      title={
        fresh
          ? "생감자를 얇게 썰어 그대로 튀긴 생감자칩"
          : "감자플레이크에 전분·유화제를 섞어 성형한 감자칩 (순위 제외 참고)"
      }
      className={[
        "inline-flex items-center gap-1 rounded-full border px-1.5 py-[1px] text-[9px] sm:text-[11px] font-medium",
        fresh
          ? "border-forest bg-mint text-forest"
          : "border-amber-line bg-amber-soft text-clay",
      ].join(" ")}
    >
      {fresh ? "생감자" : "성형감자"}
    </span>
  );
}

/** 식감 배지 — 얇은 칩(얇게 썬 일반 슬라이스) / 케틀칩(소량 배치 저온 튀김) */
function TextureBadge({ product }: { product: Product }) {
  const texture = potatoChipTexture(product);
  if (!texture) return null;
  const thin = texture === "얇은 칩";
  return (
    <span
      title={thin ? POTATO_CHIP_TEXTURE_NOTE.thin : POTATO_CHIP_TEXTURE_NOTE.kettle}
      className={[
        "inline-flex items-center gap-1 rounded-full border px-1.5 py-[1px] text-[9px] sm:text-[11px] font-medium",
        thin
          ? "border-mint-deep bg-paper-card text-forest"
          : "border-line-strong bg-paper-deep text-ink-soft",
      ].join(" ")}
    >
      {texture}
    </span>
  );
}

/** 카드(접힌 행)에 붙는 요약 — 생감자/성형 · 성분·스펙 점수와 내역 · 핵심 스펙 한 줄 */
export function PotatoChipSpecSummary({ product }: { product: Product }) {
  const spec = product.chip;
  if (!spec) return null;
  const { score } = potatoChipScore(product);
  const chips = potatoChipPointChips(product);
  const keySpecs = potatoChipKeySpecs(product);

  return (
    <div className="mt-1.5">
      <div className="flex flex-wrap items-center gap-1">
        <FormBadge product={product} />
        <TextureBadge product={product} />
        <span
          title="원감자 형태·함량(4점)·오일(3점)·전성분 단순성(2점)·100g당 나트륨(1점)을 더한 성분·스펙 점수 (최대 10점)"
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

/** 상세 펼침 — 성분·스펙 표와 점수 내역을 항목별로 보여 준다 */
export function PotatoChipSpecDetail({ product }: { product: Product }) {
  const spec = product.chip;
  if (!spec) return null;
  const { score } = potatoChipScore(product);
  const items = potatoChipSpecItems(product);
  const points = potatoChipPoints(product);

  return (
    <div className="mt-2.5 overflow-hidden rounded-xl border border-line">
      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 border-b border-line bg-paper-deep/50 px-3 py-1.5">
        <p className="text-[9.5px] sm:text-[11.5px] font-medium tracking-[0.14em] text-forest">
          성분·스펙 확인 · {score}/10점
        </p>
        <p className="text-[9px] sm:text-[11px] text-ink-faint">
          오리지널(솔트)만 비교 · 조미 시즈닝 제품 제외
          {spec.texture === "thin" ? " · 얇은 칩" : spec.texture === "kettle" ? " · 케틀칩" : ""}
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
        <p className="mt-2 text-[9px] sm:text-[11px] leading-relaxed text-ink-faint">
          성분·스펙 점수는 원감자 형태·함량(생감자 90% 이상 4 · 80~89% 3 · 60~79% 2 · 성형 0점) · 오일(아보카도·올리브
          3 · 해바라기·홍화 2 · 옥수수·카놀라·미강 1 · 팜올레인유 0점) · 전성분 단순성(감자·오일·소금뿐 2 · 단순 조미
          1 · 합성향료·MSG·감미료·유화제 0점) · 100g당 나트륨(300mg 이하 1 · 301~450mg 0.5 · 451mg 이상 0점)의
          합이며, 제품 표기·정보 공개 충실도 기준입니다. 건강 효과를 보증하지 않습니다.
        </p>
        <p className="mt-1 text-[9px] sm:text-[11px] leading-relaxed text-ink-faint">
          확인 근거 · {spec.source}
        </p>
      </div>
    </div>
  );
}
