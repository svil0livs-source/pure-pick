import {
  keyboardKeySpecs,
  keyboardPointChips,
  keyboardPoints,
  keyboardScore,
  keyboardSpecItems,
  type OliveOilPoint,
  type OliveOilSpecItem,
  type Product,
} from "@/data/products";

/**
 * 키보드 — 카드 안에 ① 분류(기계식·정전용량 무접점·광축/자석축·펜타그래프)와 정품/해외구매·PBT·핫스왑 배지
 * ② 완성도 점수(/10점)와 항목별 내역 ③ 핵심 스펙(분류·배열·연결·키캡)을 바로 보여 준다.
 * 점수는 제품 표기·정보 공개 기준이며 실제 타건감·내구성을 보증하지 않는다.
 */

const KIND_TITLE: Record<string, string> = {
  mechanical: "기계식 — 스위치가 금속 접점으로 입력을 인식하고, 가스켓·흡음재·핫스왑으로 타건감을 다듬는 방식",
  capacitive: "정전용량 무접점(Topre) — 전기 용량 변화로 인식하는 방식. 정숙하고 수명이 길며 PBT 염료승화 키캡을 씁니다",
  optical: "광축 — 빛으로 입력을 읽는 무접점 방식. 감도 0.1~4.0mm 조절과 래피드트리거를 지원합니다",
  hall: "자석축(Hall) — 자석의 위치로 누르는 깊이를 연속으로 읽는 아날로그 방식. 감도·래피드트리거를 키별로 설정합니다",
  scissor: "펜타그래프 — 노트북처럼 얇은 키가 지지대로 눌리는 사무용 방식. 얇고 조용하며 멀티페어링에 강합니다",
  membrane: "멤브레인 — 러버돔이 눌린 위치를 금속 접점으로 읽는 방식. 조용하고 저렴하지만 타건감·수명은 기계식과 다릅니다",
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

/** 키보드 컬러 칩 — 제품명·스펙에 적힌 대표 컬러를 색점과 함께 보여 준다 */
function ColorChip({ color, colorHex }: { color: string; colorHex?: string }) {
  return (
    <span
      title={`대표 컬러: ${color}`}
      className="inline-flex items-center gap-1 rounded-full border border-line-strong bg-paper-card px-1.5 py-[1px] text-[9px] sm:text-[11px] font-medium text-ink"
    >
      <span
        aria-hidden="true"
        className="h-2 w-2 rounded-full border border-black/10"
        style={{ backgroundColor: colorHex ?? "#d9d9d9" }}
      />
      {color}
    </span>
  );
}

/** 키보드 분류 · 정품 구분 · 키캡 · 핫스왑 배지 */
function KeyboardBadges({ product }: { product: Product }) {
  const spec = product.keyboard;
  if (!spec) return null;
  const kindLabel =
    spec.kind === "mechanical"
      ? "기계식"
      : spec.kind === "capacitive"
        ? "정전용량 무접점"
        : spec.kind === "optical"
          ? "광축"
          : spec.kind === "hall"
            ? "자석축(Hall)"
            : spec.kind === "membrane"
              ? "멤브레인"
              : "펜타그래프";
  return (
    <>
      {spec.color && <ColorChip color={spec.color} colorHex={spec.colorHex} />}
      <SpecBadge
        label={kindLabel}
        title={KIND_TITLE[spec.kind] ?? spec.kindLabel}
        tone={spec.kind === "mechanical" ? "ok" : spec.kind === "scissor" || spec.kind === "membrane" ? "neutral" : "ok"}
      />
      {spec.origin !== "domestic" && (
        <SpecBadge
          label={spec.origin === "overseas" ? "해외구매" : "병행수입"}
          title={spec.originLabel}
          tone="warn"
        />
      )}
      {spec.keycapTier >= 1 && (
        <SpecBadge label="PBT 키캡" title={`키캡 마모에 강한 PBT — ${spec.keycapLabel}`} tone="ok" />
      )}
      {spec.hotswap && (
        <SpecBadge label="핫스왑" title="납땜 없이 스위치를 교체할 수 있습니다" tone="ok" />
      )}
      {spec.rapidTrigger && (
        <SpecBadge label="래피드트리거" title="손을 떼는 즉시 입력이 끊기는 아날로그 감도 기능" tone="ok" />
      )}
    </>
  );
}

/** 카드(접힌 행)에 붙는 요약 — 분류 배지 · 완성도 점수와 내역 · 핵심 스펙 한 줄 */
export function KeyboardSpecSummary({ product }: { product: Product }) {
  if (product.category !== "keyboard") return null;
  const spec = product.keyboard;
  if (!spec) return null;
  const score = keyboardScore(product).score;
  const chips = keyboardPointChips(product);
  const keySpecs = keyboardKeySpecs(product);

  return (
    <div className="mt-1.5">
      <div className="flex flex-wrap items-center gap-1">
        <KeyboardBadges product={product} />
        <span
          title="타건·구조(4점)·하우징 재질(1점)·연결 방식(1.5점)·키캡(1점)·소프트웨어·리맵(1점)·기능·확장(1점)·보증(0.5점)을 더한 완성도 점수 (최대 10점)"
          className="inline-flex items-center gap-1 rounded-full border border-forest bg-forest px-1.5 py-[1px] text-[9px] sm:text-[11px] font-medium text-paper"
        >
          완성도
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
  source,
}: {
  points: OliveOilPoint[];
  score: number;
  source: string;
}) {
  return (
    <div className="border-t border-line px-3 py-2">
      <p className="text-[9.5px] sm:text-[11.5px] font-medium tracking-[0.14em] text-forest">
        완성도 점수 {score} / 10점 내역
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
        완성도 점수는 ① 타건·구조(4점: 정전용량 무접점 또는 CNC 풀알루미늄+가스켓+다층 흡음재 4.0 · 가스켓+흡음재 3.25 ·
        사무용 최상급 펜타그래프 2.75 · 광축·로우프로파일 기계식 정밀 설계 2.25 · 스텝스컬쳐2·스테빌라이저·흡음재 보강 표준
        기계식 1.75 · 기본 펜타그래프 1.5 · 기본 구조 1.25 · 기본 멤브레인 0.75) ② 하우징 재질(CNC 풀알루미늄 1 · 알루미늄 프레임·상판 0.75 · 플라스틱 0.25)
        ③ 연결 방식(3모드 1.5 · 유선+블루투스 멀티페어링 또는 블루투스+전용 동글 1.25 · 무선 단독 1 · 유선 전용 0.5)
        ④ 키캡(PBT 1 · ABS·미표기 0.5) ⑤ 소프트웨어·리맵(QMK/VIA·ZMK 또는 아날로그 감도까지 설정하는 전용 SW 1 ·
        제조사 리맵·매크로 SW 0.5) ⑥ 기능·확장(래피드트리거·아날로그 0.5 · 8000Hz 0.25 · 핫스왑 0.25 · 노브·터치바
        0.25 · 백라이트 0.25, 합계 최대 1) ⑦ 보증(2년 0.5 · 1년 0.25)을 더한 최대 10점입니다. 배터리 용량은 스펙
        표에만 적고 점수에는 넣지 않았습니다. 제품 표기·정보 공개 기준이며 실제 타건감·내구성을 보증하지 않습니다.
      </p>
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
export function KeyboardSpecDetail({ product }: { product: Product }) {
  if (product.category !== "keyboard") return null;
  const spec = product.keyboard;
  if (!spec) return null;
  const { score } = keyboardScore(product);
  return (
    <div className="mt-2.5 overflow-hidden rounded-xl border border-line">
      <SpecTable items={keyboardSpecItems(product)} subtitle={`키보드 스펙 확인 · ${score}/10점`} />
      <PointsAndNote points={keyboardPoints(product)} score={score} source={spec.source} />
    </div>
  );
}
