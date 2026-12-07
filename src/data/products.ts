/**
 * 상품 데이터 — 사이트 이름·슬로건은 src/data/site.ts
 *
 * 가격·용량·함량·단가는 이 파일 한 곳에서 관리합니다.
 * - 상품의 구매 링크를 바꾸려면 각 상품의 `buyUrl`만 수정하세요.
 * - 품목을 추가하려면 `products` 배열에 같은 모양의 객체를 하나 더 넣으면 됩니다.
 * - `offers`는 같은 상품의 다른 구성(본품·리필·묶음)입니다. 첫 번째 구성이 대표 가격이 됩니다.
 */

export const AFFILIATE_URL = "https://coupa.ng/bH13h7";

export const PRICE_AS_OF = "2026년 12월";

export const AFFILIATE_DISCLOSURE =
  "이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.";

export type UnitKind = "volume" | "weight";

export type CategoryId = "aloe" | "vitamin-c";

export interface Offer {
  /** 구성 이름 (예: "리필 2개") */
  label: string;
  /** 판매가(원) */
  price: number;
  /** 총 용량 — ml 또는 g */
  size: number;
  /** 이 구성이 대표 가격인지 */
  primary?: boolean;
}

export interface Product {
  id: string;
  category: CategoryId;
  name: string;
  maker: string;
  /** 상품 카드에 붙는 짧은 표기 (정제수 0%, 무향료 등) */
  claims: string[];
  ingredients: {
    /** 정제수가 전성분에 없음 */
    waterFree: boolean;
    /** 정제수가 전성분 1번 */
    waterFirst?: boolean;
    fragranceFree?: boolean;
    ethanolFree?: boolean;
  };
  offers: Offer[];
  /** 유효성분 표기 — 품목마다 기준 성분이 다르다 (알로에 젤 / 비타민C 분말) */
  active: {
    /** 표기 함량(%) — 실제 배합 기준으로 환산한 값 */
    percent: number;
    /** 함량 표기의 근거 */
    source: string;
    /** 표기와 실제 배합이 다를 때 카드에 붙는 짧은 안내 */
    caveatShort?: string;
  };
  /** 한 줄 설명 */
  note: string;
  /** 경고가 필요한 상품의 별도 안내 */
  caution?: string;
  /** 필터용 태그 */
  tags: string[];
  buyUrl: string;
  /** 카드 강조 스타일 */
  tone?: "caution";
}

export interface Category {
  id: CategoryId;
  index: string;
  kicker: string;
  title: string;
  unit: UnitKind;
  /** 단가를 계산하는 기준량 (100ml / 10g) */
  basis: number;
  unitLabel: string;
  /** 품목별 유효성분 기준 — 고함량·진짜 가성비 순위에 쓴다 */
  content: {
    label: string;
    short: string;
    note: string;
  };
  intro: string;
  /** 상단 안내 배지 */
  banner: { title: string; body: string; tone: "warn" | "info" };
  filters: { id: string; label: string }[];
  defaultFilter: string;
}

export const categories: Category[] = [
  {
    id: "aloe",
    index: "01",
    kicker: "젤 · 수딩",
    title: "무정제수 알로에 수딩젤",
    unit: "volume",
    basis: 100,
    unitLabel: "100ml당",
    content: {
      label: "알로에 함량",
      short: "알로에",
      note: "제품이 표기한 알로에 함량입니다. 전성분 1번이 정제수인 제품은 표기와 실제 배합이 다를 수 있어 카드에 함께 적었습니다.",
    },
    intro:
      "같은 '알로에 99%'라도 베이스가 알로에 즙인지 정제수인지에 따라 값과 쓸모가 갈립니다. 표기 퍼센트가 아니라 전성분 1번을 먼저 봤습니다.",
    banner: {
      title: "‘순도 100%’ 표기의 함정",
      body: "200배 농축 분말 0.5% + 정제수 99.5%인 제품이 많아요. 숫자는 100%인데, 병의 99.5%는 물입니다.",
      tone: "warn",
    },
    filters: [
      { id: "water-free", label: "정제수 0%만 보기" },
      { id: "clean", label: "무향료·무에탄올만" },
      { id: "all", label: "전체 비교" },
    ],
    defaultFilter: "water-free",
  },
  {
    id: "vitamin-c",
    index: "02",
    kicker: "분말 · 스틱",
    title: "100% 순수 비타민C 분말",
    unit: "weight",
    basis: 10,
    unitLabel: "10g당",
    content: {
      label: "아스코르빈산 함량",
      short: "아스코르빈산",
      note: "비교한 제품이 모두 100% 아스코르빈산이라 함량으로는 갈리지 않습니다. 그래서 고함량 순위는 같은 함량 안에서 단가로, 진짜 가성비 순위는 원료 10g당 가격으로 가릅니다.",
    },
    intro:
      "원료는 같아도 포장과 브랜드에 따라 단가가 네 배 넘게 벌어집니다. 첨가물 없는 식용 100% 아스코르빈산만 같은 저울에 올렸습니다.",
    banner: {
      title: "비교 기준",
      body: "첨가물 없는 식용 100% 아스코르빈산만 비교했습니다. 직접 섭취 금지 식품첨가물 전용 원료는 제외했습니다.",
      tone: "info",
    },
    filters: [
      { id: "powder", label: "분말만 보기" },
      { id: "all", label: "스틱 포함" },
    ],
    defaultFilter: "all",
  },
];

export const products: Product[] = [
  {
    id: "aromatica-aloe",
    category: "aloe",
    name: "수딩 알로에 베라 젤",
    maker: "아로마티카",
    claims: ["정제수 0%", "무향료", "무에탄올"],
    ingredients: { waterFree: true, fragranceFree: true, ethanolFree: true },
    active: { percent: 96, source: "브랜드 공식 전성분 — 알로에베라잎즙 96%" },
    offers: [
      { label: "리필 500ml × 2개", price: 18500, size: 1000, primary: true },
      { label: "본품 500ml", price: 10700, size: 500 },
    ],
    note: "정제수 없이 만든 젤 타입. 리필 2개 구성이 단가를 가장 낮게 만듭니다.",
    tags: ["water-free", "clean"],
    buyUrl: AFFILIATE_URL,
  },
  {
    id: "sidmool-aloe-96",
    category: "aloe",
    name: "알로에 베라 96 수딩겔",
    maker: "시드물",
    claims: ["정제수 0%"],
    ingredients: { waterFree: true },
    active: { percent: 96, source: "제품명 표기 — 알로에 베라 96" },
    offers: [{ label: "120ml", price: 9600, size: 120, primary: true }],
    note: "소용량이라 단가는 높지만, 구성이 단순한 편이라 민감한 피부에 먼저 검토할 만합니다.",
    tags: ["water-free"],
    buyUrl: AFFILIATE_URL,
  },
  {
    id: "bringgreen-99",
    category: "aloe",
    name: "알로에 99% 수딩젤 300ml",
    maker: "브링그린",
    claims: ["99% 표기", "정제수 포함"],
    ingredients: { waterFree: false, waterFirst: true },
    active: { percent: 99, source: "상품명 표기 — 알로에 99%", caveatShort: "전성분 1번 정제수" },
    offers: [{ label: "300ml", price: 5400, size: 300, primary: true }],
    note: "가장 흔한 구성. 99%는 알로에 함량 표기이고, 베이스는 정제수입니다.",
    tags: ["with-water"],
    buyUrl: AFFILIATE_URL,
  },
  {
    id: "bringgreen-97",
    category: "aloe",
    name: "알로에 97% 수딩젤 300ml × 2",
    maker: "브링그린",
    claims: ["97% 표기", "정제수 포함"],
    ingredients: { waterFree: false, waterFirst: true },
    active: { percent: 97, source: "상품명 표기 — 알로에 97%", caveatShort: "전성분 1번 정제수" },
    offers: [{ label: "300ml × 2개", price: 8790, size: 600, primary: true }],
    note: "묶음 구성 덕에 전체 단가가 가장 낮습니다. 다만 정제수 기반이라 성분 기준을 두면 순위가 달라집니다.",
    tags: ["with-water"],
    buyUrl: AFFILIATE_URL,
  },
  {
    id: "holika-holika-99",
    category: "aloe",
    name: "알로에 99% 수딩젤 250ml × 3",
    maker: "홀리카홀리카",
    claims: ["99% 표기", "정제수 포함"],
    ingredients: { waterFree: false, waterFirst: true },
    active: { percent: 99, source: "상품명 표기 — 알로에 99%", caveatShort: "전성분 1번 정제수" },
    offers: [{ label: "250ml × 3개", price: 25600, size: 750, primary: true }],
    note: "3개 묶음이지만 낱개 단가가 높아, 같은 99% 제품 중에서는 가장 비쌉니다.",
    tags: ["with-water"],
    buyUrl: AFFILIATE_URL,
  },
  {
    id: "lowcost-purity-100",
    category: "aloe",
    name: "‘순도 100%’ 표기 저가 수딩젤 (데이랑스 등)",
    maker: "저가 표기군",
    claims: ["순도 100% 표기", "정제수 1번 성분"],
    ingredients: { waterFree: false, waterFirst: true },
    active: {
      percent: 0.5,
      source: "200배 농축 분말 0.5% + 정제수 99.5% 환산 표기",
      caveatShort: "실질 알로에 0.5%",
    },
    offers: [{ label: "300ml", price: 1640, size: 300, primary: true }],
    note: "100ml당 547원대로 가장 싸 보이지만, 100%는 200배 농축 분말 0.5%를 정제수 99.5%에 푼 환산 표기입니다.",
    caution:
      "전성분 1번이 정제수입니다. ‘순도 100%’는 원료를 물에 푼 비율을 환산한 표기로, 병에 든 것의 대부분은 물입니다.",
    tags: ["with-water"],
    buyUrl: AFFILIATE_URL,
    tone: "caution",
  },
  {
    id: "koriwon-vitc",
    category: "vitamin-c",
    name: "비타민C 분말 1kg",
    maker: "코리원",
    claims: ["100% 아스코르빈산", "분말"],
    ingredients: { waterFree: true },
    active: { percent: 100, source: "100% 아스코르빈산" },
    offers: [{ label: "1kg", price: 13400, size: 1000, primary: true }],
    note: "10g당 134원. 1kg 대용량이라 오래 쓰지만, 습기를 피해 밀폐 보관이 필요합니다.",
    tags: ["powder"],
    buyUrl: AFFILIATE_URL,
  },
  {
    id: "nowfoods-vitc",
    category: "vitamin-c",
    name: "순수 비타민C 파우더 1,361g",
    maker: "나우푸드",
    claims: ["100% 아스코르빈산", "분말"],
    ingredients: { waterFree: true },
    active: { percent: 100, source: "100% 아스코르빈산" },
    offers: [{ label: "1,361g", price: 53100, size: 1361, primary: true }],
    note: "수입 브랜드 중에서는 단가가 낮은 편. 10g당 390원으로 코리원의 세 배 수준입니다.",
    tags: ["powder"],
    buyUrl: AFFILIATE_URL,
  },
  {
    id: "puresfood-vitc-stick",
    category: "vitamin-c",
    name: "비타민C 스틱 300g",
    maker: "순수식품",
    claims: ["100% 아스코르빈산", "스틱 개별포장"],
    ingredients: { waterFree: true },
    active: { percent: 100, source: "100% 아스코르빈산" },
    offers: [{ label: "300g (스틱)", price: 15880, size: 300, primary: true }],
    note: "개별 포장이라 들고 다니기 편합니다. 그 편의가 10g당 529원에 포함된 셈입니다.",
    tags: ["stick"],
    buyUrl: AFFILIATE_URL,
  },
  {
    id: "dsm-vitc",
    category: "vitamin-c",
    name: "영국 DSM 비타민C 분말 500g",
    maker: "DSM",
    claims: ["100% 아스코르빈산", "영국산 원료"],
    ingredients: { waterFree: true },
    active: { percent: 100, source: "100% 아스코르빈산" },
    offers: [{ label: "500g", price: 30600, size: 500, primary: true }],
    note: "영국산 원료를 내세운 제품. 원료 이력을 중시하면 선택지가 되지만 단가는 가장 높습니다.",
    tags: ["powder"],
    buyUrl: AFFILIATE_URL,
  },
];

/** 원 단위 금액을 천 단위 쉼표로 표시 (서버·브라우저 결과가 같도록 직접 만든다) */
export function formatWon(value: number): string {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/** 단위당 가격 — 100ml 또는 10g 기준으로 환산한 뒤 원 단위로 반올림 */
export function unitPrice(price: number, size: number, basis: number): number {
  if (!size) return 0;
  return Math.round((price / size) * basis);
}

export function primaryOffer(product: Product): Offer {
  return product.offers.find((offer) => offer.primary) ?? product.offers[0];
}

export type RankModeId = "price" | "content" | "value";

export interface RankMode {
  id: RankModeId;
  label: string;
  summary: string;
}

/** 순위 기준 3가지 — 같은 제품도 기준에 따라 순서가 달라진다 */
export const rankModes: RankMode[] = [
  { id: "price", label: "최저가", summary: "단위당 가격이 낮은 순" },
  { id: "content", label: "고함량", summary: "유효성분 함량이 높은 순" },
  { id: "value", label: "진짜 가성비", summary: "유효성분 대비 가격이 합리적인 순" },
];

/** ml / g 표기 */
export function measureUnit(unit: UnitKind): string {
  return unit === "volume" ? "ml" : "g";
}

/**
 * 유효성분 기준량(100ml·10g) 가격.
 * 예: 알로에 96% 1,850원/100ml → 알로에만 100ml 사는 값은 1,927원.
 * 함량이 100%인 비타민C는 단위당 가격과 같아진다.
 */
export function activeUnitPrice(
  price: number,
  size: number,
  basis: number,
  percent: number,
): number {
  if (!size || !percent) return 0;
  return Math.round(unitPrice(price, size, basis) / (percent / 100));
}

/** 순위 기준별 비교값 — 작을수록 위 */
export function rankScore(product: Product, mode: RankModeId, basis: number): number {
  const offer = primaryOffer(product);
  const unit = unitPrice(offer.price, offer.size, basis);
  if (mode === "content") return -product.active.percent;
  if (mode === "value") {
    return activeUnitPrice(offer.price, offer.size, basis, product.active.percent);
  }
  return unit;
}
