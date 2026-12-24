import {
  oliveOilEvooKeySpecs,
  oliveOilEvooPointChips,
  oliveOilEvooPoints,
  oliveOilEvooScore,
  oliveOilEvooSpecItems,
  oliveOilFryKeySpecs,
  oliveOilFryPointChips,
  oliveOilFryPoints,
  oliveOilFryScore,
  oliveOilFrySpecItems,
  type OliveOilPoint,
  type OliveOilSpecItem,
  type Product,
} from "@/data/products";

/**
 * 올리브유 — 카드 안에 ① 생식용(엑스트라버진) / 튀김용(퓨어·포마스) 구분
 * ② 성분·스펙 점수(/10점)와 항목별 내역 ③ 핵심 스펙(산도·냉압착·용기 / 등급·정제 비율·용기)을 바로 보여 준다.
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

/** 생식용(엑스트라버진) 배지 — 산도·냉압착·용기·인증 */
function EvooBadges({ product }: { product: Product }) {
  const spec = product.evoo;
  if (!spec) return null;
  return (
    <>
      <SpecBadge
        label="생식용 EVOO"
        title="샐러드·드레싱·공복 음용 등 생으로 먹는 엑스트라버진 올리브유"
        tone="ok"
      />
      <SpecBadge
        label={spec.coldPressed ? "냉압착" : "냉압착 미표기"}
        title={spec.coldPressed ? spec.coldLabel : "라벨에 냉압착·저온 추출 표기가 없는 제품"}
        tone={spec.coldPressed ? "ok" : "warn"}
      />
      <SpecBadge
        label={spec.containerLabel}
        title={
          spec.container === "dark-glass"
            ? "짙은 차광 유리병 — 빛 차단에 유리"
            : spec.container === "glass"
              ? "유리병 — 빛에 덜 안전(투명·옅은 색)"
              : "플라스틱(PET) 용기 — 빛·산소에 취약해 감점"
        }
        tone={spec.container === "dark-glass" ? "ok" : "warn"}
      />
      {spec.certification && (
        <SpecBadge
          label={spec.certification}
          title="유기농 인증 또는 PDO·IGP 원산지 보호 표기"
          tone="ok"
        />
      )}
    </>
  );
}

/** 튀김·고열 조리용 배지 — 등급·용기 */
function FryBadges({ product }: { product: Product }) {
  const spec = product.fry;
  if (!spec) return null;
  const pomace = spec.grade === "pomace";
  const evoo = spec.grade === "evoo";
  return (
    <>
      <SpecBadge
        label={pomace ? "포마스(올리브박)" : evoo ? "엑스트라버진(참고)" : "퓨어(정제+압착)"}
        title={
          pomace
            ? "올리브박에서 기름을 추출해 정제한 등급 — 발연점은 높지만 등급은 퓨어보다 낮음"
            : evoo
              ? "발연점이 낮은 생식용 등급 — 튀김 순위에서 뺀 참고 상품"
              : "정제올리브유에 압착올리브유를 섞은 고온 조리용 등급"
        }
        tone={pomace || evoo ? "warn" : "ok"}
      />
      <SpecBadge
        label={spec.containerLabel}
        title={
          spec.container === "dark-glass" || spec.container === "can"
            ? "빛을 막는 차광 유리·캔 용기"
            : spec.container === "glass"
              ? "유리병 — 투명하거나 색이 옅어 차광 점수 일부만 반영"
              : "플라스틱(PET) — 가볍고 싸지만 빛·산소에 취약해 감점"
        }
        tone={spec.container === "dark-glass" || spec.container === "can" ? "ok" : "warn"}
      />
    </>
  );
}

/** 카드(접힌 행)에 붙는 요약 — 구분 배지 · 성분·스펙 점수와 내역 · 핵심 스펙 한 줄 */
export function OliveOilSpecSummary({ product }: { product: Product }) {
  const isEvoo = product.category === "olive-oil-evoo";
  const isFry = product.category === "olive-oil-frying";
  if (!isEvoo && !isFry) return null;

  const score = isEvoo ? oliveOilEvooScore(product).score : oliveOilFryScore(product).score;
  const chips = isEvoo ? oliveOilEvooPointChips(product) : oliveOilFryPointChips(product);
  const keySpecs = isEvoo ? oliveOilEvooKeySpecs(product) : oliveOilFryKeySpecs(product);

  return (
    <div className="mt-1.5">
      <div className="flex flex-wrap items-center gap-1">
        {isEvoo ? <EvooBadges product={product} /> : <FryBadges product={product} />}
        <span
          title={
            isEvoo
              ? "산도(3점)·냉압착(2점)·품종·원산지(2점)·용기(2점)·인증(1점)을 더한 성분·스펙 점수 (최대 10점)"
              : "등급·발연점(3점)·정제 표기(2점)·용기(2점)·원산지(2점)·인증(1점)을 더한 성분·스펙 점수 (최대 10점)"
          }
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
export function OliveOilSpecDetail({ product }: { product: Product }) {
  const isEvoo = product.category === "olive-oil-evoo";
  const isFry = product.category === "olive-oil-frying";
  if (!isEvoo && !isFry) return null;

  if (isEvoo && product.evoo) {
    const spec = product.evoo;
    const { score } = oliveOilEvooScore(product);
    return (
      <div className="mt-2.5 overflow-hidden rounded-xl border border-line">
        <SpecTable items={oliveOilEvooSpecItems(product)} subtitle={`생식용 엑스트라버진 스펙 확인 · ${score}/10점`} />
        <PointsAndNote
          points={oliveOilEvooPoints(product)}
          score={score}
          note="성분·스펙 점수는 산도(0.2% 이하 3 · 0.21~0.3% 2.5 · 0.31~0.5% 2 · 0.51~0.8% 1.5 · 미표기 1점) · 냉압착·저온 추출 표기(2점) · 품종·원산지(단일 품종 2 · 단일 원산지 1.5 · 혼합 1점) · 용기(차광 유리 2 · 유리 1.5 · 플라스틱 0점) · 유기농·PDO/IGP 인증(1점)의 합이며, 제품 표기·정보 공개 충실도 기준입니다. 건강 효과를 보증하지 않습니다."
          source={spec.source}
        />
      </div>
    );
  }

  if (isFry && product.fry) {
    const spec = product.fry;
    const { score } = oliveOilFryScore(product);
    return (
      <div className="mt-2.5 overflow-hidden rounded-xl border border-line">
        <SpecTable
          items={oliveOilFrySpecItems(product)}
          subtitle={`튀김·고열 조리용 스펙 확인 · ${score}/10점`}
        />
        <PointsAndNote
          points={oliveOilFryPoints(product)}
          score={score}
          note="성분·스펙 점수는 등급·발연점(퓨어·라이트 3 · 포마스 2 · 엑스트라버진 1점) · 정제·추출 투명 표기(퓨어: 정제+압착 비율 공개 2 · 미공개 1 · 포마스 1점) · 용기(차광 유리·캔 2 · 유리 1.5 · 플라스틱 0.5점) · 원산지(단일 2 · 혼합 1점) · HACCP 등 표기(1점)의 합이며, 제품 표기·정보 공개 충실도 기준입니다. 포마스의 용매 추출 여부는 국내 라벨에 별도로 적혀 있지 않아 투명 표기 점수를 낮게 주었습니다. 건강 효과를 보증하지 않습니다."
          source={spec.source}
        />
      </div>
    );
  }

  return null;
}
