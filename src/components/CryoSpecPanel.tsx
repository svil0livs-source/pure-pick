import {
  cryoKeySpecs,
  cryoLine,
  cryoPointChips,
  cryoPoints,
  cryoScore,
  cryoSpecItems,
  type Product,
} from "@/data/products";

/**
 * 크라이오 쿨링 마사지기 — ‘스펙 1점당 얼마’ 대신
 * ① 1개 실결제 가격(배송비 포함) ② 스펙 점수(/10점)와 항목별 내역 ③ 핵심 스펙 요약
 * ④ 유선형/무선형 구분을 카드 안에 바로 보여 준다.
 * 점수는 제품 표기·정보 공개 충실도 기준이며 실제 냉각 성능을 보증하지 않는다.
 */

function LineBadge({ product }: { product: Product }) {
  const line = cryoLine(product);
  if (!line) return null;
  const wired = line === "유선형";
  const desk = wired && (product.cryo?.method ?? "").includes("거치형");
  return (
    <span
      title={
        wired
          ? "전원을 꽂아 방열 팬으로 계속 냉각하는 유선형(어댑터·거치형)"
          : "배터리를 충전해 들고 다니며 쓰는 무선형(휴대용)"
      }
      className={[
        "inline-flex items-center gap-1 rounded-full border px-1.5 py-[1px] text-[9px] sm:text-[11px] font-medium",
        wired
          ? "border-forest bg-mint text-forest"
          : "border-line-strong bg-paper-deep text-ink-soft",
      ].join(" ")}
    >
      {wired ? (desk ? "유선형 · 거치형" : "유선형 · 전원 연결") : "무선형 · 충전식"}
    </span>
  );
}

/** 카드(접힌 행)에 붙는 요약 — 유선형/무선형 · 스펙 점수와 내역 · 핵심 스펙 한 줄 */
export function CryoSpecSummary({ product }: { product: Product }) {
  const spec = product.cryo;
  if (!spec) return null;
  const { score } = cryoScore(product);
  const chips = cryoPointChips(product);
  const keySpecs = cryoKeySpecs(product);

  return (
    <div className="mt-1.5">
      <div className="flex flex-wrap items-center gap-1">
        <LineBadge product={product} />
        <span
          title="냉각 방식·도달 온도·이온토·제조국·A/S 표기를 점수화한 스펙 점수 (최대 10점)"
          className="inline-flex items-center gap-1 rounded-full border border-forest bg-forest px-1.5 py-[1px] text-[9px] sm:text-[11px] font-medium text-paper"
        >
          스펙
          <span className="tnum opacity-90">
            {score}/10점
          </span>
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

/** 상세 펼침 — 스펙 표와 점수 내역을 항목별로 보여 준다 */
export function CryoSpecDetail({ product }: { product: Product }) {
  const spec = product.cryo;
  if (!spec) return null;
  const { score } = cryoScore(product);
  const items = cryoSpecItems(product);
  const points = cryoPoints(product);

  return (
    <div className="mt-2.5 overflow-hidden rounded-xl border border-line">
      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 border-b border-line bg-paper-deep/50 px-3 py-1.5">
        <p className="text-[9.5px] sm:text-[11.5px] font-medium tracking-[0.14em] text-forest">
          스펙 확인 · 스펙 점수 {score}/10점
        </p>
        <p className="text-[9px] sm:text-[11px] text-ink-faint">
          {cryoLine(product) === "유선형"
            ? "전원 연결 · 방열 팬으로 계속 냉각"
            : "충전식 · 휴대용"}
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
          스펙 점수 {score} / 10점 내역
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
          스펙 점수는 냉각 방식(펠티어 3 · 거치형 크라이오셀 2 · 전동 냉각 1점) · 도달 온도 공개(영하 3 · 0~5℃ 2 ·
          6~10℃ 1점) · 이온토 2점 · 제조국 1점 · A/S 1점의 합이며, 제품 표기·정보 공개 충실도 기준입니다. 실제
          냉각 성능이나 피부 효과를 보증하지 않습니다. 온열 모드는 점수에 넣지 않았습니다.
        </p>
        <p className="mt-1 text-[9px] sm:text-[11px] leading-relaxed text-ink-faint">
          확인 근거 · {spec.source}
        </p>
      </div>
    </div>
  );
}
