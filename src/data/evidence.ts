import {
  activeShort,
  avocadoOilKeySpecs,
  avocadoOilScore,
  beautyKeySpecs,
  beautyScore,
  beautyScoreLabel,
  humidifierKeySpecs,
  humidifierScore,
  keyboardKeySpecs,
  keyboardScore,
  isBeautyCategory,
  isSkincareCategory,
  isScoreValueCategory,
  skincareKeySpecs,
  skincareScore,
  contentDisplay,
  cryoKeySpecs,
  cryoLine,
  cryoScore,
  formatAmount,
  formatWon,
  hairOilScore,
  isSupplementCategory,
  mtsSafety,
  mtsValueUnit,
  oliveOilEvooKeySpecs,
  oliveOilEvooScore,
  oliveOilFryKeySpecs,
  oliveOilFryScore,
  potatoChipKeySpecs,
  potatoChipScore,
  primaryOffer,
  rankModeLabel,
  scoreValuePointPrice,
  spineScore,
  supplementKeySpecs,
  supplementPoints,
  supplementScore,
  type Category,
  type Product,
  type RankModeId,
  type ScoredProduct,
  type BeautyCategoryId,
} from "./products";

/** 뷰티·케어 7품목의 점수 구성 요약 — 카드 근거 문장에 쓴다 */
const BEAUTY_EVIDENCE_BASIS: Record<BeautyCategoryId, string> = {
  sunscreen: "SPF·PA·차단방식·클린 처방·저자극 표기·기능성을",
  shampoo: "탈모완화 기능성·약산성·클린 처방·케어 성분·용량을",
  treatment: "단백질·탈모완화 기능성·클린 처방·헹굼 방식·용량·성분을",
  "rf-lifting": "주파수·출력·복합 에너지·LED·앱·레벨·인증·소모품을",
  "ems-mask": "미세전류·EMS 방식·복합 케어·편의 기능·인증·젤을",
  "led-mask": "LED 개수·파장 구성·복사조도 공개·인증·무게·앱을",
  "ultrasonic-ldm": "주파수·복합 에너지·조작·편의·안전 인증·무게·사용시간을",
  "hifu-lifting": "HIFU 주파수·샷/카트리지·타겟 깊이·복합 에너지·편의·인증을",
  galvanic: "갈바닉·이온 방식·복합 케어·편의 기능·안전 인증·무게를",
  "ultrasonic-peeler": "방식·진동수 공개·헤드·편의·안전 인증·방수·무게를",
};

/** 뷰티·케어 7품목의 점수 대상 한 줄 (예: "유기자차 · SPF50+ PA++++ ...") */
function beautySummary(product: Product): string {
  return (
    product.sunscreen?.summary ??
    product.shampoo?.summary ??
    product.treatment?.summary ??
    product.device?.summary ??
    ""
  );
}

/** 스킨케어 4품목의 성분·스펙 점수 구성 요약 — 카드 근거 문장에 쓴다 */
const SKINCARE_BASIS: Record<"toner" | "essence" | "moisturizer" | "oil-cream", string> = {
  toner: "진정·보습 핵심 성분·보습 성분·클린 처방·각질·모공 성분·기능성 표기를",
  essence: "핵심 활성 함량·배치·보습·장벽 성분·클린 처방·기능성·저자극 표기를",
  moisturizer: "수분 공급·장벽 성분·클린 처방·저자극 표기·수분 제형을",
  "oil-cream": "보습 지질·장벽 재생 성분·클린 처방·저자극 표기·고보습 표기를",
};

/**
 * “왜 이 가격이 진짜 가성비인지” — 카드와 1위 요약에 보여 줄 근거 배지와 한 줄 설명.
 * 새 숫자를 만들지 않고, 이미 화면에 쓰는 함량·단가·점수 계산값만 문장으로 풀어 쓴다.
 */
export interface ValueEvidence {
  /** 한눈에 읽히는 근거 배지 (함량 → 단가 → 점수 순) */
  chips: string[];
  /** 왜 그 가격이 가성비인지 풀어 쓴 한 줄 */
  reason: string;
}

/**
 * 1점당 결제금액으로 가성비를 매기는 품목(스펙 점수 기반)의 ‘점수 + 1점당 가격’ 한 줄.
 *
 * 봄 님 지적(2027-01-02): 상단 고스펙·진짜가성비 1위 카드에서 ‘73,011원 / 스펙 1점’이 제일 크게
 * 먼저 나오고 ‘1대당 679,000원’이 아래 작게 나와 헷갈렸다. 그래서 1점당 값을 쓰는 품목은 모두
 * **가장 큰 숫자를 1대·1개·단위(100ml·10g·1L)당 실결제 가격**으로 통일하고, 스펙 점수와
 * 1점당 결제금액은 그 아래 보조 정보로 내린다(정렬 로직은 그대로 진짜가성비 = 1점당 낮은 순).
 *
 * 점수 기반이 아닌 품목(알로에·비타민C 분말 등 유효성분 단가로 비교하는 품목)은 null을 돌려주고
 * 기존처럼 유효성분 기준 단가를 큰 숫자로 보여 준다.
 */
export interface WinnerScoreInfo {
  /** 점수 이름 (예: "스펙 점수", "성분·스펙 점수", "품질 점수", "완성도 점수", "영양제 스펙 점수") */
  label: string;
  /** 점수 표기 (예: "9.3/10점", "B등급 · 14/16점", "86/100점") */
  scoreText: string;
  /** 스펙 1점당 결제금액 — 0이면 미산출 */
  perPoint: number;
  /** 1점당 값의 이름 (예: "스펙 1점당", "100ml당 스펙 1점당") */
  perPointLabel: string;
}

export function winnerScoreInfo(category: Category, entry: ScoredProduct): WinnerScoreInfo | null {
  const product = entry.product;
  const perPointOf = (value: number) => (value > 0 ? Math.round(value * 10) / 10 : 0);

  if (category.id === "mts-roller") {
    const safety = mtsSafety(product);
    return {
      label: "스펙·정보 공개 점수",
      scoreText: `${safety.grade}등급 · ${safety.score}/16점`,
      perPoint: perPointOf(mtsValueUnit(product, category)),
      perPointLabel: "스펙·정보 공개 점수 1점당",
    };
  }
  if (category.id === "spine-corrector") {
    return {
      label: "스펙 점수",
      scoreText: `${formatAmount(spineScore(product).score)}/10점`,
      perPoint: perPointOf(entry.activeUnit),
      perPointLabel: "스펙 1점당",
    };
  }
  if (category.id === "cryo-cooler") {
    return {
      label: "스펙 점수",
      scoreText: `${formatAmount(cryoScore(product).score)}/10점`,
      perPoint: perPointOf(entry.activeUnit),
      perPointLabel: "스펙 1점당",
    };
  }
  if (category.id === "hair-oil") {
    return {
      label: "성분·스펙 점수",
      scoreText: `${formatAmount(hairOilScore(product).score)}/10점`,
      perPoint: perPointOf(entry.activeUnit),
      perPointLabel: "성분·스펙 1점당",
    };
  }
  if (category.id === "potato-chips") {
    return {
      label: "성분·스펙 점수",
      scoreText: `${formatAmount(potatoChipScore(product).score)}/10점`,
      perPoint: perPointOf(entry.activeUnit),
      perPointLabel: "100g당 스펙 1점당",
    };
  }
  if (category.id === "olive-oil-evoo") {
    return {
      label: "성분·스펙 점수",
      scoreText: `${formatAmount(oliveOilEvooScore(product).score)}/10점`,
      perPoint: perPointOf(entry.activeUnit),
      perPointLabel: "100ml당 스펙 1점당",
    };
  }
  if (category.id === "olive-oil-frying") {
    return {
      label: "성분·스펙 점수",
      scoreText: `${formatAmount(oliveOilFryScore(product).score)}/10점`,
      perPoint: perPointOf(entry.activeUnit),
      perPointLabel: "100ml당 스펙 1점당",
    };
  }
  if (category.id === "avocado-oil") {
    return {
      label: "성분·스펙 점수",
      scoreText: `${formatAmount(avocadoOilScore(product).score)}/10점`,
      perPoint: perPointOf(entry.activeUnit),
      perPointLabel: "100ml당 스펙 1점당",
    };
  }
  if (category.id === "humidifier") {
    return {
      label: "품질 점수",
      scoreText: `${formatAmount(humidifierScore(product).score)}/10점`,
      perPoint: perPointOf(entry.activeUnit),
      perPointLabel: "1L당 품질 1점당",
    };
  }
  if (category.id === "keyboard") {
    return {
      label: "완성도 점수",
      scoreText: `${formatAmount(keyboardScore(product).score)}/10점`,
      perPoint: perPointOf(entry.activeUnit),
      perPointLabel: "완성도 1점당",
    };
  }
  if (isSkincareCategory(category.id)) {
    return {
      label: "성분·스펙 점수",
      scoreText: `${formatAmount(skincareScore(product, category.id).score)}/10점`,
      perPoint: perPointOf(entry.activeUnit),
      perPointLabel: "100ml당 스펙 1점당",
    };
  }
  if (isBeautyCategory(category.id)) {
    return {
      label: beautyScoreLabel(category.id),
      scoreText: `${formatAmount(beautyScore(product, category.id).score)}/10점`,
      perPoint: perPointOf(entry.activeUnit),
      perPointLabel: category.unit === "count" ? "스펙 1점당" : `${category.selling.label} 스펙 1점당`,
    };
  }
  if (isScoreValueCategory(category.id)) {
    return {
      label: "영양제 스펙 점수",
      scoreText: `${formatAmount(supplementScore(product, category).score)}/100점`,
      perPoint: perPointOf(scoreValuePointPrice(product, category)),
      perPointLabel: "스펙 1점당",
    };
  }
  return null;
}

/** 세 순위 기준의 색 구분 — 최저가(파랑) · 고함량/고스펙(주황) · 진짜가성비(초록) */
export const RANK_THEME: Record<
  RankModeId,
  {
    badge: string;
    outline: string;
    card: string;
    cardSelected: string;
    rowTop: string;
    metric: string;
    chip: string;
    accentBar: string;
  }
> = {
  price: {
    badge: "bg-price text-paper",
    outline: "border border-price/40 bg-price-soft text-price-deep",
    card: "border-price-line bg-price-soft/55 hover:border-price/70",
    cardSelected: "border-price bg-price-soft ring-2 ring-price/25",
    rowTop: "border-price bg-price-soft/60",
    metric: "text-price-deep",
    chip: "border-price/25 bg-paper-card text-price-deep",
    accentBar: "bg-price",
  },
  content: {
    badge: "bg-clay text-paper",
    outline: "border border-amber-line bg-amber-soft text-clay",
    card: "border-amber-line bg-amber-soft/60 hover:border-clay/60",
    cardSelected: "border-clay bg-amber-soft ring-2 ring-clay/20",
    rowTop: "border-clay/70 bg-amber-soft/60",
    metric: "text-clay",
    chip: "border-amber-line bg-paper-card text-clay",
    accentBar: "bg-clay",
  },
  value: {
    badge: "bg-forest text-paper",
    outline: "border border-forest/35 bg-mint/60 text-forest-deep",
    card: "border-forest/25 bg-mint/50 hover:border-forest/60",
    cardSelected: "border-forest bg-mint/70 ring-2 ring-forest/25",
    rowTop: "border-forest/70 bg-mint/55",
    metric: "text-forest-deep",
    chip: "border-forest/25 bg-paper-card text-forest-deep",
    accentBar: "bg-forest",
  },
};

export function valueEvidence(
  product: Product,
  category: Category,
  entry: ScoredProduct,
): ValueEvidence {
  const active = product.active;

  if (category.id === "mts-roller") {
    const safety = mtsSafety(product);
    const value = mtsValueUnit(product, category);
    const chips = [
      `${rankModeLabel(category, "content")} ${safety.grade}등급 · ${safety.score}/16점`,
      `1개 ${formatWon(entry.unit)}원`,
      value > 0 ? `점수 1점당 ${formatWon(value)}원` : "점수 미산출",
    ];
    return {
      chips,
      reason:
        value > 0
          ? `바늘 길이·소재·멸균·개별 포장까지 공개한 6항목을 ${safety.score}/16점으로 매겨, 스펙 1점을 얻는 값이 ${formatWon(value)}원입니다.`
          : "니들 길이·소재 표기가 없어 스펙 점수 1점당 값을 내지 않습니다.",
    };
  }

  if (category.id === "spine-corrector") {
    const { score } = spineScore(product);
    const chips = [
      `스펙 점수 ${score}/10점`,
      `1개 ${formatWon(entry.unit)}원`,
      entry.activeUnit > 0 ? `스펙 1점당 ${formatWon(entry.activeUnit)}원` : "점수 미산출",
    ];
    return {
      chips,
      reason:
        entry.activeUnit > 0
          ? `재질·내하중·규격·무게·원산지 공개 정도를 ${score}/10점으로 매겨, 스펙 1점당 ${formatWon(entry.activeUnit)}원으로 환산한 값입니다.`
          : "재질·규격 표기가 없어 스펙 점수 1점당 값을 내지 않습니다.",
    };
  }

  if (category.id === "cryo-cooler") {
    const { score } = cryoScore(product);
    const specs = cryoKeySpecs(product).slice(0, 2);
    const line = cryoLine(product);
    const chips = [
      `스펙 점수 ${score}/10점`,
      `1개 실결제 ${formatWon(entry.unit)}원`,
      ...specs,
    ];
    return {
      chips,
      reason: `${line ? `${line} · ` : ""}냉각 방식·도달 온도 공개·이온토·제조국·A/S 표기를 ${score}/10점으로 매긴 기기입니다. 배송비 포함 1개 가격 ${formatWon(entry.unit)}원으로 스펙 대비 가격을 따졌습니다.`,
    };
  }

  if (category.id === "hair-oil") {
    const { score } = hairOilScore(product);
    const spec = product.hair;
    const chips = [
      `성분·스펙 ${score}/10점`,
      `${category.selling.label} ${formatWon(entry.unit)}원`,
      entry.activeUnit > 0 ? `점수 1점당 ${formatWon(entry.activeUnit)}원` : "점수 미산출",
    ];
    if (spec?.plantOils && spec.plantOils.length > 0) {
      chips.push(`${spec.plantOils.slice(0, 2).join("·")}${spec.plantPercent ? ` ${formatAmount(spec.plantPercent)}%` : ""}`);
    }
    return {
      chips,
      reason:
        entry.activeUnit > 0
          ? `식물성 오일 배합 위치·함량·전성분 공개·무향·열보호를 ${score}/10점으로 매겨, 점수 1점당 ${formatWon(entry.activeUnit)}원입니다. ${formatAmount(score)}점 제품이 ${category.selling.label} ${formatWon(entry.unit)}원이라는 근거입니다.`
          : `성분·스펙 점수가 ${score}/10점이라 점수 1점당 값을 내지 않습니다.`,
    };
  }

  if (category.id === "potato-chips") {
    const { score, grade } = potatoChipScore(product);
    const specs = potatoChipKeySpecs(product);
    const chips = [
      `성분·스펙 ${score}/10점`,
      `100g당 ${formatWon(entry.unit)}원`,
      entry.activeUnit > 0 ? `스펙 1점당 ${formatWon(entry.activeUnit)}원` : "점수 미산출",
      ...specs,
    ];
    return {
      chips,
      reason:
        entry.activeUnit > 0
          ? `원감자 형태·함량·오일·전성분 단순성·나트륨을 ${score}/10점(${grade}등급)으로 매긴 오리지널 감자칩입니다. 100g당 ${formatWon(entry.unit)}원이라 스펙 1점당 ${formatWon(entry.activeUnit)}원입니다. ${product.chip?.summary ?? ""}`.trim()
          : `성분·스펙 점수가 ${score}/10점이라 점수 1점당 값을 내지 않습니다. ${product.chip?.summary ?? ""}`.trim(),
    };
  }

  if (category.id === "olive-oil-evoo") {
    const { score, grade } = oliveOilEvooScore(product);
    const specs = oliveOilEvooKeySpecs(product);
    const chips = [
      `성분·스펙 ${score}/10점`,
      `100ml당 ${formatWon(entry.unit)}원`,
      entry.activeUnit > 0 ? `스펙 1점당 ${formatWon(entry.activeUnit)}원` : "점수 미산출",
      ...specs.slice(0, 2),
    ];
    return {
      chips,
      reason:
        entry.activeUnit > 0
          ? `산도·냉압착·품종·원산지·용기·인증을 ${score}/10점(${grade}등급)으로 매긴 생식용 엑스트라버진입니다. 100ml당 ${formatWon(entry.unit)}원이라 스펙 1점당 ${formatWon(entry.activeUnit)}원입니다. ${product.evoo?.summary ?? ""}`.trim()
          : `성분·스펙 점수가 ${score}/10점이라 점수 1점당 값을 내지 않습니다. ${product.evoo?.summary ?? ""}`.trim(),
    };
  }

  if (category.id === "olive-oil-frying") {
    const { score, grade } = oliveOilFryScore(product);
    const specs = oliveOilFryKeySpecs(product);
    const chips = [
      `성분·스펙 ${score}/10점`,
      `100ml당 ${formatWon(entry.unit)}원`,
      entry.activeUnit > 0 ? `스펙 1점당 ${formatWon(entry.activeUnit)}원` : "점수 미산출",
      ...specs.slice(0, 2),
    ];
    return {
      chips,
      reason:
        entry.activeUnit > 0
          ? `등급·정제 표기·용기·원산지·인증을 ${score}/10점(${grade}등급)으로 매긴 튀김·고열 조리용 올리브유입니다. 100ml당 ${formatWon(entry.unit)}원이라 스펙 1점당 ${formatWon(entry.activeUnit)}원입니다. ${product.fry?.summary ?? ""}`.trim()
          : `성분·스펙 점수가 ${score}/10점이라 점수 1점당 값을 내지 않습니다. ${product.fry?.summary ?? ""}`.trim(),
    };
  }

  if (category.id === "avocado-oil") {
    const { score, grade } = avocadoOilScore(product);
    const specs = avocadoOilKeySpecs(product);
    const chips = [
      `성분·스펙 ${score}/10점`,
      `100ml당 ${formatWon(entry.unit)}원`,
      entry.activeUnit > 0 ? `스펙 1점당 ${formatWon(entry.activeUnit)}원` : "점수 미산출",
      ...specs.slice(0, 2),
    ];
    return {
      chips,
      reason:
        entry.activeUnit > 0
          ? `유형·원물·원산지·용기·인증을 ${score}/10점(${grade}등급)으로 매긴 아보카도유입니다. 100ml당 ${formatWon(entry.unit)}원이라 스펙 1점당 ${formatWon(entry.activeUnit)}원입니다. ${product.avocado?.summary ?? ""}`.trim()
          : `성분·스펙 점수가 ${score}/10점이라 점수 1점당 값을 내지 않습니다. ${product.avocado?.summary ?? ""}`.trim(),
    };
  }

  if (category.id === "humidifier") {
    const { score, grade } = humidifierScore(product);
    const specs = humidifierKeySpecs(product);
    const chips = [
      `품질 ${score}/10점`,
      `1L당 ${formatWon(entry.unit)}원`,
      entry.activeUnit > 0 ? `품질 1점당 ${formatWon(entry.activeUnit)}원` : "점수 미산출",
      ...specs.slice(0, 2),
    ];
    return {
      chips,
      reason:
        entry.activeUnit > 0
          ? `방식·살균·수조 소재·세척·용량·가습량·유지비·안전장치를 ${score}/10점(${grade}등급)으로 매긴 가습기입니다. 물통 1L당 ${formatWon(entry.unit)}원이라 품질 1점을 얻는 값이 ${formatWon(entry.activeUnit)}원입니다. ${product.humidifier?.summary ?? ""}`.trim()
          : `품질 점수가 ${score}/10점이라 점수 1점당 값을 내지 않습니다. ${product.humidifier?.summary ?? ""}`.trim(),
    };
  }

  if (category.id === "keyboard") {
    const { score, grade } = keyboardScore(product);
    const specs = keyboardKeySpecs(product);
    const chips = [
      `완성도 ${score}/10점`,
      `1개 ${formatWon(entry.unit)}원`,
      entry.activeUnit > 0 ? `완성도 1점당 ${formatWon(entry.activeUnit)}원` : "점수 미산출",
      ...specs.slice(0, 2),
    ];
    return {
      chips,
      reason:
        entry.activeUnit > 0
          ? `타건·구조·하우징·연결·키캡·소프트웨어·기능·보증을 ${score}/10점(${grade}등급)으로 매긴 키보드입니다. 실결제액 ${formatWon(entry.unit)}원이라 완성도 1점을 얻는 값이 ${formatWon(entry.activeUnit)}원입니다. ${product.keyboard?.summary ?? ""}`.trim()
          : `완성도 점수가 ${score}/10점이라 점수 1점당 값을 내지 않습니다. ${product.keyboard?.summary ?? ""}`.trim(),
    };
  }

  if (isSkincareCategory(category.id)) {
    const { score, grade } = skincareScore(product, category.id);
    const specs = skincareKeySpecs(product);
    const chips = [
      `성분·스펙 ${score}/10점`,
      `100ml당 ${formatWon(entry.unit)}원`,
      entry.activeUnit > 0 ? `스펙 1점당 ${formatWon(entry.activeUnit)}원` : "점수 미산출",
      ...specs.slice(0, 2),
    ];
    return {
      chips,
      reason:
        entry.activeUnit > 0
          ? `${SKINCARE_BASIS[category.id]} ${score}/10점(${grade}등급)으로 매긴 ${category.shortTitle ?? "스킨케어"}입니다. 100ml당 ${formatWon(entry.unit)}원이라 스펙 1점당 ${formatWon(entry.activeUnit)}원입니다. ${product.skincare?.summary ?? ""}`.trim()
          : `성분·스펙 점수가 ${score}/10점이라 점수 1점당 값을 내지 않습니다. ${product.skincare?.summary ?? ""}`.trim(),
    };
  }

  if (isBeautyCategory(category.id)) {
    const { score, grade } = beautyScore(product, category.id);
    const specs = beautyKeySpecs(product, category.id);
    const unitLabel = category.unit === "count" ? "1대" : category.selling.label;
    const chips = [
      `${beautyScoreLabel(category.id)} ${score}/10점`,
      `${unitLabel} ${formatWon(entry.unit)}원`,
      entry.activeUnit > 0 ? `스펙 1점당 ${formatWon(entry.activeUnit)}원` : "점수 미산출",
      ...specs.slice(0, 2),
    ];
    return {
      chips,
      reason:
        entry.activeUnit > 0
          ? `${BEAUTY_EVIDENCE_BASIS[category.id]} ${score}/10점(${grade}등급)으로 매긴 ${category.shortTitle}입니다. ${unitLabel} ${formatWon(entry.unit)}원이라 스펙 1점을 얻는 값이 ${formatWon(entry.activeUnit)}원입니다. ${beautySummary(product)}`.trim()
          : `${beautyScoreLabel(category.id)}이 ${score}/10점이라 점수 1점당 값을 내지 않습니다. ${beautySummary(product)}`.trim(),
    };
  }

  if (isScoreValueCategory(category.id)) {
    const { score } = supplementScore(product, category);
    const perPoint = score > 0 && entry.activeUnit > 0 ? Math.round((entry.activeUnit / score) * 10) / 10 : 0;
    const contentText =
      active.contentValue > 0
        ? `${category.content.short} ${formatAmount(active.contentValue)}${active.contentUnit}`
        : category.content.label;
    const totalUnit =
      category.id === "multivitamin"
        ? "일분"
        : category.id === "biotin"
          ? "mcg"
          : category.id === "calcium" || category.id === "coq10"
            ? "mg"
            : active.contentUnit === "억 CFU"
              ? "억 CFU"
              : active.contentUnit === "mg"
                ? "mg"
                : "g";
    const totalPhrase =
      category.id === "multivitamin"
        ? `총 ${formatAmount(active.activeTotal)}일분`
        : `총 ${activeShort(category)} ${formatAmount(active.activeTotal)}${totalUnit}`;
    const chips = [
      `영양제 스펙 ${formatAmount(score)}/100점`,
      `${category.selling.label} ${formatWon(entry.unit)}원`,
      perPoint > 0 ? `스펙 1점당 ${formatAmount(perPoint)}원` : "점수 미산출",
      contentText,
    ];
    return {
      chips,
      reason:
        perPoint > 0
          ? `${category.selling.label} ${formatWon(entry.unit)}원을 영양제 스펙 점수 ${formatAmount(score)}/100점으로 나눠 스펙 1점당 ${formatAmount(perPoint)}원입니다. ${contentText} 기준으로 ${totalPhrase}을 계산한 값입니다.`
          : `영양제 스펙 점수가 ${formatAmount(score)}/100점이라 1점당 값을 내지 않습니다. ${contentText} 제품입니다.`,
    };
  }

  if (category.id === "toilet-paper") {
    const chips = [
      product.ply ? `${product.ply}겹` : "겹수 미표기",
      active.contentValue > 0 ? `평량 ${formatAmount(active.contentValue)}${active.contentUnit}` : "평량 미공개",
      `총 길이 ${formatAmount(active.activeTotal)}m`,
      `${category.selling.label} ${formatWon(entry.unit)}원`,
    ];
    return {
      chips,
      reason: `롤 수와 1롤 길이를 곱한 총 길이 ${formatAmount(active.activeTotal)}m를 10m당으로 환산하면 ${formatWon(entry.unit)}원입니다. 같은 10m라도 겹수·평량·무향 여부까지 함께 봤습니다.`,
    };
  }

  if (category.id === "ethanol") {
    const concentration = formatAmount(active.contentValue);
    const chips = [
      `${concentration}% 에탄올`,
      `100ml당 ${formatWon(entry.unit)}원`,
      `1개 실결제 ${formatWon(primaryOffer(product).price)}원`,
    ];
    return {
      chips,
      reason:
        active.contentValue === 83
          ? `배송비를 더한 실제 결제액을 총 용량으로 나눠 100ml당 ${formatWon(entry.unit)}원으로 환산했습니다. 83% 의약외품 원액을 같은 기준으로 비교한 값입니다.`
          : `${concentration}% 제품을 100ml당 ${formatWon(entry.unit)}원으로 환산했습니다. 83% 원액과 농도·쓰임이 달라 참고로만 보세요.`,
    };
  }

  if (category.id === "aloe") {
    const water = product.ingredients.waterFree
      ? "정제수 0%"
      : product.ingredients.waterFirst
        ? "정제수 1번"
        : "정제수 소량(뒤쪽)";
    const chips = [
      water,
      `알로에 ${formatAmount(active.contentValue)}${active.contentUnit}`,
      `${category.selling.label} ${formatWon(entry.unit)}원`,
      active.priceNote ?? (entry.activeUnit > 0 ? `알로에 ${category.activeBasis.label} ${formatWon(entry.activeUnit)}원` : "유효 단가 산출 불가"),
    ];
    const activeUnitText =
      entry.activeUnit > 0
        ? `알로에만 100ml 사는 값이 ${formatWon(entry.activeUnit)}원입니다.`
        : `${active.priceNote ?? "유효성분 단가를 내지 않습니다"}.`;
    return {
      chips,
      reason: product.ingredients.waterFree
        ? `정제수 없이 알로에 ${formatAmount(active.contentValue)}%를 채워, ${activeUnitText} 같은 100ml라도 실제 알로에로 환산한 가격입니다.`
        : `전성분에서 ${water}이고 알로에 ${formatAmount(active.contentValue)}%가 들어 있어, ${activeUnitText}`,
    };
  }

  // 공통 영양제·성분 품목 — 고함량 값과 유효성분 단가를 함께 보여 준다
  const contentText =
    active.contentValue > 0
      ? `${category.content.short} ${formatAmount(active.contentValue)}${active.contentUnit}`
      : category.content.label;
  const sellingChip = `${category.selling.label} ${formatWon(entry.unit)}원`;
  const activeChip = active.priceNote
    ? active.priceNote
    : entry.activeUnit > 0
      ? `${activeShort(category)} ${category.activeBasis.label} ${formatWon(entry.activeUnit)}원`
      : null;
  const chips: string[] = [contentText];
  if (activeChip && entry.activeUnit > 0 && entry.activeUnit === entry.unit) {
    // 아스코르빈산 100%·NMN처럼 판매 단가와 유효성분 단가가 같으면 같은 숫자를 두 번 적지 않는다
    chips.push(activeChip);
  } else {
    chips.push(sellingChip);
    if (activeChip) chips.push(activeChip);
  }
  if (active.caveatShort) chips.push(active.caveatShort);

  const totalUnit =
    category.id === "fisetin" || category.id === "resveratrol"
      ? "mg"
      : category.id === "omega3" || category.id === "magnesium" || category.id === "calcium" || category.id === "coq10"
        ? "mg"
        : category.id === "protein" || category.id === "probiotic"
          ? active.contentUnit === "억 CFU"
            ? "억 CFU"
            : "g"
          : category.id === "multivitamin"
            ? "일분"
            : category.id === "biotin"
              ? "mcg"
              : "g";
  const reason =
    entry.activeUnit > 0
      ? active.contentUnit === "mg"
        ? `${category.content.label} ${formatAmount(active.contentValue)}${active.contentUnit}${active.caveatShort ? ` (${active.caveatShort})` : ""}인 제품의 총 ${activeShort(category)} ${formatAmount(active.activeTotal)}${totalUnit}을 기준으로 실결제액을 환산하면 ${activeShort(category)} ${category.activeBasis.label} ${formatWon(entry.activeUnit)}원 — 같은 값이라도 실제 유효성분에 얼마를 내는지 보여 주는 숫자입니다.`
        : `${category.content.label} ${formatAmount(active.contentValue)}${active.contentUnit}${active.caveatShort ? ` (${active.caveatShort})` : ""} 기준으로 실결제액을 환산하면 ${activeShort(category)} ${category.activeBasis.label} ${formatWon(entry.activeUnit)}원 — 같은 값이라도 실제 유효성분에 얼마를 내는지 보여 주는 숫자입니다.`
      : `${active.priceNote ?? "순수 유효성분량을 확인할 수 없어"} — 숫자 단가 대신 표기 근거를 함께 봅니다.`;

  return { chips, reason };
}

/**
 * 고함량·고스펙 1위 카드에 크게 보여 줄 기준 단가와 1위 근거.
 *
 * 최저가 카드는 판매 단가(100ml당), 진짜가성비 카드는 유효성분 기준 단가를 큰 숫자로 보여 주지만
 * 고함량 카드는 ‘96%·1,000mg·8점’만 커서 가격 비교가 안 됐다. 그래서 고함량 카드도
 * 다른 두 카드와 같은 크기로 유효성분 기준 단가(진짜가성비 카드와 같은 숫자)를 보여 주고,
 * 스펙 기반 품목(기기·헤어오일)은 1개 실결제가와 스펙 1점당 가격을 함께 적는다.
 */
export interface ContentWinnerPrice {
  /** 다른 두 카드와 같은 비중으로 보여 주는 기준 단가 (예: 1,444원 / 알로에 100ml당) */
  primary: { value: string; unit: string };
  /** 스펙 기반 품목에서 함께 보여 주는 두 번째 가격 (1개 실결제가 · 스펙 1점당) */
  secondary: string | null;
  /** 고함량·고스펙 1위 근거 (예: 알로에 96%, NMN 1,000mg, 스펙 8/10점) */
  basis: string;
}

export function contentWinnerPrice(category: Category, entry: ScoredProduct): ContentWinnerPrice {
  const product = entry.product;

  if (category.id === "mts-roller") {
    const safety = mtsSafety(product);
    const perPoint = mtsValueUnit(product, category);
    return {
      primary:
        perPoint > 0
          ? { value: formatWon(perPoint), unit: "원 / 스펙·정보 공개 점수 1점" }
          : { value: "—", unit: "스펙 미확인" },
      secondary: `1개 실결제 ${formatWon(entry.unit)}원`,
      basis: `스펙·정보 공개 점수 ${safety.score}/16점 · ${safety.grade}등급`,
    };
  }

  if (category.id === "spine-corrector") {
    const { score } = spineScore(product);
    return {
      primary:
        entry.activeUnit > 0
          ? { value: formatWon(entry.activeUnit), unit: "원 / 스펙 1점당" }
          : { value: "—", unit: "점수 미산출" },
      secondary: `1개 실결제 ${formatWon(entry.unit)}원`,
      basis: `스펙 점수 ${score}/10점`,
    };
  }

  if (category.id === "cryo-cooler") {
    const { score } = cryoScore(product);
    return {
      primary: { value: formatWon(entry.unit), unit: "원 / 1개당" },
      secondary: entry.activeUnit > 0 ? `스펙 1점당 ${formatWon(entry.activeUnit)}원` : null,
      basis: `스펙 점수 ${score}/10점`,
    };
  }

  if (category.id === "hair-oil") {
    const { score } = hairOilScore(product);
    return {
      primary:
        entry.activeUnit > 0
          ? { value: formatWon(entry.activeUnit), unit: "원 / 스펙 1점당" }
          : { value: "—", unit: "점수 미산출" },
      secondary: `${category.selling.label} ${formatWon(entry.unit)}원`,
      basis: `성분·스펙 점수 ${score}/10점`,
    };
  }

  if (category.id === "potato-chips") {
    const { score } = potatoChipScore(product);
    return {
      primary:
        entry.activeUnit > 0
          ? { value: formatWon(entry.activeUnit), unit: "원 / 100g당 스펙 1점" }
          : { value: "—", unit: "점수 미산출" },
      secondary: `100g당 ${formatWon(entry.unit)}원`,
      basis: `성분·스펙 점수 ${score}/10점`,
    };
  }

  if (category.id === "olive-oil-evoo") {
    const { score } = oliveOilEvooScore(product);
    return {
      primary:
        entry.activeUnit > 0
          ? { value: formatWon(entry.activeUnit), unit: "원 / 100ml당 스펙 1점" }
          : { value: "—", unit: "점수 미산출" },
      secondary: `100ml당 ${formatWon(entry.unit)}원`,
      basis: `성분·스펙 점수 ${score}/10점`,
    };
  }

  if (category.id === "olive-oil-frying") {
    const { score } = oliveOilFryScore(product);
    return {
      primary:
        entry.activeUnit > 0
          ? { value: formatWon(entry.activeUnit), unit: "원 / 100ml당 스펙 1점" }
          : { value: "—", unit: "점수 미산출" },
      secondary: `100ml당 ${formatWon(entry.unit)}원`,
      basis: `성분·스펙 점수 ${score}/10점`,
    };
  }

  if (category.id === "avocado-oil") {
    const { score } = avocadoOilScore(product);
    return {
      primary:
        entry.activeUnit > 0
          ? { value: formatWon(entry.activeUnit), unit: "원 / 100ml당 스펙 1점" }
          : { value: "—", unit: "점수 미산출" },
      secondary: `100ml당 ${formatWon(entry.unit)}원`,
      basis: `성분·스펙 점수 ${score}/10점`,
    };
  }

  if (category.id === "humidifier") {
    const { score } = humidifierScore(product);
    return {
      primary:
        entry.activeUnit > 0
          ? { value: formatWon(entry.activeUnit), unit: "원 / 1L당 품질 1점" }
          : { value: "—", unit: "점수 미산출" },
      secondary: `1L당 ${formatWon(entry.unit)}원`,
      basis: `품질 점수 ${score}/10점`,
    };
  }

  if (category.id === "keyboard") {
    const { score } = keyboardScore(product);
    return {
      primary:
        entry.activeUnit > 0
          ? { value: formatWon(entry.activeUnit), unit: "원 / 완성도 1점" }
          : { value: "—", unit: "점수 미산출" },
      secondary: `1개 ${formatWon(entry.unit)}원`,
      basis: `완성도 점수 ${score}/10점`,
    };
  }

  if (isSkincareCategory(category.id)) {
    const { score } = skincareScore(product, category.id);
    return {
      primary:
        entry.activeUnit > 0
          ? { value: formatWon(entry.activeUnit), unit: "원 / 100ml당 스펙 1점" }
          : { value: "—", unit: "점수 미산출" },
      secondary: `100ml당 ${formatWon(entry.unit)}원`,
      basis: `성분·스펙 점수 ${score}/10점`,
    };
  }

  if (isBeautyCategory(category.id)) {
    const { score } = beautyScore(product, category.id);
    return {
      primary:
        entry.activeUnit > 0
          ? {
              value: formatWon(entry.activeUnit),
              unit:
                category.unit === "count"
                  ? "원 / 스펙 1점"
                  : `원 / ${category.selling.label} 스펙 1점`,
            }
          : { value: "—", unit: "점수 미산출" },
      secondary:
        category.unit === "count"
          ? `1대 실결제 ${formatWon(entry.unit)}원`
          : `${category.selling.label} ${formatWon(entry.unit)}원`,
      basis: `${beautyScoreLabel(category.id)} ${score}/10점`,
    };
  }

  // 영양제는 100점 만점 스펙 점수와 4개 항목 요약을 그대로 보여 준다
  if (isSupplementCategory(category.id)) {
    const { score } = supplementScore(product, category);
    const items = supplementPoints(product, category)
      .map((point) => `${point.label} ${formatAmount(point.point)}/${point.max}`)
      .join(" · ");
    return {
      primary:
        entry.activeUnit > 0
          ? {
              value: formatWon(entry.activeUnit),
              unit: `원 / ${activeShort(category)} ${category.activeBasis.label}`,
            }
          : { value: "—", unit: product.active.priceNote ?? "단가 미산출" },
      secondary: null,
      basis: `영양제 스펙 ${formatAmount(score)}/100점 · ${items}`,
    };
  }

  // 그 밖의 품목 — 진짜가성비 카드와 같은 유효성분 기준 단가를 그대로 보여 준다
  const primary =
    entry.activeUnit > 0
      ? {
          value: formatWon(entry.activeUnit),
          unit: `원 / ${activeShort(category)} ${category.activeBasis.label}`,
        }
      : { value: "—", unit: product.active.priceNote ?? "단가 미산출" };

  let basis: string;
  if (product.active.contentValue > 0) {
    basis = `${category.content.short} ${formatAmount(product.active.contentValue)}${product.active.contentUnit}`;
  } else if (category.id === "toilet-paper" && product.ply) {
    basis = `${product.ply}겹`;
  } else {
    const display = contentDisplay(product, category);
    basis = `${display.label} ${display.value}${display.unit}`.trim();
  }

  return { primary, secondary: null, basis };
}

/**
 * 1위 카드 큰 숫자 바로 아래에 함께 붙이는 ‘다른 기준 단가’ 한 줄.
 *
 * 최저가 카드의 큰 숫자는 판매 단가이므로 유효성분 환산 단가(예: 알로에 100ml당 1,444원)를,
 * 고함량·고스펙·진짜가성비 카드의 큰 숫자는 유효성분 기준 단가이므로 판매 단가(예: 100ml당 1,386원)를 적는다.
 * 판매 단가와 유효성분 단가가 같은 제품(함량 100%·NMN 등)은 같은 숫자를 두 번 반복하지 않는다.
 */
export interface WinnerCompareNote {
  /** 짧은 구분 배지 — 성분 환산 / 제품 기준 */
  label: string;
  /** 예: 알로에 100ml당 1,444원 · 100ml당 1,386원 */
  text: string;
}

/** 유효성분(스펙) 기준 단가 이름 — 예: 알로에 100ml당 · 스펙 1점당 · 바늘 100핀당 */
function activeUnitName(category: Category): string {
  if (category.activeBasis.measure === "점") return `${activeShort(category)} 1점당`;
  return `${activeShort(category)} ${category.activeBasis.label}`;
}

/** 반대 기준 단가 줄의 짧은 구분 배지 — 품목에 따라 ‘성분·스펙·바늘’ 중 맞는 말을 쓴다 */
function activeNoteLabel(category: Category): string {
  if (category.id === "mts-roller") return "바늘 기준";
  if (category.id === "humidifier") return "품질 환산";
  if (category.id === "keyboard") return "완성도 환산";
  if (category.activeBasis.measure === "점") return "스펙 환산";
  return "성분 환산";
}

export function winnerCompareNote(
  category: Category,
  mode: RankModeId,
  entry: ScoredProduct,
): WinnerCompareNote | null {
  const activeNote: WinnerCompareNote | null =
    entry.activeUnit > 0
      ? {
          label: activeNoteLabel(category),
          text: `${activeUnitName(category)} ${formatWon(entry.activeUnit)}원`,
        }
      : null;
  const sellingNote: WinnerCompareNote = {
    label: "제품 기준",
    text: `${category.selling.label} ${formatWon(entry.unit)}원`,
  };
  const sameNumber = entry.activeUnit > 0 && entry.activeUnit === entry.unit;

  // 판매 단가와 유효성분 단가가 같은 제품은 한 줄만 깔끔하게 보여 준다
  if (sameNumber) return null;

  // 최저가 카드 — 큰 숫자(판매 단가) 바로 아래에 유효성분 환산 단가
  if (mode === "price") return activeNote;

  // 크라이오 쿨러는 고스펙·진짜가성비 카드의 큰 숫자도 1개 실결제액이라서 스펙 1점당을 붙인다
  if (category.id === "cryo-cooler") return activeNote;

  // 고함량·고스펙·진짜가성비 카드 — 큰 숫자(유효성분 기준 단가) 바로 아래에 판매 단가
  return sellingNote;
}

/**
 * 1위 요약 카드용 근거 — 같은 상품이 여러 기준 1위일 때도 기준마다 ‘왜 1위인지’가 다르게 읽히도록
 * 최저가·고함량은 기준 문장을 앞에 붙인다.
 */
export function winnerEvidence(
  product: Product,
  category: Category,
  entry: ScoredProduct,
  mode: RankModeId,
): ValueEvidence {
  // 영양제 고스펙 1위 — 100점 만점 점수와 네 항목 내역, 핵심 스펙을 함께 보여 준다
  if (mode === "content" && isSupplementCategory(category.id)) {
    const { score } = supplementScore(product, category);
    const points = supplementPoints(product, category);
    const breakdown = points
      .map((point) => `${point.label} ${formatAmount(point.point)}/${point.max}`)
      .join(" · ");
    const missing = points.filter((point) => point.missing).map((point) => point.label);
    return {
      chips: supplementKeySpecs(product, category).slice(0, 3),
      reason: `${rankModeLabel(category, "content")} 순위 1위 — ${breakdown}을 더한 영양제 스펙 점수 ${formatAmount(score)}/100점으로 이 품목에서 가장 앞에 섰습니다.${missing.length > 0 ? ` 표기되지 않은 항목(${missing.join("·")})은 0점으로 두었습니다.` : ""}`,
    };
  }
  const base = valueEvidence(product, category, entry);
  if (mode === "value") return base;
  if (mode === "price") {
    const unitText = `${category.selling.label} ${formatWon(entry.unit)}원`;
    return {
      ...base,
      reason: `이 품목에서 판매 단가(${unitText})가 가장 낮은 제품입니다. ${base.reason}`,
    };
  }
  return {
    ...base,
    reason: `${rankModeLabel(category, "content")} 순위 1위 — ${base.chips.slice(0, 2).join(" · ")} 기준으로 이 품목에서 가장 앞에 섰습니다. ${base.reason}`,
  };
}
