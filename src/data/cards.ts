/**
 * 금융·카드 피킹률 코너 데이터 — 성분·단가 비교 품목(products.ts)과는 별도로 관리합니다.
 *
 * - 기준 시점: 2026-12-29 (12월 신규 발급 캐시백은 12/31 응모 마감)
 * - 수치는 티스토리 12월 카드 글(https://vsil0lisv.tistory.com/29)과 통일했습니다.
 * - 피킹률은 카드티라노 '혜택최대'(월 70만 원 결제·조건 충족·연회비 반영) 기준이며,
 *   카드별 최고 구간 수치는 pickingPeak에 따로 적습니다.
 * - 전월 실적 인정 조건(할인건·무이자할부·국세/지방세·아파트 관리비·공과금)은
 *   2026-12-29 카드사 공식 상품 페이지·상품설명서 원문 기준으로 확인했습니다.
 * - 2027년 1월 이벤트가 열리면 이 파일의 숫자만 갈아끼우면 됩니다.
 */

export const CARDS_AS_OF = "2026-12-29";
export const CARDS_AS_OF_LABEL = "2026년 12월 29일 기준";
export const CARDS_DEADLINE_LABEL = "12월 31일 응모 마감";
export const CARDS_UPDATE_NOTICE =
  "2026-12-29 기준 · 2027년 1월 이벤트 오픈 시 업데이트 예정";

export const CARDS_PAGE_PATH = "/cards";
export const CARDS_BLOG_URL = "https://vsil0lisv.tistory.com/29";
export const CARDS_BLOG_TITLE =
  "2026년 12월 신용카드 추천 · 피킹률 순위 & 신규 발급 캐시백 총정리 (12/31 마감)";

export const CARDS_DISCLAIMER =
  "이 페이지의 카드 정보는 카드사·제휴 플랫폼 공개 자료를 2026년 12월 29일 기준으로 정리한 참고 정보입니다. 카드사 사정으로 기간·금액·조건이 변경될 수 있으니 발급 전 각 공식 이벤트 페이지의 유의사항을 꼭 확인하세요.";

export const CARDS_PERFORMANCE_BASIS =
  "실적 인정 조건은 2026-12-29 카드사 공식 상품 페이지·상품설명서 원문 기준입니다. ✅ 포함 = 공식 제외 목록에 없거나 포함 문구 확인 · ◐ 일부 = 조건부(할인건 전체 제외·할인 후 금액 기준 등) · ❌ 제외 = 공식 제외 항목 명시 · △ 제외 미명시 = 공식 제외 목록에 항목 자체가 없어 포함으로 해석(결제 전 카드사 확인 권장) · — 무실적 = 전월 실적 조건 없는 카드. 지출 전 카드사 고객센터·최신 상품설명서에서 한 번 더 확인하세요.";

export const CARDS_PICKING_BASIS =
  "피킹률 = (월 혜택 − 연회비 ÷ 12) ÷ 월 결제액 × 100. 표의 피킹률은 카드티라노 ‘혜택최대’(월 70만 원 결제·조건 충족·연회비 반영, 2026-12-27~28 기준)이며, 카드 사용 금액과 업종에 따라 실제 피킹률은 달라집니다.";

export const CARDS_CASHBACK_BASIS =
  "실수령 = 신규 발급 캐시백 − 연회비. 12월 신규 발급 캐시백은 2026년 12월 31일까지 사전 응모 마감이며, 해당 카드사 개인 신용카드 이용 이력이 직전 6개월(2026년 6월 1일~11월 30일) 동안 없는 분이 대상입니다(BC 바로 케이뱅크 히든카드는 BC바로 신용카드 결제 이력 기준).";

export type CardPatternId = "fixed" | "online" | "noSpend";

export const CARD_PATTERNS: { id: "all" | CardPatternId; label: string; short: string }[] = [
  { id: "all", label: "전체", short: "전체 카드" },
  { id: "noSpend", label: "무실적", short: "무실적" },
  { id: "fixed", label: "고정비·생활비", short: "고정비·생활비" },
  { id: "online", label: "온라인·구독", short: "온라인·구독" },
];

export const CARD_PATTERN_LABEL: Record<CardPatternId, string> = {
  fixed: "고정비·생활비",
  online: "온라인·구독",
  noSpend: "무실적",
};

/** 전월 실적 인정 상태 — included 포함(✅) / partial 일부·조건부(◐) / excluded 제외(❌) / unlisted 제외 미명시·확인 권장(△) / noSpend 무실적(—) */
export type PerformanceStatus = "included" | "partial" | "excluded" | "unlisted" | "noSpend";

export interface PerformanceCriteria {
  /** 할인·적립이 적용된 결제(할인건)의 전월 실적 포함 여부 */
  discountTx: PerformanceStatus;
  /** 무이자할부(부분 무이자 포함) 이용금액의 전월 실적 포함 여부 */
  interestFree: PerformanceStatus;
  /** 국세 납부금액의 전월 실적 포함 여부 */
  nationalTax: PerformanceStatus;
  /** 지방세 납부금액의 전월 실적 포함 여부 */
  localTax: PerformanceStatus;
  /** 아파트 관리비의 전월 실적 포함 여부 */
  apartmentFee: PerformanceStatus;
  /** 공과금(전기·가스·수도)의 전월 실적 포함 여부 */
  utility: PerformanceStatus;
  /** 이 카드만의 한 줄 메모 (조건·예외) */
  note?: string;
}

export const PERFORMANCE_ITEMS: { key: keyof Omit<PerformanceCriteria, "note">; label: string; short: string; hint: string }[] = [
  { key: "discountTx", label: "할인건 실적", short: "할인건", hint: "카드 할인·적립을 받은 결제금액이 다음 달 전월 실적에 잡히는지" },
  { key: "interestFree", label: "무이자할부", short: "무이자", hint: "무이자·부분 무이자할부 이용금액이 전월 실적에 잡히는지" },
  { key: "nationalTax", label: "국세", short: "국세", hint: "종합소득세·부가가치세 등 국세 납부금액이 전월 실적에 잡히는지" },
  { key: "localTax", label: "지방세", short: "지방세", hint: "재산세·자동차세 등 지방세 납부금액이 전월 실적에 잡히는지" },
  { key: "apartmentFee", label: "아파트 관리비", short: "관리비", hint: "아파트 관리비 자동납부 금액이 전월 실적에 잡히는지" },
  { key: "utility", label: "공과금(전기·가스·수도)", short: "공과금", hint: "전기·도시가스·수도요금이 전월 실적에 잡히는지" },
];

export const PERFORMANCE_STATUS_META: Record<
  PerformanceStatus,
  { symbol: string; label: string; chipClass: string; textClass: string; boxClass: string }
> = {
  included: {
    symbol: "✅",
    label: "포함",
    chipClass: "border-forest/25 bg-mint/60 text-forest",
    textClass: "text-forest",
    boxClass: "border-forest/25 bg-mint/40",
  },
  partial: {
    symbol: "◐",
    label: "일부·조건부",
    chipClass: "border-amber-line bg-amber-soft/70 text-clay",
    textClass: "text-clay",
    boxClass: "border-amber-line bg-amber-soft/50",
  },
  excluded: {
    symbol: "❌",
    label: "제외",
    chipClass: "border-line-strong bg-paper-deep/70 text-ink-soft",
    textClass: "text-ink-soft",
    boxClass: "border-line bg-paper-deep/50",
  },
  unlisted: {
    symbol: "△",
    label: "제외 미명시",
    chipClass: "border-price-line bg-price-soft/70 text-price-deep",
    textClass: "text-price-deep",
    boxClass: "border-price-line bg-price-soft/50",
  },
  noSpend: {
    symbol: "—",
    label: "무실적",
    chipClass: "border-line bg-paper text-ink-faint",
    textClass: "text-ink-faint",
    boxClass: "border-line bg-paper-deep/30",
  },
};

export interface CardCashback {
  /** 신청 채널 (카카오페이·뱅크샐러드·카드고릴라 등) */
  channel: string;
  /** 캐시백 표기 (예: "25만 원") */
  amountLabel: string;
  /** 연회비 차감 후 실수령 (원) */
  net: number;
  /** 실수령 표기 (예: "23.1만 원") */
  netLabel: string;
  /** 캐시백 조건 (이용 금액·기간) */
  requireLabel: string;
  /** 결제 기간·지급 등 추가 메모 */
  note?: string;
}

export interface CardAltCashback {
  channel: string;
  amountLabel: string;
  netLabel: string;
  note: string;
}

export interface CreditCard {
  id: string;
  /** 카드 이름 */
  name: string;
  /** 카드사 */
  issuer: string;
  /** 브랜드/유형 메모 (예: "VISA", "AMEX") */
  brand?: string;
  /** 소비 패턴 분류 */
  patterns: CardPatternId[];
  /** 피킹률(%, 카드티라노 월 70만 원 기준) — 정렬에 사용 */
  pickingRate: number;
  /** 피킹률 표기 */
  pickingLabel: string;
  /** 최고 구간 피킹률 메모 */
  pickingPeak?: string;
  /** 피킹률 티어 (카드티라노 표기) */
  tier?: string;
  /** 연회비 (원) */
  annualFee: number;
  annualFeeLabel: string;
  /** 전월 실적 조건 */
  spendRequirement: string;
  /** 전월 실적 인정 조건 (할인건·무이자·세금·관리비·공과금) */
  performance: PerformanceCriteria;
  /** 발급 상태 배지 (예: "발급 가능 여부 카드사 확인") */
  availability?: string;
  /** 단종·신규 발급 중단 카드 (기존 보유자 참고용 — 별도 섹션) */
  discontinued?: boolean;
  /** 한 줄 핵심 혜택 */
  headline: string;
  /** 상세 혜택 (펼침 영역) */
  benefits: string[];
  /** 발급 전 체크포인트 */
  caveat?: string;
  /** 12월 신규 발급 캐시백 (있으면) */
  cashback?: CardCashback;
  /** 같은 카드의 다른 채널 캐시백 (예: 삼성카드 다이렉트) */
  altCashback?: CardAltCashback;
  /** 신청 버튼 문구 */
  applyLabel: string;
  /** 공식/플랫폼 신청 링크 */
  applyUrl: string;
  /** 링크 설명 (확인한 공식 페이지 기준) */
  applyNote?: string;
}

export const CREDIT_CARDS: CreditCard[] = [
  {
    id: "shinhan-deep-oil",
    name: "신한카드 Deep Oil",
    issuer: "신한카드",
    patterns: ["fixed"],
    pickingRate: 7.74,
    pickingLabel: "7.74%",
    pickingPeak: "월 40만 원 8.98% · 월 50만 원 8.33%",
    tier: "S급",
    annualFee: 10000,
    annualFeeLabel: "1만 원 (국내전용) / 1.3만 원 (해외겸용)",
    spendRequirement: "전월 이용금액 30만 원 이상 (주유·LPG 이용금액은 실적 제외)",
    performance: {
      discountTx: "included",
      interestFree: "unlisted",
      nationalTax: "unlisted",
      localTax: "unlisted",
      apartmentFee: "unlisted",
      utility: "unlisted",
      note: "공식 실적 제외 목록엔 대출·연회비·수수료·이자·취소·기프트/선불카드·모든 주유·LPG만 있음 → 할인건·무이자·세금·관리비·공과금 모두 제외 목록에 없어 실적 포함으로 해석. 단 할인 대상에서는 무이자·슬림할부·당사 할인 거래가 빠집니다.",
    },
    headline: "고른 정유사 주유 10% · 정비·주차 10% · 편의점·카페·택시 5%",
    benefits: [
      "GS칼텍스·SK에너지·S-OIL·HD현대오일뱅크 중 직접 고른 1곳에서 주유 금액 10% 결제일 할인 (휘발유·경유·등유, LPG 제외)",
      "스피드메이트·국내 주차장 10% 할인, CU·GS25 편의점 5%, 스타벅스·이디야 5%, 택시 5% 할인",
      "전월 30만 원 이상 시 주유·차량·생활 서비스 각 월 이용금액 15만 원 한도, 70만 원 이상 시 30만 원으로 확대",
      "카드티라노 월 70만 원 기준 피킹률 1위(7.74%) — 단, 주유 지출이 적으면 혜택이 줄어듭니다",
    ],
    caveat: "모든 주유소 주유·LPG 이용금액은 전월 실적에서 빠집니다.",
    cashback: {
      channel: "뱅크샐러드",
      amountLabel: "23만 원",
      net: 220000,
      netLabel: "22만 원",
      requireLabel: "27만 원 이상 이용",
      note: "결제 기간 2026-12-01 ~ 2027-01-31", 
    },
    applyLabel: "뱅크샐러드에서 신청",
    applyUrl: "https://www.banksalad.com/",
    applyNote: "뱅크샐러드 12월 캐시백 · 카카오페이·삼성월렛 등 다른 채널은 금액이 다를 수 있음",
  },
  {
    id: "hana-moving-online",
    name: "하나 MOVING카드 ONLINE모드",
    issuer: "하나카드",
    patterns: ["online"],
    pickingRate: 6.1,
    pickingLabel: "6.1%",
    pickingPeak: "월 70만 원 기준 · AI 구독·OTT 50% 적립 포함",
    annualFee: 20000,
    annualFeeLabel: "2만 원 (국내전용·해외겸용 모두)",
    spendRequirement: "기본 적립은 전월 실적 없음 · AI·OTT 등 50% 적립은 전월 50만 원 이상",
    performance: {
      discountTx: "included",
      interestFree: "unlisted",
      nationalTax: "excluded",
      localTax: "excluded",
      apartmentFee: "excluded",
      utility: "excluded",
      note: "ONLINE 모드로 적립받은 매출은 실적에 포함(공식). 무이자할부는 적립에서만 제외되고 실적 제외 목록엔 없음(확인 권장). 국세·지방세·전기/수도·도시가스·아파트관리비·4대보험·등록금·상품권은 실적 제외.",
    },
    headline: "온라인 간편결제 3일 연속 3% 적립 · 전월 50만 원 시 AI 구독·OTT 50%",
    benefits: [
      "전월 실적 없이 온라인 간편결제(네이버페이·카카오페이·삼성페이·하나페이·페이코) 기본 1.5% → 3일 연속 결제 시 3.0% 적립 (월 3만 P 한도 = 월 100만 원까지)",
      "일반 가맹점 0.5% → 3일 연속 결제 시 1.0% (한도 없음)",
      "전월 50만 원 이상 시 AI 구독(ChatGPT·Claude·Perplexity) 50%(월 1만 P), OTT·멤버십 50%(월 5천 P), 택시 50%(월 5천 P), 스타벅스·패스트푸드 50%(월 5천 P)",
      "발급 다음 달 말일까지는 실적과 관계없이 혜택 제공 · 국내 2~3개월 무이자 할부",
    ],
    caveat: "OTT·멤버십 50%는 카드 직접 자동납부만 적용되고, 앱스토어 인앱결제는 제외됩니다.",
    cashback: {
      channel: "하나페이(하나카드 본사)",
      amountLabel: "17만 원",
      net: 150000,
      netLabel: "15만 원",
      requireLabel: "하나페이로 35만 원 이용",
      note: "최근 6개월 하나카드 무실적·2024년 이후 하나 행사 미수혜 조건",
    },
    applyLabel: "하나카드에서 신청",
    applyUrl: "https://www.hanacard.co.kr/OPI42000000D.web?CD_PD_SEQ=19690",
    applyNote: "하나카드 MOVING카드 ONLINE모드 상품 페이지",
  },
  {
    id: "lotte-loca-365",
    name: "롯데 LOCA 365",
    issuer: "롯데카드",
    patterns: ["fixed"],
    pickingRate: 4.98,
    pickingLabel: "4.98%",
    pickingPeak: "월 50만 원 6.97% (최고 구간) · 월 100만 원 3.48%",
    tier: "S급",
    annualFee: 20000,
    annualFeeLabel: "2만 원 (국내전용·해외겸용 모두)",
    spendRequirement: "전월 50만 원 이상 · 건당 2만 원 이상",
    performance: {
      discountTx: "included",
      interestFree: "excluded",
      nationalTax: "excluded",
      localTax: "excluded",
      apartmentFee: "included",
      utility: "included",
      note: "모든 무이자할부는 실적·할인 모두 제외. 아파트관리비·도시가스·전기료는 실적도 포함(할인 대상). 할인받은 결제가 실적에서 빠진다는 규정은 없습니다.",
    },
    headline: "아파트관리비·공과금·통신·교통·보험료·학습지·배달앱 10% · 스트리밍 1,500원",
    benefits: [
      "아파트관리비·도시가스·전기료·이동통신·대중교통·보험료·학습지·배달앱(배민·요기요·쿠팡이츠) 각 10% 할인 (영역별 월 5,000원, 통합 월 3.5만 원)",
      "넷플릭스·유튜브·왓챠·멜론·지니·디즈니+ 스트리밍 1,500원 할인 (월 1회)",
      "월 최대 3만 6,500원 할인 · 연 최대 43만 8,000원 (전월 50만 원 사용 기준)",
      "월 50만 원 사용 시 피킹률 6.97% — 5~7%대 상위권",
    ],
    caveat: "건당 2만 원 이상 결제만 할인되며, 70만 원 이상 쓰면 피킹률은 4.98%로 내려갑니다.",
    applyLabel: "롯데카드에서 신청",
    applyUrl: "https://www.lottecard.co.kr/",
    applyNote: "롯데카드 공식 홈페이지",
  },
  {
    id: "shinhan-mrlife",
    name: "신한카드 Mr.Life",
    issuer: "신한카드",
    patterns: ["fixed"],
    pickingRate: 4.8,
    pickingLabel: "4.8%",
    pickingPeak: "월 50만 원 6.72% · 월 100만 원 4.96%",
    tier: "S급",
    annualFee: 15000,
    annualFeeLabel: "1.5만 원 (국내전용) / 1.8만 원 (Visa)",
    spendRequirement: "전월 30만 원 이상 (구간별 한도 차등)",
    performance: {
      discountTx: "included",
      interestFree: "unlisted",
      nationalTax: "unlisted",
      localTax: "unlisted",
      apartmentFee: "unlisted",
      utility: "unlisted",
      note: "공식 상품 페이지 실적 제외 목록은 대출·연회비·수수료·이자·기프트카드·선불카드·취소금액뿐 — 세금·관리비·공과금은 제외 목록에 없어 포함으로 해석(일부 매체는 세금·4대보험 제외로 기재 → 카드사 확인 권장).",
    },
    headline: "전기·가스·통신 10% · 편의점·병원·세탁 24시간 10% · 야간 온라인쇼핑·택시·식음료 10%",
    benefits: [
      "전기·도시가스·통신요금 10% 할인 (1회 최대 5천 원, 월 한도 3천~1만 원)",
      "편의점·병원/약국·세탁소 365일 24시간 10% 할인 (월 5회, 1회 최대 1천 원)",
      "오후 9시~오전 9시 온라인쇼핑·택시·식음료 10% 할인 (월 10회) · 주말 할인마트 10% · 주유소 리터당 60원",
      "전월 30만 원 이상 시 TIME 통합 한도 1만 원, 50만 원 2만 원, 100만 원 3만 원",
    ],
    caveat: "야간 할인은 승인 시각 기준 오후 9시~오전 9시에만 적용됩니다.",
    cashback: {
      channel: "뱅크샐러드",
      amountLabel: "23만 원",
      net: 215000,
      netLabel: "21.5만 원",
      requireLabel: "27만 원 이상 이용",
      note: "결제 기간 2026-12-01 ~ 2027-01-31",
    },
    applyLabel: "뱅크샐러드에서 신청",
    applyUrl: "https://www.banksalad.com/",
    applyNote: "뱅크샐러드 12월 캐시백 · 온라인 발급 전용 카드",
  },
  {
    id: "woori-routine",
    name: "우리 카드의정석2 ROUTINE",
    issuer: "우리카드",
    patterns: ["fixed"],
    pickingRate: 4.47,
    pickingLabel: "4.47%",
    pickingPeak: "월 50만 원 6.13% · 월 100만 원 6.15% · 해외/부가 포함 5.20%",
    annualFee: 28000,
    annualFeeLabel: "2.8만 원 (모바일 단독 2.2만 원)",
    spendRequirement: "전월 50만 원 이상 (할인받은 결제도 실적에 포함)",
    performance: {
      discountTx: "included",
      interestFree: "excluded",
      nationalTax: "excluded",
      localTax: "excluded",
      apartmentFee: "included",
      utility: "excluded",
      note: "아파트관리비는 할인 전 청구금액이 실적에 포함(공식 FAQ). 전기·가스·수도 공과금, 무이자할부, 국세·지방세는 실적 제외.",
    },
    headline: "생활·통신 15% · 디지털구독·멤버십 30% — 조건 충족 시 피킹률 5% 이상",
    benefits: [
      "아파트관리비·전기·도시가스·통신비 15% 청구할인 (영역별 월 5천 원, 100만 원 이상 시 1만 원)",
      "ChatGPT·넷플릭스·유튜브 프리미엄·티빙 등 디지털구독과 쿠팡 와우·네이버플러스·배민클럽·T우주패스 등 멤버십 30% 할인",
      "할인받은 결제 금액도 전월 실적에 포함 — 실적 채우기 부담이 적음",
      "월 50만 원 6.13%·월 100만 원 6.15% (해외/부가 혜택 포함 시 월 70만 원 5.20%) — 고정비·구독이 많으면 피킹률 5% 이상",
    ],
    caveat: "영역별 월 5천 원(또는 1만 원) 한도가 있어 고정비가 적으면 연회비를 못 건질 수 있습니다.",
    applyLabel: "우리카드에서 신청",
    applyUrl: "https://m.wooricard.com/ai-data/cardDetail_standard25Routine.html",
    applyNote: "우리카드 카드의정석2 ROUTINE 공식 안내",
  },
  {
    id: "shinhan-kapick",
    name: "신한카드 KaPick",
    issuer: "신한카드",
    brand: "카카오페이 PLCC",
    patterns: ["online"],
    pickingRate: 4.35,
    pickingLabel: "4.35%",
    pickingPeak: "월 40만 원 7.60% · 월 50만 원 6.08%",
    tier: "A급",
    annualFee: 19000,
    annualFeeLabel: "1.9만 원 (국내전용) / 2.2만 원 (Visa)",
    spendRequirement: "전월 40만 원 이상 (40만·80만·120만 원 구간별 한도)",
    performance: {
      discountTx: "included",
      interestFree: "unlisted",
      nationalTax: "excluded",
      localTax: "excluded",
      apartmentFee: "unlisted",
      utility: "partial",
      note: "수도요금·4대보험·국세·지방세는 실적 제외. 전기·도시가스와 아파트관리비는 제외 목록에 없어 포함으로 해석. 무이자할부는 적립에서만 제외(실적 제외 목록 미명시).",
    },
    headline: "요일별 주중 5% · OTT·멤버십·스타벅스 10% · 주말 카카오페이 3천 P",
    benefits: [
      "주중 요일별 서비스(음식점·배달앱·온라인쇼핑·영화) 5% 카카오페이포인트 적립 (건당 1만 원 이상, 월 통합 1만~4만 P)",
      "OTT(넷플릭스·티빙·왓챠·디즈니+)·멤버십(쿠팡 와우·네이버플러스)·스타벅스 10% 적립 (월 1만 P 한도)",
      "토·일 카카오페이 결제 2만 원 이상 시 3천 P, 월 4회까지 최대 1.2만 P",
      "전월 40만 원 이상, 80만·120만 원 구간에서 주중 서비스 한도 확대",
    ],
    caveat: "간편결제로 결제할 때 가맹점명이 식별되지 않으면 적립에서 제외됩니다.",
    cashback: {
      channel: "카카오페이",
      amountLabel: "최대 25만 원",
      net: 231000,
      netLabel: "23.1만 원",
      requireLabel: "33만 원 이상 이용",
      note: "2027-01-31까지 결제 · 12월 실수령 1위",
    },
    applyLabel: "카카오페이에서 신청",
    applyUrl: "https://pay.kakao.com/",
    applyNote: "카카오페이 12월 캐시백 · 12/31 응모 마감",
  },
  {
    id: "samsung-id-select-up",
    name: "삼성 iD SELECT UP",
    issuer: "삼성카드",
    patterns: ["fixed"],
    pickingRate: 2.69,
    pickingLabel: "2.69%",
    pickingPeak: "월 60만 원 2.80% · 월 100만 원 2.48%",
    tier: "C급",
    annualFee: 18000,
    annualFeeLabel: "1.8만 원 (국내전용·Visa 모두)",
    spendRequirement: "전월 50만 원 이상 (국내 0.5%·쇼핑 1%·여가 2%는 실적 무관)",
    performance: {
      discountTx: "partial",
      interestFree: "unlisted",
      nationalTax: "excluded",
      localTax: "excluded",
      apartmentFee: "included",
      utility: "excluded",
      note: "SELECT 서비스(의료 20%·생활 10%) 할인을 받은 결제는 전체 실적 제외, 기본 서비스(국내 0.5%·쇼핑 1%·여가 2%) 할인건은 실적 포함. 아파트관리비는 실적 포함(공식). 무이자할부는 할인만 제외.",
    },
    headline: "의료 20% 또는 생활(주유·통신) 10% 택 1 · 쇼핑 1% · 여가 2%",
    benefits: [
      "전월 50만 원 이상 시 의료 20% 할인 또는 생활 영역(주유·이동통신) 10% 할인 중 하나 선택",
      "전월 실적 없이 국내 가맹점 0.5% · 백화점·할인점·온라인쇼핑 1% · 면세점·항공·철도·공연 2% 할인",
      "병원·약국 5만 원 이상 결제 시 2~3개월 무이자 할부",
      "2년 차부터 직전 1년 동안 쓰지 않았으면 연회비 면제",
    ],
    caveat: "의료·생활 영역은 월 7,000~1.5만 원 한도이고, 공과금·아파트 관리비·대중교통은 할인에서 빠집니다.",
    cashback: {
      channel: "카드고릴라",
      amountLabel: "23만 원 + VISA 3만 원권",
      net: 212000,
      netLabel: "21.2만 원",
      requireLabel: "30만 원 이용 · VISA 30만 원 결제 시 이마트·신세계 모바일상품권 3만 원권 추가",
      note: "결제 기간 2027-01-31까지",
    },
    altCashback: {
      channel: "카드사 다이렉트",
      amountLabel: "26만 원",
      netLabel: "실수령 24.2만 원",
      note: "다이렉트 신청 시 주요 캐시백 26만 원(연회비 1.8만 원 차감 시 24.2만 원) — 신청 전 채널별 금액 비교",
    },
    applyLabel: "삼성카드에서 신청",
    applyUrl: "https://www.samsungcard.com/",
    applyNote: "삼성카드 공식 홈페이지",
  },
  {
    id: "naver-hyundai-ed3",
    name: "네이버 현대카드 Edition3",
    issuer: "현대카드",
    brand: "네이버 PLCC",
    patterns: ["online"],
    pickingRate: 2.25,
    pickingLabel: "2.25%",
    pickingPeak: "월 50만 원 2.95% · 월 100만 원 1.73%",
    annualFee: 15000,
    annualFeeLabel: "1.5만 원 (기본 1만 + 제휴 5천)",
    spendRequirement: "전월 40만 원 이상",
    performance: {
      discountTx: "included",
      interestFree: "excluded",
      nationalTax: "excluded",
      localTax: "excluded",
      apartmentFee: "excluded",
      utility: "excluded",
      note: "국세·지방세·공과금(상하수도·전기·도시가스·TV수신료)·아파트관리비·무이자할부 모두 실적 제외. 이 카드 혜택으로 적립받은 결제는 실적에 포함(적립 제외 기준에만 명시).",
    },
    headline: "네이버플러스 스토어 최대 15% 적립 · 월 최대 4.2만 P · 네이버 쇼핑 특화",
    benefits: [
      "네이버플러스 스토어 결제 시 최대 15% 적립 (카드 최대 10% + 네이버 멤버십 최대 5%)",
      "월 최대 42,000포인트 · 연 최대 504,000포인트",
      "카드 최대 10% 적립은 전월 40만 원 이상·월 이용금액 30만 원 한도, 5% 더블 적립은 2026-08-26 ~ 2027-07-31 한정",
      "네이버 외 가맹점도 기본 0.5% ~ 최대 1% 적립",
    ],
    caveat: "네이버가 아닌 곳에서는 적립률이 낮아 네이버 쇼핑·네이버페이 비중이 높을 때 유리합니다.",
    applyLabel: "네이버 현대카드에서 신청",
    applyUrl: "https://mkt.naver.com/naverhyundaicard3",
    applyNote: "네이버 현대카드 Edition3 공식 안내",
  },
  {
    id: "kb-goodday",
    name: "KB국민 굿데이카드",
    issuer: "KB국민카드",
    patterns: ["fixed"],
    pickingRate: 2.01,
    pickingLabel: "2.01%",
    pickingPeak: "월 60만 원 2.34% · 월 200만 원 2.58%",
    annualFee: 5000,
    annualFeeLabel: "5천 원 (국내전용) / 1만 원 (해외겸용)",
    spendRequirement: "전월 결제회수실적 30만 원 / 60만 원 / 120만 원 구간",
    performance: {
      discountTx: "excluded",
      interestFree: "unlisted",
      nationalTax: "excluded",
      localTax: "excluded",
      apartmentFee: "excluded",
      utility: "excluded",
      note: "굿데이카드로 할인받은 이용 건은 매출 전체가 결제회수실적에서 제외. 무이자할부는 할인만 제외(납부 원금은 실적 인정). 세금·공과금·아파트관리비·등록금 실적 제외.",
    },
    headline: "주유 리터당 60원 · 통신·교통 10% · 음식·커피·편의점·약국 10% · 학원 10%",
    benefits: [
      "1구간(30만 원): 주유 리터당 60원, 통신 10%(월 3천 원), 대중교통 10%(월 5천 원)",
      "2구간(60만 원): 음식점·커피·편의점·약국 10%(월 5천 원), 주유 한도 2배",
      "3구간(120만 원): 학원·휘트니스센터 10%(월 3만 원)",
      "월 최대 약 5만 7천 원 상당 할인",
    ],
    caveat: "할인받은 결제 건 전체가 전월 실적에서 제외되고, 전월 ‘결제회수실적’ 기준으로 구간을 판정합니다.",
    cashback: {
      channel: "카드고릴라",
      amountLabel: "21만 원",
      net: 205000,
      netLabel: "20.5만 원",
      requireLabel: "25만 원 이용 (KB Pay 1만 원 이상 포함)",
      note: "결제 기간 2026-12-01 ~ 2027-01-15",
    },
    applyLabel: "카드고릴라에서 신청",
    applyUrl: "https://www.card-gorilla.com/",
    applyNote: "카드고릴라 12월 캐시백 · 발급 전용 페이지",
  },
  {
    id: "kb-all-point",
    name: "KB국민 ALL point",
    issuer: "KB국민카드",
    patterns: ["noSpend"],
    pickingRate: 1.91,
    pickingLabel: "1.91%",
    pickingPeak: "월 30만 원 2.18% · 해외·놀이공원 포함 2.68%",
    annualFee: 15000,
    annualFeeLabel: "1.5만 원 (모바일 단독 9천 원 · Visa 2만 원)",
    spendRequirement: "전월 실적 없음",
    performance: {
      discountTx: "included",
      interestFree: "unlisted",
      nationalTax: "included",
      localTax: "excluded",
      apartmentFee: "included",
      utility: "included",
      note: "지방세만 실적 제외 명시 — 국세는 제외 목록에 없어 실적·적립 인정. 아파트관리비·공과금도 실적 제외 목록에 없음. 무이자할부는 적립에서만 제외.",
    },
    headline: "무실적 국내 0.7% 기본 + 주말·음식·커피·교통·통신 0.5% 추가 (최대 1.2%) · 해외 1.7%",
    benefits: [
      "전월 실적 조건 없이 국내 가맹점 0.7% 기본 적립",
      "주말·공휴일 0.5%, 음식점·커피 0.5%, 버스·지하철·택시 0.5%, 이동통신 0.5% 추가 적립 (최대 1.2%)",
      "해외 이용 1.7% 캐시백 (월 100만 원까지)",
      "CGV·메가박스 3,500원 할인, 놀이공원 할인 (전월 30만 원 이상)",
    ],
    caveat: "적립 한도는 없지만, 영화·놀이공원 할인은 전월 30만 원 이상 시 제공됩니다.",
    cashback: {
      channel: "KB국민카드 본사(다이렉트)",
      amountLabel: "23만 원",
      net: 215000,
      netLabel: "21.5만 원",
      requireLabel: "25만 원 이용",
      note: "동의 3만 원 포함 · 결제 기간 2027-01-15까지",
    },
    applyLabel: "KB국민카드에서 신청",
    applyUrl: "https://card.kbcard.com/CRD/DVIEW/HCAM0011",
    applyNote: "KB국민카드 ALL point 상품 페이지",
  },
  {
    id: "woori-super",
    name: "우리 카드의정석2 SUPER",
    issuer: "우리카드",
    patterns: ["noSpend"],
    pickingRate: 1.64,
    pickingLabel: "1.64%",
    pickingPeak: "기본 할인율 2% · 월 한도 10만 원 (월 500만 원까지)",
    annualFee: 30000,
    annualFeeLabel: "3만 원 (국내전용·해외겸용 모두)",
    spendRequirement: "전월 실적 없음",
    performance: {
      discountTx: "noSpend",
      interestFree: "noSpend",
      nationalTax: "noSpend",
      localTax: "noSpend",
      apartmentFee: "noSpend",
      utility: "noSpend",
      note: "전월 실적 조건 없음. 세금·공과금·아파트관리비·무이자할부는 2% 할인 제외 대상.",
    },
    headline: "무실적 국내외 가맹점 2% 청구할인 (월 한도 10만 원·월 500만 원까지)",
    benefits: [
      "전월 실적 없이 국내외 가맹점 2% 청구할인 (월 할인한도 10만 원 → 월 500만 원까지)",
      "해외 이용 수수료 면제 · 국내 5만 원 이상 2~3개월 무이자 할부",
      "전기·가스·교통 등 일부 공과금은 할인 제외",
      "연회비 3만 원을 빼면 월 70만 원 기준 피킹률 1.64% — 고정비가 없는 서브 카드로 적합",
    ],
    caveat: "연회비 3만 원이 있어 월 150만 원 이상 써야 연회비를 뽑습니다.",
    applyLabel: "우리카드에서 신청",
    applyUrl: "https://www.wooricard.com/",
    applyNote: "우리카드 공식 홈페이지",
  },
  {
    id: "lotte-loca-likit-15",
    name: "롯데 LOCA LIKIT 1.5",
    issuer: "롯데카드",
    brand: "AMEX",
    patterns: ["noSpend"],
    pickingRate: 1.38,
    pickingLabel: "1.38%",
    pickingPeak: "국내 0.8% · 해외 1.5% (무한도)",
    annualFee: 10000,
    annualFeeLabel: "1만 원 (국내전용·해외겸용 모두)",
    spendRequirement: "전월 실적 없음",
    performance: {
      discountTx: "noSpend",
      interestFree: "noSpend",
      nationalTax: "noSpend",
      localTax: "noSpend",
      apartmentFee: "noSpend",
      utility: "noSpend",
      note: "전월 실적 조건 없음. 세금·공과금(전기·가스·수도)·아파트관리비·대중교통·무이자할부는 할인 제외 대상.",
    },
    headline: "무실적 국내 0.8% · 해외 1.5% 무한도 할인",
    benefits: [
      "전월 실적·할인 한도 없이 국내 모든 가맹점 0.8% 할인",
      "해외 모든 가맹점 1.5% 할인 — 해외직구·해외결제(구독 등)가 많으면 유리",
      "국내 5만 원 이상 결제 시 2~3개월 무이자 할부",
      "12/21 롯데카드 캐시백 일괄 인하 반영 — 네이버페이 AMEX 17만 P",
    ],
    caveat: "국세·지방세·공과금·아파트관리비·대중교통·택시 등은 할인에서 제외됩니다.",
    cashback: {
      channel: "네이버페이",
      amountLabel: "17만 P",
      net: 160000,
      netLabel: "16만 원 상당",
      requireLabel: "30만 원 이용 · AMEX 브랜드 한정",
      note: "12/21 인하 반영 · 응모 12/31, 결제 2027-01-10까지 (그 외 브랜드 10만 P)",
    },
    applyLabel: "네이버페이 카드에서 신청",
    applyUrl: "https://card.naver.com/",
    applyNote: "네이버페이 12월 캐시백 · AMEX 브랜드 선택",
  },
  {
    id: "hyundai-zero-edition3",
    name: "현대카드 ZERO Edition3 할인형",
    issuer: "현대카드",
    brand: "VISA",
    patterns: ["noSpend"],
    pickingRate: 0.62,
    pickingLabel: "0.62%",
    pickingPeak: "월 100만 원 0.68% · 월 200만 원 0.74%",
    annualFee: 15000,
    annualFeeLabel: "1.5만 원 (브랜드 무관)",
    spendRequirement: "전월 실적 없음",
    performance: {
      discountTx: "noSpend",
      interestFree: "noSpend",
      nationalTax: "noSpend",
      localTax: "noSpend",
      apartmentFee: "noSpend",
      utility: "noSpend",
      note: "전월 실적 조건 없음. 세금·공과금·전기·가스·아파트관리비·무이자할부는 0.8% 할인 제외 대상.",
    },
    headline: "전월 실적·한도 없이 국내외 가맹점 0.8% 청구할인",
    benefits: [
      "전월 실적 조건 없이 국내외 가맹점 0.8% 청구할인 (할인 한도 없음)",
      "12월 신규 발급 캐시백(실수령 21.5만 원)과 함께 챙기기 좋은 무실적 카드",
      "별도 부가 혜택(3층 시스템) 운영",
    ],
    caveat: "국세·지방세·공과금·아파트관리비·등록금 등은 할인에서 빠집니다.",
    cashback: {
      channel: "현대카드 본사(다이렉트)",
      amountLabel: "23만 원",
      net: 215000,
      netLabel: "21.5만 원",
      requireLabel: "30만 원 이용 + 앱카드 등록",
      note: "결제 기간 2027-01-31까지 · VISA 해외겸용 발급",
    },
    applyLabel: "현대카드에서 신청",
    applyUrl: "https://www.hyundaicard.com/",
    applyNote: "현대카드 공식 홈페이지",
  },
  {
    id: "samsung-id-daldal",
    name: "삼성 iD 달달할인 카드",
    issuer: "삼성카드",
    patterns: ["fixed"],
    pickingRate: 2.8,
    pickingLabel: "2.80%",
    pickingPeak: "월 50만 원 3.92% · 월 100만 원 3.56%",
    annualFee: 29000,
    annualFeeLabel: "2.9만 원 (국내전용·VISA·Mastercard 모두 · 2년 차부터 직전 1년 무실적이면 면제)",
    spendRequirement: "전월 50만 원 이상 (50만·100만·150만 원 구간)",
    performance: {
      discountTx: "included",
      interestFree: "unlisted",
      nationalTax: "excluded",
      localTax: "excluded",
      apartmentFee: "included",
      utility: "excluded",
      note: "아파트 관리비는 할인 대상이면서 실적에도 포함(제외 목록에 없음). 무이자할부는 할인만 제외 — 실적 제외 목록에 미명시. 국세·지방세·공과금(전기·가스·수도)·대중교통·택시·4대보험·대학 등록금은 실적 제외.",
    },
    availability: "발급 가능 여부 카드사 확인",
    headline: "아파트관리비·통신·렌탈·보험 정기결제 10% · 할인점·주유·의료 5% · 스트리밍·멤버십 50%",
    benefits: [
      "생활요금 정기결제 10% 할인 — 아파트 관리비, 이동통신(SKT·KT·LG U+), 렌탈(코웨이·SK매직·웰스), 보험, 학습지(웅진씽크빅·교원·대교·한솔교육), 초·중·고 학교납입금 (건당 1만 원 이상 정기결제; 통합 월 한도 1건 이하 1만/2만/3만 원, 2건 이상 1.2만/2.3만/3.5만 원)",
      "할인점(이마트·트레이더스·롯데마트·홈플러스 오프라인)·주유(SK에너지·GS칼텍스·S-OIL, LPG 제외)·의료(병·의원·약국·동물병원) 5% 결제일 할인 (월 5천/1만/1.5만 원)",
      "스트리밍(넷플릭스·웨이브·티빙·왓챠·멜론·FLO)·쿠팡 와우·컬리 멤버스 정기결제 50% 할인 (월 5,000원, 전월 50만 원 이상; 간편결제·인앱결제 제외)",
      "아파트 관리비가 할인 대상이면서 전월 실적에도 포함 — 관리비·통신비 자동납부로 실적을 함께 채울 수 있습니다",
      "발급월+1개월까지는 전월 50만 원 미만이어도 50~100만 원 구간 혜택 제공",
    ],
    caveat: "무이자할부·삼성카드 다른 행사 혜택 적용 결제는 할인에서 빠지고, 국세·지방세·공과금(전기·가스·수도)·대중교통·택시·4대보험·대학 등록금·상품권·선불카드는 전월 실적에서 제외됩니다. 공식 신청 페이지는 열려 있으나 비교 사이트 일부는 '신규 발급 중단'으로 표기 — 발급 가능 여부는 삼성카드(1688-1133)에서 확인하세요.",
    applyLabel: "삼성카드에서 확인",
    applyUrl: "https://www.samsungcard.com/home/card/cardinfo/PGHPPCCCardCardinfoDetails001?code=AAP1719",
    applyNote: "삼성 iD 달달할인 카드 공식 상세 페이지 (발급 가능 여부 카드사 확인)",
  },
  {
    id: "bc-kbank-hidden",
    name: "BC 바로 케이뱅크 히든카드",
    issuer: "BC카드 · 케이뱅크",
    brand: "케이뱅크 PLCC",
    patterns: ["online"],
    pickingRate: 1.25,
    pickingLabel: "1.25%",
    pickingPeak: "월 150만 원 이상 4만 원 한도 · 해외 2% 포함 시 2.65%",
    annualFee: 25000,
    annualFeeLabel: "2.5만 원 (국내전용·해외겸용 Mastercard 모두)",
    spendRequirement: "전월 40만 원 이상 (40만·100만·150만 원 구간)",
    performance: {
      discountTx: "included",
      interestFree: "excluded",
      nationalTax: "excluded",
      localTax: "excluded",
      apartmentFee: "excluded",
      utility: "excluded",
      note: "자사 6%·2% 할인 결제는 실적 포함 — 다른 BC카드 프로모션·이벤트 할인 결제만 실적 제외. 무이자할부·국세·지방세·아파트관리비·공과금(전기·가스·수도·TV수신료)·대중교통은 실적 제외.",
    },
    headline: "네이버·카카오·쿠팡페이 온라인 6% · 해외 2% 무실적 할인 · 2~3개월 무이자할부",
    benefits: [
      "네이버페이·카카오페이·쿠팡페이에 카드를 등록하고 국내 온라인 결제 시 6% 결제일 할인 (건당 1만 원 이상, 건당 최대 3,000원; 월 한도 40만↑ 1만 / 100만↑ 3만 / 150만↑ 4만 원)",
      "해외 가맹점·해외 직접 구매 결제 2% 결제일 할인 — 전월 실적·할인 한도 없음 (Mastercard 해외겸용 카드)",
      "국내 가맹점 2~3개월 상시 무이자할부 (건당 5만 원 이상, 전월 실적 조건 없음)",
      "최초 사용 등록일부터 다음달 말일까지는 전월 40만 원 미만이어도 40~100만 원 구간 혜택 제공",
      "실적에서 무이자할부·세금·아파트관리비·공과금·대중교통이 빠지므로 일반 소비로 40만 원을 채워야 합니다",
    ],
    caveat: "무이자할부·국세·지방세·아파트 관리비·공과금(전기·가스·수도)·대중교통은 전월 실적에서 빠지고, 다른 BC카드 프로모션으로 할인받은 결제도 실적 제외입니다. 결제계좌는 케이뱅크 계좌만 가능합니다.",
    cashback: {
      channel: "케이뱅크 · BC 바로카드",
      amountLabel: "23만 원",
      net: 205000,
      netLabel: "20.5만 원",
      requireLabel: "응모 후 25만 원 이상 이용 (2026-12-01 ~ 2027-01-31)",
      note: "응모 12/31 마감 · 지급 2027년 2월 말 · 최대 108만 원(해외 80만 + 리볼빙 1.5만 + 생활요금 자동납부 3.5만) · BC바로 신용카드 직전 6개월 결제 이력 없어야 함",
    },
    applyLabel: "케이뱅크에서 신청",
    applyUrl: "https://www.kbanknow.com/web/product/card/credit-card-details/105000",
    applyNote: "케이뱅크 히든카드 공식 상품 페이지",
  },
];

/** 단종·신규 발급 중단 카드 — 메인 순위·캐시백 비교와 섞이지 않도록 별도 섹션에서 기존 보유자 참고용으로만 수록 */
export const DISCONTINUED_CARDS: CreditCard[] = [
  {
    id: "shinhan-love",
    name: "신한카드 LOVE",
    issuer: "신한카드",
    patterns: ["fixed"],
    pickingRate: 3.4,
    pickingLabel: "3.40%",
    pickingPeak: "월 70만 원 기준 · 통합할인한도 5만 원 구간",
    annualFee: 8000,
    annualFeeLabel: "8,000원 (가족카드 무료)",
    spendRequirement: "전월 20만 원 이상 (통합할인한도 5천~5만 원)",
    performance: {
      discountTx: "partial",
      interestFree: "unlisted",
      nationalTax: "included",
      localTax: "included",
      apartmentFee: "included",
      utility: "included",
      note: "공식 문구 '신한카드 Love 할인 적용 후 승인금액 기준으로 실적이 합산' — 할인 후 금액이 실적에 반영. 실적 합산 제외는 대출·연회비·제수수료·이자·무승인 거래뿐이라 국세·지방세·아파트 관리비·공과금도 실적에 포함(무이자할부는 포인트 적립만 제외·실적 제외 목록 미명시).",
    },
    availability: "2021-07-30 신규 발급 중단 · 기존 보유자용",
    discontinued: true,
    headline: "백화점·할인점 5% · GS칼텍스 리터당 60원 · 스타벅스 20% · 영화 최대 7천원 · 테마파크 50%",
    benefits: [
      "백화점(현대·롯데·신세계·갤러리아)·할인점(이마트·롯데마트·홈플러스)·GS홈쇼핑 5% 청구할인 (월 2회, 1회 10만 원까지·최대 5천 원)",
      "백화점·할인점 2~3개월 무이자할부 / GS칼텍스 리터당 60원 할인",
      "패밀리레스토랑 20~30% · 스타벅스 20% · CGV·메가박스 최대 7천 원 · LG전자 5% · 뷰티플렉스 10% · 테마파크 자유이용권 50% 할인",
      "LOVE 포인트 기본 0.2% 적립 (신한은행·신한투자증권 CMA 결제계좌 연결 시) + 신한은행 금융상품 실적에 따라 0.1~0.5% 추가 적립",
      "전월 20만/30만/50만/80만/150만 원 구간 통합할인한도 5천/1만/2만/3만/5만 원",
    ],
    caveat: "신규 발급·유효기간 연장이 중단된 단종 카드입니다(기존 보유자는 재발급만 가능, 유효기간은 기존과 동일). 실적은 할인 후 승인금액 기준으로 합산되며, 국세·지방세·아파트 관리비·공과금이 실적에 포함되는 대신 지방세·수도요금 등은 포인트 적립·할인에서 빠집니다.",
    applyLabel: "신한카드 상품 안내",
    applyUrl: "https://www.shinhancard.com/pconts/html/card/apply/credit/1187900_2207.html",
    applyNote: "신한카드 LOVE 공식 상품 페이지 (단종 안내)",
  },
  {
    id: "bc-kbank-simple",
    name: "BC 바로 케이뱅크 SIMPLE 카드",
    issuer: "BC카드 · 케이뱅크",
    brand: "케이뱅크 PLCC",
    patterns: ["noSpend"],
    pickingRate: 1.38,
    pickingLabel: "1.38%",
    pickingPeak: "전월 실적 없음 · 국내외 0.8% / 생활 밀착 1.5%",
    annualFee: 10000,
    annualFeeLabel: "1만 원 (국내전용) / 1.2만 원 (VISA)",
    spendRequirement: "전월 실적 없음 (할인 한도 없음)",
    performance: {
      discountTx: "noSpend",
      interestFree: "noSpend",
      nationalTax: "noSpend",
      localTax: "noSpend",
      apartmentFee: "noSpend",
      utility: "noSpend",
      note: "전월 실적 조건이 없는 무실적 카드. 세금·공과금(전기·가스·수도)·아파트 관리비·무이자할부는 할인 제외 대상.",
    },
    availability: "2026-09-01 신규 발급 종료 · 기존 보유자용",
    discontinued: true,
    headline: "무실적 국내외 0.8% · 온라인 간편결제·편의점·커피·교통·통신·OTT 1.5%",
    benefits: [
      "전월 실적·할인 한도 없이 국내외 가맹점 0.8% 청구할인",
      "생활 밀착 영역 1.5% 청구할인 — 온라인 간편결제(삼성페이·네이버페이·카카오페이·페이코 등), 편의점, 커피, 후불교통·택시, 이동통신 자동납부, OTT(넷플릭스·유튜브 프리미엄 등)",
      "기본 할인과 플러스 할인은 중복 적용 불가",
    ],
    caveat: "2026년 9월 1일부터 신규 발급이 종료된 카드입니다(기존 보유자는 유효기간까지 기존 혜택 유지). 세금·공과금·아파트 관리비·무이자할부 등은 할인 제외 대상입니다.",
    applyLabel: "BC카드 상품설명서",
    applyUrl: "https://www.bccard.com/down/individual/customer/100972.pdf",
    applyNote: "BC 바로 케이뱅크 SIMPLE 카드 상품설명서 (발급 종료 안내)",
  },
];

/** 2026-12-29 기준 15종 카드 — 특정 소비 패턴만 보기 (단종 카드는 DISCONTINUED_CARDS) */
export function cardsForPattern(pattern: "all" | CardPatternId): CreditCard[] {
  if (pattern === "all") return CREDIT_CARDS;
  return CREDIT_CARDS.filter((card) => card.patterns.includes(pattern));
}

/** 소비 패턴별 추천 요약 — 상세 페이지의 안내 문구 */
export const CARD_PATTERN_GUIDE: {
  id: CardPatternId;
  title: string;
  lead: string;
  picks: string[];
}[] = [
  {
    id: "fixed",
    title: "고정비·생활비가 많다면",
    lead: "아파트관리비·공과금·통신비·구독료처럼 매달 나가는 돈을 할인해 주는 카드가 유리합니다.",
    picks: [
      "우리 카드의정석2 ROUTINE — 생활·통신 15%, 디지털구독 30%, 할인건 실적 포함",
      "롯데 LOCA 365 — 공과금·관리비·배달 등 10%, 월 최대 3.65만 원 할인, 피킹률 5~7%대",
      "삼성 iD 달달할인 카드 — 아파트관리비·통신·보험 정기결제 10%, 관리비도 실적 포함 (발급 가능 여부 카드사 확인)",
      "신한 Mr.Life — 공과금·편의점·세탁 10%, 피킹률 4.8%대",
    ],
  },
  {
    id: "online",
    title: "온라인·간편결제·구독이 많다면",
    lead: "간편결제 적립률과 AI·OTT 구독 할인, 네이버 쇼핑 적립을 비교하세요.",
    picks: [
      "하나 MOVING카드 ONLINE모드 — 실적 없이 온라인 간편결제 3일 연속 3%, 전월 50만 원 시 AI·OTT 50%",
      "BC 바로 케이뱅크 히든카드 — 네이버·카카오·쿠팡페이 온라인 6%, 해외 2%, 12월 캐시백 실수령 20.5만 원",
      "신한 KaPick — 요일별 주중 5%, OTT·멤버십·스타벅스 10%",
      "네이버 현대카드 Edition3 — 네이버쇼핑 최대 15% 적립, 월 최대 4.2만 P (전월 40만)",
    ],
  },
  {
    id: "noSpend",
    title: "전월 실적 신경 쓰기 싫다면",
    lead: "실적 조건 없이 어디서나 할인·적립되는 카드를 메인 옆 서브 카드로 두기 좋습니다.",
    picks: [
      "우리 카드의정석2 SUPER — 무실적 국내외 2% 할인 (연회비 3만 원)",
      "롯데 LOCA LIKIT 1.5 — 무실적 국내 0.8%·해외 1.5% (1.2는 2026-07-31 신규 발급 중단)",
      "현대 ZERO Edition3 할인형 — 무실적 국내외 0.8% · KB국민 ALL point — 무실적 0.7~1.2% 적립",
    ],
  },
];

export const CARD_CAUTIONS: { title: string; body: string }[] = [
  {
    title: "1. 직전 6개월 무실적 확인",
    body: "12월 신규 발급 캐시백은 대부분 2026년 6월 1일~11월 30일 사이 해당 카드사 개인 신용카드 결제·탈회 이력이 없는 분이 대상입니다. 후불교통·하이패스·보험료·아파트관리비·가족카드처럼 승인 알림이 잘 안 보이는 결제도 이력에 포함되니 꼭 확인하세요. 과거 이벤트 수혜 이력도 제한됩니다(신한·삼성은 2022년부터, 하나·우리는 2024년부터, KB·현대·롯데는 최근 12개월 기준).",
  },
  {
    title: "2. 사전 응모는 필수",
    body: "카드를 발급받기 전에 이벤트 페이지에서 응모하기를 먼저 눌러야 합니다. 응모하지 않으면 실적을 다 채워도 캐시백은 0원입니다. 응모 완료 문자를 못 받았다면 지급되지 않으니 꼭 확인하세요. 같은 카드사에서 여러 이벤트를 동시에 응모하면 처음 또는 마지막 응모한 이벤트 하나만 인정됩니다.",
  },
  {
    title: "3. 마케팅 전체 동의 유지 + 12개월 내 해지 시 환수",
    body: "개인(신용)정보 수집·이용과 광고성 정보 수신 동의를 전체 동의한 상태로 혜택 지급일까지 유지해야 합니다. 일부 항목을 빼거나 중간에 해지하면 캐시백을 받을 수 없습니다. 캐시백을 받은 뒤 12개월 안에 카드를 해지하거나 탈회하면 받은 혜택이 환수될 수 있으니 주의하세요.",
  },
  {
    title: "4. 캐시백 이벤트 실적 ≠ 카드 전월 실적",
    body: "신규 발급 캐시백 이벤트의 이용 실적은 대개 이벤트 페이지 기준이라 세금(국세·지방세), 상품권·선불카드 충전, 아파트 관리비, 등록금, 무이자할부, 현금서비스 등을 제외합니다. 반면 카드 자체의 전월 실적은 카드마다 달라 — 신한 Deep Oil·Mr.Life, 롯데 LOCA 365, KB국민 ALL point 등은 세금·관리비가 실적 제외 목록에 없고, KB국민 굿데이는 할인받은 매출 전체가 실적에서 빠집니다. 카드 상세의 ‘실적 인정 조건’(✅ 포함 · ◐ 일부 · ❌ 제외 · △ 제외 미명시)을 꼭 확인하세요.",
  },
];

export const CARD_TIMING_TIPS: { title: string; body: string }[] = [
  {
    title: "12/31 막차를 타는 방법",
    body: "응모만 12월 31일까지 하면 결제 기간이 대개 2026년 12월 1일~2027년 1월 31일(롯데는 1월 10일, KB는 1월 15일)이라, 12월 말에 응모해 두고 카드를 1월 초에 받아도 1월 안에 실적을 채울 수 있습니다. 단, 카드사마다 ‘먼저 응모한 달의 이벤트가 적용’되니 응모 시점의 조건을 꼭 확인하세요.",
  },
  {
    title: "1월 초 새 이벤트를 기다리는 방법",
    body: "카드사 본사 이벤트는 보통 매달 1일 오전에 바뀌고, 카드고릴라·뱅크샐러드·네이버페이·카카오페이·토스 같은 제휴 플랫폼은 1~2일 첫 영업일에 순차적으로 열립니다. 2027년 1월 1일은 공휴일이라 1월 2일(금) 오전이 새 이벤트를 한 번에 확인하기 좋은 타이밍입니다.",
  },
  {
    title: "발급월 실적 유예까지 같이 쓰는 방법",
    body: "신규 발급 카드는 보통 카드 사용 등록월~다음 달 말일(카드에 따라 최대 90일)까지 전월 실적과 관계없이 혜택을 받을 수 있습니다. 1월 초에 발급받으면 1~2월 실적 부담 없이 혜택을 받으면서, 2월 안에 최소 실적을 채워 3월부터 정상 혜택을 이어가는 식으로 쓸 수 있습니다.",
  },
];

/** 카드 신청 · 12월 캐시백 이벤트 바로가기 링크 (티스토리 12월 카드 글과 동일) */
export const CARD_APPLY_CHANNELS: { name: string; note: string; url: string }[] = [
  { name: "카드고릴라", note: "카드 순위·12월 캐시백 이벤트 비교", url: "https://www.card-gorilla.com/" },
  { name: "뱅크샐러드", note: "신한 Deep Oil·Mr.Life 23만 원 캐시백", url: "https://www.banksalad.com/" },
  { name: "네이버페이 카드", note: "네이버페이 발급 캐시백·LOCA LIKIT", url: "https://card.naver.com/" },
  { name: "삼성카드", note: "iD SELECT UP 23만 원 + 3만 원권", url: "https://www.samsungcard.com/" },
  { name: "KB국민카드", note: "ALL point·굿데이카드 이벤트", url: "https://card.kbcard.com/" },
  { name: "현대카드", note: "ZERO Edition3·네이버 현대카드", url: "https://www.hyundaicard.com/" },
  { name: "롯데카드", note: "LOCA LIKIT·LOCA 365", url: "https://www.lottecard.co.kr/" },
  { name: "하나카드", note: "MOVING카드 17만 원 캐시백", url: "https://www.hanacard.co.kr/" },
  { name: "신한카드", note: "KaPick·Deep Oil·Mr.Life", url: "https://www.shinhancard.com/" },
  { name: "케이뱅크", note: "BC 바로 케이뱅크 히든카드 23만 원 캐시백", url: "https://www.kbanknow.com/web/product/card/credit-card-details/105000" },
  { name: "카카오페이", note: "신한 KaPick 25만 원 캐시백", url: "https://pay.kakao.com/" },
  { name: "토스", note: "채널별 카드 발급 캐시백", url: "https://toss.im/" },
  { name: "우리카드", note: "카드의정석2 ROUTINE·SUPER", url: "https://www.wooricard.com/" },
];
