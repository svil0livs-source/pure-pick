/**
 * 상품 데이터 — 사이트 이름·슬로건은 src/data/site.ts
 *
 * 가격·용량·함량·단가는 이 파일 한 곳에서 관리합니다.
 * - 상품의 구매 링크를 바꾸려면 각 상품의 `buyUrl`만 수정하세요. 구매 버튼 문구는 `buyUrl`
 *   도메인을 보고 자동으로 정해지고, 다른 문구를 쓰려면 `buyLabel`에 직접 적으면 됩니다.
 * - 품목을 추가하려면 `products` 배열에 같은 모양의 객체를 하나 더 넣으면 됩니다.
 * - `offers`는 같은 상품의 다른 구성(본품·리필·묶음)입니다. 첫 번째 구성이 대표 가격이 됩니다.
 *
 * 단가 기준은 품목마다 다릅니다.
 * - 판매 단가(`selling`): 용기·묶음 전체 양을 표준 기준량으로 나눈 값. 품목마다 100ml·10g·10m·1개
 *   같은 단위 하나로 환산해, 용량이 다른 제품도 같은 저울에 올립니다(한 통 가격 같은 비표준 단위는 쓰지 않습니다).
 * - 유효성분 단가(`activeBasis`): 순수 유효성분만 같은 양으로 샀을 때의 값.
 *   알로에·비타민C는 배합 %, 크레아틴은 모노하이드레이트 무게의 87.9%, NMN은 총 NMN g으로 계산합니다.
 *   피세틴·레스베라트롤은 병당 총 순수 성분 mg으로 환산해 100mg당으로 계산합니다.
 */

import { FISETIN_FACT_CHECK } from "./fisetinFacts";
import { RESVERATROL_FACT_CHECK } from "./resveratrolFacts";
import { SKINCARE_CATEGORIES, SKINCARE_PRODUCTS } from "./skincare";
import { BATCH2_CATEGORIES, BATCH2_PRODUCTS } from "./supplements-batch2";
import { BATCH3_CATEGORIES, BATCH3_PRODUCTS } from "./supplements-batch3";
import { BEAUTY4_CATEGORIES, BEAUTY4_PRODUCTS } from "./beauty-batch4";

export const AFFILIATE_URL = "https://coupa.ng/bH13h7";

export const PRICE_AS_OF = "2026년 12월";

export const AFFILIATE_DISCLOSURE =
  "이 포스팅은 쿠팡 파트너스, 링크프라이스, 애드픽 쇼핑메이트 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.";

/** 링크프라이스 매체 코드 — 진짜가성비 비교사이트 (A100712109) */
const LINKPRICE_MEDIA_CODE = "A100712109";

/**
 * 링크프라이스 제휴 딥링크.
 * 상품 상세 URL을 그대로 tu에 넣어 클릭 추적이 되는 주소로 감싼다.
 * 아이허브는 bestmore.net, 그 외(옥션·11번가·롯데ON·H몰)는 lpweb.kr 클릭 도메인을 쓴다.
 * (G마켓·11번가·롯데홈쇼핑 상품 대부분은 요율이 더 높은 애드픽 쇼핑메이트 단축 링크 bitl.bz를 쓴다.)
 */
function linkprice(merchant: "auction" | "iherb" | "lotteon" | "hmall" | "11st", url: string): string {
  const host = merchant === "iherb" ? "https://bestmore.net" : "https://lpweb.kr";
  return `${host}/click.php?m=${merchant}&a=${LINKPRICE_MEDIA_CODE}&l=9999&l_cd1=3&l_cd2=0&tu=${encodeURIComponent(url)}`;
}

/** 링크프라이스 딥링크인지 (lpweb.kr·bestmore.net 클릭 주소) */
export function isLinkpriceUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return (
      (parsed.hostname === "lpweb.kr" || parsed.hostname === "bestmore.net") &&
      parsed.pathname === "/click.php" &&
      parsed.searchParams.get("a") === LINKPRICE_MEDIA_CODE
    );
  } catch {
    return false;
  }
}

/**
 * 애드픽 쇼핑메이트 홍보 단축 링크(bitl.bz)의 코드별 원본 판매처.
 * 단축 주소만으로는 어느 쇼핑몰인지 알 수 없어 구매 버튼 문구·제휴 표시에 쓴다.
 * 최신 목록: https://www.adpick.co.kr/?ac=offer&tac=shopping&view=links
 */
const ADPICK_SHORT_STORES: Record<string, "G마켓" | "11번가" | "롯데홈쇼핑"> = {
  // G마켓 (2.6%)
  AyVsPo: "G마켓", "0JLdUA": "G마켓", dzmU9o: "G마켓", xTcd8v: "G마켓", BZCVgS: "G마켓",
  iOjdsa: "G마켓", eKveBG: "G마켓", FVsg5K: "G마켓", L81rOb: "G마켓", Ujwbva: "G마켓",
  FurJBX: "G마켓", "0J0cjW": "G마켓", uv1fwN: "G마켓", ruSzSL: "G마켓", ELqeFx: "G마켓",
  e5Pbgs: "G마켓", KzpiJC: "G마켓", va7j6R: "G마켓", yaHoxd: "G마켓", vZBhCz: "G마켓",
  uuJQp1: "G마켓", Xqd5w5: "G마켓", VPgOUw: "G마켓", yGBWsm: "G마켓", xuHf33: "G마켓",
  "3IOquq": "G마켓", TWkEdE: "G마켓", F23jNB: "G마켓", mTrazP: "G마켓", pNlMXv: "G마켓",
  // 11번가 (2.1% PC·모바일웹 / 1.8% 앱)
  Jse7b5: "11번가", "3TawSs": "11번가", pwiCP1: "11번가", "8dz58V": "11번가", HdnwWt: "11번가",
  nnVCeY: "11번가", DiWUjL: "11번가", tbMl6u: "11번가", yJejRR: "11번가", iq4lIa: "11번가",
  MxSeZl: "11번가", N2bJKB: "11번가", o8YBc4: "11번가", Usg9dx: "11번가", eBhyeE: "11번가",
  GHcywF: "11번가", "1Ib90Z": "11번가", NeMame: "11번가", xyfJyI: "11번가", FLHJy3: "11번가",
  HUGeWR: "11번가",
  // 롯데홈쇼핑 (0.96%)
  wAB3Bv: "롯데홈쇼핑",
};

/** 애드픽 쇼핑메이트 단축 링크인지 (bitl.bz) */
export function isAdpickUrl(url: string): boolean {
  try {
    return new URL(url).hostname === "bitl.bz";
  } catch {
    return false;
  }
}

/** 애드픽 단축 링크의 판매처 이름 — 모르는 코드면 빈 문자열 */
function adpickStore(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.hostname !== "bitl.bz") return "";
    const code = parsed.pathname.replace(/^\//, "").split("/")[0];
    return ADPICK_SHORT_STORES[code] ?? "";
  } catch {
    return "";
  }
}

/** 제휴 수수료가 걸린 외부 링크인지 (링크프라이스 또는 애드픽 쇼핑메이트) */
export function isAffiliateUrl(url: string): boolean {
  return isLinkpriceUrl(url) || isAdpickUrl(url);
}

export type UnitKind = "volume" | "weight" | "count" | "length";

export type CategoryId =
  | "aloe"
  | "vitamin-c"
  | "nmn-pill"
  | "nmn-powder"
  | "creatine-pill"
  | "creatine-powder"
  | "collagen-powder"
  | "collagen-pill"
  | "blemish-cover"
  | "royal-jelly-fresh"
  | "royal-jelly-powder"
  | "royal-jelly-pill"
  | "mts-roller"
  | "toilet-paper"
  | "ethanol"
  | "spine-corrector"
  | "cryo-cooler"
  | "hair-oil"
  | "potato-chips"
  | "olive-oil-evoo"
  | "olive-oil-frying"
  | "fisetin"
  | "resveratrol"
  | "avocado-oil"
  | "humidifier"
  | "keyboard"
  | "toner"
  | "essence"
  | "moisturizer"
  | "oil-cream"
  | "omega3"
  | "magnesium"
  | "protein"
  | "probiotic"
  | "multivitamin"
  | "calcium"
  | "coq10"
  | "biotin"
  | "sunscreen"
  | "shampoo"
  | "treatment"
  | "rf-lifting"
  | "ems-mask"
  | "led-mask"
  | "ultrasonic-ldm"
  | "hifu-lifting"
  | "galvanic"
  | "ultrasonic-peeler";

export interface Offer {
  /** 구성 이름 (예: "리필 2개") */
  label: string;
  /** 실결제액(원) — 배송비를 더한 실제 결제 금액 */
  price: number;
  /** 총 용량 — ml, g 또는 총 유효성분량(NMN은 총 NMN g) */
  size: number;
  /** 이 구성이 대표 가격인지 */
  primary?: boolean;
}

/**
 * 판매처별 가격 — 다나와처럼 같은 상품을 여러 쇼핑몰에서 나란히 볼 때 쓴다.
 * 값은 확인한 날짜 기준 실제 판매 페이지에서 확인한 **배송비 포함 가격**만 적고,
 * 확인하지 못한 판매처는 넣지 않는다. 배열 순서는 가격이 낮은 순으로 둔다.
 */
export interface ShopPrice {
  /** 판매처 이름 (예: "G마켓") */
  shop: string;
  /** 배송비 포함 결제 금액(원) */
  price: number;
  /** 배송 안내 (예: "무료배송") */
  shipping?: string;
  /** 판매처 상품 페이지 */
  url: string;
  /** 가격 조건 메모 (예: "쿠폰 적용가") */
  note?: string;
  /**
   * 이 행의 총 용량·총 길이 — 용량(ml·g)은 총 ml·g, 화장지는 총 m를 적는다.
   * 비우면 대표 구성의 용량으로 계산해 단가를 낸다.
   */
  size?: number;
}

/**
 * MTS 롤러 스펙 6항목 — 판매 페이지에서 **확인한 값만** 적고, 확인하지 못한 항목은 null로 둔다.
 * 화면은 null을 ‘미확인’으로 표기한다(추정으로 채우지 않는다).
 */
export interface MtsSpec {
  /** 길이 탭에 올릴 바늘 길이(mm) — 판매 옵션에서 확인한 값만 */
  lengths: number[];
  /** 카드에 그대로 보여 줄 길이 표기 (예: "0.25·0.3·0.5mm 선택") */
  lengthLabel: string;
  /** 길이를 확인한 위치 */
  lengthSource: string;
  /** 바늘 수(핀) */
  needles: number | null;
  /** 바늘 소재 (예: "티타늄") */
  material: string | null;
  /** 멸균 표기 (예: "감마멸균") — 미표기면 null */
  sterilization: string | null;
  /** 제조국 (예: "대한민국", "중국") */
  origin: string | null;
  /** 개별 포장 표기 (예: "개별 멸균 포장", "5개입 낱개 포장") */
  packaging: string | null;
  /** 헤드 교체 가능 여부 — 표기가 없으면 null */
  headReplaceable: boolean | null;
  /** 스펙을 확인한 날 */
  specCheckedOn: string;
  /** 가격을 확인한 날 */
  priceCheckedOn: string;
  /** 6항목을 어디서 확인했는지 적는 근거 줄 */
  specSource: string;
}

/** MTS 롤러 규격 탭 — 0.25mm와 0.3mm를 따로 줄 세운다 */
export interface MtsLengthTab {
  id: string;
  label: string;
  /** 비교할 바늘 길이(mm) — ‘전체’는 null */
  mm: number | null;
  note: string;
}

export interface ActiveContent {
  /**
   * 고함량 순위에 쓰는 값.
   * 알로에·비타민C·크레아틴은 배합 함량(%), NMN은 1일 NMN(mg),
   * 성분 함량 차이가 없는 단일 제품(블레미쉬 커버)은 구성 총 용량(g).
   */
  contentValue: number;
  /**
   * 고함량 값의 단위 — MTS 롤러처럼 성분 대신 스펙(바늘 수)을 재는 품목은 "핀",
   * 화장지처럼 도톰함(단위면적당 무게)을 재는 품목은 "g/㎡",
   * 스파인코렉터처럼 견디는 무게를 재는 품목은 "kg"
   */
  contentUnit: "%" | "mg" | "g" | "mcg" | "억 CFU" | "종" | "핀" | "g/㎡" | "kg" | "℃";
  /**
   * 순수 유효성분 총량 — 카테고리 `activeBasis.measure` 단위(ml·g·mg) 기준, 대표 구성 값.
   * 함량을 알 수 없거나 억지 나눗셈이 되는 제품은 0으로 두고 `priceNote`에 이유를 적습니다.
   */
  activeTotal: number;
  /** 유효성분 단가를 숫자로 표시하지 않을 때 그 자리에 적는 문구 (예: "원료 환산형 (실배합 0.5%)") */
  priceNote?: string;
  /** 표기 방식 한 줄 요약 (예: "배합 0.5% · 원료 환산 표기 100%") */
  claimNote?: string;
  /** 함량 표기의 근거 */
  source: string;
  /** 표기와 실제 배합이 다를 때 카드에 붙는 짧은 안내 */
  caveatShort?: string;
  /** 배합 비율과 원료 환산 표기를 구분해 설명하는 문장 */
  blendNote?: string;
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
  /** 판매처별 가격 — 여러 쇼핑몰에서 파는 상품만 적는다 (없으면 카드에 나오지 않는다) */
  shops?: ShopPrice[];
  /** 유효성분 표기 — 품목마다 기준 성분이 다르다 (알로에 젤 / 비타민C / NMN / 크레아틴) */
  active: ActiveContent;
  /** 한 줄 설명 */
  note: string;
  /**
   * ‘고스펙’ 순위용 등급 — 성분 함량으로 줄 세울 수 없는 품목(MTS 롤러)에서만 쓴다.
   * 높을수록 스펙이 좋다: 멸균 포장·국내생산 > 헤드 교체 가능 > 티타늄 표기 > 핀 수.
   * 등급이 같으면 바늘 수가 많은 순으로 내려간다.
   */
  specTier?: number;
  /**
   * 롤화장지 겹수 — 3겹·4겹을 같은 저울에 올리기 위해 적는다.
   * 4겹은 겹이 하나 더 많지만 겹마다 얇으면 총 평량은 낮을 수 있어, 겹수 다음에 평량을 본다.
   */
  ply?: number;
  /** 롤화장지 폭(mm) — 겹수·평량이 같으면 넓은 쪽을 위에 둔다 */
  widthMm?: number;
  /**
   * 묶음·리필을 개당 단가로 풀어 쓴 한 줄 — 구성 표 아래에 보여 준다.
   * 1개 대비 얼마나 싸지는지(또는 오히려 비싼지)를 실제 계산값으로 적는다.
   */
  bundleNote?: string;
  /** 카드에 함께 보이는 추가 안내 (주의 상품 근거 등) */
  caution?: string;
  /** 주의 안내 상자의 제목 — 비우면 ‘주의’ */
  cautionLabel?: string;
  /** 필터용 태그 */
  tags: string[];
  buyUrl: string;
  /** 구매 버튼 문구를 직접 정할 때만 적는다 (비우면 buyUrl 도메인에서 자동으로 만든다) */
  buyLabel?: string;
  /**
   * 대표 상품 이미지 주소 — 제조사·판매처가 공개한 상품 썸네일 URL만 적는다.
   * 내려받아 보관하지 않고 그 주소를 참조만 하며(referrerPolicy="no-referrer"), 없거나 실패하면 카드에 썸네일이 나오지 않거나 컬러 폴백으로 바뀐다.
   */
  imageUrl?: string;
  /** 대표 이미지 대체 텍스트 — 비우면 ‘제품명 대표 이미지’로 보여 준다 */
  imageAlt?: string;
  /** 이미지 출처 한 줄 (예: "제조사 제공 · 컴퓨존") — 썸네일 툴팁에 보여 준다 */
  imageCredit?: string;
  /**
   * 대표 이미지 확대 배율 — 가로형 썸네일(가로:세로 = 2.25:1) 기준으로, 원본 사진 안 과도한 흰 여백을
   * 잘라내 키보드 본체가 상자 가로의 90%를 채우도록 맞춘 값. 예: 키보드가 원본 폭의 82%만 차지하면 2.025 / 0.82 ≈ 2.45.
   * 사각형 상자(1:1)에서는 상자 비율에 맞춰 자동으로 환산해 잘림을 막는다. 기본값 1(원본 그대로).
   */
  imageScale?: number;
  /** 참고 카드로만 보여 주는 상품 */
  tone?: "caution";
  /** MTS 롤러 전용 스펙 — 안전성 게이트·6항목 표기에 쓴다 */
  mts?: MtsSpec;
  /** 스파인코렉터 전용 스펙 — 재질·규격·무게·내하중·원산지 표기를 확인한 값만 적는다 */
  spine?: SpineSpec;
  /** 크라이오 쿨링 마사지기 전용 스펙 — 냉각 방식·도달 온도·이온토·제조국·A/S 표기를 확인한 값만 적는다 */
  cryo?: CryoSpec;
  /** 헤어 오일 전용 전성분·스펙 — 식물성 오일 배합 위치·함량·실리콘·전성분 공개·무향·열보호만 적는다 */
  hair?: HairOilSpec;
  /** 감자칩 전용 성분·스펙 — 감자 형태·함량, 오일 종류, 전성분 단순성, 100g당 나트륨만 적는다 */
  chip?: PotatoChipSpec;
  /** 올리브유(생식용·엑스트라버진) 전용 스펙 — 산도·냉압착·품종·원산지·용기·인증만 적는다 */
  evoo?: OliveOilEvooSpec;
  /** 올리브유(튀김·고열 조리용) 전용 스펙 — 등급·정제 비율·추출 방식·용기·원산지·인증만 적는다 */
  fry?: OliveOilFrySpec;
  /** 아보카도유 전용 스펙 — 유형(엑스트라버진·정제)·원물·원산지·품종·용기·인증만 적는다 */
  avocado?: AvocadoOilSpec;
  /** 가습기 전용 스펙 — 방식·물통·가습량·수조 소재·세척·살균·필터·소음·안전장치만 적는다 */
  humidifier?: HumidifierSpec;
  /** 키보드 전용 스펙 — 스위치·배열·연결·하우징·타건·키캡·기능·소프트웨어·보증만 확인한 값으로 적는다 */
  keyboard?: KeyboardSpec;
  /** 스킨케어(토너·에센스·수분크림·유분크림) 전용 스펙 — 전성분 배치·클린 처방·기능성 표기만 확인한 값으로 적는다 */
  skincare?: SkincareSpec;
  /** 영양제 전용 스펙 — 1회분 함량·순도, 원료 브랜드·원산지, 인증·시험, 첨가물을 확인한 값만 적는다 */
  supplement?: SupplementSpec;
  /** 유산균(프로바이오틱스) 전용 스펙 — 보장균수·균주 근거·원료사·보관·부원료를 확인한 값만 적는다 */
  probiotic?: ProbioticSpec;
  /** 3차 영양제 4품목(종합비타민·칼슘·CoQ10·비오틴) 전용 1일 스펙 — 확인한 사실만 적는다 */
  supplementDaily?: SupplementDailySpec;
  /** 선크림 전용 성분·스펙 — 차단방식·SPF/PA·클린 처방·저자극 표기만 확인한 값으로 적는다 */
  sunscreen?: SunscreenSpec;
  /** 샴푸 전용 성분·스펙 — 탈모완화 기능성·약산성·클린 처방·케어 성분만 확인한 값으로 적는다 */
  shampoo?: ShampooSpec;
  /** 트리트먼트 전용 성분·스펙 — 단백질·탈모완화·실리콘·헹굼 방식만 확인한 값으로 적는다 */
  treatment?: TreatmentSpec;
  /** 뷰티기기 7품목(고주파·EMS·LED 마스크·물방울 초음파·집중초음파·갈바닉·워터필링) 전용 스펙 — 확인한 값만 적는다 */
  device?: DeviceSpec;
  /** 지금 순위에서 빼 둔 이유 — 품목별 ‘확인 필요’ 상품에만 적는다 */
  holdReason?: string;
  /** 대표 판매처·가격비교 사이트에서 확인한 별점·리뷰 수 — 보조 정보(순위 산정에 넣지 않음) */
  rating?: ProductRating;
  /** 와우·카드할인 등 결제 조건 참고 팁 — 보조 정보(순위 산정에 넣지 않음) */
  dealTip?: string;
}

/**
 * 대표 판매처 별점·리뷰 수 — 판매 페이지나 가격비교 사이트에서 **실제로 확인한 값만** 적는다.
 * 순위(최저가·고함량·진짜가성비) 계산에는 쓰지 않고 카드에 참고로만 보여 준다.
 */
export interface ProductRating {
  /** 별점을 확인한 판매처·집계처 (예: "다나와 종합평점", "에누리 상품평", "11번가") */
  shop: string;
  /** 5점 만점 별점 */
  score: number;
  /** 리뷰 수 — 숫자로 확인된 경우 */
  reviews?: number;
  /** ‘999+’처럼 정확한 수가 아닌 표기 — 있으면 이 문구를 그대로 보여 준다 */
  reviewsText?: string;
  /** 확인한 출처 한 줄 */
  source: string;
  /** 확인일 (YYYY-MM-DD) */
  checkedOn: string;
}

/**
 * 스파인코렉터 스펙 — 판매 페이지·다나와 스펙에서 **확인한 값만** 적고,
 * 확인하지 못한 항목은 null로 둔다(추정으로 채우지 않는다).
 * 이 값들로 스펙 점수(spineScore)를 계산해 ‘고스펙’과 ‘진짜가성비’ 순위에 쓴다.
 */
export interface SpineSpec {
  /** 재질 표기 (예: "EPP(발포 폴리프로필렌)", "원목") — 미표기면 null */
  material: string | null;
  /**
   * 재질 점수 — EPP·발포 폴리프로필렌 3점, 원목·바이오폼 2점,
   * PVC·우레탄·스펀지 1점, 미표기 0점.
   */
  materialTier: number;
  /** 최대 하중(kg) — 판매 페이지에 적힌 값만 */
  loadKg: number | null;
  /** 제품 무게(kg) */
  weightKg: number | null;
  /** 규격 표기 (가로×세로×높이) */
  sizeText: string | null;
  /** 상단 아치 분리·접이 여부 — 표기가 없으면 null */
  foldable: boolean | null;
  /** 제조국 (예: "대한민국", "중국") */
  origin: string | null;
  /** 그 밖에 확인한 구성·구조 표기 (예: "아크 바렐 구조", "투웨이 높이 조절") */
  extras: string[];
  /** 스펙을 확인한 근거 */
  source: string;
}

/**
 * 크라이오 쿨링 마사지기 스펙 — 판매 페이지·가격비교·제조사 안내에서 **확인한 값만** 적고,
 * 확인하지 못한 항목은 null로 둔다(추정으로 채우지 않는다).
 * 이 값들로 스펙 점수(cryoScore)를 계산해 ‘고스펙’과 ‘진짜가성비’ 순위에 쓴다.
 * 온열 모드는 참고 표기(heat)일 뿐 점수에는 넣지 않는다.
 */
export interface CryoSpec {
  /** 냉각 방식 표기 (예: "펠티어 반도체", "거치형 크라이오셀", "수냉식") — 미표기면 null */
  method: string | null;
  /** 냉각 방식 점수 — 펠티어 반도체 3 · 거치형·크라이오셀 2 · 그 밖의 전동 냉각·수냉식 1 · 미표기 0 */
  methodTier: number;
  /** 기기 냉각면의 최저 도달 온도(℃). 영하는 음수. 밝히지 않았으면 null */
  minTempC: number | null;
  /** 도달 온도를 공개한 정도 — 영하 3 · 0~5℃ 2 · 6~10℃ 1 · 감소폭만 공개 1 · 미공개 0 */
  tempTier: number;
  /** 온도 표기 한 줄 (예: "80초 만에 -10℃", "피부 온도 -7.8℃ 냉각 효과") */
  tempLabel: string | null;
  /** 이온토(갈바닉·EMS·미세전류·이온토포레시스) 유무 */
  ionto: boolean;
  /** 이온토 기능 표기 (예: "갈바닉 · EMS") */
  iontoLabel: string | null;
  /** 온열 모드 유무 — 참고 표기만 하고 점수에는 넣지 않는다 */
  heat: boolean;
  /** 무선(충전식 휴대용) 여부 — true면 무선형, false면 유선형(어댑터·거치형) */
  wireless: boolean;
  /** 제조국 (예: "대한민국", "중국") — 미표기면 null */
  origin: string | null;
  /** A/S 정보 (예: "구입일로부터 1년 무상 A/S") — 미표기면 null */
  service: string | null;
  /** 그 밖에 확인한 기능 표기 (예: "고주파(RF)", "LED 16개") */
  extras: string[];
  /** 스펙을 확인한 근거 */
  source: string;
}

/**
 * 헤어 오일 전성분·스펙 — 판매 페이지·공식 전성분에서 **확인한 값만** 적는다(추정으로 채우지 않는다).
 * 이 값들로 성분·스펙 점수(hairOilScore)를 계산해 ‘고스펙’과 ‘진짜가성비’ 순위에 쓴다.
 */
export interface HairOilSpec {
  /** 전성분 1번(가장 많이 든 성분) — 미확인이면 null */
  firstIngredient: string | null;
  /** 식물성 오일 중심도 — 4 전성분 1번이 식물성 오일(100% 단일 포함) · 3 2~5번 · 2 6~15번 · 1 16번 이후 또는 함량만 표기 · 0 없음·미확인 */
  plantTier: number;
  /** 핵심 식물성 오일 함량 표기(%) — 라벨에 숫자로 밝힌 값만(100% 단일 오일 포함), 미표기면 null */
  plantPercent: number | null;
  /** 확인된 식물성 오일 이름 목록 (예: ["아르간", "동백", "호호바"]) */
  plantOils: string[];
  /** 실리콘 오일(사이클로펜타실록산·다이메티콘·다이메티콘올 등)이 전성분 1~2번인지 */
  siliconeBase: boolean;
  /** 실리콘 성분이 전성분에 없는지 — 전성분을 확인하지 못했으면 null */
  siliconeFree: boolean | null;
  /** 전성분 중 실리콘이 차지하는 위치·성분 요약 (예: "사이클로펜타실록세인·다이메티콘 1~4번") */
  siliconeNote: string | null;
  /** 전성분 공개 수준 — full(전성분 전체) · partial(주요 성분만) · none */
  disclosure: "full" | "partial" | "none";
  /** 향료 없음(무향) */
  fragranceFree: boolean;
  /** 열보호(드라이어·고데기 등의 열로부터 보호) 표기 */
  heatProtection: boolean;
  /** 열보호 표기 한 줄 (예: "최대 230℃ 열 보호") — 없으면 null */
  heatLabel: string | null;
  /** 한 줄 요약 (예: "실리콘 베이스 + 식물성 오일 8종") */
  summary: string;
  /** 스펙을 확인한 근거 */
  source: string;
}

/**
 * 감자칩 성분·스펙 — 포장·판매 페이지에서 **확인한 값만** 적는다(추정으로 채우지 않는다).
 * 이 값들로 성분·스펙 점수(potatoChipScore)를 계산해 ‘고스펙’과 ‘진짜가성비’ 순위에 쓴다.
 * 맛 시즈닝(어니언·치즈·바베큐·허니버터·식초 등)이 들어간 제품은 이 품목에서 비교하지 않는다.
 */
export interface PotatoChipSpec {
  /** 감자 형태 — "fresh"(생감자 슬라이스) · "formed"(감자플레이크·전분 성형) */
  form: "fresh" | "formed";
  /**
   * 식감 유형 — "thin"(얇게 썬 일반 슬라이스 칩: 가볍고 바삭) ·
   * "kettle"(케틀칩: 소량 배치 저온 튀김, 두껍고 단단한 식감) · 성형감자는 null
   */
  texture: "thin" | "kettle" | null;
  /** 포장에 적힌 감자 함량(%) — 표기가 없으면 null */
  potatoPercent: number | null;
  /** 원감자 형태·함량 점수 — 생감자 90% 이상 4 · 80~89% 3 · 60~79% 2 · 성형(감자플레이크·전분) 0 */
  potatoTier: number;
  /** 주로 쓰는 기름 (예: "팜올레인유 + 고올레산해바라기유") */
  oil: string;
  /**
   * 사용 오일 점수 — 아보카도·올리브 3 · 해바라기·홍화 중심(팜 없음) 2 ·
   * 옥수수·카놀라·미강·대두 중심(팜 없음) 1 · 팜올레인유·경화유 중심 0
   */
  oilTier: number;
  /** 전성분 단순성 점수 — 감자·오일·소금뿐 2 · 소금에 천연 조미를 더한 단순 조미 1 · 합성향료·MSG·감미료·유화제 등 0 */
  additiveTier: number;
  /** 100g당 나트륨(mg) */
  sodiumPer100g: number;
  /** 나트륨 점수 — 300mg 이하 1 · 301~450mg 0.5 · 451mg 이상 0 */
  sodiumTier: number;
  /** 한 줄 요약 (예: "생감자 90% · 팜올레인유+해바라기유 · 합성향료") */
  summary: string;
  /** 스펙을 확인한 근거 */
  source: string;
}

/**
 * 올리브유(생식용·엑스트라버진) 스펙 — 포장·판매 페이지에서 **확인한 값만** 적는다(추정으로 채우지 않는다).
 * 이 값들로 성분·스펙 점수(oliveOilEvooScore)를 계산해 ‘고스펙’과 ‘진짜가성비’ 순위에 쓴다.
 * 퓨어·포마스·혼합유는 이 품목에서 비교하지 않고 ‘튀김·고열 조리용’ 품목에 따로 둔다.
 */
export interface OliveOilEvooSpec {
  /** 표시된 산도 문구 (예: "0.22%", "최대 0.5%", "0.8% 미만") — 미표기면 null */
  acidity: string | null;
  /** 산도 점수 — 0.2% 이하 3 · 0.21~0.3% 2.5 · 0.31~0.5% 2 · 0.51~0.8% 1.5 · 미표기 1 */
  acidityTier: number;
  /** 냉압착·저온 추출 표기 여부 */
  coldPressed: boolean;
  /** 추출 방식 표기 (예: "냉압착", "저온 추출(COLD EXTRACTED)", "미표기(압착올리브유 100%)") */
  coldLabel: string;
  /** 냉압착 점수 — 냉압착·저온 추출 표기 2 · 미표기 1 */
  coldTier: number;
  /** 품종 표기 (예: "마라스카", "아르베키나 중심") — 미표기면 null */
  variety: string | null;
  /** 원산지·지역명 (예: "스페인 · 시우라나 PDO") */
  origin: string;
  /** 품종·원산지 점수 — 단일 품종 2 · 단일 원산지 1.5 · 혼합 1 */
  originTier: number;
  /** 용기 — dark-glass(차광 유리) · glass(유리) · plastic(플라스틱) */
  container: "dark-glass" | "glass" | "plastic";
  /** 용기 표기 (예: "차광 유리병", "투명 유리병", "플라스틱(PET)") */
  containerLabel: string;
  /** 용기 점수 — 차광 유리 2 · 유리 1.5 · 플라스틱 0 */
  containerTier: number;
  /** 유기농·PDO·IGP 인증 (없으면 null) */
  certification: string | null;
  /** 인증 점수 — 유기농 또는 PDO·IGP 1 · 없음 0 */
  certTier: number;
  /** 한 줄 요약 (예: "산도 0.22% · 냉압착 · 마라스카 · 차광 유리병") */
  summary: string;
  /** 스펙을 확인한 근거 */
  source: string;
}

/**
 * 올리브유(튀김·고열 조리용) 스펙 — 퓨어·라이트·포마스와 참고용 엑스트라버진을 적는다.
 * 이 값들로 성분·스펙 점수(oliveOilFryScore)를 계산해 ‘고스펙’과 ‘진짜가성비’ 순위에 쓴다.
 * 포마스 오일은 올리브박에서 용매로 기름을 추출한 뒤 정제하는 방식이 일반적이며,
 * 국내 한글 표기에는 용매 추출 여부가 별도로 적혀 있지 않아 그 사실을 그대로 남긴다.
 */
export interface OliveOilFrySpec {
  /** 등급 — pure(정제+압착) · light(라이트) · pomace(올리브박) · evoo(엑스트라버진, 참고) */
  grade: "pure" | "light" | "pomace" | "evoo";
  /** 등급 표기 (예: "퓨어(정제+압착)") */
  gradeLabel: string;
  /** 등급·발연점 점수 — 퓨어·라이트 3 · 포마스 2 · 엑스트라버진 1 */
  gradeTier: number;
  /** 배합 비율 표기 (예: "정제올리브유 80% + 압착올리브유 20%") — 미표기면 null */
  blendLabel: string | null;
  /** 정제·추출 투명 표기 점수 — 퓨어: 정제+압착 비율 공개 2 · 비율 미공개 1 · 포마스: 포마스·비율 표기 1 */
  blendTier: number;
  /** 추출·정제 방식 설명 (예: "정제(탈검·탈산·탈취) + 압착 혼합", "올리브박 추출 후 정제 — 용매 추출 여부 별도 표기 없음") */
  extraction: string;
  /** 용기 — dark-glass(차광 유리) · glass(유리) · can(캔) · plastic(플라스틱) */
  container: "dark-glass" | "glass" | "can" | "plastic";
  /** 용기 표기 (예: "차광 유리병", "캔(5L)", "플라스틱(PET)") */
  containerLabel: string;
  /** 용기 점수 — 차광 유리·캔 2 · 유리 1.5 · 플라스틱 0.5 */
  containerTier: number;
  /** 원산지 (예: "이탈리아", "스페인", "외국산(혼합)") */
  origin: string;
  /** 원산지 점수 — 단일 원산지 2 · 혼합 1 */
  originTier: number;
  /** HACCP 등 표기 인증 (없으면 null) */
  labelCert: string | null;
  /** 인증·표기 점수 — HACCP 등 1 · 없음 0 */
  labelTier: number;
  /** 한 줄 요약 (예: "퓨어 · 정제 80% + 압착 20% · 차광 유리병") */
  summary: string;
  /** 스펙을 확인한 근거 */
  source: string;
}

/**
 * 아보카도유 스펙 — 포장·판매 페이지에서 **확인한 값만** 적는다(추정으로 채우지 않는다).
 * 이 값들로 성분·스펙 점수(avocadoOilScore)를 계산해 ‘고스펙’과 ‘진짜가성비’ 순위에 쓴다.
 * 엑스트라버진(비정제·냉압착)과 정제(퓨어)를 같은 저울에 올리되 유형 점수에서 가르고,
 * 혼합유(블렌드)는 순위에서 빼고 참고 카드로만 둔다.
 */
export interface AvocadoOilSpec {
  /** 유형 — extra-virgin(엑스트라버진·비정제) · virgin(버진) · pure(정제·퓨어) · blend(혼합유) */
  type: "extra-virgin" | "virgin" | "pure" | "blend";
  /** 유형 표기 (예: "엑스트라버진(냉압착·비정제)", "퓨어(정제)") */
  typeLabel: string;
  /** 유형 점수 — 엑스트라버진 3 · 버진 2.5 · 퓨어(정제) 2 · 혼합 0 */
  typeTier: number;
  /** 원물·가공 표기 (예: "아보카도유 100% · 냉압착·비정제") */
  processing: string;
  /** 원물·가공 점수 — 100% + 냉압착/정제 표기 2 · 100%만 1.5 · 함량·등급 미표기 0.5 */
  processingTier: number;
  /** 아보카도 100% 여부 */
  fullAvocado: boolean;
  /** 품종 표기 (예: "HASS") — 미표기면 null */
  variety: string | null;
  /** 원산지 (예: "멕시코", "멕시코·케냐(혼합)") */
  origin: string;
  /** 원산지·품종 점수 — 단일 품종 2 · 단일 원산지 1.5 · 혼합·미표기 1 */
  originTier: number;
  /** 용기 — dark-glass(짙은 차광 유리) · glass(녹색·투명 유리) · can(캔·스프레이) · plastic(플라스틱) · unknown(미확인) */
  container: "dark-glass" | "glass" | "can" | "plastic" | "unknown";
  /** 용기 표기 (예: "차광 유리병(짙은 녹색)", "녹색 유리병", "투명 유리병", "플라스틱(PET)") */
  containerLabel: string;
  /** 용기 점수 — 짙은 차광 유리 2 · 유리(녹색·투명)·캔 1.5 · 플라스틱 0.5 · 미확인 0 */
  containerTier: number;
  /** 인증·표기 (예: "Non-GMO Project·Kosher", "무핵산 표기") — 없으면 null */
  certification: string | null;
  /** 인증·표기 점수 — 1 · 없음 0 */
  certTier: number;
  /** 한 줄 요약 (예: "엑스트라버진 · HASS 멕시코 · 냉압착·비정제 · 차광 유리병") */
  summary: string;
  /** 스펙을 확인한 근거 */
  source: string;
}

/**
 * 가습기 스펙 — 다나와 상품 스펙·제조사 안내에서 **확인한 값만** 적는다(추정으로 채우지 않는다).
 * 이 값들로 품질 점수(humidifierScore)를 계산해 ‘고품질’과 ‘진짜가성비’ 순위에 쓴다.
 * 판매 단가는 물통 1L당 실결제액, 품질 점수는 ① 방식·살균(3) ② 수조 소재(2) ③ 세척·건조(2)
 * ④ 물통 용량(1) ⑤ 최대 분무량(0.5) ⑥ 필터·유지비(1) ⑦ 안전장치(0.5)를 더한 최대 10점이다.
 */
export interface HumidifierSpec {
  /** 방식 — heating(가열식) · evaporative(자연기화식) · hybrid(복합식) · ultrasonic(초음파식) */
  method: "heating" | "evaporative" | "hybrid" | "ultrasonic";
  /** 방식 표기 (예: "가열식(스팀)", "복합식(가열+초음파)") */
  methodLabel: string;
  /** 방식·살균 점수 (최대 3점): 가열식 3 · 복합식 2.5 · 자연기화식 2 · 초음파식 1.5(UV살균 있으면 2) */
  methodTier: number;
  /** 물통(수조) 용량(L) */
  tankL: number;
  /** 연속 사용시간(시간) — 표기가 없으면 null */
  continuousHours: number | null;
  /** 최대 분무량(cc/h = ml/h) — 표기가 없으면 null */
  maxMistMl: number | null;
  /** 수조·물길 소재 표기 (예: "316 스테인리스 내솥", "스테인리스 수조", "투명 폴리카보네이트") */
  steelLabel: string;
  /** 소재 점수 (최대 2점): 316 스테인리스 2 · 스테인리스 수조 1.5 · 진동자·가열판 등 부분 1 · 미표기·플라스틱 0.5 */
  steelTier: number;
  /** 세척·건조 방식 (예: "완벽세척+자동세척", "간편세척(일체형 수조)") */
  cleanLabel: string;
  /** 세척·건조 점수 (최대 2점): 완벽세척+자동건조·자동세척 2 · 1개(+UV) 1.5 · 간편세척 1 · 표기 없음 0.5 */
  cleanTier: number;
  /** 살균 표기 (예: "100℃ 가열 살균", "UV-C 살균", "항균필터", "표기 없음") */
  sterilizeLabel: string;
  /** 필터 유무·교체 비용 (예: "필터 없음(교체비 0원)", "세척용 필터(교체 불필요)") */
  filterLabel: string;
  /** 유지비 점수 (최대 1점): 필터 없음 1 · 세척용 필터 0.75 · 교체형 필터 0.5 */
  filterTier: number;
  /** 소비전력(W) — 표기가 없으면 null */
  powerW: number | null;
  /** 최저소음(dB) — 표기가 없으면 null */
  noiseDb: number | null;
  /** 안전장치 표기 (예: ["자동전원차단", "버튼잠금"]) */
  safety: string[];
  /** 안전장치 점수 (최대 0.5점): 3개 이상 0.5 · 2개 0.4 · 1개 0.25 · 없음 0 */
  safetyTier: number;
  /** 인증 표기 (예: "KC R-R-ONH-HUMIDH8 · 안전확인 JU07138-26002") — 없으면 null */
  certLabel: string | null;
  /** 한 줄 요약 (예: "가열식 · 4L · 510cc · 316 스테인리스 · 완벽세척+자동세척") */
  summary: string;
  /** 스펙을 확인한 근거 */
  source: string;
}

/**
 * 키보드 스펙 — 다나와 상품 스펙·제조사 공식 안내에서 **확인한 값만** 적는다(추정으로 채우지 않는다).
 * 이 값들로 완성도 점수(keyboardScore)를 계산해 ‘고스펙’과 ‘진짜가성비’ 순위에 쓴다.
 * 판매 단가는 1개 실결제액(개당), 완성도 점수는 ① 타건·구조(4) ② 하우징 재질(1) ③ 연결 방식(1.5)
 * ④ 키캡(1) ⑤ 소프트웨어·리맵(1) ⑥ 기능·확장(1) ⑦ 보증(0.5)을 더한 최대 10점이다.
 */
export interface KeyboardSpec {
  /** 분류 — mechanical(기계식) · capacitive(정전용량 무접점) · optical(광축) · hall(자석축) · scissor(펜타그래프) · membrane(멤브레인) */
  kind: "mechanical" | "capacitive" | "optical" | "hall" | "scissor" | "membrane";
  /** 대표 컬러 이름 (예: "핑크", "딸기우유", "말차라떼", "라벤더") — 컬러가 뚜렷한 감성 모델만 적는다 */
  color?: string;
  /** 카드 컬러 칩에 쓰는 대표 색상값(HEX) */
  colorHex?: string;
  /** 분류·스위치 표기 (예: "기계식 · REOBOG 황축 V3 (리니어 34g)") */
  kindLabel: string;
  /** 배열·키 수 표기 (예: "텐키리스 87키") */
  layoutLabel: string;
  /** 키 수 — 미표기면 null */
  keys: number | null;
  /** 연결 표기 (예: "3모드(유선+2.4GHz+BT 5.0)") */
  connectLabel: string;
  /** 연결 방식 — 유선(wired) · 2.4GHz·전용동글(2.4g) · 블루투스(bt) */
  modes: ("wired" | "2.4g" | "bt")[];
  /** 하우징 재질 표기 (예: "CNC 풀알루미늄 유니바디", "플라스틱(ABS)") */
  housingLabel: string;
  /** 하우징 점수 (최대 1점): CNC 풀알루미늄 1 · 알루미늄 프레임·상판 0.75 · 플라스틱 0.25 */
  housingTier: number;
  /** 타건·구조 표기 (예: "가스켓 마운트 · 5층 흡음재") */
  structureLabel: string;
  /**
   * 타건·구조 점수 (최대 4점): 정전용량 무접점 또는 CNC 풀알루미늄+가스켓+다층 흡음재 4.0 ·
   * 가스켓 마운트+흡음재 3.25 · 로우프로파일 전용 설계(알루미늄 프레임·사무용 최상급 펜타그래프) 2.75 ·
   * 광축·로우프로파일 기계식 등 정밀 스위치 설계 2.25 · 스텝스컬쳐2·스테빌라이저·흡음재 보강 표준 기계식 1.75 ·
   * 기본 구조 1.25
   */
  structureTier: number;
  /** 키캡 표기 (예: "PBT 이중사출", "ABS 이중사출", "미표기") */
  keycapLabel: string;
  /** 키캡 점수 (최대 1점): PBT 이중사출·염료승화 1 · ABS·미표기 0.5 */
  keycapTier: number;
  /** 핫스왑(스위치 교체) 가능 여부 */
  hotswap: boolean;
  /** 최대 폴링레이트(Hz) — 미표기면 null */
  pollingHz: number | null;
  /** 래피드트리거·아날로그 감도 조절 지원 */
  rapidTrigger: boolean;
  /** 노브·다이얼·터치바 있음 */
  knob: boolean;
  /** 백라이트 표기 (예: "RGB 백라이트", "단색 백라이트") — 없으면 null */
  backlightLabel: string | null;
  /** 소프트웨어·리맵 표기 (예: "QMK/VIA", "제조사 소프트웨어(AULA 드라이버)", "없음") */
  softwareLabel: string;
  /** 소프트웨어·리맵 점수 (최대 1점): QMK/VIA·ZMK 또는 아날로그 감도까지 설정하는 전용 SW 1 · 제조사 리맵·매크로 SW 0.5 · 없음 0 */
  softwareTier: number;
  /** 배터리 표기 (예: "내장 4000mAh", "AAA형 2개", "유선 전용") */
  batteryLabel: string;
  /** 보증 표기 (예: "2년 보증", "1년 보증") — 미표기면 null */
  warrantyLabel: string | null;
  /** 보증 점수 (최대 0.5점): 2년 0.5 · 1년 0.25 · 미표기 0 */
  warrantyTier: number;
  /** 정품 구분 — domestic(국내 정품) · overseas(해외구매) · parallel(병행수입) */
  origin: "domestic" | "overseas" | "parallel";
  /** 정품 구분 표기 (예: "국내 정품", "해외구매(국내 정품 A/S 제한)") */
  originLabel: string;
  /** 무게(g) — 미표기면 null */
  weightG: number | null;
  /** 한 줄 요약 (예: "기계식 · 87키 · 3모드 · 가스켓 · 핫스왑 · 4000mAh") */
  summary: string;
  /** 스펙을 확인한 근거 */
  source: string;
}

/**
 * 영양제 전용 스펙 — 기존 상품 데이터(claims·note·active.source·caution)에서 **확인한 사실만** 적는다.
 * 이 값들로 100점 만점 ‘영양제 스펙 점수’(supplementScore)를 계산해 ‘고스펙’ 순위에 쓴다.
 * 데이터에 없는 인증·원료·부원료는 추정하지 않고 비워 둔다(미표기 = 0점).
 */
export interface SupplementSpec {
  /** 1회 기준 단위 (예: "1캡슐", "1스쿱 1g", "1포 3g", "100g 기준") */
  serving: string;
  /** 1회분 순수 유효성분(mg) — 라벨·고시에서 확인한 값만. 확인 불가면 비운다 */
  pureMg?: number;
  /** 순도(%) — 라벨에 숫자로 적은 경우만 (예: 99.9, 98) */
  purityPct?: number;
  /** 마그네슘 원료 형태 등급(10점 만점) — 글리시네이트·킬레이트 10 / 구연산·말레이트 8 / 산화 혼합 6 / 산화 단독 3 */
  formTier?: number;
  /** 마그네슘 형태 표기 (예: "리시네이트 글리시네이트 킬레이트 100% (Albion TRAACS)") */
  formLabel?: string;
  /** 10-HDA(%) — 로열젤리에서 숫자로 적은 경우만 */
  hdaPct?: number;
  /** 10-HDA를 기준 대비 배수로만 적은 경우 그 원문 (예: "식약처 기준 125%") */
  hdaClaim?: string;
  /** 특허·글로벌 원료 브랜드 (예: "Uthever®", "Creapure®", "Novusetin™") */
  brand?: string;
  /** 원산지·원료 제조사 공개 (예: "국산", "독일 AlzChem") */
  origin?: string;
  /** 제3자 품질 인증·시험 — 확인된 것만 적는다 */
  certs: SupplementCert[];
  /** 첨가물·부형제 없음이 명시됨 (단일 성분·100% 원료·"기타 원료 없음") */
  additiveFree?: boolean;
  /** 불필요한 첨가물 없이 기능성 부원료만 배합한 경우 그 목록 */
  coIngredients?: string[];
  /** 확인된 부형제·감미료·향료·색소 등 첨가물 */
  additives?: string[];
  /** 표기 확인 근거 — 기존 데이터에서 확인한 문구 */
  source: string;
}

/** 영양제 스펙 점수에 넣는 제3자 품질 인증·시험 항목 */
export type SupplementCert =
  | "cGMP"
  | "GMP"
  | "NSF"
  | "USP"
  | "ISO"
  | "Non-GMO"
  | "COA"
  | "3자 검사"
  | "중금속 검사"
  | "GRAS"
  | "건강기능식품"
  | "KOPTRI"
  | "식약처 공시"
  | "IFOS"
  | "Informed-Choice"
  | "GOED"
  | "Friend of the Sea"
  | "이력추적"
  | "Kosher"
  | "Halal";

/**
 * buyUrl 도메인 → 판매처 이름.
 * 쿠팡이 아닌 상품까지 구매 버튼이 “쿠팡에서 보기”로 나오지 않도록,
 * 버튼 문구는 이 표에서 자동으로 만든다. 문구를 바꾸고 싶으면 상품의 `buyLabel`에 직접 적는다.
 */
const STORES: { host: string; name: string }[] = [
  { host: "link.coupang.com", name: "쿠팡" },
  { host: "coupang.com", name: "쿠팡" },
  { host: "iherb.com", name: "아이허브" },
  { host: "costco.co.kr", name: "코스트코" },
  { host: "gmarket.co.kr", name: "G마켓" },
  { host: "auction.co.kr", name: "옥션" },
  { host: "11st.co.kr", name: "11번가" },
  { host: "naver.com", name: "네이버" },
  { host: "musinsa.com", name: "무신사" },
  { host: "ssfshop.com", name: "SSF샵" },
  { host: "lotteon.com", name: "롯데ON" },
  { host: "lotteimall.com", name: "롯데홈쇼핑" },
  { host: "kurly.com", name: "마켓컬리" },
  { host: "oliveyoung.co.kr", name: "올리브영" },
  { host: "sidmool.com", name: "시드물 공식몰" },
  { host: "coreonemall.com", name: "코리원 공식몰" },
  { host: "ckdhc.com", name: "종근당건강 공식몰" },
  { host: "nutrione.co.kr", name: "뉴트리원 공식몰" },
  { host: "gnmart.co.kr", name: "GNM 공식몰" },
  { host: "paleo.co.kr", name: "팔레오 공식몰" },
  { host: "kingkong-factory.com", name: "머슬킹콩 공식몰" },
  { host: "jambaekee.com", name: "잠백이 공식몰" },
  { host: "enuri.com", name: "에누리" },
  { host: "danawa.com", name: "다나와" },
  { host: "kream.co.kr", name: "KREAM" },
  { host: "hoabee.com", name: "호아비 공식몰" },
  { host: "tramicell.com", name: "트라미셀 공식몰" },
  { host: "bellrose.co.kr", name: "벨로즈 공식몰" },
  { host: "esteelauder.co.kr", name: "에스티로더 공식몰" },
  { host: "thewhoo.com", name: "더후 공식몰" },
];

/**
 * 판매처 판별용 호스트. 링크프라이스 딥링크는 원본 상품 주소가 tu 파라미터에 들어 있어
 * 원본 주소의 호스트를 돌려준다(버튼 문구·판매처 이름이 그대로 나오도록).
 */
function hostOf(url: string): string {
  try {
    const parsed = new URL(url);
    if (isLinkpriceUrl(url)) {
      const target = parsed.searchParams.get("tu");
      if (target) return new URL(target).hostname.replace(/^www\./, "");
    }
    return parsed.hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

/** 쿠팡 파트너스 수수료가 걸린 링크인지 (link.coupang.com 단축·AFFSDP 링크) */
export function isCoupangPartnerLink(product: Product): boolean {
  return hostOf(product.buyUrl) === "link.coupang.com";
}

/** 수수료가 걸린 제휴 링크인지 (쿠팡 파트너스·링크프라이스·애드픽 쇼핑메이트) */
export function isPartnerLink(product: Product): boolean {
  return isCoupangPartnerLink(product) || isAffiliateUrl(product.buyUrl);
}

/**
 * buyUrl이 수수료 0원인 가격비교 사이트(다나와·에누리) 링크인지.
 * 이런 품목은 판매처 목록(shops) 버튼을 메인으로 두고 가격비교 링크는 보조로 낮춘다.
 */
export function isPriceComparisonBuyLink(product: Product): boolean {
  const host = hostOf(product.buyUrl);
  return host === "danawa.com" || host.endsWith(".danawa.com") || host === "enuri.com" || host.endsWith(".enuri.com");
}

/** 판매처 이름 — 모르는 도메인이면 빈 문자열 */
export function buyStore(product: Product): string {
  const adpick = adpickStore(product.buyUrl);
  if (adpick) return adpick;
  const host = hostOf(product.buyUrl);
  if (!host) return "";
  return STORES.find((store) => host === store.host || host.endsWith(`.${store.host}`))?.name ?? "";
}

/** 구매 버튼 문구 — 판매처에 따라 “쿠팡에서 보기”, “아이허브에서 보기” 등으로 바뀐다 */
export function buyButtonLabel(product: Product): string {
  if (product.buyLabel) return product.buyLabel;
  const store = buyStore(product);
  return store ? `${store}에서 보기` : "판매처에서 보기";
}

/** 버튼 아래 작은 안내 — 제휴 링크일 때만 수수료 고지를 붙인다 */
export function buyCaption(product: Product): string {
  if (isCoupangPartnerLink(product)) return "쿠팡 파트너스 활동";
  const store = buyStore(product);
  if (isAdpickUrl(product.buyUrl)) {
    return store ? `${store} · 애드픽 쇼핑메이트 제휴` : "애드픽 쇼핑메이트 제휴";
  }
  if (isLinkpriceUrl(product.buyUrl)) {
    return store ? `${store} · 링크프라이스 제휴` : "링크프라이스 제휴";
  }
  return store ? `${store} 실결제액 기준` : "판매처 가격은 바뀔 수 있습니다";
}

/**
 * 영양제 품목의 기대 효능·복용 팁·주의사항.
 * 과장·질병 치료 표현 없이, 라벨과 연구에서 확인되는 범위만 적는다.
 */
export interface BenefitGuide {
  /** 기대 효능 */
  efficacy: string[];
  /** 복용 팁 — 언제, 얼마나 */
  tips: string[];
  /** 주의사항 */
  cautions: string[];
}

/** 칼슘 원료 형태 — 확인된 표기만 적는다 */
export type CalciumForm = "citrate" | "chelate" | "mixed4" | "seaweed" | "fishbone" | "carbonate" | "unstated";

/** CoQ10 형태·흡수 보조 — 확인된 표기만 적는다 */
export type Coq10Form = "kaneka-ubiquinol" | "ubiquinol" | "ubiquinone-absorb" | "ubiquinone-oil" | "ubiquinone" | "unstated";

/** 비오틴 형태 표기 — 확인된 표기만 적는다 */
export type BiotinForm = "d-biotin-usp" | "d-biotin" | "biotin" | "unstated";

/**
 * 3차 영양제 4품목(종합비타민·칼슘·코엔자임Q10·비오틴) 전용 1일 스펙.
 * 라벨·가격비교 성분표에서 확인한 사실만 적고, 확인하지 못한 값은 비워 둔다(미표기 = 0점).
 */
export interface SupplementDailySpec {
  /** 1일 섭취 기준 (예: "1일 1정", "1일 3정", "1일 2캡슐", "1일 1병", "1일 4정") */
  dailyServing: string;
  /** 종합비타민: 1일 공개 성분 수(비타민·미네랄 + 개별 함량을 적은 기능성 성분) */
  nutrientCount?: number;
  /** 종합비타민: 활성형 비타민 개수(L-5-MTHF·메틸코발라민·P5P·R5P 등) */
  activeVitaminCount?: number;
  /** 종합비타민: 킬레이트·특허 미네랄 개수(TRAACS®·Albion®·L-OptiZinc® 등) */
  chelateMineralCount?: number;
  /** 칼슘: 1일 원소 칼슘 mg */
  elementalCalciumMg?: number;
  calciumForm?: CalciumForm;
  /** CoQ10: 1일 CoQ10 mg */
  coq10Mg?: number;
  coq10Form?: Coq10Form;
  /** 비오틴: 1일 비오틴 mcg */
  biotinMcg?: number;
  biotinForm?: BiotinForm;
  /** 함께 들어 있는 기능성 성분 (예: ["마그네슘 300mg", "비타민D3 25ug"]) */
  coActives?: string[];
  /** 표기 확인 근거 */
  source: string;
}

/**
 * 선크림 성분·스펙 — 다나와·에누리 상품정보에서 **확인한 값만** 적는다(추정으로 채우지 않는다).
 * 점수는 ① SPF·PA(2) ② 차단방식(2) ③ 클린 처방(2) ④ 저자극·민감성 표기(1.5) ⑤ 기능성·워터프루프·보습(2.5)의 최대 10점이다.
 */
export interface SunscreenSpec {
  /** SPF·PA 점수 (최대 2): SPF50+ PA++++ 2 · PA+++ 1.5 · 그 외 1 */
  spfTier: number;
  /** SPF·PA 표기 (예: "SPF50+ · PA++++") */
  spfLabel: string;
  /** 차단방식 — mixed(혼합) · mineral(무기) · organic(유기) */
  filterType: "mixed" | "mineral" | "organic";
  /** 차단방식 표기 (예: "무기자차") */
  filterLabel: string;
  /** 차단방식 점수 (최대 2): 혼합 2 · 무기 1.75 · 유기 1.5 · 그 외 1.5 */
  filterTier: number;
  /** 전성분에서 향료 없음을 확인했으면 true · 향료가 있으면 false · 확인 못 했으면 null */
  fragranceFree: boolean | null;
  /** 전성분에서 에탄올 없음을 확인했으면 true · 있으면 false · 확인 못 했으면 null */
  ethanolFree: boolean | null;
  /** 저자극·민감성·리프세이프 표기 */
  soothing: string[];
  /** 저자극 표기 점수 (최대 1.5): 2개 이상 1.5 · 1개 1 */
  soothingTier: number;
  /** 미백·주름 기능성 표기 */
  functional: string[];
  /** 기능성 점수 (최대 1.5): 있으면 1.5 */
  functionalTier: number;
  /** 워터프루프 표기 */
  waterproof: boolean;
  /** 보습 표기 (수분증발차단·피부보습 등) */
  moisturizing: boolean;
  /** 한 줄 요약 */
  summary: string;
  /** 스펙을 확인한 근거 */
  source: string;
}

/**
 * 샴푸 성분·스펙 — 다나와·에누리 상품정보에서 **확인한 값만** 적는다.
 * 점수는 ① 탈모완화·기능성(3) ② 약산성(2) ③ 클린 처방(2.5) ④ 케어 성분(1.5) ⑤ 대용량·용량(1)의 최대 10점이다.
 */
export interface ShampooSpec {
  /** 탈모완화 등급 — mfds(식약처 고시 탈모완화) · scalp(비듬·두피 기능 표기) · none */
  hairLoss: "mfds" | "scalp" | "none";
  /** 탈모완화·기능성 표기 한 줄 */
  hairLossLabel: string;
  /** 약산성(pH) 표기 */
  acidic: boolean;
  /** 약산성 표기 (예: "약산성 pH6.5") — 없으면 null */
  acidicLabel: string | null;
  /** 설페이트프리 표기 */
  sulfateFree: boolean;
  /** 실리콘프리 표기 */
  siliconeFree: boolean;
  /** 파라벤프리 표기 */
  parabenFree: boolean;
  /** 두피·모발 케어 성분 (예: ["비오틴", "카페인"]) */
  actives: string[];
  /** 용량(ml 또는 g) — 대용량 점수 계산 */
  volumeMl: number;
  /** 용량 표기 (예: "1000ml", "1200ml×2 (2400ml)") */
  volumeLabel: string;
  summary: string;
  source: string;
}

/**
 * 트리트먼트 성분·스펙 — 다나와·에누리·가격 추적 사이트에서 **확인한 값만** 적는다.
 * 점수는 ① 단백질·케라틴·LPP(2.5) ② 탈모완화 기능성(2.5) ③ 클린 처방(1.5)
 * ④ 헹굼·노워시(1.5) ⑤ 대용량·용량(1.5) ⑥ 두피·모발 성분(0.5)의 최대 10점이다.
 */
export interface TreatmentSpec {
  /** 단백질·케라틴·LPP 성분 (예: ["키토산", "LPP"]) */
  proteins: string[];
  /** 단백질 점수 (2종 이상 2.5 · 1종 2 · 미표기 0.5) */
  proteinTier: number;
  /** 탈모완화 기능성 표기 */
  hairLoss: boolean;
  /** 실리콘 — free(실리콘프리) · unstated(표기 없음) · contain(실리콘 함유) */
  silicone: "free" | "unstated" | "contain";
  /** 사용 방식 — rinse(헹굼형) · nowash(노워시) */
  form: "rinse" | "nowash";
  /** 용량(ml 또는 g) */
  volumeMl: number;
  /** 두피·모발 성분 (예: ["세라마이드"]) */
  scalpActives: string[];
  summary: string;
  source: string;
}

/**
 * 뷰티기기 스펙 — 다나와·에누리 상품정보·제조사 안내에서 **확인한 값만** 적는다(추정으로 채우지 않는다).
 * 항목 이름은 품목마다 다르다(beautyPoints 참고).
 * - 고주파/RF: ① 주파수·출력(3) ② 복합 에너지(2.5) ③ LED·앱·레벨(2) ④ 안전 인증(1.5) ⑤ 소모품·무게(1)
 * - EMS·미세전류: ① 미세전류·EMS 방식(3) ② 복합 케어(2.5) ③ 세기·모드·편의(2) ④ 안전 인증(1.5) ⑤ 젤·소모품(1)
 * - LED 마스크: ① LED 개수(2.5) ② 파장 구성(2.5) ③ 파장·복사조도 공개(1.5) ④ 인증·임상(1.5) ⑤ 무게·사용시간(1.5) ⑥ 앱·센서·모드(0.5)
 * - 초음파 물방울 리프팅(LDM): ① 주파수·방식(3) ② 복합 에너지(2.5) ③ 조작·편의(2) ④ 안전 인증(1.5) ⑤ 무게·사용시간·소모품(1)
 * - 집중초음파(HIFU): ① HIFU 방식·주파수·샷/카트리지(3) ② 타겟 깊이·작용층(2.5) ③ 복합 에너지·겸용(2) ④ 편의(1.5) ⑤ 인증·무게·소모품(1)
 *   → 이 품목은 certScore 칸에 ④ 편의, upkeepScore 칸에 ⑤ 인증·무게·소모품을 담는다(라벨은 beautyPoints의 hifu 항목).
 * - 갈바닉·이온토: ① 갈바닉·이온 방식(3) ② 복합 케어(2.5) ③ 세기·모드·편의(2) ④ 안전 인증(1.5) ⑤ 소모품·무게·사용시간(1)
 * - 워터필링(피지제거): ① 방식(3) ② 진동수 공개(2.5) ③ 헤드·편의(2) ④ 안전 인증(1.5) ⑤ 방수·무게·사용시간(1)
 */
export interface DeviceSpec {
  /** 기기 방식 — 카테고리와 같다: rf · ems · led · ultrasonic(물방울 초음파 LDM) · hifu(집중초음파) · galvanic(갈바닉·이온토) · peeler(워터필링) */
  kind: "rf" | "ems" | "led" | "ultrasonic" | "hifu" | "galvanic" | "peeler";
  /** 핵심 방식·스펙 한 줄 (예: "고주파 40.68MHz + 미세전류 + LED 5색") */
  methodLabel: string;
  /** 항목 1 점수 */
  methodScore: number;
  /** 항목 1 내역 */
  methodDetail: string;
  /** 항목 2 점수 */
  secondScore: number;
  /** 항목 2 내역 */
  secondDetail: string;
  /** 항목 3 점수 */
  thirdScore: number;
  /** 항목 3 내역 */
  thirdDetail: string;
  /** 항목 4 점수 (인증·임상 — HIFU는 편의 기능) */
  certScore: number;
  /** 항목 4 내역 */
  certDetail: string;
  /** 항목 5 점수 (소모품·무게·유지비 — HIFU는 인증·무게·소모품) */
  upkeepScore: number;
  /** 항목 5 내역 */
  upkeepDetail: string;
  /** 항목 6 점수 (LED 마스크만 사용 — 앱·센서·모드, 최대 0.5) */
  extraScore?: number;
  /** 항목 6 내역 */
  extraDetail?: string | null;
  /** KC 적합성평가 인증번호 (예: "R-R-pg1-ME-UTUN") — 미확인이면 null */
  kc: string | null;
  /** 안전확인 인증번호 (예: "HU10450-17088B") — 미확인이면 null */
  safety: string | null;
  /** FDA 510(k) 등 해외 인증 (예: "FDA 510(k) K183671") — 없으면 null */
  foreignCert: string | null;
  /** 무게(g) — 미표기면 null */
  weightG: number | null;
  /** 그 밖에 확인한 스펙 (예: ["사용부위 얼굴·목", "320g · 58×225mm"]) */
  extras: string[];
  /** 한 줄 요약 */
  summary: string;
  /** 스펙을 확인한 근거 */
  source: string;
}

export interface Category {
  id: CategoryId;
  index: string;
  kicker: string;
  title: string;
  /** 탭·요약 카드에 쓰는 짧은 품목명 (예: 알로에젤) */
  shortTitle: string;
  unit: UnitKind;
  /** 판매 단가 기준 — 모든 품목이 용량·수량의 표준 단위 하나로 환산한다 */
  selling: {
    /** 기준량 (100ml / 10g / 1개 등) */
    basis: number;
    /** 표시 단위 (ml / g / m / 개 등) */
    measure: string;
    /** 표시 문구 (예: "10g당") */
    label: string;
  };
  /** 유효성분 단가 기준 */
  activeBasis: {
    basis: number;
    measure: string;
    label: string;
    /** 단가 기준 성분 이름 — 고함량 기준과 다를 때만 적는다 (크레아틴: 순수 크레아틴) */
    short?: string;
  };
  /** 단가 열 이름을 직접 정할 때만 적는다 (성분이 아닌 품목: "제품 10g당 단가") */
  activeLabel?: string;
  /** 품목별 유효성분 기준 — 고함량·진짜가성비 순위에 쓴다 */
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
  /** 필터별 정렬 설명 */
  filterNotes: Record<string, string>;
  /** 진짜가성비 정렬 설명에 덧붙이는 문장 */
  valueNote?: string;
  /** 고함량 정렬 설명 — 비우면 ‘함량 높은 순, 같으면 무첨가’ 기본 문장을 쓴다 */
  contentSortNote?: string;
  /** 이 품목에서만 부르는 순위 기준 이름 (예: 고함량 → 고스펙) */
  rankLabels?: Partial<Record<RankModeId, string>>;
  /** 필터 대신 규격 탭을 쓰는 품목(MTS 롤러) — 필터를 규격으로 해석한다 */
  lengthTabs?: MtsLengthTab[];
  /** 순위표에서 뺀 상품의 머리말 (예: 참고 → 제외) */
  cautionRankLabel?: string;
  /** 안전성 기준 3단계 안내 — 순위표 위에 표로 보여 준다 */
  safetyLegend?: { label: string; desc: string; tone: "ok" | "warn" | "out" }[];
  /** 이 품목에서만 쓰는 순위 기준 설명 (버튼 툴팁) */
  rankNotes?: Partial<Record<RankModeId, string>>;
  /** 필터를 풀 때 버튼 문구 (예: "정제수 포함 제품까지") */
  expandLabel: string;
  /** 참고(주의) 상품 묶음의 제목 — 비우면 ‘참고 · 무조건 최저가 선택 시’ */
  cautionTitle?: string;
  /** 참고(주의) 상품 묶음의 설명 — 비우면 ‘성분은 접어 두고 가격만 보고…’ 기본 문장 */
  cautionNote?: string;
  /** 참고 상품 행의 버튼 위 한 줄 — 비우면 ‘성분 상관없이 무조건 최저가만 원한다면’ */
  cautionRowHint?: string;
  /**
   * 그 순위 기준에 맞지 않아 번호를 매기지 않은 상품 묶음의 제목.
   * 비우면 ‘진짜가성비 순위에서 뺀 상품’·‘고스펙 순위에서 뺀 상품’ 기본 문장을 쓴다.
   */
  excludedTitle?: string;
  /** 그 묶음의 설명 — 왜 번호를 주지 않았는지 이 품목 말로 적는다 */
  excludedNote?: string;
  /** 영양제 품목의 기대 효능·복용 팁·주의사항 — 품목 헤더 아래 접이식 안내 */
  benefits?: BenefitGuide;
  /** 한 품목이 여러 제형으로 나뉠 때 제형 차이를 설명하는 접이식 안내 */
  formGuide?: FormGuide;
  /** 효능 주장과 실제 임상 근거를 품목 상단에 고정으로 보여 주는 팩트 체크 (레스베라트롤) */
  factCheck?: FactCheckGuide;
}

/**
 * 품목 상단 고정 팩트 체크 — 효능 주장별 판정과 원문 논문 수치.
 * 순위 계산에는 쓰지 않고, 구매 전에 확인해야 할 사실만 담는다.
 */
export interface FactCheckGuide {
  /** 한 페이지에 여러 패널이 렌더링될 때 제목 id를 구분하는 짧은 키 */
  id?: string;
  eyebrow: string;
  title: string;
  lead: string;
  verdictTitle: string;
  verdicts: { claim: string; verdict: string; tone: "no" | "partial" | "lab" }[];
  factsTitle: string;
  facts: {
    claim: string;
    finding: string;
    source: string;
    links: { label: string; url: string }[];
  }[];
  /**
   * 고용량(세놀리틱) 요법처럼 임상시험에서 검증 중인 ‘연구 프로토콜’을
   * 따로 정리해 보여 줄 때만 쓴다. 의료 권고가 아님을 배지로 먼저 밝힌다.
   */
  protocol?: FactCheckProtocol;
  bottomTitle: string;
  bottomLines: string[];
  disclaimer: string;
}

/** 팩트 체크 안의 연구 프로토콜 섹션 — 피세틴 고용량 요법에 쓴다 */
export interface FactCheckProtocol {
  title: string;
  /** ‘의료 권고 아님’ 배지 */
  badge: string;
  /** 원리 한 단락 */
  principle: string;
  /** 연구 용량·일정 */
  doseTitle: string;
  doseLines: string[];
  /** 체중별 하루 환산 예시 */
  examples: { weight: string; perDay: string }[];
  tipsTitle: string;
  tips: string[];
  formulationTitle: string;
  formulation: string;
  safetyTitle: string;
  safetyLines: string[];
  note: string;
  links: { label: string; url: string }[];
}

/**
 * 제형 차이 안내 — 같은 품목 안에서 프레시·분말·캡슐이 섞이지 않도록
 * 무엇을 재는 값인지 먼저 알려 준다.
 */
export interface FormGuide {
  /** 접힌 상태의 제목 */
  title: string;
  /** 접힌 상태의 한 줄 요약 */
  summary: string;
  /** 제형별 카드 */
  forms: {
    name: string;
    tag: string;
    points: string[];
    /** 어떤 사람에게 맞는지 */
    fit: string;
  }[];
  /** 한 줄 결론 */
  pick: string;
  /** 근거·출처 각주 */
  note?: string;
}

/* ─────────────────────────────────────────────────────────────
   영양제 품목의 기대 효능·복용 팁·주의사항.
   품목 헤더 아래 접이식 안내로만 쓰고, 순위 계산에는 쓰지 않는다.
   ───────────────────────────────────────────────────────────── */

const BENEFITS_VITAMIN_C: BenefitGuide = {
  efficacy: [
    "비타민C는 대표적인 항산화 영양소로, 체내 산화 스트레스를 줄이는 데 쓰입니다.",
    "콜라겐 합성에 관여해 피부·혈관·뼈 같은 결합조직을 유지합니다.",
    "식물성 식품의 철분(비헴철) 흡수를 돕습니다.",
  ],
  tips: [
    "성인 1일 권장량은 100mg, 상한섭취량은 2,000mg입니다. 분말 1g이 아스코르빈산 1,000mg이니 0.1g이면 하루 권장량입니다.",
    "한 번에 많이 먹기보다 식후에 나눠 먹으면 위 부담이 적습니다.",
    "1kg 대용량은 개봉 후 습기를 피해 밀폐 용기에 옮겨 담고, 색·냄새가 변하면 버리세요.",
  ],
  cautions: [
    "1g 이상 고함량을 공복에 먹으면 속쓰림·설사가 생길 수 있습니다.",
    "신장결석 병력이 있거나 신장 기능이 낮으면 고용량을 피하고 의사와 상의하세요.",
    "‘식용’ 표기가 있는 100% 아스코르빈산만 드세요. 식품첨가물 전용 원료는 섭취용이 아닙니다.",
  ],
};

const BENEFITS_NMN: BenefitGuide = {
  efficacy: [
    "NMN은 세포 에너지 대사에 관여하는 NAD+의 전구체입니다.",
    "동물·소규모 인체 연구에서 NAD+ 수치 변화가 보고됐지만, 사람에서의 장기 효과는 아직 확립되지 않았습니다.",
  ],
  tips: [
    "연구에서 쓰인 양은 하루 250~1,000mg입니다. 제품의 1일 NMN mg을 확인해 정하세요.",
    "캡슐은 1일 몇 캡슐이 몇 mg인지, 가루는 스쿱 1회가 몇 g·몇 mg인지 먼저 확인하세요.",
    "아침 공복이나 식전에 먹는 방식이 흔히 안내됩니다. 속이 불편하면 식후로 바꾸세요.",
  ],
  cautions: [
    "국내 식약처는 NMN을 건강기능식품 기능성 원료로 인정하지 않습니다. 대부분 일반식품으로 팔리고, 기능성 표시는 인정받은 것이 아닙니다.",
    "직구 제품은 통관·교환·환불이 어려울 수 있습니다. 순도 %와 실제 NMN mg을 따로 확인하세요.",
    "임신·수유 중이거나 약을 복용 중이면 섭취 전에 의사와 상의하세요.",
  ],
};

const BENEFITS_CREATINE: BenefitGuide = {
  efficacy: [
    "크레아틴은 근육에 인산크레아틴으로 저장돼, 짧고 강한 힘을 내는 데 쓰입니다.",
    "저항성 운동의 수행력과 반복 능력을 높이고, 운동 후 회복을 돕는 것으로 보고됩니다.",
    "근육량과 운동 수행력을 다룬 연구가 가장 많은 보충 원료 중 하나입니다.",
  ],
  tips: [
    "1일 3~5g을 꾸준히 먹는 유지법이 일반적입니다(체중 1kg당 0.03g 수준).",
    "먹는 시각보다 꾸준함이 중요합니다. 운동 30~60분 전이나 운동 직후가 흔히 권해집니다.",
    "가루는 3g을 계량해 물·주스에 타고, 정제·캡슐은 1일 3g을 채우는 정 수를 확인하세요.",
    "로딩(하루 20g씩 5~7일)은 급히 채울 때만 쓰고, 그 기간에는 물을 더 마셔야 합니다.",
  ],
  cautions: [
    "수분을 충분히 마시세요. 탈수 상태의 고용량 섭취는 근육 경련·부담으로 이어질 수 있습니다.",
    "신장질환이 있거나 크레아티닌 수치가 높으면 섭취 전에 의사와 상의하세요.",
    "‘크레아틴 100%’는 모노하이드레이트가 유일 원료라는 뜻이고, 실제 크레아틴은 무게의 87.9%입니다.",
    "정제·캡슐은 부형제가 섞여 순수 크레아틴 양이 줄어듭니다.",
  ],
};

const BENEFITS_COLLAGEN: BenefitGuide = {
  efficacy: [
    "콜라겐은 피부·관절·혈관을 이루는 단백질로, 잘게 쪼갠 저분자 펩타이드 형태로 먹습니다.",
    "섭취 후 피부 보습·탄력과 관절 연골 지표가 좋아졌다는 연구가 있지만 개인차가 큽니다.",
    "비타민C와 함께 먹으면 체내 콜라겐 합성에 도움이 됩니다.",
  ],
  tips: [
    "연구에서 쓰인 양은 하루 2.5~10g입니다. 스틱 1포는 콜라겐 1g 안팎이 많아 1일 2~3포가 필요할 수 있습니다.",
    "공복이나 잠들기 전에 먹는 방식이 흔히 안내됩니다. 위가 불편하면 식후로 바꾸세요.",
    "가루는 물·주스·요거트에 타고, 정제는 1일 콜라겐 mg을 보고 정 수를 정하세요.",
  ],
  cautions: [
    "피쉬 콜라겐은 생선 알레르기가 있으면 피하세요. 소·돼지 유래 제품도 원료를 확인하세요.",
    "스틱 제품은 콜라겐 외에 당·향·색소가 들어 있어 당류 섭취가 늘 수 있습니다.",
    "‘3g 스틱’은 포 총중량이고 콜라겐 양이 아닙니다. ‘29,700mg’처럼 병 전체 합계로 적은 표기도 있습니다.",
    "건강기능식품과 일반식품(기타가공품) 표시를 구분해 확인하세요.",
  ],
};

/* 피세틴 — ‘노화 역전·수명 연장’ 주장은 사람 임상에서 입증되지 않았다.
   기대 효능은 원문 논문·임상시험 등록 기록 범위 안에서만 적고, 상단 팩트 체크 패널(FISETIN_FACT_CHECK)과 같은 결론을 쓴다. */
const BENEFITS_FISETIN: BenefitGuide = {
  efficacy: [
    "피세틴은 딸기·사과 같은 과일에 소량 든 플라보노이드 항산화 성분입니다.",
    "세포·동물 연구에서 노화세포 제거(세놀리틱)와 염증 완화 가능성이 보고됐지만, 사람 대상 노화 억제·질환 예방 효능은 아직 확립되지 않았습니다.",
    "사람 대상 임상시험은 대부분 진행 중이고, 완료된 연구는 소규모 파일럿뿐입니다. 체중 1kg당 20mg을 이틀 먹고 1개월 쉬는 방식은 임상시험에서 검증 중인 연구 프로토콜이며, 매일 먹는 양은 정해진 것이 없습니다.",
  ],
  tips: [
    "시판 캡슐은 1캡슐 100mg·250mg·500mg이 섞여 있고, ‘500mg’이 2캡슐 합계이거나 98% 추출물 총량인 제품도 있습니다. 라벨의 1회 피세틴 mg을 먼저 확인하세요.",
    "지용성이라 물에 거의 녹지 않고 빈속 흡수가 낮습니다. 임상시험에서는 지방이 포함된 식사 직후 요거트·푸딩 등에 섞어 먹었습니다.",
    "고용량 간헐 복용은 의사·전문가 안내 없이 따라 하지 말고, 복용 중인 약이 있으면 먼저 상의하세요.",
  ],
  cautions: [
    "국내 식약처는 피세틴을 건강기능식품 기능성 원료로 인정하지 않습니다. 시판 제품은 대부분 일반식품·직구 보충제이고 기능성 표시는 인정받은 것이 아닙니다.",
    "직구 제품은 통관·교환·환불이 어려울 수 있어 순수 피세틴 mg과 유통기한을 확인하세요.",
    "항응고제·항혈소판제(와파린·아스피린 등), 혈당강하제를 복용 중이거나 간·신장 질환자, 임신·수유 중인 사람은 임의로 고용량을 복용하면 안 되고 의사·약사와 먼저 상의하세요.",
    "고용량(20mg/kg)의 장기 안전성·약물 상호작용 데이터는 아직 부족하고, 위장 불편·메스꺼움·두통 등이 보고될 수 있습니다.",
    "‘바이오피세틴’처럼 복합물 이름만 적힌 제품은 실제 피세틴이 소량일 수 있습니다.",
  ],
};

/* 레스베라트롤 — 수명 연장·SIRT1 활성화 주장은 인체 임상에서 입증되지 않았다.
   기대 효능은 원문 논문 범위 안에서만 적고, 상단 팩트 체크 패널(RESVERATROL_FACT_CHECK)과 같은 결론을 쓴다. */
const BENEFITS_RESVERATROL: BenefitGuide = {
  efficacy: [
    "레스베라트롤은 포도 껍질·호장근 등에 든 폴리페놀 항산화 성분입니다.",
    "세포·동물 실험에서 항산화·항염증·칼로리 제한 모방 가능성이 보고됐지만, 사람의 수명 연장이나 노화 방지는 무작위 대조시험에서 확인되지 않았습니다.",
    "사람 대상 메타분석에서는 허리둘레·제2형 당뇨 환자의 혈압·과체중 성인의 총콜레스테롤 같은 대리지표에서 작은 개선만 보고됐습니다.",
  ],
  tips: [
    "라벨의 ‘레스베라트롤 600mg’이 호장근 추출물(복합물) 총량이거나 50% 트랜스 환산인 경우가 있습니다. ‘트랜스-레스베라트롤’(trans-Resveratrol) mg을 먼저 확인하세요.",
    "경구 흡수율이 낮고 체내에서 빠르게 황산·글루쿠론산 결합체로 바뀝니다. 지방과 함께 먹는 방식이 흔히 안내됩니다.",
    "장수·노화 방지 목적으로는 인체 근거가 부족합니다. 복용 전 목적과 기대 효과를 분명히 하세요.",
  ],
  cautions: [
    "메스꺼움·복통·설사 등 위장 증상, 두통·피로가 보고됩니다. 하루 1.5~3g 고용량에서는 ALT·AST가 약간 오를 수 있습니다.",
    "항응고제·항혈소판제(와파린·아스피린 등)·NSAIDs·에스트로겐 관련 약과 상호작용 가능성이 있어 복용 중인 약이 있으면 의사·약사와 상의하세요.",
    "임신·수유 중이거나 간 질환이 있으면 섭취 전 전문가와 상의하세요. 국내 식약처는 레스베라트롤을 건강기능식품 기능성 원료로 인정하지 않습니다.",
    "직구 제품은 통관·교환·환불이 어려울 수 있어 순수 트랜스-레스베라트롤 mg과 유통기한을 확인하세요.",
  ],
};

/* ─────────────────────────────────────────────────────────────
   로열젤리 제형 안내 — 프레시·분말·캡슐은 서로 다른 저울에 오른다.
   세 품목(10~12)이 같은 안내를 공유한다.
   ───────────────────────────────────────────────────────────── */

const ROYAL_JELLY_FORM_GUIDE: FormGuide = {
  title: "프레시 · 분말 · 캡슐, 뭐가 다른가요?",
  summary: "같은 로열젤리도 물기를 날렸는지, 캡슐에 담았는지에 따라 100g당 가격과 실제 로열젤리 양이 전혀 달라집니다.",
  forms: [
    {
      name: "프레시 (생로얄젤리)",
      tag: "원액 · 냉동보관",
      points: [
        "벌집에서 채취한 원액 그대로라 10-HDA 같은 성분이 가장 덜 손상됩니다.",
        "수분이 65% 안팎이라 무게의 대부분이 물입니다. 그래서 100g당 단가가 가장 높습니다.",
        "냉동 보관이 기본이고, 시고 쓴맛이 강해 꿀에 섞어 먹는 방식이 흔합니다.",
      ],
      fit: "맛과 냉동실 자리를 감당할 수 있고, 원액을 직접 덜어 먹고 싶은 분.",
    },
    {
      name: "분말 (동결건조)",
      tag: "물기 제거 · 실온보관",
      points: [
        "생로얄젤리를 얼려 물기를 날린 가루라, 생 3g이 분말 1g 안팎이 됩니다.",
        "실온 보관과 휴대가 쉬워 오래 두고 먹기 좋습니다.",
        "같은 로열젤리 양이면 프레시보다 10g당 단가가 낮습니다. 덱스트린 같은 부형제가 섞였는지 확인하세요.",
      ],
      fit: "가성비와 보관 편의를 같이 보는 분.",
    },
    {
      name: "캡슐·정",
      tag: "간편 · 함량 확인",
      points: [
        "맛 없이 물과 함께 넘길 수 있어 가장 간편합니다.",
        "1정 500mg이 전부 로열젤리인지, 부형제를 뺀 실제 함량인지 확인해야 합니다.",
        "하루 몇 정인지에 따라 한 통이 며칠분인지가 크게 달라집니다.",
      ],
      fit: "맛·보관 없이 꾸준히 챙기는 게 우선인 분.",
    },
  ],
  pick:
    "맛과 냉동 보관을 감당할 수 있으면 프레시(국산 250g 13만 원대), 간편함이 우선이면 캡슐 중 1일 로열젤리 함량이 높은 것, 그 사이 가성비는 동결건조 분말(10g당 3,000원대)입니다.",
  note:
    "프레시·분말·캡슐은 서로 다른 저울이라 100g당 값을 그대로 비교할 수 없습니다. 식품공전상 10-HDA 기준은 생로얄젤리 1.6% 이상, 건조제품 4.0% 이상, 첨가물이 들어간 로열젤리제품 0.56% 이상입니다. 배우 하지원은 2025년 2월 JTBC 냉장고를 부탁해에서 15년째 로열젤리 원액에 꿀을 섞어 먹는다고 밝혔습니다(특정 브랜드 언급은 없음).",
};

/* ─────────────────────────────────────────────────────────────
   MTS 롤러 홈케어 안내 — 바늘 길이·소독·교체는 제품을 가르는 기준이면서
   동시에 안전 기준이라, 순위표 위에서 한 번에 보여 준다.
   ───────────────────────────────────────────────────────────── */

const MTS_GUIDE: FormGuide = {
  title: "규격·소독·교체, 뭘 먼저 볼까요?",
  summary:
    "0.25mm와 0.3mm는 규격이 다르고, 같은 규격에서도 멸균·소재·포장 표기가 가격보다 중요합니다.",
  forms: [
    {
      name: "0.25mm · 홈케어 입문",
      tag: "가장 흔한 홈케어 길이",
      points: [
        "각질층에 닿는 짧은 길이라 통증과 붉은기가 비교적 적습니다.",
        "처음에는 0.2~0.3mm로 시작해 피부 반응을 본 뒤 길이를 올리는 방식이 흔합니다.",
        "같은 부위는 주 1~2회, 짧게 굴리는 정도로 시작하세요.",
      ],
      fit: "집에서 처음 시작하거나 매주 꾸준히 관리하려는 분.",
    },
    {
      name: "0.5mm 이상 · 주의",
      tag: "자극 큼 · 전문가 영역",
      points: [
        "0.5mm부터는 붉은기와 따끔거림이 커지고, 같은 부위 재사용 간격도 길어야 합니다.",
        "1.0mm 이상은 관리실·병의원에서 다루는 깊이로, 홈케어용으로 권하지 않습니다.",
        "염증·여드름·상처가 있는 부위에는 길이와 상관없이 쓰지 않습니다.",
      ],
      fit: "관리실 시술을 대신하려는 목적이라면 전문가 상담이 먼저입니다.",
    },
    {
      name: "규격 표기 · 0.25 vs 0.3mm",
      tag: "먼저 길이를 정하세요",
      points: [
        "0.25mm는 각질층에 가볍게 닿는 홈케어 입문 길이, 0.3mm는 그보다 조금 더 깊게 닿습니다.",
        "같은 제품이 0.25·0.3mm를 같은 값에 고르게 하는 경우가 많으니, 담기 전에 옵션에서 길이를 확인하세요.",
        "길이를 글자로 적지 않은 제품(‘프리미엄’, ‘니들 600’ 같은 이름만 있는 경우)은 순위에서 뺐습니다.",
      ],
      fit: "처음 사는지, 써 보고 길이를 올리려는지 정할 때.",
    },
    {
      name: "소독 vs 교체",
      tag: "위생이 먼저",
      points: [
        "쓰기 전후 알코올(에탄올)로 소독하고 완전히 말린 뒤 케이스에 넣어 보관합니다.",
        "8~10회 쓰면 바늘이 휘거나 무뎌지므로 그때를 교체 시점으로 봅니다.",
        "헤드 교체형은 몸통은 두고 헤드만 사서 갈 수 있고, 일회용 멸균 제품은 한 번 쓰고 버리는 것이 원칙입니다.",
      ],
      fit: "위생을 가장 중요하게 보거나 오래 쓸 계획인 분.",
    },
    {
      name: "묶음 · 무료배송",
      tag: "개당 단가로 비교",
      points: [
        "배송비 3,000원이 붙는 단품은 2개만 담아도 개당 값이 1,500원씩 올라갑니다.",
        "무료배송 기준(7만 원·14만 원 등)을 넘기면 개당 값이 한 번에 내려가므로, 필요한 개수를 그 기준에 맞춰 한 주문에 담으세요.",
        "묶음이 늘 유리한 것은 아닙니다 — 네리아 0.25mm는 1개 13,770원, 3개 묶음 개당 13,800원으로 오히려 30원 비쌉니다.",
      ],
      fit: "1개만 살지, 몇 개를 모아둘지 정할 때.",
    },
  ],
  pick:
    "처음이면 0.25mm를 고르세요. 같은 규격이라면 소재(티타늄)·멸균·개별 포장이 적힌 제품을 먼저 보고, 그 안에서 가격을 비교하는 편이 안전합니다. 지금 순위표에 올라온 제품은 모두 멸균 표기가 없어 ⚠️ 주의 대상이고, 길이·소재가 적힌 제품끼리만 값을 견줬습니다. 0.3mm는 0.25mm보다 자극이 조금 커서, 같은 값이면 소재·멸균이 적힌 쪽을 권합니다. 위생상 8~10회마다 바꾸는 제품이라 여러 개가 필요하면 배송비 포함 개당 단가로 비교하세요 — 배송비가 붙는 단품보다 무료배송으로 넘어가는 묶음이 개당 쌀 때가 많습니다.",
  note:
    "바늘 길이에 따른 자극과 회복 기간은 피부 상태에 따라 다릅니다. 제품 사용설명과 피부과·에스테틱 안내를 따르고, 임신 중이거나 피부 질환·출혈 경향이 있으면 사용 전에 의사와 상의하세요.",
};

/**
 * 품목 01~08.
 * 알약·가루가 한 품목에 섞이면 1위 요약과 순위표가 뒤섞이므로,
 * NMN·크레아틴·콜라겐은 처음부터 별도 품목으로 나눠 각자의 1위를 계산한다.
 */
/* ──────────────────────────────────────────
   화장지: 롤 수가 아니라 총 길이로 비교한다.
   ────────────────────────────────────────── */

const TISSUE_GUIDE: FormGuide = {
  title: "화장지 고르는 법",
  summary: "롤 수·1롤 길이·겹수·평량을 함께 봐야 실제 종이 양이 보입니다",
  forms: [
    {
      name: "30롤의 함정",
      tag: "총 길이 = 롤 수 × 1롤 길이",
      points: [
        "같은 30롤이라도 1롤이 25m면 750m, 30m면 900m, 40m면 1,200m입니다.",
        "2026년 10월 소비자원이 시험한 30롤 10종도 팩당 750m에서 1,200m까지 벌어졌습니다.",
        "가격은 실결제액 ÷ 총 길이 × 10으로 10m당을 내야 같은 저울이 됩니다.",
      ],
      fit: "롤 수만 보고 고르면 같은 값에 종이가 40% 적은 팩을 살 수 있습니다.",
    },
    {
      name: "겹수와 평량을 같이",
      tag: "4겹이 항상 더 두껍지는 않습니다",
      points: [
        "4겹은 겹이 하나 더 많지만 겹마다 얇으면 총 두께는 3겹과 비슷할 수 있습니다.",
        "실제 두께는 1㎡당 무게(평량, g/㎡)로 봐야 하는데, 화장지는 평량을 거의 표기하지 않습니다.",
        "그래서 이 표는 무첨가 조건을 갖춘 제품을 겹수 → 평량(시험·실측값이 있는 제품) → 폭 순으로 세웁니다. 평량이 확인되지 않은 4겹은 겹수로만 가늠한 것이라 카드에 그 사실을 적었습니다.",
      ],
      fit: "도톰함이 우선이면 겹수와 평량을, 같은 돈으로 받는 종이 양이 우선이면 10m당 가격을 보세요.",
    },
    {
      name: "4겹 프리미엄의 값",
      tag: "겹이 늘면 롤이 짧아집니다",
      points: [
        "4겹은 같은 롤 지름에 감기는 길이가 짧아 1롤이 20~30m입니다. 30롤이면 600~900m뿐입니다.",
        "이번 비교의 4겹 25m 제품은 30롤이 750m라 10m당 309~345원, 3겹 40m 제품은 1,200m라 147~217원입니다.",
        "값이 아니라 도톰함과 촉감을 사는 쪽입니다. 10m당 300원대를 감수할지, 40m 3겹으로 길게 쓰며 10m당을 낮출지가 갈립니다.",
      ],
      fit: "‘최고급’을 찾는다면 4겹, ‘오래 쓰는 프리미엄’을 찾는다면 40m·광폭 3겹을 보세요.",
    },
    {
      name: "천연펄프 100%",
      tag: "재생펄프와 구분",
      points: [
        "원료가 ‘펄프 99%(천연펄프 100%)’로 적혀 있으면 천연펄프입니다. 나머지 1%는 합지용 풀입니다.",
        "재생펄프는 우유팩·종이컵을 다시 쓴 원료입니다. 2022년 소비자원 시험에서는 천연펄프와 품질 차이가 크지 않았습니다.",
        "무형광 표기가 있는지 함께 보세요. 재생펄프 저가 라인에는 무형광 표기가 없는 제품이 있습니다.",
      ],
      fit: "피부에 닿는 시간이 길어, 원료와 무형광 표기를 먼저 보는 편이 안전합니다.",
    },
  ],
  pick:
    "겹과 도톰함을 우선하면 파세오 4겹 프리미엄 디럭스 와이드(4겹·폭 107mm·25m·10m당 345원)와 깨끗한나라 4겹 순수 프리미엄 더퍼스트(4겹·98mm·25m·323원)가 이번 비교의 최고급 축입니다. 값과 길이까지 함께 보면 모나리자 보타닉포레 프레스티지(3겹·106mm·40m·2팩 10m당 147원)가 가장 균형이 좋아, 크리넥스 데코앤소프트 화이트(102mm·38m·291원)보다 넓고 2배가량 쌉니다. 4겹을 가장 싸게 쓰려면 숨 시그니처(4겹·95mm·30m·2팩 138원)인데, 무향 표기가 확인되지 않은 점은 감안하세요.",
  note:
    "평량은 한국소비자원 2026년 10월 시험값(커클랜드·클린케어·순수내추럴·코디 순수)과 38m 제품 실측값(데코앤소프트 화이트)만 적었습니다. 4겹 4종은 평량을 공개하지 않아 겹수로만 비교했고, 카드의 평량 칸이 비어 있는 이유입니다. 같은 이름이라도 1롤 길이·폭·향이 다른 라인이 많으니 상자의 표기를 확인하세요.",
};

/* ──────────────────────────────────────────
   소독용 에탄올: 같은 83%라도 용량과 배송비가 100ml당 값을 두 배 넘게 바꾼다.
   ────────────────────────────────────────── */

const ETHANOL_GUIDE: FormGuide = {
  title: "83% · 70% · 99% · 스프레이, 뭘 골라야 하나요?",
  summary:
    "소독용 에탄올은 농도와 형태가 다르면 같은 100ml라도 쓰임과 값이 완전히 달라집니다.",
  forms: [
    {
      name: "83% 의약외품",
      tag: "국내 소독용 에탄올의 표준",
      points: [
        "대한민국약전 방식대로 에탄올에 정제수를 채워 1,000ml로 맞춘 83 v/v% 용액이고, 품목은 의약외품(소독제)입니다.",
        "부피비 83%는 무게비로 약 79%로, 살균력이 가장 좋다고 알려진 60~80% 구간에 들어갑니다. 여기에 물을 더 타면 오히려 살균력이 떨어집니다.",
        "손·피부·기구 소독용입니다. 같은 83%라도 1L 낱개(100ml당 530원)와 4L(250원)·18L(212원)의 값이 2.5배 벌어집니다.",
      ],
      fit: "MTS 롤러·족집게 같은 도구 소독까지 한 병으로 해결하려면.",
    },
    {
      name: "70~75% · 스프레이형",
      tag: "편하지만 100ml당 값은 비쌉니다",
      points: [
        "70%도 소독은 됩니다(60~80% 구간). 다만 국내 소독용 에탄올은 83%가 표준이라 70% 제품은 소량·고가가 많습니다 — 450ml 9,780원이면 100ml당 2,173원입니다.",
        "스프레이는 분무기값이 붙어 원액보다 100ml당 4배 이상 비쌉니다. 대신 손이 안 가고 좁은 틈·기구 표면에 바로 뿌릴 수 있습니다.",
        "스프레이 500ml도 묶으면 개당 값이 내려갑니다 — 1개 5,670원(개당 5,670원) → 2개 8,690원(4,345원) → 3개 11,500원(3,833원).",
      ],
      fit: "소량을 자주 뿌리는 주방·욕실용으로 한 병 두고, 리필은 1L·4L 원액으로 채우는 쪽.",
    },
    {
      name: "99% 무수 · 공업용",
      tag: "소독용이 아닙니다",
      points: [
        "무수 에탄올 99.5%는 물이 거의 없는 원액이라 세균 표면의 단백질을 겉만 굳혀 살균력이 오히려 떨어집니다. 소독하려면 물로 희석해야 합니다.",
        "19L 47,430원은 100ml당 250원으로 83% 4L(250원)와 값이 같아 보이지만, 희석·계량이 필요하고 인화 위험이 더 큽니다.",
        "메탄올(메틸알코올)이 적힌 제품은 피부·기구에 쓰면 안 됩니다. 눈·호흡기 독성이 있어 공업용으로만 씁니다.",
      ],
      fit: "세척·공업용으로만. 소독이 목적이면 83% 의약외품을 고르세요.",
    },
    {
      name: "알콜솜 · 스왑",
      tag: "바늘·좁은 부위만",
      points: [
        "알콜솜 100매 4,010원, 500매 9,110원(개당 18원)입니다. 액체와 단위가 달라 100ml당 비교에는 넣지 않았습니다.",
        "MTS 롤러 헤드처럼 좁은 면을 훑을 때는 스왑이 편하지만, 5~10분 담가 소독하려면 액체가 필요합니다.",
        "개별포장이라 쓰고 버리기 쉽고, 한 번 연 포장은 마르므로 그때그때 쓰세요.",
      ],
      fit: "주사·여드름 부위를 콕 집어 닦을 때, 롤러 헤드 면을 훑을 때.",
    },
  ],
  pick:
    "MTS 롤러·기구 소독은 83% 원액 4L(10,000원·100ml당 250원)를 작은 컵에 따라 5~10분 담갔다가 꺼내 자연 건조하는 방식이 가장 쌉니다. 뿌려서 소독하면 스프레이 500ml(100ml당 1,134원)라 같은 양에 4배가 넘습니다. 18L(38,130원·100ml당 212원)가 100ml당은 가장 싸지만 개봉 후 6개월 안에 다 쓰기 어려운 업소용이라, 집에서 쓸 거면 4L나 1L가 낫습니다. 급할 때는 동네 약국 250ml(1,000~2,000원대, 100ml당 400~800원)가 배송을 기다리는 온라인 1L 낱개(530원)보다 빠르고 쌀 때도 있습니다.",
  note:
    "소독용 에탄올은 의약외품이라 병에 적힌 ‘의약외품’ 표기와 유통기한을 먼저 확인하세요. 인화성이 있어 불꽃 가까이 두지 말고, 상처·점막에는 자극이 있을 수 있습니다. 개봉 후에는 뚜껑을 닫아 서늘한 곳에 두고 6개월 안에 쓰는 편이 좋습니다. 가격은 2026년 12월 16일 에누리닷컴·다나와에서 확인한 배송비 포함 금액입니다.",
};

/* ──────────────────────────────────────────
   스파인코렉터: 성분표가 없어 재질·규격·무게·내하중 표기로 가름한다.
   같은 ‘스파인코렉터’라도 EPP 보드와 원목, 아크 바렐은 쓰임이 다르다.
   ────────────────────────────────────────── */

const SPINE_GUIDE: FormGuide = {
  title: "EPP · 원목 · 아크 바렐, 뭐가 다른가요?",
  summary:
    "같은 ‘스파인코렉터’라도 재질과 형태가 다르면 무게·탄성·쓰는 자세가 달라집니다. 브랜드보다 재질과 규격을 먼저 보세요.",
  forms: [
    {
      name: "EPP 보드 (발포 폴리프로필렌)",
      tag: "가장 흔한 홈케어 기본형",
      points: [
        "발포 폴리프로필렌을 성형한 것이라 1~1.6kg대로 가볍고, 눌렸다가 돌아오는 탄성이 있습니다.",
        "충격을 흡수하고 바닥을 긁지 않아 집에서 쓰기 좋고, 물세척이 됩니다. 대신 오래 눌러 두면 자국이 남을 수 있습니다.",
        "브랜드가 가장 많은 구간이라 같은 EPP라도 가격이 3만 원대 초반까지 벌어집니다. 재질만 적고 무게·규격을 빼는 제품이 많으니 함께 보세요.",
      ],
      fit: "처음 사서 자세·높이를 익히고, 보관·이동이 잦은 집.",
    },
    {
      name: "원목 · 우드 프레임",
      tag: "단단하고 무거움",
      points: [
        "나무를 깎아 만든 것이라 누르면 거의 휘지 않고 지압이 강합니다. 5kg 안팎으로 무거워 보관 자리를 잡습니다.",
        "같은 하중에서도 EPP보다 단단해 적응 전에는 통증이 크게 느껴질 수 있습니다. 두꺼운 매트를 깔고 시작하세요.",
        "값이 15만 원 안팎으로 뛰어, 처음 사는 사람에게는 권하지 않습니다.",
      ],
      fit: "EPP로 적응한 뒤 더 강한 자극을 원하고, 고정해서 쓰는 분.",
    },
    {
      name: "아크 바렐 (아치 롤)",
      tag: "굴곡이 강한 롤형",
      points: [
        "길이 90cm 안팎의 반원통형이라 몸을 가로로 걸쳐 등을 펴는 데 쓰입니다. 같은 곡률이 계속 눌려 부담이 더 강합니다.",
        "보통 스파인코렉터보다 짧고 지름이 커서 목·등 상부에 쓰기 어렵습니다.",
        "일반 보드와 같은 저울에 올리기 어려워 이 페이지에서는 ‘아크 바렐’ 태그로 따로 표시했습니다.",
      ],
      fit: "가슴·등 상부를 펴는 동작이 목적인 분.",
    },
  ],
  pick:
    "처음이면 EPP 보드 3만 원대(런웨이브 31,910원 · 엠디버디 34,900원)로 시작하는 게 안전합니다. 재질·규격·무게를 함께 적은 제품이 적응에도, 중고로 넘길 때도 유리합니다. 원목·프리미엄은 EPP로 2~3개월 적응한 뒤에 보세요.",
  note:
    "스파인코렉터는 척추를 ‘교정’하는 의료기기가 아니라 등을 펴는 스트레칭 도구입니다. 통증·디스크 진단을 받았다면 쓰기 전에 의료진과 상의하세요. 처음에는 3~5분부터 시작해 몸이 받아들이는 만큼만 하고, 거북목·허리 통증이 심할 때 억지로 눕지 마세요. 규격(가로×세로×높이)은 다나와 상품 스펙에 적힌 값을 그대로 옮겼고, 다나와에 스펙이 없는 제품은 ‘미표기’로 두었습니다.",
};

/**
 * 스파인코렉터 스펙 점수 — 재질·내하중·규격·무게·원산지·구성 표기를 점수로 바꾼다.
 * 최대 10점(재질 3 · 내하중 2 · 원산지 2 · 규격 1 · 무게 1 · 구성 1).
 * 이 점수는 제품 표기·정보 공개 충실도 기준이며, 내구성·안전성을 보증하지 않는다.
 */
export function spineScore(product: Product): {
  score: number;
  grade: "A" | "B" | "C" | "D";
  missing: string[];
} {
  const spec = product.spine;
  if (!spec) {
    return {
      score: 0,
      grade: "D",
      missing: ["재질", "내하중", "규격", "무게", "원산지", "구성"],
    };
  }
  let score = 0;
  score += Math.min(Math.max(spec.materialTier, 0), 3);
  if (spec.loadKg) score += 2;
  if (spec.sizeText) score += 1;
  if (spec.weightKg) score += 1;
  if (spec.origin) score += spec.origin.includes("대한민국") ? 2 : 1;
  if (spec.extras.length > 0) score += 1;

  const missing: string[] = [];
  if (!spec.material) missing.push("재질");
  if (!spec.loadKg) missing.push("내하중");
  if (!spec.sizeText) missing.push("규격");
  if (!spec.weightKg) missing.push("무게");
  if (!spec.origin) missing.push("원산지");
  if (spec.extras.length === 0) missing.push("구성");

  const grade: "A" | "B" | "C" | "D" =
    score >= 8 ? "A" : score >= 6 ? "B" : score >= 4 ? "C" : "D";
  return { score, grade, missing };
}

/* ──────────────────────────────────────────
   크라이오 쿨링 마사지기: 같은 이름으로 냉매 스틱·펠티어 쿨러·거치형이 섞여 팔린다.
   전원이 있는지, 도달 온도를 밝혔는지부터 가름한다. 온열은 점수에 넣지 않는다.
   ────────────────────────────────────────── */

const CRYO_GUIDE: FormGuide = {
  title: "유선형 · 무선형 · 이온토, 뭐가 다른가요?",
  summary:
    "냉장고나 냉동실에 얼려 쓰는 무전원 냉매 스틱은 사용 중 금방 미지근해지기 때문에 비교 대상에서 제외했습니다. 전기를 쓰는 전동 냉각(펠티어·크라이오셀) 기기는 전원을 꽂아 계속 냉각하는 유선형과 충전식 무선형으로 나뉩니다.",
  forms: [
    {
      name: "유선형 (어댑터·거치형)",
      tag: "전원 직결 · 방열 팬으로 계속 냉각",
      points: [
        "어댑터를 꽂아 책상·관리대 위에 두고 쓰는 유선형·거치형입니다. 방열 팬이 계속 돌아 냉각이 오래 유지되고, 배터리처럼 시간이 지나면서 미지근해지지 않습니다.",
        "콘센트에 연결해야 해서 자리를 잡아야 하지만, 자주 오래 쓸수록 유리합니다. 가정용 유선형은 40만 원 안팎부터, 피부샵용 거치형 크라이오셀은 100만 원을 넘는 경우가 많습니다.",
        "피부샵용 거치형 크라이오셀은 영하 15℃ 안팎의 낮은 온도와 이온토·일렉트로를 함께 갖춘 제품이 많습니다.",
      ],
      fit: "매일 오래 쓰거나, 배터리식처럼 금방 미지근해지는 게 싫은 분.",
    },
    {
      name: "무선형 (충전식 휴대용)",
      tag: "충전식 · 들고 다니며 사용",
      points: [
        "배터리를 충전해 선 없이 쓰는 휴대용이 대부분입니다. 펠티어 소자로 빠르게 차가워지고, 도달 온도를 -10℃~0℃로 밝힌 제품이 많습니다.",
        "들고 다니며 쓰기 편하지만, 장시간 연속 사용하면 발열·배터리 소모로 냉각이 약해질 수 있습니다.",
        "냉각만 하는 제품이 많고, 갈바닉·EMS(이온토)나 고주파·온열은 별도 기능입니다. 온열 모드는 점수에 넣지 않았습니다.",
      ],
      fit: "아침 붓기·열감을 그때그때 식히고, 가볍게 들고 다니고 싶은 분.",
    },
    {
      name: "이온토 (갈바닉·EMS·이온토포레시스)",
      tag: "유효성분 흡수 보조 · 순수 쿨링만 원하면 불필요",
      points: [
        "이온토란? 미세전류(갈바닉·EMS·이온토포레시스)로 앰플·크림 유효성분을 피부 깊숙이 밀어 넣어 흡수를 돕는 기능이에요.",
        "열감·붓기 진정(순수 쿨링)만 원하면 이온토는 없어도 됩니다. 오히려 쿨링만 하는 제품이 더 쌉니다.",
        "판매 페이지에 ‘갈바닉·EMS·이온토포레시스’ 표기가 있으면 이온토가 들어간 제품입니다.",
      ],
      fit: "앰플·크림 흡수를 같이 챙기고, 쿨링과 이온토를 함께 쓰고 싶은 분.",
    },
  ],
  pick:
    "냉각이 오래 유지되는 유선형을 원하면 써마쎄라 페이스튠(39만 8천 원·크라이오 -2℃·고주파·EMS)이 가정용 유선형 중 가장 쌉니다. 샵처럼 영하 15℃와 이온토까지 원하면 메디쿨 거치형(180만 원·영하 15℃·이온토)이 대표적입니다. 매일 가볍게 들고 다니며 쓰려면 아이차 ISTICK-1000(89,500원·펠티어·5초 만에 0℃)이 스펙과 가격의 균형이 가장 좋습니다. 쿨링만 원하면 이온토가 없는 제품이 더 저렴합니다.",
  note:
    "‘도달 온도’는 판매 페이지에 적힌 냉각면 기준 값만 적었고, 밝히지 않은 제품은 ‘미공개’로 두었습니다. ‘피부 온도 -7.8℃’, ‘3.05℃ 감소’처럼 피부 온도 변화만 밝힌 표기는 냉각면 온도가 아니라 시험 결과이므로 구분해 적었습니다. 얼음물을 넣어야 나오는 온도(바나브 슈퍼쿨)나 이름만 다른 모델(이오닉 크라이오 스틱 vs Ultra)이 섞여 있으니 구매 전 모델명과 측정 조건을 확인하세요. 온열과 상관없이 쿨링 성능만 보고 고르실 분을 위해 온열 모드는 점수에 넣지 않았습니다.",
};

/**
 * 크라이오 쿨링 마사지기 스펙 점수 — 냉각 방식·도달 온도 공개·이온토·제조국·A/S 표기를 점수로 바꾼다.
 * 최대 10점(냉각 방식 3 · 도달 온도 3 · 이온토 2 · 제조국 공개 1 · A/S 공개 1).
 * 온열 모드는 참고 표기일 뿐 점수에 넣지 않는다. 제품 표기·정보 공개 충실도 기준이며
 * 실제 냉각 성능이나 피부 효과를 보증하지 않는다.
 */
export function cryoScore(product: Product): {
  score: number;
  grade: "A" | "B" | "C" | "D";
  missing: string[];
} {
  const spec = product.cryo;
  if (!spec) {
    return {
      score: 0,
      grade: "D",
      missing: ["냉각 방식", "도달 온도", "이온토", "제조국", "A/S"],
    };
  }
  let score = 0;
  score += Math.min(Math.max(spec.methodTier, 0), 3);
  score += Math.min(Math.max(spec.tempTier, 0), 3);
  if (spec.ionto) score += 2;
  if (spec.origin) score += 1;
  if (spec.service) score += 1;

  const missing: string[] = [];
  if (!spec.method) missing.push("냉각 방식");
  if (spec.minTempC === null && spec.tempTier === 0) missing.push("도달 온도");
  if (!spec.ionto) missing.push("이온토");
  if (!spec.origin) missing.push("제조국");
  if (!spec.service) missing.push("A/S");

  const grade: "A" | "B" | "C" | "D" =
    score >= 8 ? "A" : score >= 6 ? "B" : score >= 4 ? "C" : "D";
  return { score, grade, missing };
}

/** 크라이오 쿨러 한 항목의 점수 근거 — 카드에 ‘펠티어 3 · 영하 3 …’처럼 풀어 보여 준다 */
export interface CryoPoint {
  label: string;
  point: number;
  detail: string;
  missing: boolean;
}

export function cryoPoints(product: Product): CryoPoint[] {
  const spec = product.cryo;
  if (!spec) {
    return [
      { label: "냉각 방식", point: 0, detail: "미표기", missing: true },
      { label: "도달 온도", point: 0, detail: "미공개", missing: true },
      { label: "이온토", point: 0, detail: "없음", missing: true },
      { label: "제조국", point: 0, detail: "미표기", missing: true },
      { label: "A/S", point: 0, detail: "미표기", missing: true },
    ];
  }
  const methodPoint = Math.min(Math.max(spec.methodTier, 0), 3);
  const tempPoint = Math.min(Math.max(spec.tempTier, 0), 3);
  return [
    {
      label: "냉각 방식",
      point: methodPoint,
      detail: spec.method ?? "미표기",
      missing: !spec.method,
    },
    {
      label: "도달 온도",
      point: tempPoint,
      detail: spec.tempLabel ?? (spec.minTempC !== null ? `${spec.minTempC}℃` : "미공개"),
      missing: spec.minTempC === null && spec.tempTier === 0,
    },
    {
      label: "이온토",
      point: spec.ionto ? 2 : 0,
      detail: spec.ionto ? (spec.iontoLabel ?? "있음") : "없음",
      missing: !spec.ionto,
    },
    {
      label: "제조국",
      point: spec.origin ? 1 : 0,
      detail: spec.origin ?? "미표기",
      missing: !spec.origin,
    },
    {
      label: "A/S",
      point: spec.service ? 1 : 0,
      detail: spec.service ?? "미표기",
      missing: !spec.service,
    },
  ];
}

/** 카드에 ‘펠티어 3 · 영하 3 · 이온토 2 · 제조국 1 · A/S 1’처럼 짧게 풀어 쓰는 내역 */
export function cryoPointChips(product: Product): { label: string; point: number; missing: boolean }[] {
  const spec = product.cryo;
  const method =
    !spec || spec.methodTier <= 0
      ? "냉각방식"
      : spec.methodTier >= 3
        ? "펠티어"
        : spec.methodTier === 2
          ? "크라이오셀"
          : "전동냉각";
  const temp =
    !spec || spec.tempTier <= 0
      ? "온도"
      : spec.tempTier >= 3
        ? "영하"
        : spec.tempTier === 2
          ? "0~5℃"
          : "온도";
  return [
    { label: method, point: spec ? Math.min(Math.max(spec.methodTier, 0), 3) : 0, missing: !spec?.method },
    { label: temp, point: spec ? Math.min(Math.max(spec.tempTier, 0), 3) : 0, missing: !spec || (spec.minTempC === null && spec.tempTier === 0) },
    { label: "이온토", point: spec?.ionto ? 2 : 0, missing: !spec?.ionto },
    { label: "제조국", point: spec?.origin ? 1 : 0, missing: !spec?.origin },
    { label: "A/S", point: spec?.service ? 1 : 0, missing: !spec?.service },
  ];
}

/** 유선형 / 무선형 구분 — 전원을 꽂아 쓰면 유선형, 배터리충전이면 무선형 */
export function cryoLine(product: Product): "유선형" | "무선형" | null {
  const spec = product.cryo;
  if (!spec) return null;
  return spec.wireless ? "무선형" : "유선형";
}

/** 카드에 한 줄로 보여 줄 핵심 스펙 요약 (예: 펠티어 반도체 · 최저 -10℃ · 이온토 없음) — 유선형/무선형은 배지로 따로 표시 */
export function cryoKeySpecs(product: Product): string[] {
  const spec = product.cryo;
  if (!spec) return [];
  const method = spec.method ?? "냉각 방식 미표기";
  const temp =
    spec.minTempC !== null
      ? `최저 ${formatAmount(spec.minTempC)}℃`
      : spec.tempTier > 0 && spec.tempLabel
        ? spec.tempLabel
        : "도달 온도 미공개";
  const ionto = spec.ionto ? "이온토 있음" : "이온토 없음";
  return [method, temp, ionto];
}

export interface CryoSpecItem {
  label: string;
  value: string | null;
}

/** 상세 카드의 스펙 표 — 확인된 값만 넣고 나머지는 null(미표기)로 둔다 */
export function cryoSpecItems(product: Product): CryoSpecItem[] {
  const spec = product.cryo;
  if (!spec) {
    return [
      { label: "구분", value: null },
      { label: "냉각 방식", value: null },
      { label: "최저 도달 온도", value: null },
      { label: "이온토", value: null },
      { label: "제조국", value: null },
      { label: "A/S", value: null },
    ];
  }
  const temp =
    spec.minTempC !== null
      ? `${formatAmount(spec.minTempC)}℃`
      : spec.tempLabel && spec.tempTier > 0
        ? spec.tempLabel
        : null;
  return [
    { label: "구분", value: spec.wireless ? "무선형 (충전식 휴대용)" : "유선형 (전원 연결·거치형)" },
    { label: "냉각 방식", value: spec.method },
    { label: "최저 도달 온도", value: temp },
    { label: "이온토", value: spec.ionto ? (spec.iontoLabel ?? "있음") : "없음" },
    { label: "제조국", value: spec.origin },
    { label: "A/S", value: spec.service },
  ];
}

/* ──────────────────────────────────────────
   헤어 오일: 같은 ‘아르간 오일’이라도 100% 단일 오일, 식물성 오일을 얹은 실리콘 베이스,
   미네랄오일·에스터 베이스가 섞여 있다. 전성분 순서에서 식물성 오일이 어디에 있는지부터 본다.
   ────────────────────────────────────────── */

const HAIR_OIL_GUIDE: FormGuide = {
  title: "100% 식물성 오일 · 실리콘 베이스 · 에스터 베이스, 뭐가 다른가요?",
  summary:
    "이름에 ‘아르간 오일’이 들어가도 100% 아르간인 제품은 드뭅니다. 전성분 1번이 무엇인지, 식물성 오일이 몇 번째에 있는지, 향료와 열보호 표기가 있는지를 먼저 보세요.",
  forms: [
    {
      name: "100% 식물성 오일 (단일 오일)",
      tag: "아르간·호호바·동백 100%",
      points: [
        "전성분이 식물성 오일 하나뿐입니다(예: 호호바씨오일 100%, 아르간커넬오일 100%).",
        "향료·실리콘·보존제가 없어 두피 자극이 걱정되거나 다른 제품과 섞어 쓸 때 방해가 적습니다.",
        "대신 향이 없고, 오일 자체의 무게감이 있어 극소량부터 써야 합니다. 100% 오일은 100ml당 1만~3만 원대면 무난합니다.",
      ],
      fit: "향·실리콘 없이 오일 자체만 쓰고 싶거나, 보습 오일을 다른 제품에 섞으려는 분.",
    },
    {
      name: "실리콘 베이스 세럼",
      tag: "사이클로펜타실록산·다이메티콘 + 식물성 오일",
      points: [
        "전성분 1~2번이 사이클로펜타실록산·다이메티콘·다이메티콘올인 경우가 가장 많습니다. 이 성분들이 퍼짐·윤기·퇴근김을 맡습니다.",
        "식물성 오일은 3번 이후에 배합되는 경우가 많아, 이름만 ‘아르간’이어도 함량은 1% 미만인 제품도 있습니다(헤나킹은 전성분에 56,000ppm=5.6%로 표기).",
        "향료가 들어 있는 제품이 대부분이고, 열보호 표기는 케라스타즈처럼 밝힌 제품만 있습니다.",
      ],
      fit: "드라이 후 퇴근김·윤기를 빠르게 내고 싶고, 향을 같이 원하는 분.",
    },
    {
      name: "미네랄오일·에스터 베이스",
      tag: "실리콘 없이 오일 계열 베이스",
      points: [
        "에스터(펜타에리스리틸테트라에틸헥사노에이트 등)나 미네랄오일이 베이스이고, 식물성 오일이 3번 안에 들어가는 타입입니다. 츠바키가 대표적입니다.",
        "실리콘을 피하고 싶지만 100% 순수 오일의 무게감이 부담스러울 때 대안이 됩니다.",
        "식물성 오일 함량은 여전히 몇 %~10% 안팎이므로, ‘100%’ 표기가 아니라면 함량을 따로 보세요.",
      ],
      fit: "실리콘(실록산류)은 빼고 싶지만, 세럼처럼 가볍게 쓰고 싶은 분.",
    },
  ],
  pick:
    "향·실리콘 없이 오일 자체를 원하면 100% 단일 오일(마타바 호호바 100ml 15,370원 · NOW 아르간 118ml 34,890원)이 성분 점수 9점으로 가장 높습니다. 가볍게 윤기와 향을 원하면 실리콘 베이스 세럼 중 진짜가성비 1위인 하라즈 아르간 세럼(6,150원·100ml)이 가장 싸고, 긴 열 손상 관리까지 원하면 최대 230℃ 열보호를 밝힌 케라스타즈(75ml 73,080원)를 보세요.",
  note:
    "성분·스펙 점수는 ① 식물성 오일이 전성분 앞쪽에 오는지(4점) ② 핵심 오일 함량을 밝혔는지(2점) ③ 전성분을 전체 공개했는지(2점) ④ 무향인지(1점) ⑤ 열보호 표기가 있는지(1점)를 더한 최대 10점입니다. 제품 표기·정보 공개 충실도 기준이며 모발 개선 효과를 보증하지 않습니다. 전성분 순서는 판매 페이지·제조사가 적은 전성분 나열 순서를 따랐고, 함량이 숫자로 적힌 제품은 그 값을 적었습니다. 100% 단일 오일은 ‘아르간·호호바’ 같은 이름이 아니라 전성분이 그 오일 하나뿐인 제품입니다.",
};

/**
 * 헤어 오일 성분·스펙 점수 — 식물성 오일 배합 위치·함량, 전성분 공개, 무향, 열보호를 점수로 바꾼다.
 * 최대 10점(식물성 오일 중심도 4 · 함량 표기 2 · 전성분 공개 2 · 무향 1 · 열보호 1).
 * 제품 표기·정보 공개 충실도 기준이며 모발 개선 효과를 보증하지 않는다.
 */
export function hairOilScore(product: Product): {
  score: number;
  grade: "A" | "B" | "C" | "D";
  missing: string[];
} {
  const spec = product.hair;
  if (!spec) {
    return {
      score: 0,
      grade: "D",
      missing: ["식물성 오일", "오일 함량", "전성분", "무향", "열보호"],
    };
  }
  let score = 0;
  score += Math.min(Math.max(spec.plantTier, 0), 4);
  if (spec.plantPercent !== null && spec.plantPercent >= 100) score += 2;
  else if (spec.plantPercent !== null && spec.plantPercent >= 10) score += 2;
  else if (spec.plantPercent !== null || spec.plantOils.length > 0) score += 1;
  if (spec.disclosure === "full") score += 2;
  else if (spec.disclosure === "partial") score += 1;
  if (spec.fragranceFree) score += 1;
  if (spec.heatProtection) score += 1;

  const missing: string[] = [];
  if (spec.plantTier === 0) missing.push("식물성 오일");
  if (spec.plantPercent === null) missing.push("오일 함량");
  if (spec.disclosure !== "full") missing.push("전성분");
  if (!spec.fragranceFree) missing.push("무향");
  if (!spec.heatProtection) missing.push("열보호");

  const grade: "A" | "B" | "C" | "D" =
    score >= 8 ? "A" : score >= 6 ? "B" : score >= 4 ? "C" : "D";
  return { score, grade, missing };
}

/* ──────────────────────────────────────────
   감자칩: 맛 시즈닝을 뺀 오리지널(솔트)만 비교한다.
   같은 오리지널이라도 생감자 90%와 감자플레이크 42%는 원료가 다르고,
   팜올레인유·해바라기유·올리브유·아보카도유에 따라 점수가 갈린다.
   ────────────────────────────────────────── */

const POTATO_CHIP_GUIDE: FormGuide = {
  title: "생감자칩 · 성형감자칩 · 클린 오일, 뭐가 다른가요?",
  summary:
    "조미 시즈닝 제품을 제외한 오리지널(솔트) 감자칩만 비교합니다. 같은 오리지널이라도 생감자를 얇게 썬 제품과 감자플레이크로 성형한 제품, 팜올레인유와 아보카도유, 그리고 얇은 칩과 케틀칩의 식감이 다릅니다.",
  forms: [
    {
      name: "생감자칩 (통감자 슬라이스)",
      tag: "생감자를 얇게 썰어 그대로 튀김",
      points: [
        "생감자를 씻어 껍질을 벗기고 얇게 썬 뒤 기름에 튀깁니다. 모양이 불규칙하고 감자 조각이 그대로 보입니다.",
        "포카칩 오리지널은 생감자 90%, 수미칩 오리지널은 생감자 94%(국산 수미), 포테토칩은 생감자 91%로 표기합니다.",
        "수입 케틀칩(커클랜드 67% · 레이즈 클래식 62% · 토레스 62%)은 함량 숫자가 낮아 보이지만, 튀기면서 기름을 머금은 완제품 무게 기준이라 생감자칩인 것은 같습니다.",
      ],
      fit: "감자 본연의 맛과 바삭한 얇은 식감을 원하고, 원료를 먼저 보는 분.",
    },
    {
      name: "얇은 칩 vs 케틀칩 (식감)",
      tag: "얇게 썬 일반 슬라이스 vs 소량 배치 저온 튀김",
      points: [
        "얇은 칩은 감자를 얇게(보통 1.3mm 안팎) 썰어 연속 라인에서 고온으로 튀긴 일반 슬라이스 칩으로, 가볍고 바삭합니다. 포카칩·포테토칩·생생감자칩·레이즈 클래식·토레스 셀렉타·라치나타가 여기에 속합니다.",
        "케틀칩은 소량씩 배치로 저온(150℃ 안팎)에서 오래 튀기는 방식으로, 두께가 있고 단단한 ‘하드 바이트’ 식감입니다. 커클랜드 히말라야 핑크솔트 케틀칩·볼더캐년 아보카도 오일·케틀 브랜드·시에테가 케틀칩입니다.",
        "수미칩은 진공 저온(120℃) 공법으로 두께가 2mm로 조금 두툼하지만, 케틀칩처럼 딱딱하지 않고 바삭한 일반 슬라이스 계열이라 ‘얇은 칩’으로 분류했습니다.",
      ],
      fit: "딱딱한 케틀칩보다 가볍고 바삭한 얇은 칩을 원하면 ‘얇은 칩만’ 필터를 고르세요.",
    },
    {
      name: "성형감자칩 (감자플레이크·전분)",
      tag: "플레이크를 반죽해 틀에 성형",
      points: [
        "감자를 갈아 말린 감자플레이크에 밀전분·옥수수가루·타피오카전분·유화제를 섞어 반죽한 뒤 일정한 모양으로 성형해 튀깁니다.",
        "프링글스 오리지널, 노브랜드 감자칩 오리지널, 굿크리스프 클래식 오리지널이 여기에 속합니다. 감자플레이크가 주원료이고 전분·유화제·감미료 등 첨가물이 여럿 들어갑니다.",
        "오리지널(솔트) 맛이어도 생감자칩과 같은 저울이 아니라 이 품목의 순위에서는 빼고 하단 참고로만 둡니다.",
      ],
      fit: "통에 담긴 일정한 모양·식감이 필요하거나, 값만 보고 고를 때 참고하세요.",
    },
    {
      name: "클린 오일 (아보카도유·올리브유)",
      tag: "오일 종류가 점수를 가릅니다",
      points: [
        "아보카도유·올리브유(엑스트라버진 포함)는 3점, 해바라기유·홍화유 중심은 2점, 옥수수유·카놀라유·미강유 중심은 1점, 팜올레인유·경화유 중심은 0점입니다.",
        "국내 오리지널 감자칩 대부분은 팜올레인유에 해바라기유를 섞거나(포카칩·수미칩·포테토칩) 팜유를 넣습니다. 그래서 오일 점수에서 0점을 받습니다.",
        "볼더캐년 아보카도오일(감자·아보카도유·천일염), 토레스 셀렉타 엑스트라버진 올리브오일(감자·EVOO 37%·정제소금)이 대표적인 클린 오일 오리지널입니다.",
      ],
      fit: "같은 값이면 팜유 대신 아보카도유·올리브유로 튀긴 제품을 고르고 싶은 분.",
    },
    {
      name: "100g당 나트륨",
      tag: "소금눈금이 제품마다 다릅니다",
      points: [
        "나트륨 표시는 ‘1봉지’·‘30g’·‘25g’처럼 제각각이라 100g당으로 환산해 비교했습니다.",
        "100g당 300mg 이하면 1점, 301~450mg은 0.5점, 451mg 이상은 0점입니다. 라치나타(240mg)만 1점이고, 레이즈 클래식(607mg)·노브랜드 감자칩(714mg)은 0점입니다.",
        "‘조미 시즈닝’ 제품은 양념 때문에 나트륨이 더 높아지므로, 이 품목에서는 맛 시즈닝 제품을 아예 비교 대상에서 뺐습니다.",
      ],
      fit: "짠맛을 줄이고 싶거나, 한 봉을 다 먹을 때 나트륨 총량을 가늠하고 싶은 분.",
    },
  ],
  pick:
    "오리지널(솔트)만 놓고 보면, 배송비 포함 100g당 최저가는 커클랜드 히말라야 핑크솔트 케틀칩 907g(1,202원)이고, 성분·스펙 1위는 볼더캐년 아보카도오일 클래식 씨솔트 148.8g(9.5/10점)입니다. 국내 생감자칩 중에서는 수미칩 오리지널(생감자 94%·미강유+팜유, 5.5점)이 포카칩 오리지널(90%·합성향료, 4.5점)보다 높고, 진짜가성비는 커클랜드 케틀칩이 1점당 185원으로 1위입니다.",
  note:
    "성분·스펙 점수는 ① 원감자 형태·함량(4점) ② 오일 종류(3점) ③ 전성분 단순성(2점) ④ 100g당 나트륨(1점)을 더한 최대 10점입니다. 제품 표기·정보 공개 충실도 기준이며 건강 효과를 보증하지 않습니다. 맛 시즈닝(어니언·치즈·바베큐·허니버터·식초 등)이 들어간 제품은 이 품목에서 비교하지 않습니다. 나트륨은 포장·식약처 영양정보의 1회 제공량을 100g 기준으로 환산한 값입니다.",
};

/**
 * 감자칩 성분·스펙 점수 — 원감자 형태·함량, 오일 종류, 전성분 단순성, 100g당 나트륨을 점수로 바꾼다.
 * 최대 10점(원감자 형태·함량 4 · 오일 3 · 전성분 단순성 2 · 나트륨 1).
 * 제품 표기·정보 공개 충실도 기준이며 건강 효과를 보증하지 않는다.
 */
export function potatoChipScore(product: Product): {
  score: number;
  grade: "A" | "B" | "C" | "D";
  missing: string[];
} {
  const spec = product.chip;
  if (!spec) {
    return {
      score: 0,
      grade: "D",
      missing: ["원감자 형태", "오일", "전성분", "나트륨"],
    };
  }
  const score =
    Math.min(Math.max(spec.potatoTier, 0), 4) +
    Math.min(Math.max(spec.oilTier, 0), 3) +
    Math.min(Math.max(spec.additiveTier, 0), 2) +
    Math.min(Math.max(spec.sodiumTier, 0), 1);

  const missing: string[] = [];
  if (spec.potatoTier <= 2) missing.push("감자 함량");
  if (spec.oilTier <= 0) missing.push("클린 오일");
  if (spec.additiveTier <= 0) missing.push("무첨가");
  if (spec.sodiumTier < 1) missing.push("저나트륨");

  const grade: "A" | "B" | "C" | "D" =
    score >= 8 ? "A" : score >= 6 ? "B" : score >= 4 ? "C" : "D";
  return { score: Math.round(score * 10) / 10, grade, missing };
}

/** 감자칩 한 항목의 점수 근거 — 카드에 ‘원감자 4 · 오일 3 · 무첨가 2 · 나트륨 0.5’처럼 풀어 보여 준다 */
export interface PotatoChipPoint {
  label: string;
  point: number;
  detail: string;
  missing: boolean;
}

export function potatoChipPoints(product: Product): PotatoChipPoint[] {
  const spec = product.chip;
  if (!spec) {
    return [
      { label: "원감자", point: 0, detail: "미확인", missing: true },
      { label: "오일", point: 0, detail: "미확인", missing: true },
      { label: "무첨가", point: 0, detail: "미확인", missing: true },
      { label: "나트륨", point: 0, detail: "미확인", missing: true },
    ];
  }
  const formDetail =
    spec.form === "formed"
      ? "감자플레이크·전분 성형"
      : spec.potatoPercent !== null
        ? `생감자 ${formatAmount(spec.potatoPercent)}%`
        : "생감자 슬라이스(함량 미표기)";
  const additiveDetail =
    spec.additiveTier >= 2
      ? "감자·오일·소금뿐"
      : spec.additiveTier === 1
        ? "단순 조미 1~2종"
        : "첨가물 있음";
  return [
    {
      label: "원감자",
      point: Math.min(Math.max(spec.potatoTier, 0), 4),
      detail: formDetail,
      missing: spec.form === "formed",
    },
    {
      label: "오일",
      point: Math.min(Math.max(spec.oilTier, 0), 3),
      detail: spec.oil,
      missing: spec.oilTier <= 0,
    },
    {
      label: "무첨가",
      point: Math.min(Math.max(spec.additiveTier, 0), 2),
      detail: additiveDetail,
      missing: spec.additiveTier <= 0,
    },
    {
      label: "나트륨",
      point: Math.min(Math.max(spec.sodiumTier, 0), 1),
      detail: `100g당 ${formatAmount(spec.sodiumPer100g)}mg`,
      missing: spec.sodiumTier < 1,
    },
  ];
}

/** 카드에 ‘원감자 4 · 오일 3 · 무첨가 2 · 나트륨 0.5’처럼 짧게 풀어 쓰는 내역 */
export function potatoChipPointChips(
  product: Product,
): { label: string; point: number; missing: boolean }[] {
  return potatoChipPoints(product).map((point) => ({
    label: point.label,
    point: point.point,
    missing: point.missing,
  }));
}

/** 감자 형태 — 생감자 슬라이스 / 감자플레이크·전분 성형 */
export function potatoChipForm(product: Product): "생감자" | "성형감자" | null {
  const spec = product.chip;
  if (!spec) return null;
  return spec.form === "formed" ? "성형감자" : "생감자";
}

/** 감자칩 식감 유형 라벨 — 얇은 칩(얇게 썬 일반 슬라이스) / 케틀칩(소량 배치 저온 튀김) */
export function potatoChipTexture(product: Product): "얇은 칩" | "케틀칩" | null {
  const spec = product.chip;
  if (!spec) return null;
  if (spec.texture === "thin") return "얇은 칩";
  if (spec.texture === "kettle") return "케틀칩";
  return null;
}

/** 식감 유형별 한 줄 설명 — 배지 툴팁·안내 문구에 같이 쓴다 */
export const POTATO_CHIP_TEXTURE_NOTE: Record<"thin" | "kettle", string> = {
  thin: "얇게 썬 일반 슬라이스 칩 — 가볍고 바삭한 식감",
  kettle: "케틀칩 — 소량 배치로 저온 튀겨 두껍고 단단한 식감",
};

/** 카드에 한 줄로 보여 줄 핵심 스펙 요약 (예: 생감자 90% · 팜올레인유+해바라기유 · 나트륨 379mg) */
export function potatoChipKeySpecs(product: Product): string[] {
  const spec = product.chip;
  if (!spec) return [];
  const form =
    spec.form === "formed"
      ? "성형감자(감자플레이크·전분)"
      : spec.potatoPercent !== null
        ? `생감자 ${formatAmount(spec.potatoPercent)}%`
        : "생감자 슬라이스";
  return [form, spec.oil, `나트륨 ${formatAmount(spec.sodiumPer100g)}mg/100g`];
}

export interface PotatoChipSpecItem {
  label: string;
  value: string | null;
}

/** 상세 카드의 스펙 표 — 확인된 값만 넣고 나머지는 null(미표기)로 둔다 */
export function potatoChipSpecItems(product: Product): PotatoChipSpecItem[] {
  const spec = product.chip;
  if (!spec) {
    return [
      { label: "감자 형태", value: null },
      { label: "감자 함량", value: null },
      { label: "사용 오일", value: null },
      { label: "전성분 단순성", value: null },
      { label: "나트륨 (100g당)", value: null },
    ];
  }
  const additive =
    spec.additiveTier >= 2
      ? "감자·오일·소금뿐"
      : spec.additiveTier === 1
        ? "단순 조미 1~2종(합성향료·MSG 없음)"
        : "합성향료·조미료·전분·유화제 등 포함";
  const textureValue =
    spec.texture === "thin"
      ? "얇은 칩 (얇게 썬 일반 슬라이스)"
      : spec.texture === "kettle"
        ? "케틀칩 (소량 배치 저온 튀김)"
        : "성형감자 (해당 없음)";
  return [
    { label: "감자 형태", value: spec.form === "formed" ? "성형감자 (감자플레이크·전분)" : "생감자 슬라이스" },
    { label: "식감 유형", value: textureValue },
    {
      label: "감자 함량",
      value: spec.potatoPercent !== null ? `${formatAmount(spec.potatoPercent)}%` : "미표기 (생감자 슬라이스)",
    },
    { label: "사용 오일", value: spec.oil },
    { label: "전성분 단순성", value: additive },
    { label: "나트륨 (100g당)", value: `${formatAmount(spec.sodiumPer100g)}mg` },
  ];
}

/* ──────────────────────────────────────────
   올리브유(생식용·엑스트라버진): 샐러드·드레싱·공복 음용 등 생으로 먹는 제품만 비교한다.
   같은 엑스트라버진이라도 산도 0.22%와 0.5%, 냉압착 표기 유무, 차광 유리병과 플라스틱,
   유기농·PDO 인증에 따라 점수가 갈린다.
   ────────────────────────────────────────── */

const OLIVE_OIL_EVOO_GUIDE: FormGuide = {
  title: "엑스트라버진 · 퓨어 · 포마스, 생으로 먹는 건 어느 것인가요?",
  summary:
    "생으로 먹거나 드레싱에 쓰는 건 엑스트라버진 올리브유입니다. 퓨어(정제+압착)와 포마스(올리브박)는 가열 조리용이어서 이 품목에서 빼고 ‘올리브유(튀김·고열 조리용)’ 품목에 따로 두었습니다.",
  forms: [
    {
      name: "산도 (0.8% 이하 기준)",
      tag: "낮을수록 고스펙",
      points: [
        "올리브유 등급 기준상 엑스트라버진은 산도 0.8% 이하여야 합니다. 국제올리브협의회·코덱스 기준이고, 국내 표기에는 보통 ‘산도 0.8% 이하’로 적힙니다.",
        "시중 제품은 0.22%(폰타나)·0.25%(미오솔)·0.4%(데체코)·최대 0.5%(커클랜드)처럼 갈립니다. 0.3% 이하를 ‘저산도’로 보았습니다.",
        "산도 표기가 없는 제품은 추정하지 않고 ‘미표기’로 두어 1점만 줍니다. 용량·가격만 보고 고를 때 산도가 빠져 있는지 먼저 보세요.",
      ],
      fit: "공복에 한 숟가락씩 먹거나 샐러드에 그대로 두를 생각이라면 산도 숫자부터 보세요.",
    },
    {
      name: "냉압착 · 저온 추출",
      tag: "열을 덜 가할수록 향·폴리페놀 보존",
      points: [
        "올리브 열매를 열을 가하지 않고 짜낸 냉압착(COLD EXTRACTED·저온 압착) 표기가 있는 제품이 2점, 압착올리브유 100% 표기만 있고 냉압착 문구가 없는 제품은 1점입니다.",
        "‘압착올리브유 100%’는 엑스트라버진이라는 뜻이지, 냉압착이라는 뜻은 아닙니다. 라벨에 COLD EXTRACTED·냉압착·저온 압착 중 하나가 있어야 표기로 인정했습니다.",
      ],
      fit: "신선한 풀 향과 쌉쌀함을 기대한다면 냉압착 표기가 있는 제품을 고르세요.",
    },
    {
      name: "품종 · 원산지 · 인증",
      tag: "단일 품종·PDO·유기농",
      points: [
        "단일 품종(마라스카 등)이 2점, 단일 원산지(스페인·이탈리아·그리스)는 1.5점, 여러 나라를 섞은 제품은 1점입니다.",
        "유기농 인증이나 PDO(원산지 명칭 보호)·IGP 표기가 있으면 1점을 더합니다. 커클랜드 시유라나(스페인 시우라나 PDO), 테라 디 바리(이탈리아 PDO), 가르페아(그리스 유기농)가 해당합니다.",
        "‘아르베키나 중심’처럼 주 품종만 적힌 제품은 단일 품종 100%로 보지 않고 단일 원산지(1.5점)로 계산했습니다.",
      ],
      fit: "어디서 난 어떤 올리브인지 따지고 싶다면 PDO·유기농·품종 표기를 확인하세요.",
    },
    {
      name: "용기 — 차광 유리 · 유리 · 플라스틱",
      tag: "빛을 막는 용기인지",
      points: [
        "올리브유는 빛·산소에 노출되면 산패가 빨라집니다. 짙은 녹색·갈색의 차광 유리병이 2점, 투명하거나 밝은 유리병은 1.5점, 플라스틱(PET) 용기는 0점입니다.",
        "커클랜드 시유라나(투명 유리병)와 오뚜기(플라스틱)는 같은 엑스트라버진이어도 용기 점수에서 갈립니다. 데체코·커클랜드 테라 디 바리·폰타나·가르페아·미오솔은 짙은 유리병입니다.",
      ],
      fit: "한 병을 오래 두고 조금씩 쓸수록 차광 유리병이 유리합니다.",
    },
  ],
  pick:
    "생식용 엑스트라버진만 놓고 보면 배송비 포함 100ml당 최저가는 데체코 엑스트라버진 1L(쿠팡 8,260원 + 배송비 5,000원 = 13,260원, 100ml당 1,326원)이고, 성분·스펙 1위는 폰타나 엑스트라버진 500ml(산도 0.22%·냉압착·마라스카·차광 유리병, 8.5/10점)입니다. 진짜가성비는 데체코가 100ml당 1,326원을 7.5점으로 나눈 176.8원으로 1위입니다.",
  note:
    "성분·스펙 점수는 ① 산도(0.2% 이하 3 · 0.21~0.3% 2.5 · 0.31~0.5% 2 · 0.51~0.8% 1.5 · 미표기 1점) ② 냉압착·저온 추출 표기(2점) ③ 품종·원산지(단일 품종 2 · 단일 원산지 1.5 · 혼합 1점) ④ 용기(차광 유리 2 · 유리 1.5 · 플라스틱 0점) ⑤ 유기농·PDO/IGP 인증(1점)을 더한 최대 10점입니다. 제품 표기·정보 공개 충실도 기준이며 건강 효과를 보증하지 않습니다. 퓨어·포마스·다국적 혼합유는 이 품목에서 비교하지 않습니다.",
};

/**
 * 올리브유(생식용·엑스트라버진) 성분·스펙 점수 — 산도·냉압착·품종·원산지·용기·인증을 점수로 바꾼다.
 * 최대 10점(산도 3 · 냉압착 2 · 품종·원산지 2 · 용기 2 · 인증 1).
 * 제품 표기·정보 공개 충실도 기준이며 건강 효과를 보증하지 않는다.
 */
export function oliveOilEvooScore(product: Product): {
  score: number;
  grade: "A" | "B" | "C" | "D";
  missing: string[];
} {
  const spec = product.evoo;
  if (!spec) {
    return { score: 0, grade: "D", missing: ["산도", "냉압착", "품종·원산지", "용기", "인증"] };
  }
  const score =
    Math.min(Math.max(spec.acidityTier, 0), 3) +
    Math.min(Math.max(spec.coldTier, 0), 2) +
    Math.min(Math.max(spec.originTier, 0), 2) +
    Math.min(Math.max(spec.containerTier, 0), 2) +
    Math.min(Math.max(spec.certTier, 0), 1);

  const missing: string[] = [];
  if (!spec.acidity) missing.push("산도");
  if (!spec.coldPressed) missing.push("냉압착");
  if (!spec.variety) missing.push("품종");
  if (spec.container !== "dark-glass") missing.push("차광 유리");
  if (!spec.certification) missing.push("인증");

  const grade: "A" | "B" | "C" | "D" =
    score >= 8.5 ? "A" : score >= 7 ? "B" : score >= 5 ? "C" : "D";
  return { score: Math.round(score * 10) / 10, grade, missing };
}

/** 점수 한 항목의 근거 — 카드에 ‘산도 2.5 · 냉압착 2 · 용기 2’처럼 풀어 보여 준다 */
export interface OliveOilPoint {
  label: string;
  point: number;
  detail: string;
  missing: boolean;
}

export function oliveOilEvooPoints(product: Product): OliveOilPoint[] {
  const spec = product.evoo;
  if (!spec) {
    return [
      { label: "산도", point: 0, detail: "미표기", missing: true },
      { label: "냉압착", point: 0, detail: "미표기", missing: true },
      { label: "품종·원산지", point: 0, detail: "미표기", missing: true },
      { label: "용기", point: 0, detail: "미표기", missing: true },
      { label: "인증", point: 0, detail: "없음", missing: true },
    ];
  }
  const originDetail = spec.variety ? `${spec.variety} · ${spec.origin}` : spec.origin;
  return [
    {
      label: "산도",
      point: Math.min(Math.max(spec.acidityTier, 0), 3),
      detail: spec.acidity ?? "미표기",
      missing: !spec.acidity,
    },
    {
      label: "냉압착",
      point: Math.min(Math.max(spec.coldTier, 0), 2),
      detail: spec.coldLabel,
      missing: !spec.coldPressed,
    },
    {
      label: "품종·원산지",
      point: Math.min(Math.max(spec.originTier, 0), 2),
      detail: originDetail,
      missing: !spec.variety,
    },
    {
      label: "용기",
      point: Math.min(Math.max(spec.containerTier, 0), 2),
      detail: spec.containerLabel,
      missing: spec.container !== "dark-glass",
    },
    {
      label: "인증",
      point: Math.min(Math.max(spec.certTier, 0), 1),
      detail: spec.certification ?? "없음",
      missing: !spec.certification,
    },
  ];
}

export function oliveOilEvooPointChips(
  product: Product,
): { label: string; point: number; missing: boolean }[] {
  return oliveOilEvooPoints(product).map((point) => ({
    label: point.label,
    point: point.point,
    missing: point.missing,
  }));
}

/** 카드에 한 줄로 보여 줄 핵심 스펙 (예: 산도 0.22% · 냉압착 · 마라스카 · 차광 유리병) */
export function oliveOilEvooKeySpecs(product: Product): string[] {
  const spec = product.evoo;
  if (!spec) return [];
  return [
    `산도 ${spec.acidity ?? "미표기"}`,
    spec.coldPressed ? spec.coldLabel : "냉압착 미표기",
    spec.variety ? `${spec.variety} · ${spec.origin}` : spec.origin,
    spec.containerLabel,
  ];
}

export interface OliveOilSpecItem {
  label: string;
  value: string | null;
}

/** 상세 카드의 스펙 표 — 확인된 값만 넣고 나머지는 null(미표기)로 둔다 */
export function oliveOilEvooSpecItems(product: Product): OliveOilSpecItem[] {
  const spec = product.evoo;
  if (!spec) {
    return [
      { label: "산도", value: null },
      { label: "추출 방식", value: null },
      { label: "품종", value: null },
      { label: "원산지", value: null },
      { label: "용기", value: null },
      { label: "인증", value: null },
    ];
  }
  return [
    { label: "산도", value: spec.acidity },
    { label: "추출 방식", value: spec.coldLabel },
    { label: "품종", value: spec.variety },
    { label: "원산지", value: spec.origin },
    { label: "용기", value: spec.containerLabel },
    { label: "인증", value: spec.certification },
  ];
}

/* ──────────────────────────────────────────
   올리브유(튀김·고열 조리용): 퓨어·라이트·포마스만 비교한다.
   ‘퓨어’는 최상급이 아니라 정제올리브유에 압착올리브유를 섞은 조리용 등급이고,
   포마스는 압착 후 남은 올리브박에서 기름을 뽑아 정제한 등급이다.
   ────────────────────────────────────────── */

const OLIVE_OIL_FRY_GUIDE: FormGuide = {
  title: "퓨어 · 라이트 · 포마스, 튀김에는 무엇을 골라야 하나요?",
  summary:
    "튀김·부침처럼 고온으로 오래 가열할 때는 정제 과정을 거친 퓨어·라이트·포마스 올리브유를 씁니다. 발연점이 낮은 엑스트라버진은 생식·저온 조리용이라 이 품목에서는 참고로만 두었습니다.",
  forms: [
    {
      name: "퓨어 · 라이트 (정제 + 압착)",
      tag: "발연점 약 230~240°C",
      points: [
        "정제올리브유에 압착올리브유를 섞은 등급입니다. 정제 과정에서 향·색이 옅어지고 발연점이 높아져 튀김·부침에 맞습니다.",
        "‘퓨어’는 최상급이라는 뜻이 아닙니다. 제품마다 정제 95%+압착 5%(데체코)부터 정제 80%+압착 20%(올리타리아·라리)까지 비율이 다릅니다.",
        "라이트 올리브유는 퓨어보다 더 정제해 향이 가장 적습니다. 국내 유통 제품이 적어 이 품목에서는 퓨어 중심으로 모았습니다.",
      ],
      fit: "튀김·부침·볶음 등 고온 조리용으로 매일 쓰고, 올리브유 향은 강하지 않았으면 좋겠다면 퓨어·라이트.",
    },
    {
      name: "포마스 (올리브박 추출·정제)",
      tag: "가장 저렴 · 등급은 낮음",
      points: [
        "올리브를 압착해 기름을 뺀 뒤 남은 과육(올리브박)에서 기름을 추출해 정제한 등급입니다. 전 세계적으로 튀김용으로 널리 쓰이고 발연점은 230~240°C 안팎입니다.",
        "국내 한글 표기에는 ‘정제포마스올리브유’ 또는 ‘정제올리브박유’로 적힙니다. 잔여 과육을 용매(헥산 등)로 추출한 뒤 정제하는 공정이 일반적이지만, 라벨에 용매 추출 여부가 별도로 적혀 있지 않습니다. 그래서 이 사이트는 포마스 등급을 ‘용매 추출 가능성을 안내한 등급’으로 보고 퓨어보다 낮게 점수를 주었습니다.",
        "100ml당 1,000원 안팎으로 퓨어보다 30~40% 쌉니다. 같은 가격이면 퓨어를, 양이 많아 값이 중요하면 포마스를 비교해 고르세요.",
      ],
      fit: "대량으로 자주 튀기고 가격을 최우선으로 볼 때. 생식·드레싱용으로는 쓰지 마세요.",
    },
    {
      name: "엑스트라버진 (참고 — 이 품목의 순위 제외)",
      tag: "발연점 약 190~210°C",
      points: [
        "엑스트라버진은 열을 가하지 않고 짜낸 기름이라 열에 오래 노출하면 발연점에 먼저 닿습니다. 해표 압착 올리브유 900ml처럼 가격이 싼 엑스트라버진이 있지만 이 품목 순위에서는 빼고 맨 아래 참고로만 두었습니다.",
        "튀김에도 엑스트라버진을 쓸 수 있다는 의견이 있지만, 반복 사용·고온 튀김에는 정제 80~95%인 퓨어가 더 맞습니다. 생식용·엑스트라버진은 별도 품목에서 비교합니다.",
      ],
      fit: "생으로 드시거나 샐러드·마무리용이라면 ‘올리브유(생식용·엑스트라버진)’ 품목을 보세요.",
    },
    {
      name: "용기 — 대용량 캔 · 차광 유리 · 플라스틱",
      tag: "대용량 가성비 vs 빛 차단",
      points: [
        "5L 캔(올리타리아 퓨어 5L)은 100ml당 1,336원으로 가장 싸고 빛을 막습니다. 다만 개봉 후 한두 달 안에 다 쓰기 어려우면 산패가 걱정됩니다.",
        "1L 유리병은 올리타리아·라리처럼 짙은 녹색이면 차광 점수를 높게, 페페브루노 퓨어·데체코 퓨어처럼 색이 옅은 유리는 일부만 반영했습니다. PET 플라스틱은 가격이 싸지만 빛·산소에 취약해 0.5점입니다.",
      ],
      fit: "튀김을 자주 해 한 달에 1L 이상 쓰면 5L 캔, 가끔 쓰면 1L 차광 유리병.",
    },
  ],
  pick:
    "튀김·고열 조리용만 놓고 보면 배송비 포함 100ml당 최저가는 루글리오 포마스 1L(11번가 7,290원 + 배송비 3,000원 = 10,290원, 100ml당 1,029원)이고, 성분·스펙 1위는 올리타리아 퓨어 1L·라리 퓨어 1L·올리타리아 퓨어 5L 캔(9.0/10점)입니다. 같은 점수에서는 5L 캔이 100ml당 1,336원으로 가장 싸 진짜가성비 1위입니다. 1L 병만 보면 라리 퓨어(2,174원)가 올리타리아 퓨어(2,190원)보다 조금 쌉니다.",
  note:
    "성분·스펙 점수는 ① 등급·발연점(퓨어·라이트 3 · 포마스 2 · 엑스트라버진 1점) ② 정제·추출 투명 표기(퓨어: 정제+압착 비율 공개 2 · 비율 미공개 1 · 포마스: 포마스·비율 표기 1점) ③ 용기(차광 유리·캔 2 · 유리 1.5 · 플라스틱 0.5점) ④ 원산지(단일 원산지 2 · 혼합 1점) ⑤ HACCP 등 표기(1점)를 더한 최대 10점입니다. 발연점 수치는 제조사 표기가 아닌 일반 기준이며, 제품 표기·정보 공개 충실도 기준입니다. 건강 효과를 보증하지 않습니다.",
};

/**
 * 올리브유(튀김·고열 조리용) 성분·스펙 점수 — 등급·정제 표기·용기·원산지·인증을 점수로 바꾼다.
 * 최대 10점(등급 3 · 정제 표기 2 · 용기 2 · 원산지 2 · 인증 1).
 */
export function oliveOilFryScore(product: Product): {
  score: number;
  grade: "A" | "B" | "C" | "D";
  missing: string[];
} {
  const spec = product.fry;
  if (!spec) {
    return { score: 0, grade: "D", missing: ["등급", "정제 표기", "용기", "원산지", "인증"] };
  }
  const score =
    Math.min(Math.max(spec.gradeTier, 0), 3) +
    Math.min(Math.max(spec.blendTier, 0), 2) +
    Math.min(Math.max(spec.containerTier, 0), 2) +
    Math.min(Math.max(spec.originTier, 0), 2) +
    Math.min(Math.max(spec.labelTier, 0), 1);

  const missing: string[] = [];
  if (spec.grade === "pomace") missing.push("포마스(올리브박)");
  if (spec.grade === "evoo") missing.push("고온 조리용 등급 아님");
  if (spec.blendTier < 2) missing.push("정제 비율·추출 투명");
  if (spec.containerTier < 2) missing.push("차광 용기");
  if (!spec.labelCert) missing.push("인증");

  const grade: "A" | "B" | "C" | "D" =
    score >= 8.5 ? "A" : score >= 7 ? "B" : score >= 5 ? "C" : "D";
  return { score: Math.round(score * 10) / 10, grade, missing };
}

export function oliveOilFryPoints(product: Product): OliveOilPoint[] {
  const spec = product.fry;
  if (!spec) {
    return [
      { label: "등급", point: 0, detail: "미표기", missing: true },
      { label: "정제·추출", point: 0, detail: "미표기", missing: true },
      { label: "용기", point: 0, detail: "미표기", missing: true },
      { label: "원산지", point: 0, detail: "미표기", missing: true },
      { label: "인증", point: 0, detail: "없음", missing: true },
    ];
  }
  return [
    {
      label: "등급",
      point: Math.min(Math.max(spec.gradeTier, 0), 3),
      detail: spec.gradeLabel,
      missing: spec.grade === "pomace" || spec.grade === "evoo",
    },
    {
      label: "정제·추출",
      point: Math.min(Math.max(spec.blendTier, 0), 2),
      detail: spec.blendLabel ?? spec.extraction,
      missing: spec.blendTier < 2,
    },
    {
      label: "용기",
      point: Math.min(Math.max(spec.containerTier, 0), 2),
      detail: spec.containerLabel,
      missing: spec.containerTier < 2,
    },
    {
      label: "원산지",
      point: Math.min(Math.max(spec.originTier, 0), 2),
      detail: spec.origin,
      missing: spec.originTier < 2,
    },
    {
      label: "인증",
      point: Math.min(Math.max(spec.labelTier, 0), 1),
      detail: spec.labelCert ?? "없음",
      missing: !spec.labelCert,
    },
  ];
}

export function oliveOilFryPointChips(
  product: Product,
): { label: string; point: number; missing: boolean }[] {
  return oliveOilFryPoints(product).map((point) => ({
    label: point.label,
    point: point.point,
    missing: point.missing,
  }));
}

/** 카드에 한 줄로 보여 줄 핵심 스펙 (예: 퓨어 · 정제 80% + 압착 20% · 이탈리아 · 차광 유리병) */
export function oliveOilFryKeySpecs(product: Product): string[] {
  const spec = product.fry;
  if (!spec) return [];
  return [
    spec.gradeLabel,
    spec.blendLabel ?? "배합 비율 미표기",
    spec.origin,
    spec.containerLabel,
  ];
}

/** 상세 카드의 스펙 표 — 확인된 값만 넣고 나머지는 null(미표기)로 둔다 */
export function oliveOilFrySpecItems(product: Product): OliveOilSpecItem[] {
  const spec = product.fry;
  if (!spec) {
    return [
      { label: "등급", value: null },
      { label: "정제·압착 비율", value: null },
      { label: "추출·정제 방식", value: null },
      { label: "용기", value: null },
      { label: "원산지", value: null },
      { label: "인증", value: null },
    ];
  }
  return [
    { label: "등급", value: spec.gradeLabel },
    { label: "정제·압착 비율", value: spec.blendLabel },
    { label: "추출·정제 방식", value: spec.extraction },
    { label: "용기", value: spec.containerLabel },
    { label: "원산지", value: spec.origin },
    { label: "인증", value: spec.labelCert },
  ];
}

/* ──────────────────────────────────────────
   아보카도유: 생식·드레싱용 엑스트라버진(비정제·냉압착)과 조리용 정제(퓨어)를
   같은 저울에 올리되 유형 점수로 가른다. 이름만 아보카도유인 혼합유(블렌드)는
   순위에서 빼고 참고 카드로만 둔다.
   ────────────────────────────────────────── */

const AVOCADO_OIL_GUIDE: FormGuide = {
  title: "엑스트라버진 · 퓨어(정제) · 블렌드, 아보카도유는 어느 것을 골라야 하나요?",
  summary:
    "생식·드레싱에는 냉압착·비정제 엑스트라버진, 튀김·고열 조리에는 압착 후 정제한 퓨어 아보카도유가 맞습니다. 이름만 아보카도유인 혼합유(블렌드)는 순위에서 빼고 참고 카드로만 두었습니다.",
  forms: [
    {
      name: "엑스트라버진 (비정제·냉압착)",
      tag: "진한 초록색 · 아보카도 향",
      points: [
        "열을 가하지 않고 한 번만 짜낸 비정제 오일입니다. 진한 초록빛과 아보카도 고유의 향이 남고, 발연점은 190~270℃ 안팎입니다.",
        "시중 제품 상당수는 멕시코 HASS(하스) 품종을 냉압착·저온압착해 ‘산도 0.04%~0.8% 이하’로 표기합니다. 냉압착·비정제 문구가 있어야 이 품목에서 2점을 받습니다.",
        "샐러드·드레싱·공복 음용처럼 생으로 먹거나 마무리용으로 쓰는 등급입니다.",
      ],
      fit: "고소한 아보카도 향을 살려 샐러드·생식용으로 쓸 생각이라면 엑스트라버진.",
    },
    {
      name: "퓨어 · 정제 아보카도유",
      tag: "맑은 노란색 · 무향 · 발연점 260℃ 안팎",
      points: [
        "압착한 아보카도유를 정제·탈취해 향과 색을 걷어 낸 오일입니다. 초슨푸드 퓨어는 코스트코 상품 설명에 ‘압착 후 정제’, 아이허브 표기는 ‘Naturally Refined’이고 발연점은 500°F(약 260℃)입니다.",
        "백설 유러피안(산도 0.1 이하)·사보르델수르(정제 아보카도오일 100%)·노브랜드 퓨어·만토바 스프레이 등이 해당합니다. 발연점이 높아 튀김·부침·에어프라이어 조리에 맞습니다.",
        "이름의 ‘퓨어(Pure)’는 최상급이 아니라 정제유라는 뜻입니다. 같은 저울에 올리되 유형 점수는 엑스트라버진보다 1점 낮습니다.",
      ],
      fit: "튀김·부침·볶음 등 고온 조리용으로 매일 쓰고 아보카도 향이 강하지 않았으면 좋겠다면 퓨어(정제).",
    },
    {
      name: "비식용(화장·모발용) — 비교 제외",
      tag: "피부·머리카락에 바르는 오일",
      points: [
        "NOW Solutions ‘Avocado Oil for Skin’, Pura D’or Organic Avocado Oil처럼 피부·모발용으로 나온 제품은 식용이 아니어서 이 품목 순위에서 뺐습니다.",
        "식용으로 파는 제품인지 확인하려면 식품 유형이 ‘기타식물성유지’로 적혀 있는지 보고, ‘For Skin/Hair’ 문구가 있으면 제외하세요.",
      ],
      fit: "먹으려고 산다면 ‘for Skin’ 문구가 없는 식품 전용 제품만 고르세요.",
    },
  ],
  pick:
    "배송비 포함 100ml당 최저가는 사보르델수르 1L(쿠팡 17,220원 로켓배송, 100ml당 1,722원)이고, 성분·스펙 1위는 산루카스 엑스트라버진 1L(HASS·냉압착·비정제·짙은 녹색 유리병, 10.0/10점)입니다. 진짜가성비는 산루카스가 100ml당 2,138원을 10점으로 나눈 213.8원으로 1위입니다.",
  note:
    "성분·스펙 점수는 ① 유형·등급(엑스트라버진 3 · 버진 2.5 · 퓨어(정제) 2 · 혼합 0점) ② 원물·가공 표기(아보카도 100% + 냉압착·비정제 또는 정제 표기 2 · 100%만 1.5 · 미표기 0.5점) ③ 원산지·품종(단일 품종 2 · 단일 원산지 1.5 · 혼합·미표기 1점) ④ 용기(짙은 차광 유리 2 · 녹색·투명 유리·캔 1.5 · 플라스틱 0.5점) ⑤ 인증·표기(1점)를 더한 최대 10점입니다. 제품 표기·정보 공개 충실도 기준이며 건강 효과를 보증하지 않습니다.",
};

/**
 * 아보카도유 성분·스펙 점수 — 유형·원물·원산지·용기·인증을 점수로 바꾼다.
 * 최대 10점(유형 3 · 원물·가공 2 · 원산지·품종 2 · 용기 2 · 인증 1).
 * 제품 표기·정보 공개 충실도 기준이며 건강 효과를 보증하지 않는다.
 */
export function avocadoOilScore(product: Product): {
  score: number;
  grade: "A" | "B" | "C" | "D";
  missing: string[];
} {
  const spec = product.avocado;
  if (!spec) {
    return { score: 0, grade: "D", missing: ["유형", "원물·가공", "원산지·품종", "용기", "인증"] };
  }
  const score =
    Math.min(Math.max(spec.typeTier, 0), 3) +
    Math.min(Math.max(spec.processingTier, 0), 2) +
    Math.min(Math.max(spec.originTier, 0), 2) +
    Math.min(Math.max(spec.containerTier, 0), 2) +
    Math.min(Math.max(spec.certTier, 0), 1);

  const missing: string[] = [];
  if (spec.type === "blend") missing.push("혼합유(아보카도 100% 아님)");
  if (spec.processingTier < 2) missing.push("원물·가공 표기");
  if (!spec.variety) missing.push("품종");
  if (spec.container !== "dark-glass") missing.push("차광 유리");
  if (!spec.certification) missing.push("인증");

  const grade: "A" | "B" | "C" | "D" =
    score >= 8.5 ? "A" : score >= 7 ? "B" : score >= 5 ? "C" : "D";
  return { score: Math.round(score * 10) / 10, grade, missing };
}

export function avocadoOilPoints(product: Product): OliveOilPoint[] {
  const spec = product.avocado;
  if (!spec) {
    return [
      { label: "유형", point: 0, detail: "미표기", missing: true },
      { label: "원물·가공", point: 0, detail: "미표기", missing: true },
      { label: "원산지·품종", point: 0, detail: "미표기", missing: true },
      { label: "용기", point: 0, detail: "미표기", missing: true },
      { label: "인증", point: 0, detail: "없음", missing: true },
    ];
  }
  const originDetail = spec.variety ? `${spec.variety} · ${spec.origin}` : spec.origin;
  return [
    {
      label: "유형",
      point: Math.min(Math.max(spec.typeTier, 0), 3),
      detail: spec.typeLabel,
      missing: spec.type === "blend",
    },
    {
      label: "원물·가공",
      point: Math.min(Math.max(spec.processingTier, 0), 2),
      detail: spec.processing,
      missing: spec.processingTier < 2,
    },
    {
      label: "원산지·품종",
      point: Math.min(Math.max(spec.originTier, 0), 2),
      detail: originDetail,
      missing: !spec.variety,
    },
    {
      label: "용기",
      point: Math.min(Math.max(spec.containerTier, 0), 2),
      detail: spec.containerLabel,
      missing: spec.container !== "dark-glass",
    },
    {
      label: "인증",
      point: Math.min(Math.max(spec.certTier, 0), 1),
      detail: spec.certification ?? "없음",
      missing: !spec.certification,
    },
  ];
}

export function avocadoOilPointChips(
  product: Product,
): { label: string; point: number; missing: boolean }[] {
  return avocadoOilPoints(product).map((point) => ({
    label: point.label,
    point: point.point,
    missing: point.missing,
  }));
}

/** 카드에 한 줄로 보여 줄 핵심 스펙 (예: 엑스트라버진 · HASS 멕시코 · 냉압착·비정제 · 차광 유리병) */
export function avocadoOilKeySpecs(product: Product): string[] {
  const spec = product.avocado;
  if (!spec) return [];
  return [
    spec.typeLabel,
    spec.variety ? `${spec.variety} · ${spec.origin}` : spec.origin,
    spec.processing,
    spec.containerLabel,
  ];
}

/** 상세 카드의 스펙 표 — 확인된 값만 넣고 나머지는 null(미표기)로 둔다 */
export function avocadoOilSpecItems(product: Product): OliveOilSpecItem[] {
  const spec = product.avocado;
  if (!spec) {
    return [
      { label: "유형", value: null },
      { label: "원물·가공", value: null },
      { label: "품종", value: null },
      { label: "원산지", value: null },
      { label: "용기", value: null },
      { label: "인증·표기", value: null },
    ];
  }
  return [
    { label: "유형", value: spec.typeLabel },
    { label: "원물·가공", value: spec.processing },
    { label: "품종", value: spec.variety },
    { label: "원산지", value: spec.origin },
    { label: "용기", value: spec.containerLabel },
    { label: "인증·표기", value: spec.certification },
  ];
}

/* ─────────────────────────────────────────────────────────────
   스킨케어(토너·에센스·수분크림·유분크림): 같은 이름의 ‘수분크림’이라도
   핵심 성분이 전성분 몇 번에 있는지, 향료·에탄올이 없는지, 기능성 표기가 있는지가
   점수를 가른다. 판매 단가는 100ml당 실결제액, 성분·스펙 점수는 ①~⑤ 합 최대 10점이다.
   ───────────────────────────────────────────────────────────── */

export type SkincareCategoryId = "toner" | "essence" | "moisturizer" | "oil-cream";

export function isSkincareCategory(id: CategoryId): id is SkincareCategoryId {
  return id === "toner" || id === "essence" || id === "moisturizer" || id === "oil-cream";
}

/**
 * 스킨케어 성분·스펙 — 전성분·판매 페이지에서 **확인한 값만** 적는다(추정으로 채우지 않는다).
 * 이 값들로 성분·스펙 점수(skincareScore)를 계산해 ‘고스펙’과 ‘진짜가성비’ 순위에 쓴다.
 */
export interface SkincareSpec {
  /** 카드에 보여 줄 핵심 성분 (전성분 순서대로, 함량 표기는 확인한 값만) */
  highlights: string[];
  /** 전성분 1번이 정제수인지 */
  waterFirst: boolean;
  /** 정제수 없이 다른 수용성 성분(뮤신·비타민나무수 등)이 1번인지 */
  waterFree: boolean;
  /** 향료(에센셜오일 포함) 있음 */
  fragrance: boolean;
  /** 향료 판정 메모 (예: "향료 표기는 없으나 에센셜오일 6종 함유") */
  fragranceNote?: string;
  /** 에탄올(변성알코올 포함) — 있음 true · 없음 false · 전성분에서 확인 못 함 null */
  ethanol: boolean | null;
  /** 실리콘(다이메티콘 등) 있음 */
  silicon: boolean;
  /** 확인된 기능성 표기 (예: ["미백", "주름개선"]) */
  functional: string[];
  /** 확인된 저자극·비건·클린뷰티·약산성 등 표기 */
  tested: string[];
  /** 제형 — water(토너) · essence(에센스·앰플) · gel(젤크림) · cream(수분크림) · rich(고지질 크림) */
  form: "water" | "essence" | "gel" | "cream" | "rich";
  /** ① 핵심 성분 함량·배치 점수 — 품목별 만점(토너 3 · 에센스 3.5) */
  heroTier: number;
  /** ② 보습·장벽·항산화 성분 점수 — 품목별 만점(토너·에센스 2 · 수분크림 3) 또는 유분크림의 수분 티어(미사용) */
  hydrationTier: number;
  /** 토너 ④ 각질·모공 성분 (최대 1.5) */
  exfoliationTier?: number;
  /** 수분크림 ② · 유분크림 ② 장벽·재생 성분 (최대 2.5) */
  barrierTier?: number;
  /** 유분크림 ① 보습 지질 (최대 3) */
  lipidTier?: number;
  /** 수분크림 ⑤ 수분 제형 적합도 (최대 1.5) */
  formulationTier?: number;
  /** 유분크림 ⑤ 고보습·장벽 표기 (최대 1.5) */
  careTier?: number;
  /** 스펙을 확인한 근거 */
  source: string;
  /** 한 줄 요약 (예: "정제수 1번 · 무향료·무에탄올 · 히알루론산 5종 · 80ml") */
  summary: string;
}

const SKINCARE_FORM_LABEL: Record<SkincareSpec["form"], string> = {
  water: "토너(워터)",
  essence: "에센스·앰플",
  gel: "젤·수딩크림",
  cream: "수분크림",
  rich: "고지질 크림",
};

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

/** 저자극·비건·기능성·인증 표기 개수 점수 — 2개 이상 1.5 · 1개 1.0 · 없음 0 */
function labelCountTier(count: number): number {
  return count >= 2 ? 1.5 : count >= 1 ? 1 : 0;
}

function fragranceText(fragrance: boolean, note?: string): string {
  if (fragrance) return note ?? "향료 있음";
  return "무향료";
}

function ethanolText(ethanol: boolean | null): string {
  if (ethanol === true) return "에탄올 있음";
  if (ethanol === false) return "에탄올 없음";
  return "에탄올 미확인";
}

/**
 * 스킨케어 성분·스펙 점수 — 품목(토너·에센스·수분크림·유분크림)마다 ①~⑤ 항목이 다르다.
 * 최대 10점이고, 등급은 A ≥ 8.5 · B ≥ 7 · C ≥ 5.5 · D.
 * 제품 표기·정보 공개 충실도 기준이며 효능을 보증하지 않는다.
 */
export function skincareScore(
  product: Product,
  categoryId: SkincareCategoryId,
): {
  score: number;
  grade: "A" | "B" | "C" | "D";
  missing: string[];
} {
  const points = skincarePoints(product, categoryId);
  const raw = points.reduce((sum, point) => sum + point.point, 0);
  const score = round1(raw);
  const missing = points.filter((point) => point.missing).map((point) => point.label);
  const grade: "A" | "B" | "C" | "D" =
    score >= 8.5 ? "A" : score >= 7 ? "B" : score >= 5.5 ? "C" : "D";
  return { score, grade, missing };
}

/** 성분·스펙 점수 ①~⑤ 항목별 배점과 근거 */
export function skincarePoints(product: Product, categoryId: SkincareCategoryId): OliveOilPoint[] {
  const spec = product.skincare;
  if (!spec) {
    return [{ label: "성분·스펙", point: 0, detail: "전성분 미확인", missing: true }];
  }
  const labelJoin = (items: string[]) => items.join(" · ");
  const heroDetail =
    spec.highlights.length > 0 ? labelJoin(spec.highlights.slice(0, 3)) : "핵심 성분 표기 없음";
  const hydrationDetail =
    spec.highlights.length > 0 ? labelJoin(spec.highlights.slice(0, 4)) : "보습 성분 표기 없음";

  if (categoryId === "toner") {
    const hero = Math.min(Math.max(spec.heroTier, 0), 3);
    const hydration = Math.min(Math.max(spec.hydrationTier, 0), 2);
    const clean =
      (spec.fragrance ? 0 : 1) + (spec.ethanol === false ? 1 : 0);
    const exfol = Math.min(Math.max(spec.exfoliationTier ?? 0, 0), 1.5);
    const label = labelCountTier(spec.functional.length + spec.tested.length);
    const labels = [...spec.functional, ...spec.tested];
    return [
      { label: "진정·보습 핵심 성분", point: hero, detail: heroDetail, missing: hero === 0 },
      { label: "보습·장벽 성분", point: hydration, detail: hydrationDetail, missing: hydration === 0 },
      {
        label: "클린 처방",
        point: clean,
        detail: `${fragranceText(spec.fragrance, spec.fragranceNote)} · ${ethanolText(spec.ethanol)}`,
        missing: clean < 2,
      },
      {
        label: "각질·모공 성분",
        point: exfol,
        detail: exfol > 0 ? "효소·PHA·LHA·AHA 표기" : "표기 없음",
        missing: exfol === 0,
      },
      {
        label: "기능성·저자극 표기",
        point: label,
        detail: labels.length > 0 ? labelJoin(labels) : "표기 없음",
        missing: label === 0,
      },
    ];
  }

  if (categoryId === "essence") {
    const hero = Math.min(Math.max(spec.heroTier, 0), 3.5);
    const hydration = Math.min(Math.max(spec.hydrationTier, 0), 2);
    const clean =
      (spec.fragrance ? 0 : 0.75) + (spec.ethanol === false ? 0.75 : 0);
    const functional = labelCountTier(spec.functional.length);
    const tested = labelCountTier(spec.tested.length);
    return [
      { label: "핵심 활성 함량·배치", point: hero, detail: heroDetail, missing: hero === 0 },
      { label: "보습·장벽·항산화", point: hydration, detail: hydrationDetail, missing: hydration === 0 },
      {
        label: "클린 처방",
        point: clean,
        detail: `${fragranceText(spec.fragrance, spec.fragranceNote)} · ${ethanolText(spec.ethanol)}`,
        missing: clean < 1.5,
      },
      {
        label: "기능성",
        point: functional,
        detail: spec.functional.length > 0 ? labelJoin(spec.functional) : "기능성 표기 없음",
        missing: functional === 0,
      },
      {
        label: "저자극·비건·원료사 표기",
        point: tested,
        detail: spec.tested.length > 0 ? labelJoin(spec.tested) : "표기 없음",
        missing: tested === 0,
      },
    ];
  }

  if (categoryId === "moisturizer") {
    const hydration = Math.min(Math.max(spec.hydrationTier, 0), 3);
    const barrier = Math.min(Math.max(spec.barrierTier ?? 0, 0), 2.5);
    const clean =
      (spec.fragrance ? 0 : 0.75) + (spec.ethanol === false ? 0.75 : 0);
    const label = labelCountTier(spec.functional.length + spec.tested.length);
    const labels = [...spec.functional, ...spec.tested];
    const formulation = Math.min(Math.max(spec.formulationTier ?? 0, 0), 1.5);
    return [
      { label: "수분 공급 성분", point: hydration, detail: hydrationDetail, missing: hydration === 0 },
      {
        label: "장벽 성분",
        point: barrier,
        detail: barrier > 0 ? labelJoin(spec.highlights.slice(-3)) : "장벽 성분 표기 없음",
        missing: barrier === 0,
      },
      {
        label: "클린 처방",
        point: clean,
        detail: `${fragranceText(spec.fragrance, spec.fragranceNote)} · ${ethanolText(spec.ethanol)}`,
        missing: clean < 1.5,
      },
      {
        label: "저자극·비건·기능성 표기",
        point: label,
        detail: labels.length > 0 ? labelJoin(labels) : "표기 없음",
        missing: label === 0,
      },
      {
        label: "수분 제형 적합도",
        point: formulation,
        detail: SKINCARE_FORM_LABEL[spec.form],
        missing: formulation === 0,
      },
    ];
  }

  // oil-cream
  const lipid = Math.min(Math.max(spec.lipidTier ?? 0, 0), 3);
  const barrier = Math.min(Math.max(spec.barrierTier ?? 0, 0), 2.5);
  const clean = spec.fragrance ? 0 : spec.ethanol === false ? 1.5 : 0.75;
  const label = labelCountTier(spec.functional.length + spec.tested.length);
  const labels = [...spec.functional, ...spec.tested];
  const care = Math.min(Math.max(spec.careTier ?? 0, 0), 1.5);
  return [
    {
      label: "보습 지질",
      point: lipid,
      detail: lipid > 0 ? labelJoin(spec.highlights.slice(0, 3)) : "지질 성분 표기 없음",
      missing: lipid === 0,
    },
    {
      label: "장벽·재생 성분",
      point: barrier,
      detail: barrier > 0 ? labelJoin(spec.highlights.slice(-3)) : "장벽 성분 표기 없음",
      missing: barrier === 0,
    },
    {
      label: "클린 처방",
      point: clean,
      detail: `${fragranceText(spec.fragrance, spec.fragranceNote)} · ${ethanolText(spec.ethanol)}`,
      missing: clean < 1.5,
    },
    {
      label: "저자극·기능성·인증 표기",
      point: label,
      detail: labels.length > 0 ? labelJoin(labels) : "표기 없음",
      missing: label === 0,
    },
    {
      label: "고보습·장벽 표기",
      point: care,
      detail: `${SKINCARE_FORM_LABEL[spec.form]} · ${spec.form === "rich" ? "고지질·리치 크림" : "수분·수딩 크림"}`,
      missing: care === 0,
    },
  ];
}

export function skincarePointChips(
  product: Product,
  categoryId: SkincareCategoryId,
): { label: string; point: number; missing: boolean }[] {
  return skincarePoints(product, categoryId).map((point) => ({
    label: point.label,
    point: point.point,
    missing: point.missing,
  }));
}

/** 카드에 한 줄로 보여 줄 핵심 스펙 (예: 토너(워터) · 무향료·에탄올 없음 · 병풀추출물 84%) */
export function skincareKeySpecs(product: Product): string[] {
  const spec = product.skincare;
  if (!spec) return [];
  return [
    SKINCARE_FORM_LABEL[spec.form],
    `${fragranceText(spec.fragrance, spec.fragranceNote)} · ${ethanolText(spec.ethanol)}`,
    ...spec.highlights.slice(0, 2),
  ];
}

/** 상세 카드의 스펙 표 — 확인된 값만 넣고 나머지는 null(미표기)로 둔다 */
export function skincareSpecItems(product: Product): OliveOilSpecItem[] {
  const spec = product.skincare;
  if (!spec) {
    return [
      { label: "제형", value: null },
      { label: "향료", value: null },
      { label: "에탄올", value: null },
      { label: "실리콘", value: null },
      { label: "기능성", value: null },
      { label: "저자극·인증", value: null },
      { label: "핵심 성분", value: null },
    ];
  }
  return [
    { label: "제형", value: SKINCARE_FORM_LABEL[spec.form] },
    { label: "향료", value: fragranceText(spec.fragrance, spec.fragranceNote) },
    { label: "에탄올", value: ethanolText(spec.ethanol) },
    { label: "실리콘", value: spec.silicon ? "있음" : "없음" },
    { label: "기능성", value: spec.functional.length > 0 ? spec.functional.join(" · ") : null },
    { label: "저자극·인증", value: spec.tested.length > 0 ? spec.tested.join(" · ") : null },
    { label: "핵심 성분", value: spec.highlights.length > 0 ? spec.highlights.join(" · ") : null },
  ];
}

/* ─────────────────────────────────────────────────────────────
   가습기: 방식(가열식 · 자연기화식 · 복합식 · 초음파식)이 먼저 갈리고,
   같은 방식 안에서도 수조 소재·세척·유지비가 가른다.
   판매 단가는 물통 1L당 실결제액, 품질 점수는 7항목 합 최대 10점이다.
   ───────────────────────────────────────────────────────────── */

const HUMIDIFIER_GUIDE: FormGuide = {
  title: "가습기 방식 4가지",
  summary: "가열식 · 자연기화식 · 복합식 · 초음파식",
  forms: [
    {
      name: "가열식 (스팀)",
      tag: "100℃ 전후 가열 · 백분 없음 · 390~800W",
      points: [
        "물을 끓여 수증기로 내보내는 방식입니다. 수돗물 미네랄이 흰 가루(백분)로 날아가지 않고, 물 속 세균을 열로 죽입니다(조지루시 STAN 100℃ · 유해균 99.9999% 제거 시험, 루메나 PRO 85℃ PTC 가열).",
        "대신 소비전력이 390~800W로 큽니다. 증기 온도와 넘어졌을 때를 대비한 안전 설계(조지루시 전도 누수 방지·뚜껑 이중 잠금, 45~65℃로 식춰 배출)를 봐야 합니다.",
        "스테인리스 수조 · 316 내솥 · 구연산 세척 구조인지가 오래 쓸 때의 관리 난이도를 가릅니다.",
      ],
      fit: "아기방 · 거실에서 위생을 가장 우선하고 전기요금 부담을 조금 감수할 수 있다면 가열식.",
    },
    {
      name: "자연기화식 (기화식)",
      tag: "필터+바람 증발 · 8~14W · 필터 관리",
      points: [
        "필터에 물을 적셔 팬 바람으로 말려 증발시키는 방식입니다. 물방울을 쪼개 뿌리는 게 아니라 세균이 함께 날아갈 위험이 적고, 전력이 8~14W로 매우 낮습니다.",
        "대신 필터에 세균 · 물때가 끼지 않도록 세척 · 건조 · 교체를 주기적으로 해야 하고, 가습량은 바람과 필터 상태에 따라 달라집니다.",
        "쿠쿠 CH-Q401EW · LG 퓨리케어 HW500DAS · 샤오미 미지아 3세대 · 벤타 LW-15W가 이 방식입니다.",
      ],
      fit: "전기요금을 아끼고 24시간 켜 둘 거실용을 찾는다면 자연기화식(필터 세척이 귀찮지 않을 때).",
    },
    {
      name: "복합식",
      tag: "초음파+가열·UV · 85~135W · 대용량",
      points: [
        "초음파 진동자로 물을 뿌리되 가열판(PTC)으로 살균하거나 UV-C를 더해 위생을 보완하는 방식입니다(루메나 MIST TOWER PRO 85℃ PTC 가열+UV-C·자동건조, 위닉스 올케어 UV살균·완벽세척).",
        "가습량(400~500cc/h)과 전력(85~135W)은 가열식과 초음파식의 중간이고, 물통이 6~11L로 큰 제품이 많아 하루 종일 채우지 않아도 됩니다.",
        "제품마다 ‘복합식’의 조합이 달라(가열+초음파 / UV+초음파) 스펙표의 가열 · UV · 완벽세척 여부를 확인해야 합니다.",
      ],
      fit: "적당한 전력으로 대용량 물통과 가열 · UV 위생을 함께 챙기고 싶다면 복합식.",
    },
    {
      name: "초음파식",
      tag: "가장 저렴 · 백분·세균 주의 · 통세척",
      points: [
        "진동자로 물을 잘게 흔들어 분무하는 방식으로, 2~4만 원대 저렴한 제품이 많습니다. 대용량 물통(3.5~4.5L)에 전력도 25~35W로 작습니다.",
        "수돗물 미네랄이 분무되어 가구에 흰 가루(백분)가 쌓이고, 물통의 세균이 물방울과 함께 분사될 수 있어 통세척 가능 여부 · UV살균 · 매일 물 갈아 주기가 중요합니다.",
        "정수한 물을 쓰면 백분을 줄일 수 있지만, 어린이 · 호흡기 예민한 사람이 있는 방에는 신중해야 합니다.",
      ],
      fit: "예산을 최소로 줄이고 매일 물 갈이 · 통세척을 직접 할 수 있다면 초음파식.",
    },
  ],
  pick: "배송비 포함 물통 1L당 최저가는 바이온 NEO2M(쿠팡 15,000원, 1L당 3,333원 · UV살균 초음파식)이지만 품질 점수는 5.3/10점입니다. 품질 1위는 르젠 퓨어미스트 2세대 4L(316 스테인리스 내솥 · 완벽세척+자동세척 · 9.7/10점, 198,000원), 물통 1L당 값과 품질을 함께 보면 바이온(629원/점) · 위닉스 올바른 7.5L(805원/점) · 듀플렉스 DP-9090UH(1,398원/점) · 루메나 MIST TOWER MAX ECO 11L(1,945원/점) · 루메나 MIST TOWER PRO 6L(2,419원/점) 순입니다. 예산을 조금 쓰면 루메나 PRO(119,000원, 85℃ 가열+UV-C+자동건조, 8.2점)가 균형이 좋습니다.",
  note: "품질 점수는 ① 방식·살균(가열식 3 · 복합식 2.5 · 자연기화식 2 · 초음파식 1.5, UV살균이 있으면 초음파식 2점) ② 수조 소재(316 스테인리스 2 · 스테인리스 수조 1.5 · 진동자·가열판 등 부분 1 · 미표기·플라스틱 0.5점) ③ 세척·건조(완벽세척+자동건조·자동세척 2 · 1개(+UV) 1.5 · 간편세척 1 · 표기 없음 0.5점) ④ 물통 용량(6L 이상 1 · 4~5.9L 0.75 · 3~3.9L 0.5 · 3L 미만 0.25점) ⑤ 최대 분무량(500cc/h 이상 0.5 · 400~499cc 0.4 · 300~399cc 0.3 · 미표기 0점) ⑥ 필터·유지비(필터 없음 1 · 세척용 필터 0.75 · 교체형 필터 0.5점) ⑦ 안전장치(3개 이상 0.5 · 2개 0.4 · 1개 0.25점)를 더한 최대 10점입니다. 제품 표기·정보 공개 충실도 기준이며 실제 살균력·소음·전기요금을 보증하지 않습니다.",
};

/**
 * 가습기 품질 점수 — 방식·소재·세척·용량·가습량·유지비·안전장치를 점수로 바꾼다.
 * 최대 10점: 방식·살균 3 · 수조 소재 2 · 세척·건조 2 · 물통 용량 1 · 최대 분무량 0.5 · 필터·유지비 1 · 안전장치 0.5.
 * 제품 표기·정보 공개 충실도 기준이며 살균력 · 소음 · 전기요금을 보증하지 않는다.
 */
export function humidifierScore(product: Product): {
  score: number;
  grade: "A" | "B" | "C" | "D";
  missing: string[];
} {
  const spec = product.humidifier;
  if (!spec) {
    return { score: 0, grade: "D", missing: ["방식·살균", "수조 소재", "세척·건조", "물통 용량", "최대 분무량", "필터", "안전장치"] };
  }
  const tankTier = spec.tankL >= 6 ? 1 : spec.tankL >= 4 ? 0.75 : spec.tankL >= 3 ? 0.5 : 0.25;
  const mistTier =
    spec.maxMistMl === null
      ? 0
      : spec.maxMistMl >= 500
        ? 0.5
        : spec.maxMistMl >= 400
          ? 0.4
          : spec.maxMistMl >= 300
            ? 0.3
            : 0.2;
  const score =
    Math.min(Math.max(spec.methodTier, 0), 3) +
    Math.min(Math.max(spec.steelTier, 0), 2) +
    Math.min(Math.max(spec.cleanTier, 0), 2) +
    tankTier +
    mistTier +
    Math.min(Math.max(spec.filterTier, 0), 1) +
    Math.min(Math.max(spec.safetyTier, 0), 0.5);

  const missing: string[] = [];
  if (spec.steelTier < 1.5) missing.push("스테인리스 수조");
  if (spec.cleanTier < 1.5) missing.push("자동 세척·건조");
  if (spec.maxMistMl === null) missing.push("최대 분무량");
  if (spec.noiseDb === null) missing.push("소음");
  if (!spec.certLabel) missing.push("인증번호");

  const grade: "A" | "B" | "C" | "D" = score >= 8.5 ? "A" : score >= 7 ? "B" : score >= 5.5 ? "C" : "D";
  return { score: Math.round(score * 10) / 10, grade, missing };
}

/** 항목별 배점·내역 — 패널과 ‘왜 가성비’ 배지가 같이 쓴다 */
export function humidifierPoints(product: Product): OliveOilPoint[] {
  const spec = product.humidifier;
  if (!spec) {
    return [
      { label: "방식·살균", point: 0, detail: "—", missing: true },
      { label: "수조 소재", point: 0, detail: "—", missing: true },
      { label: "세척·건조", point: 0, detail: "—", missing: true },
      { label: "물통 용량", point: 0, detail: "—", missing: true },
      { label: "최대 분무량", point: 0, detail: "—", missing: true },
      { label: "필터·유지비", point: 0, detail: "—", missing: true },
      { label: "안전장치", point: 0, detail: "—", missing: true },
    ];
  }
  const tankTier = spec.tankL >= 6 ? 1 : spec.tankL >= 4 ? 0.75 : spec.tankL >= 3 ? 0.5 : 0.25;
  const mistTier =
    spec.maxMistMl === null
      ? 0
      : spec.maxMistMl >= 500
        ? 0.5
        : spec.maxMistMl >= 400
          ? 0.4
          : spec.maxMistMl >= 300
            ? 0.3
            : 0.2;
  return [
    {
      label: "방식·살균",
      point: Math.min(Math.max(spec.methodTier, 0), 3),
      detail: `${spec.methodLabel} · ${spec.sterilizeLabel}`,
      missing: spec.methodTier < 3,
    },
    {
      label: "수조 소재",
      point: Math.min(Math.max(spec.steelTier, 0), 2),
      detail: spec.steelLabel,
      missing: spec.steelTier < 1.5,
    },
    {
      label: "세척·건조",
      point: Math.min(Math.max(spec.cleanTier, 0), 2),
      detail: spec.cleanLabel,
      missing: spec.cleanTier < 1.5,
    },
    {
      label: "물통 용량",
      point: tankTier,
      detail: `${formatAmount(spec.tankL)}L${spec.continuousHours ? ` · 연속 ${spec.continuousHours}시간` : ""}`,
      missing: false,
    },
    {
      label: "최대 분무량",
      point: mistTier,
      detail: spec.maxMistMl === null ? "미표기" : `${spec.maxMistMl}cc/h`,
      missing: spec.maxMistMl === null,
    },
    {
      label: "필터·유지비",
      point: Math.min(Math.max(spec.filterTier, 0), 1),
      detail: spec.filterLabel,
      missing: spec.filterTier < 1,
    },
    {
      label: "안전장치",
      point: Math.min(Math.max(spec.safetyTier, 0), 0.5),
      detail: spec.safety.length > 0 ? spec.safety.join("·") : "표기 없음",
      missing: spec.safetyTier < 0.5,
    },
  ];
}

export function humidifierPointChips(
  product: Product,
): { label: string; point: number; missing: boolean }[] {
  return humidifierPoints(product).map((point) => ({
    label: point.label,
    point: point.point,
    missing: point.missing,
  }));
}

/** 카드에 한 줄로 보여 줄 핵심 스펙 (예: 가열식 · 4.0L · 510cc/h · 316 스테인리스 내솥) */
export function humidifierKeySpecs(product: Product): string[] {
  const spec = product.humidifier;
  if (!spec) return [];
  return [
    spec.methodLabel,
    `${formatAmount(spec.tankL)}L${spec.continuousHours ? ` · ${spec.continuousHours}시간` : ""}`,
    spec.maxMistMl === null ? "분무량 미표기" : `${spec.maxMistMl}cc/h`,
    spec.steelLabel,
  ];
}

/** 상세 카드의 스펙 표 — 확인된 값만 넣고 나머지는 null(미표기)로 둔다 */
export function humidifierSpecItems(product: Product): OliveOilSpecItem[] {
  const spec = product.humidifier;
  if (!spec) {
    return [
      { label: "가습 방식", value: null },
      { label: "물통 용량", value: null },
      { label: "연속 사용", value: null },
      { label: "최대 가습량", value: null },
      { label: "소비전력", value: null },
      { label: "최저소음", value: null },
      { label: "수조 소재", value: null },
      { label: "세척 · 건조", value: null },
      { label: "살균", value: null },
      { label: "필터 · 유지비", value: null },
      { label: "안전장치", value: null },
      { label: "인증", value: null },
    ];
  }
  return [
    { label: "가습 방식", value: spec.methodLabel },
    { label: "물통 용량", value: `${formatAmount(spec.tankL)}L` },
    { label: "연속 사용", value: spec.continuousHours === null ? null : `${spec.continuousHours}시간` },
    { label: "최대 가습량", value: spec.maxMistMl === null ? null : `${spec.maxMistMl}cc/h (ml/h)` },
    { label: "소비전력", value: spec.powerW === null ? null : `${spec.powerW}W` },
    { label: "최저소음", value: spec.noiseDb === null ? null : `${spec.noiseDb}dB` },
    { label: "수조 소재", value: spec.steelLabel },
    { label: "세척 · 건조", value: spec.cleanLabel },
    { label: "살균", value: spec.sterilizeLabel },
    { label: "필터 · 유지비", value: spec.filterLabel },
    { label: "안전장치", value: spec.safety.length > 0 ? spec.safety.join(" · ") : null },
    { label: "인증", value: spec.certLabel },
  ];
}

const KEYBOARD_GUIDE: FormGuide = {
  title: "키보드 입력 방식 5가지",
  summary: "기계식 · 정전용량 무접점 · 광축/자석축 · 펜타그래프 · 멤브레인",
  forms: [
    {
      name: "기계식 (가스켓·핫스왑·3모드)",
      tag: "축 교체 가능 · 가스켓 · 1000~8000Hz",
      points: [
        "금속 접점이 닿는 스위치(체리 MX·게이트론·카일·REOBOG 등)를 축마다 갈아 끼우는 방식입니다. 핫스왑(RGB)과 가스켓 마운트·다층 흡음재를 갖춘 커스텀 계열은 타건감과 소리를 다듬을 수 있습니다.",
        "3모드(유선+2.4GHz+BT)와 핫스왑을 갖춘 AULA F87 Pro·F99·Keychron V1 Ultra 8K는 6만~16만원대, CNC 풀알루미늄+가스켓+5층 흡음재를 갖춘 로프리 FLOW 2는 14만원대, 게이트론 로우프로파일 알루미늄 프레임 NuPhy AIR75는 18만원대입니다.",
        "스위치를 갈아 끼우지 않아도 되는 기본 구조 기성품은 레오폴드 FC750RBT·앱코 K561·로지텍 MX Mechanical 등이고, 컬러 감성 라인은 프리플로우 archon AK68 DualDial(딸기라떼)·QSENN Q108(라벤더)·AULA F108 Pro V2(블러쉬 핑크)·SPM PL108W 아라(딸기우유)처럼 108키 풀배열로도 고를 수 있습니다.",
      ],
      fit: "타건 맛을 보고 축을 바꿔가며 쓰거나, 기계식·가스켓을 가성비로 입문하려면 기계식.",
    },
    {
      name: "정전용량 무접점 (Topre)",
      tag: "30~45g 균등 · 정숙 · PBT 염료승화",
      points: [
        "접점이 금속이 아니라 전기 용량 변화를 읽어 인식하는 Topre 방식입니다. 순간 반발과 부드러운 타건이 특징이고, Type-S·저소음 모델은 기대 윤활과 흡음으로 소리를 더 줄입니다.",
        "REALFORCE R3 BT(30g 균등·108키 한글·블루투스 5.0·APC)와 HHKB Professional HYBRID Type-S(45g·60키 컴팩트·BT 4.2)가 대표적이고, 둘 다 PBT 염료승화 키캡을 씁니다.",
        "백라이트·핫스왑·2.4GHz가 없는 대신 타건·내구성에 값이 쏠려 있어, 타건 부문 만점(4.0)을 주되 기능 개수의 손해는 그대로 받습니다.",
      ],
      fit: "조용하고 눌러 주는 타건감과 긴 수명을 원하고, 화려한 기능을 원치 않는다면 정전용량 무접점.",
    },
    {
      name: "광축·자석축 (래피드트리거)",
      tag: "0.1~4.0mm 감도 · 래피드트리거 · 8000Hz",
      points: [
        "빛이나 자석을 이용해 스위치와 접점이 닿지 않는 무접점 입력입니다. 누르는 깊이를 0.1~4.0mm로 바꿀 수 있고, 손을 바로 때면 입력이 바로 끊기는 래피드트리거를 지원합니다.",
        "Razer Huntsman V3 Pro TKL 8K(알루미늄 상판·광축 Gen-2·8000Hz·2년 보증)와 Wooting 80HE(자석축 Lekker·가스켓·8000Hz·핫스왑)가 대표적이며 둘 다 유선 전용입니다.",
        "게이밍에 최적화된 대신 사무용 무선·멀티페어링은 없어, 유선 전용은 연결 점수에서 낮게 계산됩니다.",
      ],
      fit: "FPS·경쟁 게이밍에서 입력 지연을 줄이고 감도를 직접 조절하고 싶다면 광축·자석축.",
    },
    {
      name: "로우프로파일 펜타그래프 (사무용)",
      tag: "얇음 · 멀티페어링 · 저소음",
      points: [
        "노트북처럼 얇은 키가 지지대(가위식)로 누르는 방식입니다. 키행이 짧고 소음이 적으며, 키보드 두께가 16~21mm라 손목 부담이 작습니다.",
        "로지텍 MX Keys S(108키·단색 백라이트·로지볼트·스마트 액션)와 K380S(79키 미니·블루투스 3대), 컬러 감성 라인의 POP ICON KEYS(라일락·미니 85키)가 대표적이고, 프리플로우 Archon AK39(말차라떼·108키 풀배열·3모드·29,900원)는 3만 원대 컬러 펜타그래프입니다.",
        "타건 맛은 기계식보다 밋밋하지만, 멀티페어링·배터리·소프트웨어가 완성형이라 문서·업무용으로는 이 숫자가 중요합니다.",
      ],
      fit: "회사·서재에서 문서 작업과 멀티기기 전환이 많고 소음·두께가 중요하면 로우프로파일 펜타그래프.",
    },
    {
      name: "멤브레인 (저소음·입문)",
      tag: "조용함 · 저렴 · 러버돔",
      points: [
        "러버돔이 눌린 위치를 금속 접점으로 읽는 방식입니다. 기계식보다 조용하고 저렴해 사무 입문용으로 쓰이며, 스위치 교체(핫스왑)·가스켓 구조는 없습니다.",
        "컬러 감성 라인의 AULA S102(핑크·108키 풀배열·RGB·키스킨·22,900원)가 대표적이고, 같은 가격에 그레이·그린 옵션이 있습니다.",
        "구조가 단순해 타건·구조 점수를 0.75점(기본 멤브레인)으로 낮게 매기며, 완성도·가성비 순위에도 그대로 반영합니다. 값이 싸 1점당 값이 낮아 보일 수 있으니 순위를 볼 때 완성도 점수를 함께 보세요.",
      ],
      fit: "숫자키가 있는 풀배열을 2만 원대로 입문하고, 조용하고 예쁜 컬러를 우선한다면 멤브레인.",
    },
  ],
  pick:
    "1개 최저가는 AULA S102(22,900원, 완성도 2.5점·108키 멤브레인 핑크)이지만 완성도 1위는 로프리 FLOW 2 84(144,540원, 9.25점 — CNC 알루미늄·가스켓·VIA·3모드)입니다. 가성비는 1점당 앱코 K561(6,356원)·프리플로우 Archon AK39(7,475원)·AULA F99(7,873원)·F87 Pro(8,857원)·QSENN Q108(8,938원)·K380S(8,980원) 순이고, 프리미엄은 Keychron V1 Ultra 8K(8.5점·158,500원)·NuPhy AIR75 V2(7.5점)·Realforce R3(7.0점)·MX Keys S(5.75점)·Wooting 80HE(7.0점)·Razer Huntsman V3 Pro TKL 8K(7.0점)로 용도에 따라 나섭니다.",
  note: "완성도 점수는 ① 타건·구조(4) ② 하우징 재질(1) ③ 연결 방식(1.5) ④ 키캡(1) ⑤ 소프트웨어·리맵(1) ⑥ 기능·확장(1) ⑦ 보증(0.5)의 최대 10점입니다. 타건·구조는 정전용량 무접점·CNC 풀알루미늄+가스켓 4.0 · 가스켓 마운트+흡음재 3.25 · 사무용 최상급 펜타그래프 2.75 · 광축·로우프로파일 기계식 2.25 · 표준 기계식 1.75 · 기본 펜타그래프 1.5 · 기본 구조 1.25 · 기본 멤브레인 0.75로 매깁니다. 배터리 용량은 스펙 표에만 적고 점수에는 넣지 않았습니다.",
};

/**
 * 키보드 완성도 점수 — 타건·구조·하우징·연결·키캡·소프트웨어·기능·보증을 점수로 바꾼다.
 * 최대 10점. 기계식(가스켓·핫스왑)에 치우치지 않도록 정전용량 무접점, 사무용 로우프로파일 펜타그래프,
 * 광축·자석축 게이밍, CNC 풀알루미늄 디자인이 각각 타건·구조와 하우징·기능에서 최상급 배점을 받는다.
 */
export function keyboardConnectTier(modes: KeyboardSpec["modes"]): number {
  const wired = modes.includes("wired");
  const rf = modes.includes("2.4g");
  const bt = modes.includes("bt");
  if (wired && rf && bt) return 1.5;
  if ((wired && bt) || (rf && bt)) return 1.25;
  if (bt) return 1;
  return 0.5;
}

/** 기능·확장 — 래피드트리거·아날로그 0.5 · 8000Hz 0.25 · 핫스왑 0.25 · 노브·터치바 0.25 · 백라이트 0.25, 합계 최대 1점 */
export function keyboardFeatureTier(spec: KeyboardSpec): number {
  let tier = 0;
  if (spec.rapidTrigger) tier += 0.5;
  if ((spec.pollingHz ?? 0) >= 8000) tier += 0.25;
  if (spec.hotswap) tier += 0.25;
  if (spec.knob) tier += 0.25;
  if (spec.backlightLabel) tier += 0.25;
  return Math.min(tier, 1);
}

export function keyboardScore(product: Product): {
  score: number;
  grade: "A" | "B" | "C" | "D";
  missing: string[];
} {
  const spec = product.keyboard;
  if (!spec) {
    return { score: 0, grade: "D", missing: ["타건·구조", "하우징", "연결", "키캡", "소프트웨어", "기능", "보증"] };
  }
  const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), max);
  const score =
    clamp(spec.structureTier, 4) +
    clamp(spec.housingTier, 1) +
    keyboardConnectTier(spec.modes) +
    clamp(spec.keycapTier, 1) +
    clamp(spec.softwareTier, 1) +
    keyboardFeatureTier(spec) +
    clamp(spec.warrantyTier, 0.5);

  const missing: string[] = [];
  if (spec.housingTier < 0.75) missing.push("알루미늄 하우징");
  if (spec.keycapTier < 1) missing.push("PBT 키캡");
  if (spec.softwareTier < 1) missing.push("오픈 펌웨어·전용 SW");
  if (spec.origin === "overseas") missing.push("국내 정품 A/S");

  const grade: "A" | "B" | "C" | "D" = score >= 8.5 ? "A" : score >= 7 ? "B" : score >= 5 ? "C" : "D";
  return { score: Math.round(score * 100) / 100, grade, missing };
}

/** 항목별 배점·내역 — 패널과 ‘왜 가성비’ 배지가 같이 쓴다 */
export function keyboardPoints(product: Product): OliveOilPoint[] {
  const spec = product.keyboard;
  if (!spec) {
    return [
      { label: "타건·구조", point: 0, detail: "—", missing: true },
      { label: "하우징", point: 0, detail: "—", missing: true },
      { label: "연결 방식", point: 0, detail: "—", missing: true },
      { label: "키캡", point: 0, detail: "—", missing: true },
      { label: "소프트웨어", point: 0, detail: "—", missing: true },
      { label: "기능·확장", point: 0, detail: "—", missing: true },
      { label: "보증", point: 0, detail: "—", missing: true },
    ];
  }
  const connect = keyboardConnectTier(spec.modes);
  const feature = keyboardFeatureTier(spec);
  const featureParts: string[] = [];
  if (spec.rapidTrigger) featureParts.push("래피드트리거·아날로그");
  if ((spec.pollingHz ?? 0) >= 8000) featureParts.push(`${spec.pollingHz}Hz`);
  if (spec.hotswap) featureParts.push("핫스왑");
  if (spec.knob) featureParts.push("노브·터치바");
  if (spec.backlightLabel) featureParts.push(spec.backlightLabel);
  return [
    {
      label: "타건·구조",
      point: spec.structureTier,
      detail: spec.structureLabel,
      missing: spec.structureTier < 2.75,
    },
    {
      label: "하우징",
      point: spec.housingTier,
      detail: spec.housingLabel,
      missing: spec.housingTier < 0.75,
    },
    {
      label: "연결 방식",
      point: connect,
      detail: spec.connectLabel,
      missing: connect < 1.25,
    },
    {
      label: "키캡",
      point: spec.keycapTier,
      detail: spec.keycapLabel,
      missing: spec.keycapTier < 1,
    },
    {
      label: "소프트웨어",
      point: spec.softwareTier,
      detail: spec.softwareLabel,
      missing: spec.softwareTier < 1,
    },
    {
      label: "기능·확장",
      point: feature,
      detail: featureParts.length > 0 ? featureParts.join("·") : "없음",
      missing: feature < 0.5,
    },
    {
      label: "보증",
      point: spec.warrantyTier,
      detail: spec.warrantyLabel ?? "미표기",
      missing: spec.warrantyTier < 0.5,
    },
  ];
}

export function keyboardPointChips(
  product: Product,
): { label: string; point: number; missing: boolean }[] {
  return keyboardPoints(product).map((point) => ({
    label: point.label,
    point: point.point,
    missing: point.missing,
  }));
}

/** 카드에 한 줄로 보여 줄 핵심 스펙 (예: 기계식 · 텐키리스 87키 · 3모드 · PBT 이중사출) */
export function keyboardKeySpecs(product: Product): string[] {
  const spec = product.keyboard;
  if (!spec) return [];
  return [spec.kindLabel, spec.layoutLabel, spec.connectLabel, spec.keycapLabel];
}

/** 상세 카드의 스펙 표 — 확인된 값만 넣고 나머지는 null(미표기)로 둔다 */
export function keyboardSpecItems(product: Product): OliveOilSpecItem[] {
  const spec = product.keyboard;
  if (!spec) {
    return [
      { label: "분류·스위치", value: null },
      { label: "배열", value: null },
      { label: "연결", value: null },
      { label: "하우징", value: null },
      { label: "타건·구조", value: null },
      { label: "키캡", value: null },
      { label: "핫스왑", value: null },
      { label: "폴링·래피드트리거", value: null },
      { label: "노브·터치바", value: null },
      { label: "백라이트", value: null },
      { label: "소프트웨어", value: null },
      { label: "배터리·전원", value: null },
      { label: "보증·무게", value: null },
      { label: "정품 구분", value: null },
    ];
  }
  const polling = spec.pollingHz === null ? null : `${formatAmount(spec.pollingHz)}Hz`;
  const pollingLabel =
    polling === null && !spec.rapidTrigger ? null : [polling, spec.rapidTrigger ? "래피드트리거·아날로그" : null].filter(Boolean).join(" · ");
  const warrantyParts = [
    spec.warrantyLabel,
    spec.weightG === null ? null : `${formatAmount(spec.weightG)}g`,
  ].filter(Boolean);
  return [
    { label: "컬러", value: spec.color ?? null },
    { label: "분류·스위치", value: spec.kindLabel },
    { label: "배열", value: spec.layoutLabel },
    { label: "연결", value: spec.connectLabel },
    { label: "하우징", value: spec.housingLabel },
    { label: "타건·구조", value: spec.structureLabel },
    { label: "키캡", value: spec.keycapLabel },
    { label: "핫스왑", value: spec.hotswap ? "가능(스위치 교체형)" : null },
    { label: "폴링·래피드트리거", value: pollingLabel },
    { label: "노브·터치바", value: spec.knob ? "있음" : null },
    { label: "백라이트", value: spec.backlightLabel },
    { label: "소프트웨어", value: spec.softwareTier > 0 ? spec.softwareLabel : null },
    { label: "배터리·전원", value: spec.batteryLabel },
    { label: "보증·무게", value: warrantyParts.length > 0 ? warrantyParts.join(" · ") : null },
    { label: "정품 구분", value: spec.originLabel },
  ];
}

/* ─────────────────────────────────────────────────────────────
   뷰티·케어 3품목(선크림·샴푸·트리트먼트)과 뷰티기기 7품목(고주파·EMS·LED 마스크·물방울 초음파·집중초음파·갈바닉·워터필링)
   — 모두 최대 10점 ‘성분·스펙 점수(기기는 스펙 점수)’로 매기고, 판매 단가를 점수로 나눈
   ‘1점당 결제금액’을 진짜가성비 순위에 쓴다. 표기되지 않은 항목은 0점(미확인)이다.
   ───────────────────────────────────────────────────────────── */

export type BeautyCategoryId =
  | "sunscreen"
  | "shampoo"
  | "treatment"
  | "rf-lifting"
  | "ems-mask"
  | "led-mask"
  | "ultrasonic-ldm"
  | "hifu-lifting"
  | "galvanic"
  | "ultrasonic-peeler";

const BEAUTY_CATEGORY_IDS: readonly CategoryId[] = [
  "sunscreen",
  "shampoo",
  "treatment",
  "rf-lifting",
  "ems-mask",
  "led-mask",
  "ultrasonic-ldm",
  "hifu-lifting",
  "galvanic",
  "ultrasonic-peeler",
];

export function isBeautyCategory(id: CategoryId): id is BeautyCategoryId {
  return BEAUTY_CATEGORY_IDS.includes(id);
}

/** 뷰티기기 7품목인지 (성분·스펙 대신 스펙 점수라는 이름을 쓴다) */
export function isBeautyDeviceCategory(id: CategoryId): boolean {
  return (
    id === "rf-lifting" ||
    id === "ems-mask" ||
    id === "led-mask" ||
    id === "ultrasonic-ldm" ||
    id === "hifu-lifting" ||
    id === "galvanic" ||
    id === "ultrasonic-peeler"
  );
}

/** 점수 이름 — 선크림·샴푸·트리트먼트는 ‘성분·스펙 점수’, 기기는 ‘스펙 점수’ */
export function beautyScoreLabel(categoryId: BeautyCategoryId): string {
  return isBeautyDeviceCategory(categoryId) ? "스펙 점수" : "성분·스펙 점수";
}

function beautyRound1(value: number): number {
  return Math.round(value * 10) / 10;
}

/** 샴푸·트리트먼트 대용량 점수 — 1L 이상 1 · 700ml 이상 0.75 · 500ml 이상 0.5 · 그 밖은 0 */
function beautyVolumeTier(volumeMl: number): number {
  if (volumeMl >= 1000) return 1;
  if (volumeMl >= 700) return 0.75;
  if (volumeMl >= 500) return 0.5;
  return 0;
}

/** 트리트먼트 대용량 점수 — 1L 이상 1.5 · 500ml 이상 1 · 200ml 이상 0.5 · 그 밖은 0 */
function treatmentVolumeTier(volumeMl: number): number {
  if (volumeMl >= 1000) return 1.5;
  if (volumeMl >= 500) return 1;
  if (volumeMl >= 200) return 0.5;
  return 0;
}

/** 샴푸 클린 처방 (최대 2.5): 설페이트프리 1 + 실리콘프리 1 + 파라벤프리 0.5 */
function shampooCleanPoint(spec: ShampooSpec): number {
  return (spec.sulfateFree ? 1 : 0) + (spec.siliconeFree ? 1 : 0) + (spec.parabenFree ? 0.5 : 0);
}

/** 샴푸 케어 성분 점수 (최대 1.5): 2종 이상 1.5 · 1종 1 */
function shampooActivePoint(spec: ShampooSpec): number {
  return spec.actives.length >= 2 ? 1.5 : spec.actives.length === 1 ? 1 : 0;
}

/** 샴푸 탈모완화·기능성 점수: 식약처 고시 3 · 비듬·두피 기능 표기 1.5 · 일반 0.5 */
function shampooHairLossPoint(spec: ShampooSpec): number {
  return spec.hairLoss === "mfds" ? 3 : spec.hairLoss === "scalp" ? 1.5 : 0.5;
}

/** 트리트먼트 클린 처방: 실리콘프리 1.5 · 실리콘 표기 없음 1 · 실리콘 함유 0.5 */
function treatmentSiliconePoint(spec: TreatmentSpec): number {
  return spec.silicone === "free" ? 1.5 : spec.silicone === "unstated" ? 1 : 0.5;
}

/**
 * 뷰티·케어 10품목 항목별 배점과 근거 — 패널과 ‘왜 가성비’ 배지가 같이 쓴다.
 * 품목마다 항목 이름과 만점이 다르다(각 품목 주석 참고).
 */
export function beautyPoints(product: Product, categoryId: BeautyCategoryId): OliveOilPoint[] {
  if (categoryId === "sunscreen") {
    const spec = product.sunscreen;
    if (!spec) {
      return [{ label: "성분·스펙", point: 0, detail: "미확인", missing: true }];
    }
    const cleanPoint = (spec.fragranceFree === true ? 1 : 0) + (spec.ethanolFree === true ? 1 : 0);
    const cleanDetail =
      spec.fragranceFree === null || spec.ethanolFree === null
        ? `${spec.fragranceFree === true ? "무향료" : spec.fragranceFree === false ? "향료 있음" : "향료 미확인"} · ${spec.ethanolFree === true ? "무에탄올" : spec.ethanolFree === false ? "에탄올 있음" : "에탄올 미확인"}`
        : `${spec.fragranceFree ? "무향료" : "향료 있음"} · ${spec.ethanolFree ? "무에탄올" : "에탄올 있음"}`;
    const extraPoint = (spec.functionalTier > 0 ? 1.5 : 0) + (spec.waterproof ? 0.5 : 0) + (spec.moisturizing ? 0.5 : 0);
    const extraDetail = [
      spec.functional.length > 0 ? `${spec.functional.join("·")} 기능성` : null,
      spec.waterproof ? "워터프루프" : null,
      spec.moisturizing ? "보습 표기" : null,
    ]
      .filter(Boolean)
      .join(" · ");
    return [
      { label: "SPF·PA", point: spec.spfTier, detail: spec.spfLabel, missing: spec.spfTier <= 0 },
      { label: "차단방식", point: spec.filterTier, detail: spec.filterLabel, missing: spec.filterTier <= 0 },
      { label: "클린 처방", point: cleanPoint, detail: cleanDetail, missing: cleanPoint <= 0 },
      { label: "저자극 표기", point: spec.soothingTier, detail: spec.soothing.length > 0 ? spec.soothing.join("·") : "표기 없음", missing: spec.soothingTier <= 0 },
      { label: "기능성·방수·보습", point: extraPoint, detail: extraDetail || "표기 없음", missing: extraPoint <= 0 },
    ];
  }
  if (categoryId === "shampoo") {
    const spec = product.shampoo;
    if (!spec) {
      return [{ label: "성분·스펙", point: 0, detail: "미확인", missing: true }];
    }
    const cleanPoint = shampooCleanPoint(spec);
    const cleanDetail = [
      spec.sulfateFree ? "설페이트프리" : null,
      spec.siliconeFree ? "실리콘프리" : null,
      spec.parabenFree ? "파라벤프리" : null,
    ]
      .filter(Boolean)
      .join(" · ") || "표기 없음";
    const activePoint = shampooActivePoint(spec);
    const volumeTier = beautyVolumeTier(spec.volumeMl);
    return [
      { label: "탈모완화·기능성", point: shampooHairLossPoint(spec), detail: spec.hairLossLabel, missing: spec.hairLoss === "none" },
      { label: "약산성", point: spec.acidic ? 2 : 0, detail: spec.acidicLabel ?? "약산성 표기 없음", missing: !spec.acidic },
      { label: "클린 처방", point: cleanPoint, detail: cleanDetail, missing: cleanPoint <= 0 },
      { label: "케어 성분", point: activePoint, detail: spec.actives.length > 0 ? spec.actives.join("·") : "성분 표기 없음", missing: activePoint <= 0 },
      { label: "대용량·용량", point: volumeTier, detail: spec.volumeLabel, missing: volumeTier <= 0 },
    ];
  }
  if (categoryId === "treatment") {
    const spec = product.treatment;
    if (!spec) {
      return [{ label: "성분·스펙", point: 0, detail: "미확인", missing: true }];
    }
    const siliconePoint = treatmentSiliconePoint(spec);
    const siliconeDetail = spec.silicone === "free" ? "실리콘프리" : spec.silicone === "contain" ? "실리콘 함유" : "실리콘 표기 없음";
    const volumeTier = treatmentVolumeTier(spec.volumeMl);
    const activePoint = spec.scalpActives.length > 0 ? 0.5 : 0;
    return [
      { label: "단백질·케라틴·LPP", point: spec.proteinTier, detail: spec.proteins.length > 0 ? spec.proteins.join("·") : "단백질 표기 없음", missing: spec.proteins.length === 0 },
      { label: "탈모완화 기능성", point: spec.hairLoss ? 2.5 : 0.5, detail: spec.hairLoss ? "탈모완화 기능성 표기" : "기능성 표기 없음", missing: !spec.hairLoss },
      { label: "클린 처방", point: siliconePoint, detail: siliconeDetail, missing: spec.silicone === "contain" },
      { label: "헹굼·노워시", point: spec.form === "rinse" ? 1.5 : 1, detail: spec.form === "rinse" ? "헹굼형" : "노워시", missing: false },
      { label: "대용량·용량", point: volumeTier, detail: `${spec.volumeMl}ml`, missing: volumeTier <= 0 },
      { label: "두피·모발 성분", point: activePoint, detail: spec.scalpActives.length > 0 ? spec.scalpActives.join("·") : "성분 표기 없음", missing: activePoint <= 0 },
    ];
  }
  const spec = product.device;
  if (!spec) {
    return [{ label: "스펙", point: 0, detail: "미확인", missing: true }];
  }
  if (categoryId === "led-mask") {
    return [
      { label: "LED 개수", point: spec.methodScore, detail: spec.methodDetail, missing: spec.methodScore <= 0 },
      { label: "파장 구성", point: spec.secondScore, detail: spec.secondDetail, missing: spec.secondScore <= 0 },
      { label: "파장·복사조도 공개", point: spec.thirdScore, detail: spec.thirdDetail, missing: spec.thirdScore <= 0 },
      { label: "인증·임상", point: spec.certScore, detail: spec.certDetail, missing: spec.certScore <= 0 },
      { label: "무게·사용시간", point: spec.upkeepScore, detail: spec.upkeepDetail, missing: false },
      { label: "앱·센서·모드", point: spec.extraScore ?? 0, detail: spec.extraDetail ?? "표기 없음", missing: (spec.extraScore ?? 0) <= 0 },
    ];
  }
  const labels: Record<"rf" | "ems" | "ultrasonic" | "hifu" | "galvanic" | "peeler", [string, string, string, string, string]> = {
    rf: ["주파수·출력", "복합 에너지", "LED·앱·레벨", "안전 인증", "소모품·무게"],
    ems: ["미세전류·EMS 방식", "복합 케어", "세기·모드·편의", "안전 인증", "젤·소모품"],
    ultrasonic: ["주파수·방식", "복합 에너지", "조작·편의", "안전 인증", "무게·사용시간·소모품"],
    hifu: ["HIFU 방식·주파수·샷", "타겟 깊이·작용층", "복합 에너지·겸용", "편의 기능", "인증·무게·소모품"],
    galvanic: ["갈바닉·이온 방식", "복합 케어", "세기·모드·편의", "안전 인증", "소모품·무게·사용시간"],
    peeler: ["방식", "진동수 공개", "헤드·편의", "안전 인증", "방수·무게·사용시간"],
  };
  const names = labels[spec.kind === "led" ? "rf" : spec.kind];
  return [
    { label: names[0], point: spec.methodScore, detail: spec.methodDetail, missing: spec.methodScore <= 0 },
    { label: names[1], point: spec.secondScore, detail: spec.secondDetail, missing: spec.secondScore <= 0 },
    { label: names[2], point: spec.thirdScore, detail: spec.thirdDetail, missing: spec.thirdScore <= 0 },
    { label: names[3], point: spec.certScore, detail: spec.certDetail, missing: spec.certScore <= 0 },
    { label: names[4], point: spec.upkeepScore, detail: spec.upkeepDetail, missing: spec.upkeepScore <= 0 },
  ];
}

/**
 * 뷰티·케어 10품목 점수(최대 10점). 등급은 A ≥ 8.5 · B ≥ 7 · C ≥ 5.5 · D.
 * 제품 표기·정보 공개 충실도 기준이며 효능을 보증하지 않는다.
 */
export function beautyScore(
  product: Product,
  categoryId: BeautyCategoryId,
): {
  score: number;
  grade: "A" | "B" | "C" | "D";
  missing: string[];
} {
  const points = beautyPoints(product, categoryId);
  const score = beautyRound1(points.reduce((sum, point) => sum + point.point, 0));
  const missing = points.filter((point) => point.missing).map((point) => point.label);
  const grade: "A" | "B" | "C" | "D" = score >= 8.5 ? "A" : score >= 7 ? "B" : score >= 5.5 ? "C" : "D";
  return { score, grade, missing };
}

export function beautyPointChips(
  product: Product,
  categoryId: BeautyCategoryId,
): { label: string; point: number; missing: boolean }[] {
  return beautyPoints(product, categoryId).map((point) => ({
    label: point.label,
    point: point.point,
    missing: point.missing,
  }));
}

/** 카드에 한 줄로 보여 줄 핵심 스펙 */
export function beautyKeySpecs(product: Product, categoryId: BeautyCategoryId): string[] {
  if (categoryId === "sunscreen") {
    const spec = product.sunscreen;
    if (!spec) return [];
    return [
      spec.spfLabel,
      spec.filterLabel,
      spec.functional.length > 0 ? `${spec.functional.join("·")} 기능성` : "기능성 미표기",
      spec.waterproof ? "워터프루프" : spec.moisturizing ? "보습" : "워터프루프 미표기",
    ];
  }
  if (categoryId === "shampoo") {
    const spec = product.shampoo;
    if (!spec) return [];
    return [
      spec.hairLossLabel,
      spec.acidicLabel ?? "약산성 표기 없음",
      [spec.sulfateFree ? "설페이트프리" : null, spec.siliconeFree ? "실리콘프리" : null, spec.parabenFree ? "파라벤프리" : null].filter(Boolean).join("·") || "클린 처방 표기 없음",
      spec.volumeLabel,
    ];
  }
  if (categoryId === "treatment") {
    const spec = product.treatment;
    if (!spec) return [];
    return [
      spec.form === "rinse" ? "헹굼형" : "노워시",
      spec.proteins.length > 0 ? spec.proteins.join("·") : "단백질 표기 없음",
      spec.hairLoss ? "탈모완화 기능성" : "기능성 표기 없음",
      `${spec.volumeMl}ml`,
    ];
  }
  const spec = product.device;
  if (!spec) return [];
  return [spec.methodLabel, ...spec.extras.slice(0, 3)];
}

/** 상세 카드의 스펙 표 — 확인된 값만 넣고 나머지는 null(미표기)로 둔다 */
export function beautySpecItems(product: Product, categoryId: BeautyCategoryId): OliveOilSpecItem[] {
  if (categoryId === "sunscreen") {
    const spec = product.sunscreen;
    if (!spec) {
      return [
        { label: "차단방식", value: null },
        { label: "SPF·PA", value: null },
        { label: "향료", value: null },
        { label: "에탄올", value: null },
        { label: "저자극·민감성 표기", value: null },
        { label: "기능성", value: null },
        { label: "워터프루프", value: null },
        { label: "보습", value: null },
      ];
    }
    return [
      { label: "차단방식", value: spec.filterLabel },
      { label: "SPF·PA", value: spec.spfLabel },
      { label: "향료", value: spec.fragranceFree === true ? "무향료" : spec.fragranceFree === false ? "향료 있음" : null },
      { label: "에탄올", value: spec.ethanolFree === true ? "없음" : spec.ethanolFree === false ? "있음" : null },
      { label: "저자극·민감성 표기", value: spec.soothing.length > 0 ? spec.soothing.join(" · ") : null },
      { label: "기능성", value: spec.functional.length > 0 ? spec.functional.join(" · ") : null },
      { label: "워터프루프", value: spec.waterproof ? "워터프루프" : null },
      { label: "보습", value: spec.moisturizing ? "보습 표기" : null },
    ];
  }
  if (categoryId === "shampoo") {
    const spec = product.shampoo;
    if (!spec) {
      return [
        { label: "탈모완화·기능성", value: null },
        { label: "약산성", value: null },
        { label: "설페이트프리", value: null },
        { label: "실리콘프리", value: null },
        { label: "파라벤프리", value: null },
        { label: "케어 성분", value: null },
        { label: "용량", value: null },
      ];
    }
    return [
      { label: "탈모완화·기능성", value: spec.hairLossLabel },
      { label: "약산성", value: spec.acidicLabel },
      { label: "설페이트프리", value: spec.sulfateFree ? "설페이트프리" : null },
      { label: "실리콘프리", value: spec.siliconeFree ? "실리콘프리" : null },
      { label: "파라벤프리", value: spec.parabenFree ? "파라벤프리" : null },
      { label: "케어 성분", value: spec.actives.length > 0 ? spec.actives.join(" · ") : null },
      { label: "용량", value: spec.volumeLabel },
    ];
  }
  if (categoryId === "treatment") {
    const spec = product.treatment;
    if (!spec) {
      return [
        { label: "단백질·케라틴·LPP", value: null },
        { label: "탈모완화 기능성", value: null },
        { label: "실리콘", value: null },
        { label: "사용 방식", value: null },
        { label: "용량", value: null },
        { label: "두피·모발 성분", value: null },
      ];
    }
    return [
      { label: "단백질·케라틴·LPP", value: spec.proteins.length > 0 ? spec.proteins.join(" · ") : null },
      { label: "탈모완화 기능성", value: spec.hairLoss ? "탈모완화 기능성 표기" : null },
      { label: "실리콘", value: spec.silicone === "free" ? "실리콘프리" : spec.silicone === "contain" ? "실리콘 함유" : null },
      { label: "사용 방식", value: spec.form === "rinse" ? "헹굼형" : "노워시" },
      { label: "용량", value: `${spec.volumeMl}ml` },
      { label: "두피·모발 성분", value: spec.scalpActives.length > 0 ? spec.scalpActives.join(" · ") : null },
    ];
  }
  const spec = product.device;
  if (!spec) {
    return [
      { label: "방식", value: null },
      { label: "항목 1", value: null },
      { label: "항목 2", value: null },
      { label: "항목 3", value: null },
      { label: "인증", value: null },
      { label: "소모품·유지비", value: null },
      { label: "무게", value: null },
      { label: "기타", value: null },
    ];
  }
  const certNumbers = [
    spec.kc ? `KC ${spec.kc}` : null,
    spec.safety ? `안전확인 ${spec.safety}` : null,
    spec.foreignCert,
  ]
    .filter(Boolean)
    .join(" · ");
  const items: OliveOilSpecItem[] = [
    { label: "방식", value: spec.methodLabel },
    { label: "인증", value: certNumbers || null },
    { label: "소모품·유지비", value: spec.upkeepDetail },
    { label: "무게", value: spec.weightG === null ? null : `${formatAmount(spec.weightG)}g` },
    { label: "기타", value: spec.extras.length > 0 ? spec.extras.join(" · ") : null },
  ];
  return items;
}

/** 품목별 점수 산정 기준 한 줄 — 패널·가격 안내에 그대로 보여 준다 */
export const BEAUTY_SCORE_NOTE: Record<BeautyCategoryId, string> = {
  sunscreen:
    "성분·스펙 점수는 ① SPF·PA(2) ② 차단방식(2) ③ 클린 처방: 무향료·무에탄올(2) ④ 저자극·민감성 표기(1.5) ⑤ 기능성·워터프루프·보습(2.5)의 합(최대 10점)입니다. 전성분 원문에서 향료·에탄올을 확인하지 못한 제품은 0점(미확인)이고, 제품 표기 기준이며 효능을 보증하지 않습니다.",
  shampoo:
    "성분·스펙 점수는 ① 탈모완화·기능성(3) ② 약산성(2) ③ 클린 처방: 설페이트·실리콘·파라벤프리(2.5) ④ 케어 성분(1.5) ⑤ 대용량·용량(1)의 합(최대 10점)입니다. 표기되지 않은 항목은 0점이고, 제품 표기 기준입니다.",
  treatment:
    "성분·스펙 점수는 ① 단백질·케라틴·LPP(2.5) ② 탈모완화 기능성(2.5) ③ 클린 처방: 실리콘(1.5) ④ 헹굼·노워시(1.5) ⑤ 대용량·용량(1.5) ⑥ 두피·모발 성분(0.5)의 합(최대 10점)입니다. 표기되지 않은 항목은 0점이고, 제품 표기 기준입니다.",
  "rf-lifting":
    "스펙 점수는 ① 주파수·출력(3) ② 복합 에너지(2.5) ③ LED·앱·레벨(2) ④ 안전 인증(1.5) ⑤ 소모품·무게(1)의 합(최대 10점)입니다. 표기되지 않은 항목은 0점이고, 제품 표기 기준입니다.",
  "ems-mask":
    "스펙 점수는 ① 미세전류·EMS 방식(3) ② 복합 케어(2.5) ③ 세기·모드·편의(2) ④ 안전 인증(1.5) ⑤ 젤·소모품(1)의 합(최대 10점)입니다. 표기되지 않은 항목은 0점이고, 제품 표기 기준입니다.",
  "led-mask":
    "스펙 점수는 ① LED 개수(2.5) ② 파장 구성(2.5) ③ 파장·복사조도 공개(1.5) ④ 인증·임상(1.5) ⑤ 무게·사용시간(1.5) ⑥ 앱·센서·모드(0.5)의 합(최대 10점)입니다. 표기되지 않은 항목은 0점이고, 제품 표기 기준입니다.",
  "ultrasonic-ldm":
    "스펙 점수는 ① 주파수·방식(3) ② 복합 에너지(2.5) ③ 조작·편의(2) ④ 안전 인증(1.5) ⑤ 무게·사용시간·소모품(1)의 합(최대 10점)입니다. 표기되지 않은 항목은 0점이고, 제품 표기 기준입니다.",
  "hifu-lifting":
    "스펙 점수는 ① HIFU 방식·주파수·샷/카트리지(3) ② 타겟 깊이·작용층(2.5) ③ 복합 에너지·겸용(2) ④ 편의(1.5) ⑤ 인증·무게·소모품(1)의 합(최대 10점)입니다. 표기되지 않은 항목은 0점이고, 제품 표기 기준입니다.",
  galvanic:
    "스펙 점수는 ① 갈바닉·이온 방식(3) ② 복합 케어(2.5) ③ 세기·모드·편의(2) ④ 안전 인증(1.5) ⑤ 소모품·무게·사용시간(1)의 합(최대 10점)입니다. 표기되지 않은 항목은 0점이고, 제품 표기 기준입니다.",
  "ultrasonic-peeler":
    "스펙 점수는 ① 방식(3) ② 진동수 공개(2.5) ③ 헤드·편의(2) ④ 안전 인증(1.5) ⑤ 방수·무게·사용시간(1)의 합(최대 10점)입니다. 표기되지 않은 항목은 0점이고, 제품 표기 기준입니다.",
};

/* ─────────────────────────────────────────────────────────────
   영양제 12개 품목 — 100점 만점 ‘영양제 스펙 점수’
   - 1) 1회분 유효성분 함량·순도 40점
   - 2) 원료 브랜드·제조 투명성 25점 (특허·글로벌 원료 15 + 원산지·제조사 공개 10)
   - 3) 제3자 품질 인증·시험성적서 20점
   - 4) 부원료·첨가물 클린도 15점
   기존 데이터에 적힌 사실만 쓰고, 표기되지 않은 항목은 0점(미표기)으로 둔다.
   ───────────────────────────────────────────────────────────── */

export const SUPPLEMENT_SCORE_MAX = 100;

export const SUPPLEMENT_CATEGORY_IDS = [
  "vitamin-c",
  "nmn-pill",
  "nmn-powder",
  "creatine-pill",
  "creatine-powder",
  "collagen-powder",
  "collagen-pill",
  "royal-jelly-fresh",
  "royal-jelly-powder",
  "royal-jelly-pill",
  "fisetin",
  "resveratrol",
  "omega3",
  "magnesium",
  "protein",
  "probiotic",
  "multivitamin",
  "calcium",
  "coq10",
  "biotin",
] as const satisfies readonly CategoryId[];

export type SupplementCategoryId = (typeof SUPPLEMENT_CATEGORY_IDS)[number];

/** 영양제 전용 100점 스펙 점수를 쓰는 품목인지 (블레미쉬 커버·알로에 등은 기존 유지) */
export function isSupplementCategory(id: CategoryId): id is SupplementCategoryId {
  return (SUPPLEMENT_CATEGORY_IDS as readonly CategoryId[]).includes(id);
}

/** 인증·시험 항목별 배점 — 합계가 20점을 넘지 않게 끊는다 */
const SUPPLEMENT_CERT_POINTS: Record<SupplementCert, number> = {
  "건강기능식품": 10,
  "3자 검사": 10,
  "NSF": 10,
  "USP": 10,
  "cGMP": 8,
  "GMP": 8,
  "ISO": 8,
  "KOPTRI": 8,
  "COA": 8,
  "중금속 검사": 5,
  "GRAS": 5,
  "식약처 공시": 5,
  "Non-GMO": 5,
  "IFOS": 10,
  "Informed-Choice": 10,
  "GOED": 5,
  "Friend of the Sea": 5,
  "이력추적": 5,
  "Kosher": 3,
  "Halal": 3,
};

/** 마그네슘처럼 순도 % 대신 원료 형태 등급(10점)을 함량 점수에 더하는 품목 */
const SUPPLEMENT_FORM_IDS: readonly CategoryId[] = ["magnesium"];

/** 유산균(프로바이오틱스) 전용 스펙 — 투입균수가 아닌 보장균수와 균주 근거로 매긴다 */
export interface ProbioticSpec {
  /** 1회 기준 (예: "1포 2g", "1캡슐 170mg") */
  serving: string;
  /** 1포·1캡슐 보장균수(억 CFU) */
  cfuPerDose: number;
  /** 1일 보장균수(억 CFU) */
  dailyCfu: number;
  /** 숫자가 보장균수(표시량)인지 — 투입균수는 비교에 쓰지 않는다 */
  cfuBasis: "보장" | "투입" | "미표기";
  /** 균주(종·코드) */
  strains: string[];
  /** 균주 근거 0~10점: 코드 공개+글로벌 원료사·임상 10 / 코드만 6 / 종만 3 / 미표기 0 */
  strainEvidence: number;
  /** 균주 근거 한 줄 */
  strainDetail: string;
  /** 원료사·제조사 (15점) */
  rawBrand?: string;
  /** 원산지·제조국 (10점) */
  origin?: string;
  storage: "상온" | "냉장" | "상온(냉장 권장)";
  certs: ProbioticCert[];
  prebiotic?: string[];
  additives?: string[];
  /** 클린 부원료 등급 0~15점: 착색료·감미료·향료·당류 등 없음 15 / 정제·캡슐·프리바이오틱스만 10 / 있음·미확인 0 */
  cleanTier: number;
  cleanDetail: string;
  source: string;
}

export type ProbioticCert =
  | "건강기능식품"
  | "GMP"
  | "이력추적"
  | "개별인정형"
  | "cGMP"
  | "Non-GMO"
  | "3자 검사"
  | "특허 원료";

const PROBIOTIC_CERT_POINTS: Record<ProbioticCert, number> = {
  "건강기능식품": 8,
  "GMP": 8,
  "이력추적": 5,
  "개별인정형": 10,
  "cGMP": 8,
  "Non-GMO": 5,
  "3자 검사": 5,
  "특허 원료": 5,
};

/** 유산균 전용 100점 배점을 쓰는 품목 */
export const PROBIOTIC_CATEGORY_IDS = ["probiotic"] as const satisfies readonly CategoryId[];

export function isProbioticCategory(id: CategoryId): boolean {
  return (PROBIOTIC_CATEGORY_IDS as readonly CategoryId[]).includes(id);
}

/** 진짜가성비를 ‘영양제 스펙 점수 1점당 결제금액’으로 계산하는 2·3차 배치 8품목 */
export const SCORE_VALUE_CATEGORY_IDS = [
  "omega3",
  "magnesium",
  "protein",
  "probiotic",
  "multivitamin",
  "calcium",
  "coq10",
  "biotin",
] as const;

export function isScoreValueCategory(id: CategoryId): boolean {
  return (SCORE_VALUE_CATEGORY_IDS as readonly CategoryId[]).includes(id);
}

/** 3차 배치 4품목(종합비타민·칼슘·CoQ10·비오틴) — 1일 섭취 기준 함량·형태로 40점을 매긴다 */
export const DAILY_SUPPLEMENT_CATEGORY_IDS = ["multivitamin", "calcium", "coq10", "biotin"] as const;

export function isDailySupplementCategory(id: CategoryId): boolean {
  return (DAILY_SUPPLEMENT_CATEGORY_IDS as readonly CategoryId[]).includes(id);
}

/** 칼슘 원료 형태별 점수(10점 만점) — 구연산·킬레이트·복합 4형태 10 / 해조·어골 8 / 탄산 5 / 미표기 0 */
const CALCIUM_FORM_TIER: Record<CalciumForm, number> = {
  citrate: 10,
  chelate: 10,
  mixed4: 10,
  seaweed: 8,
  fishbone: 8,
  carbonate: 5,
  unstated: 0,
};

const CALCIUM_FORM_LABEL: Record<CalciumForm, string> = {
  citrate: "구연산칼슘",
  chelate: "킬레이트 칼슘",
  mixed4: "복합 4형태(탄산·구연산말산·비스글리시네이트·프룩토보레이트)",
  seaweed: "해조칼슘",
  fishbone: "어골칼슘",
  carbonate: "탄산칼슘",
  unstated: "형태 미표기",
};

/** CoQ10 형태·흡수 보조 점수(10점 만점) */
const COQ10_FORM_TIER: Record<Coq10Form, number> = {
  "kaneka-ubiquinol": 10,
  ubiquinol: 8,
  "ubiquinone-absorb": 7,
  "ubiquinone-oil": 5,
  ubiquinone: 3,
  unstated: 0,
};

const COQ10_FORM_LABEL: Record<Coq10Form, string> = {
  "kaneka-ubiquinol": "Kaneka Ubiquinol™(환원형)",
  ubiquinol: "유비퀴놀(환원형)",
  "ubiquinone-absorb": "유비퀴논+흡수 보조(특허 추출물·지질 전달 표기)",
  "ubiquinone-oil": "유비퀴논+오일 기제",
  ubiquinone: "유비퀴논(흡수 보조 표기 없음)",
  unstated: "형태 미표기",
};

/** 비오틴 형태·순도 점수(10점 만점) */
const BIOTIN_FORM_TIER: Record<BiotinForm, number> = {
  "d-biotin-usp": 10,
  "d-biotin": 7,
  biotin: 5,
  unstated: 0,
};

const BIOTIN_FORM_LABEL: Record<BiotinForm, string> = {
  "d-biotin-usp": "d-Biotin USP+오일 기제",
  "d-biotin": "d-Biotin 표기",
  biotin: "Biotin 표기",
  unstated: "형태 미표기",
};

/** 하루 보장균수 배점(최대 30점) — 100억 초과 추가 가점 없음 */
function probioticDailyCfuPoint(dailyCfu: number): number {
  if (dailyCfu >= 40) return 30;
  if (dailyCfu >= 20) return 24;
  if (dailyCfu >= 10) return 18;
  return 10;
}

type SupplementContentBasis = "perUnit" | "hda" | "concentration";

/** 10-HDA %를 핵심 함량 지표로 쓰는 로열젤리 3품목 */
const SUPPLEMENT_HDA_IDS: readonly CategoryId[] = [
  "royal-jelly-fresh",
  "royal-jelly-powder",
  "royal-jelly-pill",
];

/** 제품 간 배합 %가 같아 함량 대신 배합·순도 %로 줄 세우는 품목(100% 제품끼리 비교) */
const SUPPLEMENT_CONCENTRATION_IDS: readonly CategoryId[] = ["vitamin-c", "creatine-powder"];

function supplementContentBasis(category: Category): SupplementContentBasis {
  if (SUPPLEMENT_HDA_IDS.includes(category.id)) return "hda";
  if (SUPPLEMENT_CONCENTRATION_IDS.includes(category.id)) return "concentration";
  return "perUnit";
}

/** 품목 안에서 함량·순도 지표의 최댓값 — 40점을 상대 배점할 때 쓴다(주의 상품 제외) */
function supplementContentValueOf(product: Product, category: Category): number {
  const spec = product.supplement;
  const basis = supplementContentBasis(category);
  if (basis === "perUnit") return spec?.pureMg ?? 0;
  if (basis === "hda") return spec?.hdaPct ?? 0;
  return product.active.contentValue;
}

let supplementMaxCache: Partial<Record<CategoryId, number>> | null = null;

function supplementContentMax(category: Category): number {
  if (!supplementMaxCache) {
    supplementMaxCache = {};
    for (const id of SUPPLEMENT_CATEGORY_IDS) {
      const categoryInfo = categories.find((item) => item.id === id);
      if (!categoryInfo) continue;
      const max = products
        .filter((product) => product.category === id && product.tone !== "caution")
        .reduce((highest, product) => Math.max(highest, supplementContentValueOf(product, categoryInfo)), 0);
      supplementMaxCache[id] = max;
    }
  }
  return supplementMaxCache[category.id] || 1;
}

function supplementRound1(value: number): number {
  return Math.round(value * 10) / 10;
}

/** 영양제 스펙 점수 네 항목의 점수와 근거 */
export interface SupplementPoint {
  key: "content" | "brand" | "cert" | "clean";
  label: string;
  point: number;
  max: number;
  detail: string;
  missing: boolean;
}

export function supplementPoints(product: Product, category: Category): SupplementPoint[] {
  if (isProbioticCategory(category.id)) return probioticPoints(product, category);
  if (isDailySupplementCategory(category.id)) return dailySupplementPoints(product, category);
  const spec = product.supplement;
  if (!spec) {
    return [
      { key: "content", label: "함량·순도", point: 0, max: 40, detail: "미표기", missing: true },
      { key: "brand", label: "원료·제조", point: 0, max: 25, detail: "미표기", missing: true },
      { key: "cert", label: "인증·시험", point: 0, max: 20, detail: "미표기", missing: true },
      { key: "clean", label: "첨가물", point: 0, max: 15, detail: "미표기", missing: true },
    ];
  }

  // 1) 1회분 유효성분 함량·순도 — 40점 (마그네슘은 순도 대신 원료 형태 등급 10점)
  const basis = supplementContentBasis(category);
  const formBasis = SUPPLEMENT_FORM_IDS.includes(category.id);
  const contentLabel = formBasis ? "함량·형태" : "함량·순도";
  let contentPoint = 0;
  let contentDetail = "미표기";
  if (basis === "perUnit" && formBasis) {
    const max = supplementContentMax(category);
    const mg = spec.pureMg ?? 0;
    contentPoint = supplementRound1(
      (mg > 0 ? 30 * Math.min(mg / max, 1) : 0) + Math.min(10, spec.formTier ?? 0),
    );
    contentDetail = `${spec.serving} ${mg > 0 ? `${formatAmount(mg)}mg` : "함량 미표기"} · ${spec.formLabel ?? "형태 미표기"}`;
  } else if (basis === "perUnit") {
    const max = supplementContentMax(category);
    const mg = spec.pureMg ?? 0;
    const pct = spec.purityPct ?? 0;
    contentPoint = supplementRound1(
      (mg > 0 ? 30 * Math.min(mg / max, 1) : 0) + (pct > 0 ? 10 * Math.min(pct / 100, 1) : 0),
    );
    contentDetail = `${spec.serving} ${mg > 0 ? `${formatAmount(mg)}mg` : "함량 미표기"} · 순도 ${pct > 0 ? `${formatAmount(pct)}%` : "미표기"}`;
  } else if (basis === "hda") {
    const max = supplementContentMax(category);
    const hda = spec.hdaPct ?? 0;
    if (hda > 0) {
      contentPoint = supplementRound1(40 * Math.min(hda / max, 1));
      contentDetail = `10-HDA ${formatHdaPct(hda)}%`;
    } else if (spec.hdaClaim) {
      // 수치는 없이 기준 대비 배수만 적은 경우 절반만 인정한다
      contentPoint = 20;
      contentDetail = `10-HDA ${spec.hdaClaim} 표기 (수치 미표기)`;
    } else {
      contentDetail = "10-HDA 미표기";
    }
  } else {
    const concentration = product.active.contentValue;
    contentPoint = supplementRound1(40 * Math.min(concentration / 100, 1));
    contentDetail = `${category.content.short} ${formatAmount(concentration)}%`;
  }

  // 2) 원료 브랜드·제조 투명성 — 25점 (브랜드 15 + 원산지·제조사 공개 10)
  const brandPoint = (spec.brand ? 15 : 0) + (spec.origin ? 10 : 0);
  const brandDetail = `${spec.brand ? `원료 ${spec.brand}` : "원료 브랜드 미표기"} · ${spec.origin ? `원산지 ${spec.origin}` : "원산지 미표기"}`;

  // 3) 제3자 품질 인증·시험 — 20점
  const certPoint = Math.min(
    20,
    spec.certs.reduce((sum, cert) => sum + (SUPPLEMENT_CERT_POINTS[cert] ?? 0), 0),
  );
  const certDetail = spec.certs.length > 0 ? spec.certs.join(" · ") : "미표기";

  // 4) 부원료·첨가물 클린도 — 15점
  let cleanPoint = 0;
  let cleanDetail = "첨가물 정보 미표기";
  if (spec.additiveFree) {
    cleanPoint = 15;
    cleanDetail = "첨가물·부형제 없음 (단일 성분)";
  } else if ((spec.coIngredients?.length ?? 0) > 0 && (spec.additives?.length ?? 0) === 0) {
    cleanPoint = 10;
    cleanDetail = `기능성 부원료만 — ${(spec.coIngredients ?? []).join(", ")}`;
  } else if ((spec.additives?.length ?? 0) > 0) {
    cleanDetail = `첨가물 있음 — ${(spec.additives ?? []).join(", ")}`;
  }

  return [
    {
      key: "content",
      label: contentLabel,
      point: contentPoint,
      max: 40,
      detail: contentDetail,
      missing: contentPoint <= 0,
    },
    {
      key: "brand",
      label: "원료·제조",
      point: brandPoint,
      max: 25,
      detail: brandDetail,
      missing: brandPoint <= 0,
    },
    {
      key: "cert",
      label: "인증·시험",
      point: certPoint,
      max: 20,
      detail: certDetail,
      missing: certPoint <= 0,
    },
    {
      key: "clean",
      label: "첨가물",
      point: cleanPoint,
      max: 15,
      detail: cleanDetail,
      // 첨가물이 확인돼 0점인 경우는 ‘미표기’가 아니므로 미표기 목록에서 뺀다
      missing: cleanPoint <= 0 && (spec.additives?.length ?? 0) === 0,
    },
  ];
}

/** 영양제 스펙 점수 — 네 항목을 더한 100점 만점 점수와 등급 */
export function supplementScore(product: Product, category: Category): {
  score: number;
  grade: "A" | "B" | "C" | "D";
  missing: string[];
} {
  const points = supplementPoints(product, category);
  const score = supplementRound1(points.reduce((sum, point) => sum + point.point, 0));
  const grade: "A" | "B" | "C" | "D" = score >= 80 ? "A" : score >= 60 ? "B" : score >= 40 ? "C" : "D";
  return { score, grade, missing: points.filter((point) => point.missing).map((point) => point.label) };
}

/** 동점일 때 보는 순수 함량 — 1회분 순수 유효성분 mg, 로열젤리는 10-HDA %, 100% 품목은 배합 % */
export function supplementTiebreakContent(product: Product, category: Category): number {
  if (isProbioticCategory(category.id)) return product.probiotic?.dailyCfu ?? 0;
  if (isDailySupplementCategory(category.id)) return 0;
  const spec = product.supplement;
  const basis = supplementContentBasis(category);
  if (basis === "perUnit") return spec?.pureMg ?? 0;
  if (basis === "hda") return spec?.hdaPct ?? 0;
  return product.active.contentValue;
}

/** 동점일 때 보는 인증 개수 */
export function supplementCertCount(product: Product): number {
  if (product.probiotic) return product.probiotic.certs.length;
  return product.supplement?.certs.length ?? 0;
}

/** 유산균 프로바이오틱스 4항목 점수 — 하루 보장균수·균주(40) + 원료사·원산지(25) + 인증·시험(20) + 부원료(15) */
export function probioticPoints(product: Product, category: Category): SupplementPoint[] {
  void category;
  const spec = product.probiotic;
  if (!spec) {
    return [
      { key: "content", label: "하루 균수·균주", point: 0, max: 40, detail: "미표기", missing: true },
      { key: "brand", label: "원료사·제조", point: 0, max: 25, detail: "미표기", missing: true },
      { key: "cert", label: "인증·시험", point: 0, max: 20, detail: "미표기", missing: true },
      { key: "clean", label: "부원료", point: 0, max: 15, detail: "미표기", missing: true },
    ];
  }
  const contentPoint = supplementRound1(probioticDailyCfuPoint(spec.dailyCfu) + Math.min(10, spec.strainEvidence));
  const contentDetail = `1일 ${formatAmount(spec.dailyCfu)}억 CFU(${spec.cfuBasis}균수) · 균주 근거 ${formatAmount(spec.strainEvidence)}/10`;
  const brandPoint = (spec.rawBrand ? 15 : 0) + (spec.origin ? 10 : 0);
  const brandDetail = `${spec.rawBrand ? `원료사 ${spec.rawBrand}` : "원료사 미표기"} · ${spec.origin ? `원산지 ${spec.origin}` : "원산지 미표기"}`;
  const certPoint = Math.min(
    20,
    spec.certs.reduce((sum, cert) => sum + (PROBIOTIC_CERT_POINTS[cert] ?? 0), 0),
  );
  const certDetail = spec.certs.length > 0 ? spec.certs.join(" · ") : "미표기";
  const cleanPoint = Math.min(15, Math.max(0, spec.cleanTier));
  return [
    {
      key: "content",
      label: "하루 균수·균주",
      point: contentPoint,
      max: 40,
      detail: contentDetail,
      missing: contentPoint <= 0,
    },
    {
      key: "brand",
      label: "원료사·제조",
      point: brandPoint,
      max: 25,
      detail: brandDetail,
      missing: brandPoint <= 0,
    },
    {
      key: "cert",
      label: "인증·시험",
      point: certPoint,
      max: 20,
      detail: certDetail,
      missing: certPoint <= 0,
    },
    {
      key: "clean",
      label: "부원료",
      point: cleanPoint,
      max: 15,
      detail: spec.cleanDetail,
      missing: cleanPoint <= 0 && (spec.additives?.length ?? 0) === 0,
    },
  ];
}

/** 유산균 스펙 점수 — 네 항목을 더한 100점 만점 점수와 등급 */
export function probioticScore(product: Product, category: Category): {
  score: number;
  grade: "A" | "B" | "C" | "D";
  missing: string[];
} {
  const points = probioticPoints(product, category);
  const score = supplementRound1(points.reduce((sum, point) => sum + point.point, 0));
  const grade: "A" | "B" | "C" | "D" = score >= 80 ? "A" : score >= 60 ? "B" : score >= 40 ? "C" : "D";
  return { score, grade, missing: points.filter((point) => point.missing).map((point) => point.label) };
}

/**
 * 3차 4품목(종합비타민·칼슘·CoQ10·비오틴) 4항목 점수.
 * ① 1일 함량·형태 40점 ② 원료 브랜드·원산지 25점 ③ 인증·시험 20점 ④ 부원료·첨가물 클린도 15점.
 * 표기되지 않은 항목은 0점(미표기)이다.
 */
export function dailySupplementPoints(product: Product, category: Category): SupplementPoint[] {
  const spec = product.supplement;
  const daily = product.supplementDaily;
  if (!spec || !daily) {
    return [
      { key: "content", label: "1일 함량·형태", point: 0, max: 40, detail: "미표기", missing: true },
      { key: "brand", label: "원료·제조", point: 0, max: 25, detail: "미표기", missing: true },
      { key: "cert", label: "인증·시험", point: 0, max: 20, detail: "미표기", missing: true },
      { key: "clean", label: "첨가물", point: 0, max: 15, detail: "미표기", missing: true },
    ];
  }
  let contentPoint = 0;
  let contentDetail = "미표기";
  if (category.id === "multivitamin") {
    const count = daily.nutrientCount ?? 0;
    const active = daily.activeVitaminCount ?? 0;
    const chelate = daily.chelateMineralCount ?? 0;
    const nutrientPoint = 20 * Math.min(count / 25, 1);
    const formPoint = active >= 2 && chelate >= 2 ? 20 : active >= 2 || chelate >= 2 ? 15 : active >= 1 || chelate >= 1 ? 10 : 0;
    contentPoint = supplementRound1(nutrientPoint + formPoint);
    contentDetail = `1일 공개 성분 ${count}종 · 활성형 비타민 ${active}종 · 킬레이트 미네랄 ${chelate}종`;
  } else if (category.id === "calcium") {
    const mg = daily.elementalCalciumMg ?? 0;
    const form = daily.calciumForm ?? "unstated";
    contentPoint = supplementRound1((mg > 0 ? 30 * Math.min(mg / 1000, 1) : 0) + CALCIUM_FORM_TIER[form]);
    contentDetail = `1일 원소 칼슘 ${mg > 0 ? `${formatAmount(mg)}mg` : "미표기"} · ${CALCIUM_FORM_LABEL[form]}`;
  } else if (category.id === "coq10") {
    const mg = daily.coq10Mg ?? 0;
    const form = daily.coq10Form ?? "unstated";
    contentPoint = supplementRound1((mg > 0 ? 30 * Math.min(mg / 300, 1) : 0) + COQ10_FORM_TIER[form]);
    contentDetail = `1일 CoQ10 ${mg > 0 ? `${formatAmount(mg)}mg` : "미표기"} · ${COQ10_FORM_LABEL[form]}`;
  } else {
    const mcg = daily.biotinMcg ?? 0;
    const form = daily.biotinForm ?? "unstated";
    contentPoint = supplementRound1((mcg > 0 ? 30 * Math.min(mcg / 10000, 1) : 0) + BIOTIN_FORM_TIER[form]);
    contentDetail = `1일 비오틴 ${mcg > 0 ? `${formatAmount(mcg)}mcg` : "미표기"} · ${BIOTIN_FORM_LABEL[form]}`;
  }
  const brandPoint = (spec.brand ? 15 : 0) + (spec.origin ? 10 : 0);
  const brandDetail = `${spec.brand ? `원료 ${spec.brand}` : "원료 브랜드 미표기"} · ${spec.origin ? `원산지 ${spec.origin}` : "원산지 미표기"}`;
  const certPoint = Math.min(
    20,
    spec.certs.reduce((sum, cert) => sum + (SUPPLEMENT_CERT_POINTS[cert] ?? 0), 0),
  );
  const certDetail = spec.certs.length > 0 ? spec.certs.join(" · ") : "미표기";
  let cleanPoint = 0;
  let cleanDetail = "첨가물 정보 미표기";
  if (spec.additiveFree) {
    cleanPoint = 15;
    cleanDetail = "첨가물·부형제 없음 (단일 성분)";
  } else if ((spec.coIngredients?.length ?? 0) > 0 && (spec.additives?.length ?? 0) === 0) {
    cleanPoint = 10;
    cleanDetail = `기능성 부원료만 — ${(spec.coIngredients ?? []).join(", ")}`;
  } else if ((spec.additives?.length ?? 0) > 0) {
    cleanDetail = `첨가물 있음 — ${(spec.additives ?? []).join(", ")}`;
  }
  return [
    {
      key: "content",
      label: "1일 함량·형태",
      point: contentPoint,
      max: 40,
      detail: contentDetail,
      missing: contentPoint <= 0,
    },
    {
      key: "brand",
      label: "원료·제조",
      point: brandPoint,
      max: 25,
      detail: brandDetail,
      missing: brandPoint <= 0,
    },
    {
      key: "cert",
      label: "인증·시험",
      point: certPoint,
      max: 20,
      detail: certDetail,
      missing: certPoint <= 0,
    },
    {
      key: "clean",
      label: "첨가물",
      point: cleanPoint,
      max: 15,
      detail: cleanDetail,
      missing: cleanPoint <= 0 && (spec.additives?.length ?? 0) === 0,
    },
  ];
}

/** 카드 요약에 한 줄로 보여 줄 핵심 스펙 */
export function supplementKeySpecs(product: Product, category: Category): string[] {
  if (isProbioticCategory(category.id)) {
    const p = product.probiotic;
    if (!p) return [];
    const specs: string[] = [];
    specs.push(`${p.serving} 보장 ${formatAmount(p.cfuPerDose)}억 CFU`);
    specs.push(`1일 ${formatAmount(p.dailyCfu)}억 CFU`);
    specs.push(`균주 ${p.strains.length}종`);
    specs.push(p.storage);
    if (p.certs.length > 0) specs.push(p.certs.join("·"));
    if ((p.prebiotic?.length ?? 0) > 0) specs.push(`프리바이오틱스 ${(p.prebiotic ?? []).join("·")}`);
    if ((p.additives?.length ?? 0) > 0) specs.push(`첨가물 ${(p.additives ?? []).length}종`);
    return specs;
  }
  if (isDailySupplementCategory(category.id)) return dailySupplementKeySpecs(product, category);
  const spec = product.supplement;
  if (!spec) return [];
  const basis = supplementContentBasis(category);
  const specs: string[] = [];
  if (basis === "perUnit") {
    if (isScoreValueCategory(category.id)) {
      specs.push(spec.pureMg ? `${spec.serving} · ${formatAmount(spec.pureMg)}mg` : `${spec.serving} 함량 미표기`);
    } else {
      specs.push(spec.pureMg ? `${spec.serving} ${formatAmount(spec.pureMg)}mg` : `${spec.serving} 함량 미표기`);
    }
    if (SUPPLEMENT_FORM_IDS.includes(category.id)) {
      if (spec.formLabel) specs.push(spec.formLabel);
    } else if (spec.purityPct) {
      specs.push(`순도 ${formatAmount(spec.purityPct)}%`);
    }
  } else if (basis === "hda") {
    specs.push(
      spec.hdaPct
        ? `10-HDA ${formatHdaPct(spec.hdaPct)}%`
        : spec.hdaClaim
          ? `10-HDA ${spec.hdaClaim}`
          : "10-HDA 미표기",
    );
  } else {
    specs.push(`${category.content.short} ${formatAmount(product.active.contentValue)}%`);
  }
  if (spec.brand) specs.push(spec.brand);
  if (spec.origin) specs.push(`원산지 ${spec.origin}`);
  if (spec.certs.length > 0) specs.push(spec.certs.join("·"));
  if (spec.additiveFree) specs.push("첨가물·부형제 없음");
  else if ((spec.additives?.length ?? 0) > 0) specs.push(`첨가물 ${(spec.additives ?? []).length}종`);
  else if ((spec.coIngredients?.length ?? 0) > 0) specs.push(`부원료 ${(spec.coIngredients ?? []).length}종`);
  return specs;
}

/** 3차 4품목(종합비타민·칼슘·CoQ10·비오틴) 카드에 보여 줄 핵심 스펙 */
function dailySupplementKeySpecs(product: Product, category: Category): string[] {
  const spec = product.supplement;
  const daily = product.supplementDaily;
  if (!spec || !daily) return [];
  const specs: string[] = [daily.dailyServing];
  if (category.id === "multivitamin") {
    const count = daily.nutrientCount ?? 0;
    const active = daily.activeVitaminCount ?? 0;
    const chelate = daily.chelateMineralCount ?? 0;
    specs.push(count > 0 ? `1일 성분 ${count}종` : "성분 수 미표기");
    if (active > 0 && chelate > 0) specs.push(`활성형 ${active}종·킬레이트 ${chelate}종`);
    else if (active > 0) specs.push(`활성형 비타민 ${active}종`);
    else if (chelate > 0) specs.push(`킬레이트 미네랄 ${chelate}종`);
  } else if (category.id === "calcium") {
    specs.push(daily.elementalCalciumMg ? `1일 원소 칼슘 ${formatAmount(daily.elementalCalciumMg)}mg` : "원소 칼슘 미표기");
    specs.push(CALCIUM_FORM_LABEL[daily.calciumForm ?? "unstated"]);
  } else if (category.id === "coq10") {
    specs.push(daily.coq10Mg ? `1일 CoQ10 ${formatAmount(daily.coq10Mg)}mg` : "CoQ10 미표기");
    specs.push(COQ10_FORM_LABEL[daily.coq10Form ?? "unstated"]);
  } else {
    specs.push(daily.biotinMcg ? `1일 비오틴 ${formatAmount(daily.biotinMcg)}mcg` : "비오틴 미표기");
    specs.push(BIOTIN_FORM_LABEL[daily.biotinForm ?? "unstated"]);
  }
  if ((daily.coActives?.length ?? 0) > 0) {
    for (const item of daily.coActives ?? []) specs.push(item);
  }
  if (spec.brand) specs.push(spec.brand);
  if (spec.origin) specs.push(`원산지 ${spec.origin}`);
  if (spec.certs.length > 0) specs.push(spec.certs.join("·"));
  if (spec.additiveFree) specs.push("첨가물·부형제 없음");
  else if ((spec.additives?.length ?? 0) > 0) specs.push(`첨가물 ${(spec.additives ?? []).length}종`);
  else if ((spec.coIngredients?.length ?? 0) > 0) specs.push(`부원료 ${(spec.coIngredients ?? []).length}종`);
  return specs;
}

/** 상세 카드의 스펙 표 — 확인된 값만 넣고 나머지는 null(미표기)로 둔다 */
export function supplementSpecItems(product: Product, category: Category): OliveOilSpecItem[] {
  if (isDailySupplementCategory(category.id)) return dailySupplementSpecItems(product, category);
  if (isProbioticCategory(category.id)) {
    const p = product.probiotic;
    if (!p) {
      return [
        { label: "1회 기준", value: null },
        { label: "보장균수", value: null },
        { label: "균주", value: null },
        { label: "원료사·제조", value: null },
        { label: "보관", value: null },
        { label: "인증·시험", value: null },
        { label: "부원료", value: null },
      ];
    }
    const extras = [...(p.prebiotic ?? []), ...(p.additives ?? [])];
    return [
      { label: "1회 기준", value: p.serving },
      {
        label: "보장균수",
        value: `${formatAmount(p.cfuPerDose)}억 CFU/회 · 1일 ${formatAmount(p.dailyCfu)}억 CFU (${p.cfuBasis}균수)`,
      },
      { label: "균주", value: p.strains.length > 0 ? p.strains.join(" · ") : null },
      { label: "원료사·제조", value: p.rawBrand ?? null },
      { label: "원산지", value: p.origin ?? null },
      { label: "인증·시험", value: p.certs.length > 0 ? p.certs.join(" · ") : null },
      { label: "보관", value: p.storage },
      { label: "부원료", value: extras.length > 0 ? extras.join(" · ") : p.cleanDetail },
    ];
  }
  const spec = product.supplement;
  if (!spec) {
    return [
      { label: "1회 기준", value: null },
      { label: "함량·순도", value: null },
      { label: "원료 브랜드", value: null },
      { label: "원산지·제조", value: null },
      { label: "인증·시험", value: null },
      { label: "첨가물·부원료", value: null },
    ];
  }
  const basis = supplementContentBasis(category);
  const formBasis = SUPPLEMENT_FORM_IDS.includes(category.id);
  const dose =
    basis === "perUnit"
      ? [
          spec.pureMg ? `${formatAmount(spec.pureMg)}mg (${spec.serving})` : null,
          formBasis
            ? (spec.formLabel ?? null)
            : spec.purityPct
              ? `순도 ${formatAmount(spec.purityPct)}%`
              : null,
        ]
          .filter(Boolean)
          .join(" · ") || null
      : basis === "hda"
        ? spec.hdaPct
          ? `10-HDA ${formatHdaPct(spec.hdaPct)}%`
          : spec.hdaClaim
            ? `10-HDA ${spec.hdaClaim} 표기 (수치 미표기)`
            : null
        : `${category.content.short} ${formatAmount(product.active.contentValue)}%`;
  const additives = spec.additiveFree
    ? "첨가물·부형제 없음 (단일 성분)"
    : (spec.additives?.length ?? 0) > 0
      ? (spec.additives ?? []).join(" · ")
      : (spec.coIngredients?.length ?? 0) > 0
        ? `기능성 부원료: ${(spec.coIngredients ?? []).join(" · ")}`
        : null;
  return [
    { label: "1회 기준", value: spec.serving },
    { label: formBasis ? "함량·형태" : "함량·순도", value: dose },
    { label: "원료 브랜드", value: spec.brand ?? null },
    { label: "원산지·제조", value: spec.origin ?? null },
    { label: "인증·시험", value: spec.certs.length > 0 ? spec.certs.join(" · ") : null },
    { label: "첨가물·부원료", value: additives },
  ];
}

/** 3차 4품목(종합비타민·칼슘·CoQ10·비오틴) 상세 카드의 스펙 표 */
function dailySupplementSpecItems(product: Product, category: Category): OliveOilSpecItem[] {
  const spec = product.supplement;
  const daily = product.supplementDaily;
  if (!spec || !daily) {
    return [
      { label: "1일 기준", value: null },
      { label: "1일 핵심 성분", value: null },
      { label: "형태·구성", value: null },
      { label: "함께 든 성분", value: null },
      { label: "원료 브랜드", value: null },
      { label: "원산지·제조", value: null },
      { label: "인증·시험", value: null },
      { label: "첨가물·부원료", value: null },
    ];
  }
  let dose: string | null = null;
  let formText: string | null = null;
  if (category.id === "multivitamin") {
    dose = daily.nutrientCount ? `1일 공개 성분 ${daily.nutrientCount}종` : null;
    const parts: string[] = [];
    if (daily.activeVitaminCount) parts.push(`활성형 비타민 ${daily.activeVitaminCount}종`);
    if (daily.chelateMineralCount) parts.push(`킬레이트 미네랄 ${daily.chelateMineralCount}종`);
    formText = parts.length > 0 ? parts.join(" · ") : null;
  } else if (category.id === "calcium") {
    dose = daily.elementalCalciumMg ? `1일 원소 칼슘 ${formatAmount(daily.elementalCalciumMg)}mg` : null;
    formText = daily.calciumForm && daily.calciumForm !== "unstated" ? CALCIUM_FORM_LABEL[daily.calciumForm] : null;
  } else if (category.id === "coq10") {
    dose = daily.coq10Mg ? `1일 CoQ10 ${formatAmount(daily.coq10Mg)}mg` : null;
    formText = daily.coq10Form && daily.coq10Form !== "unstated" ? COQ10_FORM_LABEL[daily.coq10Form] : null;
  } else {
    dose = daily.biotinMcg ? `1일 비오틴 ${formatAmount(daily.biotinMcg)}mcg` : null;
    formText = daily.biotinForm && daily.biotinForm !== "unstated" ? BIOTIN_FORM_LABEL[daily.biotinForm] : null;
  }
  const additives = spec.additiveFree
    ? "첨가물·부형제 없음 (단일 성분)"
    : (spec.additives?.length ?? 0) > 0
      ? (spec.additives ?? []).join(" · ")
      : (spec.coIngredients?.length ?? 0) > 0
        ? `기능성 부원료: ${(spec.coIngredients ?? []).join(" · ")}`
        : null;
  return [
    { label: "1일 기준", value: daily.dailyServing },
    { label: "1일 핵심 성분", value: dose },
    { label: "형태·구성", value: formText },
    { label: "함께 든 성분", value: (daily.coActives?.length ?? 0) > 0 ? (daily.coActives ?? []).join(" · ") : null },
    { label: "원료 브랜드", value: spec.brand ?? null },
    { label: "원산지·제조", value: spec.origin ?? null },
    { label: "인증·시험", value: spec.certs.length > 0 ? spec.certs.join(" · ") : null },
    { label: "첨가물·부원료", value: additives },
  ];
}

/** 고스펙 탭 버튼 툴팁에 쓰는 한 줄 설명 */
export const SUPPLEMENT_SCORE_NOTE =
  "1회분 유효성분 함량·순도 40 + 원료 브랜드·제조 투명성 25 + 제3자 품질 인증·시험 20 + 부원료·첨가물 클린도 15 = 100점 만점 영양제 스펙 점수 순 (동점이면 순수 함량 높은 순 → 인증 개수 많은 순 → 가격)";

/**
 * 다나와 키보드 카테고리 판매처 바로가기(다나와 브리지) — 카테고리 코드 861·881·1005를 쓴다.
 */
function danawaKeyboardShop(pcode: string, cmpnyc: string, linkPcode: string): string {
  return `https://prod.danawa.com/bridge/loadingBridge.html?cate1=861&cate2=881&cate3=1005&cate4=0&pcode=${pcode}&cmpnyc=${cmpnyc}&safe_trade=4&fee_type=T&link_pcode=${linkPcode}&package=0&setpc=0`;
}

/**
 * 다나와 판매처 바로가기(다나와 브리지) — 판매처별 가격 행에서 그 판매처 상품으로 보낸다.
 * pcode는 다나와 상품 번호, cmpnyc는 판매처 코드, linkPcode는 판매처 상품 번호다.
 */
function danawaShop(pcode: string, cmpnyc: string, linkPcode: string): string {
  return `https://prod.danawa.com/bridge/loadingBridge.html?cate1=118&cate2=11420&cate3=37137&cate4=0&pcode=${pcode}&cmpnyc=${cmpnyc}&safe_trade=4&fee_type=T&link_pcode=${linkPcode}&package=0&setpc=0`;
}

/** 품목 서술 */
export const categories: Category[] = [
  {
    id: "aloe",
    index: "01",
    kicker: "젤 · 수딩",
    title: "무정제수 알로에 수딩젤",
    shortTitle: "알로에젤",
    unit: "volume",
    selling: { basis: 100, measure: "ml", label: "100ml당" },
    activeBasis: { basis: 100, measure: "ml", label: "100ml당" },
    content: {
      label: "알로에 배합 함량",
      short: "알로에",
      note: "제품이 표기한 알로에 함량입니다. ‘순도 100%’처럼 원료를 환산해 표기한 제품은 실제 배합 비율을 카드에 함께 적었습니다.",
    },
    intro:
      "알로에 99%에 속고 계셨나요? 전성분을 보면 정제수가 1번인 제품도 있고, 알로에베라잎즙이 99%인 제품도 있습니다. 진짜 알로에가 많이 든 것 중 비교해야 유의미합니다.",
    banner: {
      title: "‘순도 100%’는 원료 환산 표기입니다",
      body: "200배 농축 분말을 원료 기준으로 환산하면 100%지만, 실제 배합은 분말 0.5% + 정제수 99.5%인 경우가 많습니다. 같은 100%라도 병에 든 알로에의 양은 크게 다릅니다.",
      tone: "warn",
    },
    filters: [
      { id: "water-free", label: "정제수 0%만 보기" },
      { id: "clean", label: "무향료·무에탄올만" },
      { id: "all", label: "전체 비교" },
    ],
    defaultFilter: "all",
    filterNotes: {
      "water-free": "정제수 0% 제품만 판매 단가(100ml당)가 낮은 순서로 정렬했습니다.",
      clean: "무향료·무에탄올을 모두 만족하는 제품만 남겼습니다.",
      all: "정제수 기반 제품까지 모두 올렸습니다. 판매 단가는 묶음 구성이 낮추지만, 전성분을 먼저 보면 ‘정제수 0%’ 목록의 1위가 답입니다.",
    },
    valueNote:
      "표기 숫자가 아니라 실제 배합 함량으로 나눴습니다. 전성분 1번이 정제수인 제품은 배합 비율을, 알로에베라잎수(잎을 물로 우려낸 원료)가 1번인 제품은 그 점을 카드에 함께 적었습니다.",
    contentSortNote:
      "전성분에 정제수가 없는(정제수 0%) 제품을 먼저 올리고, 그 안에서 알로에 배합 함량이 높은 순, 같으면 무향료·무에탄올이 많은 순입니다. 정제수가 6~7번째에 소량 들어간 제품과, 이름만 99%이고 전성분 1번이 정제수인 제품은 96%라도 정제수 0% 제품 아래에 둡니다. 가격은 맨 마지막에만 봅니다.",
    expandLabel: "정제수 포함·저가 라인",
  },
  {
    id: "vitamin-c",
    index: "02",
    kicker: "분말 · 스틱",
    title: "100% 순수 비타민C 분말",
    shortTitle: "비타민C",
    unit: "weight",
    selling: { basis: 10, measure: "g", label: "10g당" },
    activeBasis: { basis: 10, measure: "g", label: "10g당" },
    content: {
      label: "아스코르빈산 함량",
      short: "아스코르빈산",
      note: "비교한 제품이 모두 100% 아스코르빈산이라 함량으로는 갈리지 않습니다. 그래서 고함량 순위는 같은 함량 안에서 단가로, 진짜가성비 순위는 원료 10g당 가격으로 가릅니다.",
    },
    intro:
      "원료는 같아도 포장과 브랜드에 따라 단가가 네 배 넘게 벌어집니다. 첨가물 없는 식용 100% 아스코르빈산만 같은 저울에 올렸습니다. 영양제는 첨가물·부형제 여부까지 확인하고, 원료 순도와 실제 함량을 꼼꼼히 비교·추천합니다.",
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
    filterNotes: {
      powder: "분말 타입만 남기고 판매 단가(10g당)가 낮은 순서로 정렬했습니다.",
      all: "스틱 개별포장까지 포함해 판매 단가(10g당)가 낮은 순서로 정렬했습니다.",
    },
    valueNote: "함량이 모두 100%라 판매 단가와 같은 값입니다.",
    contentSortNote:
      "아스코르빈산 100% 제품끼리라 함량·순도 40점은 모두 같습니다. 원료 브랜드·원산지 공개(DSM·영국산) 25점 + 제3자 품질 인증·시험 20점 + 부원료·첨가물 클린도 15점을 더한 100점 만점 ‘영양제 스펙 점수’가 높은 순입니다. 동점이면 순수 함량(mg) → 인증 개수 → 판매 단가 순으로 봅니다. 표기되지 않은 항목은 0점(미표기)입니다.",
    rankLabels: { content: "고스펙" },
    expandLabel: "스틱 포장까지",
    benefits: BENEFITS_VITAMIN_C,
  },
  {
    id: "nmn-pill",
    index: "03",
    kicker: "알약 · 캡슐",
    title: "NMN 캡슐·정",
    shortTitle: "NMN 알약",
    unit: "weight",
    // 병마다 총 NMN이 7.5g~30g까지 달라도 총 NMN g으로 환산해 NMN 10g당 하나의 단위로 비교한다
    selling: { basis: 10, measure: "g", label: "NMN 10g당" },
    activeBasis: { basis: 10, measure: "g", label: "10g당" },
    content: {
      label: "1일 NMN 함량",
      short: "NMN",
      note: "앞면 큰 숫자는 NMN이 아닌 경우가 많습니다. 2캡슐 합계이거나, NMN+부원료 합계이거나, 정제 총중량입니다. 그래서 1일 NMN mg과 총 NMN g으로 다시 계산했습니다.",
    },
    intro:
      "캡슐·정만 따로 모았습니다. 앞면 숫자와 실제 NMN이 달라도 1일 NMN mg과 10g당 단가로 다시 계산하면 순서가 바뀝니다. 같은 원료라면 가루가 캡슐보다 2배 안팎 싸기 때문에, 알약은 알약끼리 비교해야 의미가 있습니다.",
    banner: {
      title: "앞면 숫자가 아니라 1일 NMN mg입니다",
      body: "‘500mg’이 2캡슐 합계이거나, ‘1,000mg’이 정제 총중량인 경우가 많습니다. 병 가격이 싸 보여도 10g당 단가로 보면 순서가 달라집니다. 국내에서는 대부분 일반식품으로 판매됩니다.",
      tone: "warn",
    },
    filters: [{ id: "all", label: "전체 비교" }],
    defaultFilter: "all",
    filterNotes: {
      all: "캡슐·정만 모아 10g당 단가가 낮은 순서로 정렬했습니다. 1일 NMN 함량은 각 행에 따로 적었습니다.",
    },
    valueNote: "총 NMN g으로 나눈 10g당 단가입니다. 같은 원료의 가루와는 10g당 값으로 비교하세요.",
    contentSortNote:
      "1캡슐 기준 순수 NMN mg(최대 30점) + 순도 %(10점) + 원료 브랜드·원산지(25점) + 제3자 품질 인증·시험(20점) + 부원료·첨가물 클린도(15점) = 100점 만점 ‘영양제 스펙 점수’가 높은 순입니다. 동점이면 순수 함량(mg) 높은 순 → 인증 개수 많은 순 → 판매 단가 순이며, 표기되지 않은 항목은 0점입니다.",
    rankLabels: { content: "고스펙" },
    expandLabel: "전체",
    benefits: BENEFITS_NMN,
  },
  {
    id: "nmn-powder",
    index: "04",
    kicker: "가루 · 파우더",
    title: "NMN 가루·파우더",
    shortTitle: "NMN 가루",
    unit: "weight",
    selling: { basis: 10, measure: "g", label: "NMN 10g당" },
    activeBasis: { basis: 10, measure: "g", label: "10g당" },
    content: {
      label: "1일 NMN 함량",
      short: "NMN",
      note: "가루는 스쿱 1회가 0.3g인지 1g인지에 따라 병당 회분이 3배 넘게 달라집니다. 1스쿱의 NMN mg과 총 NMN g을 기준으로 다시 계산했습니다.",
    },
    intro:
      "가루만 따로 모았습니다. 같은 원료라도 캡슐에 담는 비용이 없어 10g당 단가가 2배 안팎 낮습니다. 다만 스쿱 1회가 몇 g인지 제품마다 달라, 10g당 단가와 1일 NMN mg을 함께 봐야 합니다.",
    banner: {
      title: "스쿱 1회가 1g인지 0.3g인지 확인하세요",
      body: "같은 90g이라도 1스쿱 0.3g이면 300회분, 1g이면 90회분입니다. 1g씩 먹는 것으로 오해하면 회분을 3배로 잘못 계산합니다. 국내에서는 대부분 일반식품으로 판매됩니다.",
      tone: "warn",
    },
    filters: [{ id: "all", label: "전체 비교" }],
    defaultFilter: "all",
    filterNotes: {
      all: "가루·파우더만 모아 10g당 단가가 낮은 순서로 정렬했습니다. 1일 NMN 함량은 각 행에 따로 적었습니다.",
    },
    valueNote: "총 NMN g으로 나눈 10g당 단가입니다. 같은 원료의 캡슐보다 2배 안팎 쌉니다.",
    contentSortNote:
      "1회분(스쿱) 기준 순수 NMN mg(최대 30점) + 순도 %(10점) + 원료 브랜드·원산지(25점) + 제3자 품질 인증·시험(20점) + 부원료·첨가물 클린도(15점) = 100점 만점 ‘영양제 스펙 점수’가 높은 순입니다. 동점이면 순수 함량(mg) 높은 순 → 인증 개수 많은 순 → 판매 단가 순이며, 표기되지 않은 항목은 0점입니다.",
    rankLabels: { content: "고스펙" },
    expandLabel: "전체",
    benefits: BENEFITS_NMN,
  },
  {
    id: "creatine-pill",
    index: "05",
    kicker: "알약 · 캡슐",
    title: "크레아틴 알약·캡슐",
    shortTitle: "크레아틴 알약",
    unit: "weight",
    selling: { basis: 10, measure: "g", label: "10g당" },
    activeBasis: { basis: 10, measure: "g", label: "10g당", short: "순수 크레아틴" },
    content: {
      label: "모노하이드레이트 배합 함량",
      short: "모노하이드레이트",
      note: "모든 제품의 모노하이드레이트는 무게의 87.9%가 크레아틴이고 나머지는 결정수입니다. 100% 모노 제품끼리는 함량으로 갈리지 않아, 부형제가 섞인 정제의 실제 모노 비율을 함께 적었습니다.",
    },
    intro:
      "알약·캡슐만 따로 모았습니다. 라벨의 ‘크레아틴 100%’는 크레아틴 분자가 100%라는 뜻이 아니라 모노하이드레이트가 유일한 원료라는 뜻입니다. 부형제를 뺀 순수 크레아틴(모노 무게의 87.9%)으로 다시 계산하면 정제 순서가 달라집니다.",
    banner: {
      title: "정제 1,200mg이 크레아틴 1,200mg은 아닙니다",
      body: "정제·캡슐은 총 중량과 주원료량이 다릅니다. ‘100% 순수’ 표기여도 정제 중 모노하이드레이트 비율을 확인해야 하고, 부형제가 많을수록 순수 크레아틴은 줄어듭니다.",
      tone: "warn",
    },
    filters: [{ id: "all", label: "전체 비교" }],
    defaultFilter: "all",
    filterNotes: {
      all: "알약·캡슐만 모아 판매 단가(10g당)가 낮은 순서로 정렬했습니다.",
    },
    valueNote:
      "부형제를 뺀 순수 크레아틴(모노 무게 × 87.9%) 기준입니다. 삼대오백 정제처럼 표기가 ‘100% 순수’여도 정제 중 모노가 62.5%인 제품은 순위가 내려갑니다. 가루와 비교하려면 10g당 값으로 보세요.",
    contentSortNote:
      "1정·1캡슐 기준 순수 크레아틴 mg(모노하이드레이트 × 87.9%, 최대 30점) + 모노 배합 함량 %(10점) + 원료 브랜드·원산지(25점) + 제3자 품질 인증·시험(20점) + 부형제·첨가물 클린도(15점) = 100점 만점 ‘영양제 스펙 점수’ 순입니다. 동점이면 순수 함량(mg) → 인증 개수 → 판매 단가 순이며, 표기되지 않은 항목은 0점입니다.",
    rankLabels: { content: "고스펙" },
    expandLabel: "전체",
    benefits: BENEFITS_CREATINE,
  },
  {
    id: "creatine-powder",
    index: "06",
    kicker: "가루 · 파우더",
    title: "크레아틴 가루·파우더",
    shortTitle: "크레아틴 가루",
    unit: "weight",
    selling: { basis: 10, measure: "g", label: "10g당" },
    activeBasis: { basis: 10, measure: "g", label: "10g당", short: "순수 크레아틴" },
    content: {
      label: "모노하이드레이트 배합 함량",
      short: "모노하이드레이트",
      note: "가루는 모노하이드레이트 100%가 대부분이라 함량으로 갈리지 않습니다. 원료 인증(크레아퓨어)과 10g당 단가로 가릅니다.",
    },
    intro:
      "가루만 따로 모았습니다. 모노하이드레이트 100% 제품끼리는 함량이 같아, 원료 인증(크레아퓨어)과 10g당 가격으로 갈립니다. ‘99.9% 고순도’는 원료 불순물 기준이고 크레아퓨어 인증과는 다릅니다.",
    banner: {
      title: "‘99.9% 고순도’와 크레아퓨어는 다른 말입니다",
      body: "99.9%는 원료 불순물 기준이고, 독일 AlzChem 크레아퓨어는 원료 인증입니다. 가루는 10g당 단가와 스쿱 크기를 함께 보세요.",
      tone: "warn",
    },
    filters: [
      { id: "creapure", label: "크레아퓨어만" },
      { id: "all", label: "전체 비교" },
    ],
    defaultFilter: "all",
    filterNotes: {
      all: "가루·파우더만 모아 판매 단가(10g당)가 낮은 순서로 정렬했습니다.",
      creapure: "독일 AlzChem 크레아퓨어 원료 제품만 남겼습니다. 크레아퓨어 중에서는 헬시오리진스 600g이 가장 쌉니다.",
    },
    valueNote:
      "순수 크레아틴(모노 무게 × 87.9%) 기준 10g당 단가입니다. 하루 3g이면 잠백이 가루 60원 안팎, 알약은 274원부터입니다.",
    contentSortNote:
      "모노하이드레이트 100% 제품끼리라 함량·순도 40점은 같습니다. 원료 브랜드·원산지(크레아퓨어®·독일 AlzChem) 25점 + 제3자 품질 인증·시험 20점 + 부형제·첨가물 클린도 15점을 더한 100점 만점 ‘영양제 스펙 점수’ 순입니다. 동점이면 순수 함량(mg) → 인증 개수 → 판매 단가 순이며, 표기되지 않은 항목은 0점입니다.",
    rankLabels: { content: "고스펙" },
    expandLabel: "전체",
    benefits: BENEFITS_CREATINE,
  },
  {
    id: "collagen-powder",
    index: "07",
    kicker: "가루 · 스틱",
    title: "저분자 콜라겐 가루·스틱",
    shortTitle: "콜라겐 가루",
    unit: "weight",
    selling: { basis: 10, measure: "g", label: "10g당" },
    activeBasis: { basis: 10, measure: "g", label: "10g당", short: "순수 콜라겐" },
    content: {
      label: "1일 콜라겐",
      short: "콜라겐",
      note: "포장 앞면의 ‘3g’, ‘29,700mg’이 콜라겐 양이 아닌 경우가 많습니다. 한 포 총중량, 한 병 전체 합계를 구분해 1일 콜라겐 mg과 총 콜라겐 g으로 다시 계산했습니다.",
    },
    intro:
      "가루·스틱만 따로 모았습니다. 3g 스틱의 3g은 콜라겐이 아니라 포 전체 무게이고, ‘29,700mg’은 한 병 전체 합계인 경우도 있습니다. 부형제·향·색소를 걷어낸 실제 콜라겐 양으로 다시 계산했습니다.",
    banner: {
      title: "3g 스틱이라고 다 3g의 콜라겐이 아닙니다",
      body: "한 포 총중량과 콜라겐 표시량을 나눠 보세요. ‘29,700mg’이 한 병 전체인 경우도 있습니다. 스틱은 1포 콜라겐이 1g 안팎이 많아, 하루 2~3포가 필요할 수 있습니다.",
      tone: "warn",
    },
    filters: [{ id: "all", label: "전체 비교" }],
    defaultFilter: "all",
    filterNotes: {
      all: "가루·스틱만 모아 판매 단가(10g당)가 낮은 순서로 정렬했습니다. 1일 콜라겐과 순수 콜라겐 10g당 단가는 각 행에 따로 적었습니다.",
    },
    valueNote:
      "부형제를 뺀 순수 콜라겐 양으로 나눈 10g당 단가입니다. 고함량 순위는 배합 %가 아니라 1일 콜라겐 mg으로 매겼습니다. 배합 %로 줄을 세우면 부형제가 없는 100% 파우더가 무조건 1위가 되기 때문입니다.",
    contentSortNote:
      "1포·1스쿱 기준 순수 콜라겐 mg(최대 30점) + 포 중 콜라겐 배합 %(10점) + 원료 브랜드·원산지(25점) + 제3자 품질 인증·시험(20점) + 첨가물·감미료 클린도(15점) = 100점 만점 ‘영양제 스펙 점수’ 순입니다. 동점이면 순수 함량(mg) → 인증 개수 → 판매 단가 순이며, 표기되지 않은 항목은 0점입니다.",
    rankLabels: { content: "고스펙" },
    expandLabel: "전체",
    benefits: BENEFITS_COLLAGEN,
  },
  {
    id: "collagen-pill",
    index: "08",
    kicker: "알약 · 캡슐",
    title: "저분자 콜라겐 알약·캡슐",
    shortTitle: "콜라겐 알약",
    unit: "weight",
    selling: { basis: 10, measure: "g", label: "10g당" },
    activeBasis: { basis: 10, measure: "g", label: "10g당", short: "순수 콜라겐" },
    content: {
      label: "1일 콜라겐",
      short: "콜라겐",
      note: "‘2,000mg’이 캡슐 4정 합계이거나, 전면 숫자가 지표성분인 경우가 있습니다. 1일 콜라겐 mg과 총 콜라겐 g으로 다시 계산했습니다.",
    },
    intro:
      "알약·캡슐만 따로 모았습니다. 2,000mg이 캡슐 4정 합계이거나, 제품명 숫자가 지표성분인 경우가 있습니다. 부형제를 뺀 실제 콜라겐 양과 1일 콜라겐 mg으로 다시 계산했습니다.",
    banner: {
      title: "제품명 숫자가 콜라겐 총량이 아닐 수 있습니다",
      body: "2,000mg이 캡슐 4정 합계이거나, 74.25mg이 지표성분(Gly-Pro)인 경우가 있습니다. 1정의 콜라겐 양과 1일 몇 정인지를 확인하세요.",
      tone: "warn",
    },
    filters: [{ id: "all", label: "전체 비교" }],
    defaultFilter: "all",
    filterNotes: {
      all: "알약·캡슐만 모아 판매 단가(10g당)가 낮은 순서로 정렬했습니다. 1일 콜라겐과 순수 콜라겐 10g당 단가는 각 행에 따로 적었습니다.",
    },
    valueNote:
      "부형제를 뺀 순수 콜라겐 양으로 나눈 10g당 단가입니다. 고함량 순위는 1일 콜라겐 mg으로 매겼습니다. 가루와 비교하려면 1일 콜라겐 mg과 10g당 값을 함께 보세요.",
    contentSortNote:
      "1정·1캡슐 기준 순수 콜라겐 mg(최대 30점) + 정제 중 콜라겐 배합 %(10점) + 원료 브랜드·원산지(25점) + 제3자 품질 인증·시험(20점) + 부형제·첨가물 클린도(15점) = 100점 만점 ‘영양제 스펙 점수’ 순입니다. 동점이면 순수 함량(mg) → 인증 개수 → 판매 단가 순이며, 표기되지 않은 항목은 0점입니다.",
    rankLabels: { content: "고스펙" },
    expandLabel: "전체",
    benefits: BENEFITS_COLLAGEN,
  },
  {
    id: "blemish-cover",
    index: "09",
    kicker: "컨실러 · 12g",
    title: "한스킨 블레미쉬 커버 컨실러 12g",
    shortTitle: "블레미쉬 커버",
    unit: "weight",
    selling: { basis: 10, measure: "g", label: "10g당" },
    activeBasis: { basis: 10, measure: "g", label: "10g당", short: "구성 용량" },
    activeLabel: "총 용량 기준 단가 (10g당)",
    content: {
      label: "구성 총 용량",
      short: "총 용량",
      note: "제품이 하나뿐이라 성분·함량 차이가 없습니다. 그래서 고함량 순위는 한 번에 사는 구성의 총 용량(g)이 큰 순으로 매겼습니다.",
    },
    intro:
      "같은 12g 튜브인데 어디서 몇 개를 사느냐에 따라 10g당 값이 두 배 가까이 벌어집니다. 1+1·2개·3개 구성과 배송비를 모두 더한 총 결제금액으로 다시 계산했습니다. 색상(브라이트·라이트·내추럴)은 값이 같아 구분하지 않았습니다.",
    banner: {
      title: "‘1+1’이 항상 싼 건 아닙니다",
      body: "한스킨 공식 1+1(2개 17,800원)이 10g당 7,417원으로 가장 낮습니다. 낱개는 같은 튜브를 10,800~14,800원(배송비 포함)에 팔아 10g당 9,000원을 넘고, 다른 몰의 1+1도 22,500~26,210원이라 공식 1+1보다 비쌉니다. 쿠팡은 계정 쿠폰을 쓰면 3개 구성이 6,700원까지 내려가니 결제 전 쿠폰함을 확인하세요.",
      tone: "warn",
    },
    filters: [
      { id: "all", label: "전체 비교" },
      { id: "bundle", label: "묶음(2개 이상)만" },
      { id: "onepack", label: "낱개만" },
    ],
    defaultFilter: "all",
    filterNotes: {
      all: "판매처·구성을 모두 올리고, 배송비를 더한 총 결제금액을 10g당으로 환산해 낮은 순서로 정렬했습니다.",
      bundle: "2개 이상 묶음 구성만 남겼습니다. 배송비가 붙는 낱개보다 10g당 값이 대체로 낮습니다.",
      onepack: "12g 낱개 구성만 남겼습니다. 배송비가 붙어 10g당 값이 올라갑니다.",
    },
    valueNote:
      "배송비를 더한 총 결제금액을 총 용량으로 나눈 10g당 값입니다. 이 품목은 성분 함량 차이가 없어 최저가 순위와 같은 기준을 씁니다.",
    contentSortNote:
      "한 번에 사는 구성의 총 용량이 큰 순입니다. 성분·함량은 모두 같아 가격은 맨 마지막에만 봅니다.",
    expandLabel: "전체 구성",
  },
  {
    id: "royal-jelly-fresh",
    index: "10",
    kicker: "생젤리 · 원액",
    title: "생 로얄젤리 (프레시)",
    shortTitle: "로얄젤리 프레시",
    unit: "weight",
    selling: { basis: 100, measure: "g", label: "100g당" },
    activeBasis: { basis: 100, measure: "g", label: "100g당", short: "로열젤리" },
    content: {
      label: "대표 구성 총량",
      short: "총량",
      note: "비교한 생로얄젤리는 모두 로열젤리 100%라 배합 함량으로는 갈리지 않습니다. 그래서 고함량 순위는 한 번에 사는 구성의 총량(g)이 큰 순으로 매겼습니다. 10-HDA 함량은 표기한 제품만 카드에 적었습니다.",
    },
    intro:
      "벌집에서 갓 채취한 원액 그대로입니다. 수분이 65% 안팎이라 무게의 대부분이 물이고, 그만큼 100g당 값이 분말·캡슐보다 훨씬 높습니다. 그래서 생로얄젤리끼리 100g당으로만 비교했습니다. 국산은 100g당 5만~12만 원대, 베트남산 1kg은 1만 원 아래로 갈립니다.",
    banner: {
      title: "‘생로얄젤리 100%’와 ‘로열젤리제품’은 다릅니다",
      body: "식품공전은 생로얄젤리의 10-HDA를 1.6% 이상으로 봅니다. 꿀이나 첨가물을 섞은 ‘로열젤리제품’은 0.56% 이상이면 되는데, 그만큼 병에 든 로열젤리 양은 줄어듭니다. 제품명과 원재료명에서 100%인지, 꿀 배합인지 먼저 확인하세요.",
      tone: "warn",
    },
    filters: [{ id: "all", label: "전체 비교" }],
    defaultFilter: "all",
    filterNotes: {
      all: "생로얄젤리만 모아 판매 단가(100g당)가 낮은 순서로 정렬했습니다. 원산지(국산·수입산)와 보관 방법은 각 행에 따로 적었습니다.",
    },
    valueNote:
      "모두 100% 생로얄젤리라 배합 함량이 같아, 판매 단가와 같은 값입니다. 원산지와 채취 시기, 배송 방식(아이스팩·냉동)이 가격 차이를 만듭니다.",
    contentSortNote:
      "10-HDA %(최대 40점)를 가장 먼저 봅니다. 수치를 표기한 제품이 가장 높고, ‘식약처 기준 125%’처럼 기준 대비 배수만 적은 제품은 절반(20점), 미표기는 0점입니다. 여기에 원료 브랜드·원산지(25점) + 제3자 품질 인증·시험(20점) + 첨가물 클린도(15점)를 더한 100점 만점 ‘영양제 스펙 점수’ 순입니다. 동점이면 10-HDA % → 인증 개수 → 판매 단가 순입니다.",
    rankLabels: { content: "고스펙" },
    expandLabel: "전체",
    formGuide: ROYAL_JELLY_FORM_GUIDE,
  },
  {
    id: "royal-jelly-powder",
    index: "11",
    kicker: "동결건조 · 가루",
    title: "동결건조 로얄젤리 분말",
    shortTitle: "로얄젤리 분말",
    unit: "weight",
    selling: { basis: 10, measure: "g", label: "10g당" },
    activeBasis: { basis: 10, measure: "g", label: "10g당", short: "로열젤리" },
    content: {
      label: "대표 구성 총량",
      short: "총량",
      note: "분말은 부형제가 없는 100% 제품끼리 함량이 같아, 고함량 순위는 한 번에 사는 구성의 총량(g)이 큰 순으로 매겼습니다. 10-HDA 함량과 원산지는 카드에 적었습니다.",
    },
    intro:
      "생로얄젤리를 얼려 물기를 날린 가루입니다. 생 3g이 분말 1g 안팎이라 같은 무게라도 실제 로열젤리 양이 3배 안팎입니다. 그래서 분말끼리 10g당으로만 비교하고, 생로얄젤리와는 무게로 직접 비교하지 않았습니다. 덱스트린 같은 부형제가 섞이면 로열젤리 양은 그만큼 줄어듭니다.",
    banner: {
      title: "‘동결건조 100%’와 ‘로열젤리제품’을 구분하세요",
      body: "원재료명이 ‘동결건조 로열젤리 100%’인지, 덱스트린·유청분말 같은 부형제가 들어간 ‘로열젤리제품’인지로 갈립니다. 건조제품의 10-HDA 기준은 4.0% 이상이고, 함량을 표기하지 않은 제품은 비교할 숫자가 없습니다.",
      tone: "warn",
    },
    filters: [{ id: "all", label: "전체 비교" }],
    defaultFilter: "all",
    filterNotes: {
      all: "동결건조 분말만 모아 판매 단가(10g당)가 낮은 순서로 정렬했습니다. 10-HDA 표기와 원산지는 각 행에 따로 적었습니다.",
    },
    valueNote:
      "부형제가 없는 100% 분말이라 배합 함량이 같아, 판매 단가와 같은 값입니다. 10-HDA 함량과 원산지(캐나다·호주)는 카드에 적었습니다.",
    contentSortNote:
      "10-HDA %(최대 40점)를 가장 먼저 봅니다. 수치를 표기한 제품이 가장 높고, ‘식약처 기준 125%’처럼 기준 대비 배수만 적은 제품은 절반(20점), 미표기는 0점입니다. 여기에 원산지 공개(25점) + 제3자 품질 인증·시험(20점) + 부형제·첨가물 클린도(15점)를 더한 100점 만점 ‘영양제 스펙 점수’ 순입니다. 동점이면 10-HDA % → 인증 개수 → 판매 단가 순입니다.",
    rankLabels: { content: "고스펙" },
    expandLabel: "전체",
    formGuide: ROYAL_JELLY_FORM_GUIDE,
  },
  {
    id: "royal-jelly-pill",
    index: "12",
    kicker: "캡슐 · 정",
    title: "로얄젤리 캡슐·정",
    shortTitle: "로얄젤리 캡슐",
    unit: "weight",
    selling: { basis: 10, measure: "g", label: "10g당" },
    activeBasis: { basis: 10, measure: "g", label: "10g당", short: "로열젤리" },
    content: {
      label: "대표 구성 총량",
      short: "총량",
      note: "1정의 총중량과 로열젤리 함량이 다를 수 있고, 하루 몇 정인지에 따라 한 통의 기간이 달라집니다. 그래서 10g당 단가와 함께 1일 로열젤리 mg을 카드에 적었습니다. 고함량 순위는 구성 총량이 큰 순입니다.",
    },
    intro:
      "캡슐·정은 맛 없이 넘길 수 있어 가장 간편합니다. 다만 1정 500mg이 전부 로열젤리인지, 부형제를 뺀 실제 함량인지, 하루 몇 정인지에 따라 1일 섭취량이 두 배 넘게 벌어집니다. 같은 원료라면 분말을 캡슐에 담는 비용이 붙어 10g당 단가는 분말보다 높습니다.",
    banner: {
      title: "‘1일 몇 정’부터 확인하세요",
      body: "같은 60정이라도 하루 2정이면 한 달, 하루 1정이면 두 달입니다. 10-HDA 6% 표기는 캡슐 500mg 중 30mg이 10-HDA라는 뜻이고, 표기가 없는 제품은 총중량만 큽니다.",
      tone: "warn",
    },
    filters: [{ id: "all", label: "전체 비교" }],
    defaultFilter: "all",
    filterNotes: {
      all: "캡슐·정만 모아 판매 단가(10g당)가 낮은 순서로 정렬했습니다. 1일 로열젤리와 10-HDA 표기는 각 행에 따로 적었습니다.",
    },
    valueNote:
      "캡슐 내용물의 로열젤리 양으로 나눈 10g당 단가입니다. 1일 로열젤리 mg은 카드에 적었습니다. 분말과 비교하려면 10g당 값으로 보세요.",
    contentSortNote:
      "10-HDA %(최대 40점)를 가장 먼저 봅니다. ‘10-HDA 6%’처럼 수치를 표기한 제품이 가장 높고, ‘식약처 기준 125%’처럼 배수만 적은 제품은 절반(20점), 미표기는 0점입니다. 여기에 원산지 공개(25점) + 제3자 품질 인증·시험(20점) + 부형제·첨가물 클린도(15점)를 더한 100점 만점 ‘영양제 스펙 점수’ 순입니다. 동점이면 10-HDA % → 인증 개수 → 판매 단가 순입니다.",
    rankLabels: { content: "고스펙" },
    expandLabel: "전체",
    formGuide: ROYAL_JELLY_FORM_GUIDE,
  },
  {
    id: "mts-roller",
    index: "13",
    kicker: "마이크로니들 · 홈케어",
    title: "MTS 마이크로니들 롤러",
    shortTitle: "MTS 롤러",
    unit: "count",
    selling: { basis: 1, measure: "개", label: "1개당" },
    activeBasis: { basis: 100, measure: "핀", label: "100핀당", short: "바늘" },
    activeLabel: "바늘 수 기준 단가 (100핀당)",
    content: {
      label: "바늘 수",
      short: "바늘",
      note: "제품이 표기한 바늘 수(핀)입니다. 192핀과 540핀은 한 번에 닿는 점의 수가 세 배 가까이 차이 납니다. 핀 수를 적지 않은 제품은 ‘—’로 두고 카드에 미표기라고 적었습니다.",
    },
    intro:
      "MTS 롤러는 성분표가 아니라 바늘 규격과 위생으로 갈립니다. 같은 ‘티타늄 MTS’라도 0.25mm와 0.3mm는 피부에 닿는 깊이가 다르고, 바늘 수·소재·멸균·제조국·포장을 적은 제품과 안 적은 제품의 차이가 가격보다 큽니다. 그래서 규격(0.25mm·0.3mm)을 먼저 나누고, ① 니들 길이 ② 바늘 수 ③ 소재 ④ 멸균 ⑤ 제조국 ⑥ 개별 포장 여섯 항목을 판매 페이지에서 확인한 값만 적었습니다. 확인되지 않은 항목은 ‘미확인’으로 두고, 길이·소재가 확인되지 않은 제품은 가격이 싸도 순위표에서 빼 하단 ‘규격 미확인’으로 내렸습니다. 순위는 니들 길이·소재 표기가 확인된 제품끼리만 매기고, 가격은 배송비를 더한 1개(헤드 1개) 값입니다. 스펙 6항목을 점수화한 스펙·정보 공개 점수는 제품 표기·정보 공개 충실도 기준이며, 의료적·시술 안전성을 보증하지 않습니다. 가격은 2026년 12월 24일에 다시 확인했습니다.",
    banner: {
      title: "0.25mm·0.3mm는 홈케어, 0.5mm부터는 주의입니다",
      body: "바늘 길이가 길수록 더 깊게 닿고 자극도 커집니다. 홈케어는 0.25~0.3mm가 흔하고, 0.5mm 이상은 붉은기·따끔거림이 커져 같은 부위를 오래 비우고 써야 합니다. 길이와 소재가 적히지 않은 제품은 같은 값이라도 무엇을 사는지 알 수 없어 순위에서 뺐습니다. 한 롤러를 여러 사람이 돌려 쓰지 말고, 쓰기 전후 알코올 소독과 8~10회 교체를 기본으로 보세요. 멸균 포장은 개봉 뒤 그 상태가 유지되지 않습니다.",
      tone: "warn",
    },
    filters: [
      { id: "0.25", label: "0.25mm" },
      { id: "0.3", label: "0.3mm" },
      { id: "all", label: "전체" },
    ],
    defaultFilter: "0.25",
    lengthTabs: [
      {
        id: "0.25",
        label: "0.25mm",
        mm: 0.25,
        note: "홈케어 입문에 가장 흔한 길이입니다. 0.25mm를 실제로 고를 수 있는 제품만 모았습니다.",
      },
      {
        id: "0.3",
        label: "0.3mm",
        mm: 0.3,
        note: "0.25mm보다 조금 더 깊게 닿는 길이입니다. 0.3mm 옵션이 확인된 제품만 모았습니다.",
      },
      {
        id: "all",
        label: "전체",
        mm: null,
        note: "규격을 가리지 않고 니들 길이·소재 표기가 확인된 제품을 한 줄로 세웠습니다.",
      },
    ],
    filterNotes: {
      "0.25": "0.25mm를 고를 수 있는 제품만 모아, 니들 길이·소재가 확인된 것끼리 순위를 냈습니다. 배송비를 더한 1개 값이 낮은 순이고, 멸균이 확인되지 않은 제품은 ⚠️ 배지로 표시했습니다.",
      "0.3": "0.3mm 옵션이 확인된 제품만 모았습니다. 0.3mm는 0.25mm보다 자극이 조금 커서, 같은 값이면 소재·멸균이 적힌 쪽을 권합니다. 배송비를 더한 1개 값이 낮은 순입니다.",
      all: "규격을 가리지 않고 니들 길이·소재 표기가 확인된 제품만 모았습니다. 배송비를 더한 1개 값이 낮은 순이고, 0.25·0.3mm를 모두 고를 수 있는 제품은 카드에 선택 가능한 길이를 적었습니다.",
    },
    valueNote:
      "니들 길이·소재 표기가 확인된 제품만 대상으로 합니다. 스펙·정보 공개 점수는 여섯 항목(길이·소재·멸균·바늘 수·제조국·포장)을 더한 값이라, 같은 값이면 멸균·포장을 적은 제품이 1점당 값에서 유리해집니다. 이 점수는 제품 표기·정보 공개 충실도 기준이며, 의료적·시술 안전성을 보증하지 않습니다. 100핀당 가격은 카드 안 참고 숫자로만 남겼습니다.",
    contentSortNote:
      "니들 길이·소재·멸균·바늘 수·제조국·개별 포장을 점수로 바꿔(최대 16점) 스펙·정보 공개 등급을 매기고, 높은 등급 순입니다. 등급이 같으면 바늘 수가 많은 순, 그것도 같으면 1개 값이 낮은 순입니다. 가격은 맨 마지막에만 봅니다.",
    expandLabel: "전체 규격",
    rankLabels: { content: "스펙·정보 공개 점수" },
    rankNotes: {
      price: "배송비를 더한 1개 값이 낮은 순 (길이·소재 표기 확인 제품만)",
      content: "길이·소재·멸균·바늘 수·제조국·포장을 점수화한 스펙·정보 공개 점수 순 (최대 16점)",
      value: "스펙·정보 공개 점수 1점당 결제금액이 낮은 순 (싼 제품이 1위가 아닙니다)",
    },
    safetyLegend: [
      {
        label: "비교 가능",
        desc: "니들 길이와 소재가 판매 페이지에 적혀 있어 순위에 올렸습니다.",
        tone: "ok",
      },
      {
        label: "주의",
        desc: "순위에는 올리되 멸균 표기가 없는 제품은 ⚠️ 배지를 붙였습니다.",
        tone: "warn",
      },
      {
        label: "순위 제외",
        desc: "길이·소재가 없거나 규격이 모호해 아래 ‘규격 미확인’으로 내렸습니다.",
        tone: "out",
      },
    ],
    cautionTitle: "규격 미확인 · 순위 제외 (구매 주의)",
    cautionNote:
      "니들 길이나 소재가 판매 페이지에 적혀 있지 않아 스펙 정보를 확인할 수 없는 제품입니다. 가격이 싸도 진짜 가성비 순위에는 넣지 않았습니다. 사려면 판매자에게 바늘 길이(mm)·소재·멸균 여부를 먼저 확인하고, 길이를 알 수 없으면 홈케어용으로 쓰지 마세요.",
    cautionRowHint: "규격·소재가 미확인이라 순위에서 뺐습니다 ↓",
    cautionRankLabel: "제외",
    formGuide: MTS_GUIDE,
  },
  {
    id: "toilet-paper",
    index: "14",
    kicker: "두루마리 · 3~4겹",
    title: "두루마리 화장지 (3겹·4겹)",
    shortTitle: "화장지",
    unit: "length",
    selling: { basis: 10, measure: "m", label: "10m당" },
    activeBasis: { basis: 10, measure: "m", label: "10m당", short: "종이" },
    activeLabel: "종이 10m당 단가",
    content: {
      label: "평량",
      short: "평량",
      note: "1㎡당 종이 무게(g/㎡)입니다. 겹수가 같아도 평량이 높으면 같은 길이라도 도톰합니다. 화장지는 평량을 거의 표기하지 않아 한국소비자원 시험값과 실측값만 적었고, 4겹 제품은 평량이 공개되지 않아 겹수로 비교합니다.",
    },
    intro:
      "같은 30롤이라도 1롤이 25m인 제품과 40m인 제품은 총 길이가 1.6배 차이 납니다. 롤 수만 세면 같은 값에 종이가 40% 적은 팩을 사게 됩니다. 그래서 총 길이(롤 수 × 1롤 길이)로 10m당 가격을 내고, 순위를 셋으로 나눴습니다 — ①10m당 최저가 ②무첨가(천연펄프 100%·무형광·무향·무색)를 갖추고 겹수·평량이 가장 좋은 최고급(4겹 포함) ③무향·무형광을 표기로 확인한 제품 중 10m당이 가장 낮은 진짜 가성비. 비싼 4겹이 늘 이기는 것은 아니어서, 4겹은 롤이 짧아 10m당이 138~345원까지 벌어지는 점을 카드에 함께 적었습니다. 크리넥스 데코앤소프트 화이트(38m·102mm)는 평량이 가장 높게 측정된 제품이지만 10m당 291원으로 3겹 중 가장 비싸고, 2025~2026년 낮은 점수 후기에서 얇아짐·향·먼지가 반복돼 대안을 함께 올렸습니다.",
    banner: {
      title: "‘30롤’은 같은 양이 아닙니다",
      body: "1롤 25m×30롤=750m, 30m×30롤=900m, 40m×30롤=1,200m입니다. 2026년 10월 소비자원 시험에서도 10m당 가격이 최대 1.9배 벌어졌습니다. 롤 수와 10m당 가격을 함께 보세요.",
      tone: "warn",
    },
    filters: [
      { id: "all", label: "전체 비교" },
      { id: "clean", label: "무향·무형광·천연펄프만" },
      { id: "ply4", label: "4겹만 보기" },
      { id: "thick", label: "평량 43g 이상" },
    ],
    defaultFilter: "all",
    filterNotes: {
      all: "3겹과 4겹을 함께 모아 배송비를 더한 10m당 가격이 낮은 순으로 정렬했습니다. 재생펄프·색상 저가 라인은 순위에서 빼 맨 아래 참고로 두었습니다.",
      clean: "천연펄프 100%·무형광·무향·무색을 제품 표기로 확인한 제품만 남겼습니다.",
      ply4: "4겹 제품만 모았습니다. 1롤이 25~30m로 짧아 10m당 값이 138~345원대이고, 같은 4겹끼리도 2.5배 차이가 납니다.",
      thick: "평량 43g/㎡ 이상인 도톰한 제품만 남겼습니다(소비자원 시험값·실측값 기준). 4겹은 평량을 공개하지 않아 이 필터에 나오지 않습니다.",
    },
    valueNote:
      "무향·무형광·천연펄프를 표기로 확인한 제품만 10m당 값으로 줄을 세웠습니다. 그래서 가장 싼 숨 프리미엄 블랙(114원)과 숨 시그니처 4겹(138원)은 무향·무색 표기가 페이지에서 확인되지 않아 이 순위에서 빠지고, 최저가 순위에서만 보입니다. 부케향·색소를 넣은 ‘데코앤소프트 수딩플러스’(216원)도 같은 이유로 카드에서 구분해 표시했습니다. 이 기준의 1위는 모나리자 보타닉포레 프레스티지(147원)로, 4겹 프리미엄(309~345원)의 절반도 안 되는 값에 40m·106mm를 줍니다.",
    contentSortNote:
      "천연펄프 100%·무형광·무향·무색(무잉크)을 모두 갖춘 제품을 먼저 두고, 그 안에서 겹수가 많은 순 → 평량(도톰함)이 높은 순 → 폭이 넓은 순입니다. 4겹 제품은 평량을 공개하지 않아 겹수로 먼저 가릅니다. 같은 이름이라도 부케향·색소가 들어간 라인은 아래로 내려갑니다. 가격은 맨 마지막에만 봅니다.",
    expandLabel: "무향 미표기·재생펄프·색상 라인 포함",
    rankLabels: { content: "고스펙" },
    rankNotes: {
      price: "배송비 포함 10m당 값이 낮은 순",
      content: "무첨가 조건을 갖춘 제품 중 겹수 → 평량 → 폭 순",
      value: "무향·무형광 확인 제품 중 10m당이 낮은 순",
    },
    cautionTitle: "참고 · 값 비교에서 뺀 상품 (최저가·고스펙 순위 밖)",
    cautionNote:
      "재생펄프로 만든 노브랜드와 색상 염색 6롤 소량 레노바는 다른 화장지와 같은 저울에 올리기 어려워 순위에서 뺐습니다. 성분·용도를 접고 값만 보시려면 노브랜드(10m당 137원)가, 집들이·선물용이면 레노바가 답입니다.",
    excludedTitle: "진짜가성비에서 뺀 3종 (최저가·고스펙 순위에는 그대로)",
    excludedNote:
      "무향·무색을 표기로 확인하지 못해 같은 저울에 올릴 수 없는 제품입니다. 번호는 매기지 않았지만 확인한 값은 그대로 적었으니, 향·색을 신경 쓰지 않으면 최저가 순위에서 고르세요.",
    formGuide: TISSUE_GUIDE,
  },
  {
    id: "ethanol",
    index: "15",
    kicker: "소독 · 의약외품 83%",
    title: "소독용 에탄올 (83% 의약외품)",
    shortTitle: "소독용 에탄올",
    unit: "volume",
    selling: { basis: 100, measure: "ml", label: "100ml당" },
    activeBasis: { basis: 100, measure: "ml", label: "100ml당", short: "에탄올 용액" },
    activeLabel: "에탄올 용액 100ml당 단가",
    content: {
      label: "에탄올 농도",
      short: "에탄올",
      note: "병에 적힌 에탄올 농도(v/v%)입니다. 국내 소독용 에탄올은 83%가 표준이고, 70%·99%는 농도와 쓰임이 달라 같은 저울에 올리기 어렵습니다. 83%는 부피비 기준이라 무게비로는 약 79%입니다.",
    },
    intro:
      "소독용 에탄올은 성분이 거의 같습니다. 에탄올 83%에 정제수를 채운 의약외품이라, 브랜드보다 용량과 배송비가 100ml당 값을 결정합니다. 그래서 ① 83% 의약외품 원액 ② 70~75%·스프레이형 ③ 99% 무수·공업용을 나눠, 배송비를 더한 실구매가를 100ml당으로 환산했습니다. 같은 83%라도 1L 낱개는 100ml당 530원, 4L는 250원, 18L는 212원으로 2.5배 차이가 납니다. 4L를 4통(16L) 묶음으로 사면 215원까지 내려가지만, 한 번에 16L를 들이는 구성이라 집에서 쓰기에는 많습니다.",
    banner: {
      title: "1L는 5,300원, 4L는 10,000원 — 같은 83%인데 100ml당 2배 넘게 차이",
      body: "1L를 낱개로 사면 2,950원짜리에 배송비 3,000원이 붙어 5,950원(100ml당 595원)이 되고, 두원 1L는 2,990원 + 3,000원 = 5,990원입니다. 무료배송이 붙는 롯데ON은 5,300원(530원)이고, 4L는 반창고닷컴 무료배송 10,000원(250원), 다나 4L 1통은 롯데ON 11,120원(278원)입니다. 18L는 38,130원(212원)이고, 다나 4L를 4통(16L) 묶음으로 사면 34,370원(215원)까지 내려갑니다. 양이 많을수록 100ml당은 내려가지만 16L·18L는 개봉 후 6개월 안에 다 쓰기 어려운 업소용입니다.",
      tone: "warn",
    },
    filters: [
      { id: "all", label: "전체 비교" },
      { id: "bottle", label: "용기형(원액)만" },
      { id: "spray", label: "스프레이형만" },
      { id: "home", label: "4L 이하만" },
    ],
    defaultFilter: "all",
    filterNotes: {
      all: "83% 원액과 70%·스프레이형을 함께 모아 배송비 포함 100ml당 가격이 낮은 순으로 정렬했습니다. 99% 무수는 소독용이 아니라 순위에서 빼고 맨 아래 참고로 두었습니다.",
      bottle: "용기형(원액)만 남겼습니다. 스프레이형은 분무기값이 붙어 100ml당이 4배 이상 높습니다.",
      spray: "스프레이형만 남겼습니다. 편의를 사는 값이라 100ml당 1,000원 안팎입니다.",
      home: "4L 이하만 남겼습니다. 가정에서 6개월 안에 다 쓸 수 있는 크기입니다.",
    },
    valueNote:
      "83% 의약외품 원액만 놓고 배송비 포함 100ml당 값으로 줄을 세웠습니다. 18L 말통은 100ml당이 가장 싸지만 개봉 후 6개월 안에 다 쓰기 어려운 업소용이라 진짜가성비에서는 4L 이하만 봤습니다. 그 기준 1위는 그린 소독용 에탄올 83% 4L(10,000원·100ml당 250원)이고, 1통 기준으로는 두원 4L(269원) → 다나 4L(11,120원·278원) 순입니다. 다나 4L는 4통(16L) 묶음이면 215원까지 내려가지만 한 번에 16L를 쓰는 구성이라, 1통 값으로 순위를 냈습니다.",
    contentSortNote:
      "83% 의약외품을 먼저 두고, 그 안에서 ‘피부·의료용구용’ 표기가 있는 제품 → 배송비 포함 100ml당 값 순입니다. 스프레이형은 분무기값 때문에, 70% 제품은 농도가 달라 아래로 내려갑니다. 가격은 맨 뒤에서만 봅니다.",
    expandLabel: "전체",
    cautionTitle: "참고 · 순위에서 뺀 제품",
    cautionNote:
      "99% 무수는 소독용이 아니라(95%를 넘으면 살균력이 오히려 떨어짐) 100ml당 순위에 넣지 않고 아래 참고로만 두었습니다. 70%·스프레이형·18L 말통은 최저가 순위에는 그대로 있고, 진짜가성비 순위에서만 뺐습니다.",
    cautionRowHint: "순위에 넣지 않은 참고 상품입니다 ↓",
    rankLabels: { content: "고스펙" },
    rankNotes: {
      price: "배송비 포함 100ml당 값이 낮은 순",
      content: "83% 의약외품 + 피부·의료용구용 표기 순",
      value: "83% 원액 중 4L 이하에서 100ml당이 낮은 순",
    },
    excludedTitle: "진짜가성비에서 뺀 4종 (최저가 순위에는 그대로)",
    excludedNote:
      "18L 말통은 100ml당이 가장 싸지만 개봉 후 6개월 안에 다 쓰기 어려운 업소용이고, 70%는 농도가, 스프레이는 분무기값이 붙어 83% 원액 4L 이하와 같은 저울에 올리지 않았습니다. 값만 보시려면 최저가 순위에서 고르세요.",
    formGuide: ETHANOL_GUIDE,
  },
  {
    id: "spine-corrector",
    index: "16",
    kicker: "홈 필라테스 · 등 스트레칭",
    title: "필라테스 스파인코렉터 (척추 이완·등 스트레칭 보드)",
    shortTitle: "스파인코렉터",
    unit: "count",
    selling: { basis: 1, measure: "개", label: "1개당" },
    activeBasis: { basis: 1, measure: "점", label: "1점당", short: "스펙" },
    activeLabel: "스펙 점수 1점당 결제금액",
    content: {
      label: "내하중",
      short: "하중",
      note: "제품이 견딘다고 표기한 최대 하중(kg)입니다. 성인 60~80kg이면 100kg 표기 제품이면 충분하고, 150kg·200kg 표기는 업소·체격이 큰 사람용입니다. 하중을 적지 않은 제품이 많아, 표기한 제품만 이 칸에 숫자가 나옵니다.",
    },
    intro:
      "스파인코렉터는 성분표가 없습니다. 같은 ‘스파인코렉터’라도 재질이 EPP(발포 폴리프로필렌)인지 원목인지, 아크 바렐형인지에 따라 무게·탄성·쓰는 자세가 달라지고, 같은 EPP라도 3만 원부터 4만 원까지 벌어집니다. 그래서 ① 배송비 포함 1개 값 ② 재질·규격·무게·내하중·원산지·구성을 표기한 정도를 점수로 바꾼 스펙 점수(최대 10점) ③ 스펙 점수 1점당 결제금액을 나란히 뒀습니다. 이 점수는 제품 표기·정보 공개 충실도 기준이며 내구성·안전성을 보증하지 않습니다. 다나와에 규격·재질이 적혀 있지 않은 제품은 ‘미표기’로 두고 점수를 낮게 계산했으며, 스펙 점수가 0점인 제품은 고스펙·진짜가성비 순위에서 빼고 최저가 순위에만 두었습니다. 규격 표기가 판매처마다 어긋나는 제품은 하단 ‘확인 필요’로 내렸습니다. 가격은 2026년 12월 17일 다나와 가격비교에서 쇼핑몰별 배송비 포함 금액으로 확인했습니다.",
    banner: {
      title: "‘스파인코렉터’라는 이름값은 없습니다 — 재질과 규격을 먼저 보세요",
      body: "같은 EPP 보드가 31,910원과 175,120원까지 벌어지고, 원목·아크 바렐은 쓰임이 다릅니다. 재질(EPP·원목)·규격(가로×세로×높이)·무게를 적은 제품이 적응에도, 중고로 넘길 때도 유리합니다. 하중 150kg 표기는 성인 1명 기준으로는 여유가 큰 값이라, 하중이 높다고 더 좋은 제품은 아닙니다. 척추를 ‘교정’하는 의료기기가 아니라 등을 펴는 스트레칭 도구이므로, 통증·디스크 진단을 받았다면 쓰기 전에 의료진과 상의하세요.",
      tone: "warn",
    },
    filters: [
      { id: "all", label: "전체 비교" },
      { id: "epp", label: "EPP 보드만" },
      { id: "arc", label: "아크 바렐만" },
      { id: "long", label: "길이 90cm 이상" },
    ],
    defaultFilter: "all",
    filterNotes: {
      all: "재질·형태를 가리지 않고 배송비 포함 1개 값이 낮은 순으로 정렬했습니다. 재질·규격 표기가 부족한 제품은 맨 아래 ‘확인 필요’로 뺐습니다.",
      epp: "EPP(발포 폴리프로필렌)로 재질을 표기한 제품만 남겼습니다. 같은 EPP라도 무게·규격 표기 여부에 따라 스펙 점수가 갈립니다.",
      arc: "아크 바렐(아치 롤)형만 모았습니다. 길이가 90cm 안팎으로 짧고 곡률이 강해, 일반 보드와 같은 자세로 쓰지 않습니다.",
      long: "길이가 90cm 이상인 제품만 남겼습니다. 등 전체를 걸치려면 90cm 이상이 편합니다.",
    },
    valueNote:
      "스펙 점수 1점을 얻는 데 드는 결제금액입니다. 재질·내하중·규격·무게·원산지·구성을 표기한 제품일수록 점수가 높아, 표기를 많이 한 제품이 유리해집니다. 이 점수는 표기·정보 공개 충실도 기준이며 내구성·안전성을 보증하지 않습니다. 재질·규격 표기가 없어 점수가 0점인 제품은 이 순위에서 빼고 번호 없이 아래에 따로 모았습니다.",
    contentSortNote:
      "재질(EPP 3점 · 원목·바이오폼 2점 · PVC·폼 1점) → 내하중 표기(2점) → 원산지(국내 2점·해외 1점) → 규격 표기(1점) → 무게 표기(1점) → 구성·구조 표기(1점)를 더해 최대 10점으로 매기고, 높은 점수 순입니다. 점수가 같으면 내하중이 큰 순, 그것도 같으면 1개 값이 낮은 순입니다. 가격은 맨 마지막에만 봅니다.",
    expandLabel: "전체",
    rankLabels: { content: "고스펙" },
    rankNotes: {
      price: "배송비 포함 1개 값이 낮은 순",
      content: "재질·내하중·규격·무게·원산지·구성 표기를 점수화한 스펙 점수 순 (최대 10점)",
      value: "스펙 점수 1점당 결제금액이 낮은 순 (싼 제품이 1위가 아닙니다)",
    },
    safetyLegend: [
      {
        label: "비교 가능",
        desc: "재질과 규격을 판매 페이지·다나와 스펙에서 확인해 순위에 올렸습니다.",
        tone: "ok",
      },
      {
        label: "정보 부족",
        desc: "재질·무게·규격 중 일부만 적혀 있어 스펙 점수가 낮게 계산됩니다. 순위에는 올립니다.",
        tone: "warn",
      },
      {
        label: "순위 제외",
        desc: "재질·규격이 아예 없어 스펙 점수가 0점이면 고스펙·진짜가성비에서 빼고, 규격 표기가 판매처마다 어긋나면 ‘확인 필요’로 뺄니다.",
        tone: "out",
      },
    ],
    cautionTitle: "확인 필요 · 순위에서 뺀 제품",
    cautionNote:
      "규격 표기가 판매처마다 어긋나 같은 제품인지 확인이 안 되는 제품입니다. 가격이 싸 보여도 사기 전에 판매자에게 재질·규격·무게를 먼저 물어보세요. 아래 참고 상품은 주황색 구매 버튼으로 판매처에 바로 갈 수 있습니다.",
    cautionRowHint: "표기·가격 확인이 필요해 순위에서 뺐습니다 ↓",
    cautionRankLabel: "제외",
    excludedTitle: "스펙 점수로 줄 세울 수 없어 뺀 2종 (최저가 순위에는 그대로)",
    excludedNote:
      "재질·규격·무게가 어디에도 적혀 있지 않아 스펙 점수를 매길 수 없는 제품입니다. 고스펙·진짜가성비 번호는 주지 않았지만 확인한 값은 그대로 적었으니, 값만 보고 고르실 때는 최저가 순위에서 보세요. 사기 전에 판매자에게 재질(EPP 여부)·규격을 물어보는 편이 안전합니다.",
    formGuide: SPINE_GUIDE,
  },
  {
    id: "cryo-cooler",
    index: "17",
    kicker: "홈케어 · 펠티어 냉각·크라이오",
    title: "크라이오 쿨링 마사지기 (유선형·무선형 비교)",
    shortTitle: "크라이오 쿨러",
    unit: "count",
    selling: { basis: 1, measure: "개", label: "1개당" },
    activeBasis: { basis: 1, measure: "점", label: "점당", short: "스펙" },
    activeLabel: "스펙 점수 (10점 만점)",
    content: {
      label: "냉각 방식",
      short: "냉각",
      note: "펠티어 반도체(열전소자)인지, 유선·거치형 크라이오셀인지 구분한 값입니다. 판매 페이지에 쓰지 않은 제품은 ‘미공개’로 두고 점수를 낮게 계산했습니다.",
    },
    intro:
      "‘크라이오 쿨링 마사지기’는 성분표가 없고, 이름도 제각각입니다. ① 전원을 꽂아 방열 팬으로 계속 냉각하는 유선형(어댑터·거치형) ② 충전식 배터리로 쓰는 무선형(휴대용)이 같은 이름으로 팔립니다. 냉장고나 냉동실에 얼려 쓰는 무전원 냉매 스틱은 사용 중 금방 미지근해지기 때문에 비교 대상에서 제외했습니다. 전기를 쓰는 전동 냉각(펠티어·크라이오셀) 기기만 비교합니다. 그래서 ① 배송비 포함 1개 실결제 가격 ② 냉각 방식·도달 온도 공개·이온토(갈바닉·EMS) 유무·제조국·A/S 표기를 더한 스펙 점수(최대 10점)를 나란히 보여 줍니다. ‘진짜가성비’ 순위는 1개 가격을 스펙 점수로 나눈 가성비가 좋은 순이고, 카드에는 어려운 ‘1점당 금액’ 대신 1개 가격과 스펙 점수·핵심 스펙을 그대로 적었습니다. 이온토란? 미세전류(갈바닉·EMS·이온토포레시스)로 앰플·크림 유효성분을 피부 깊숙이 밀어 넣어 흡수를 돕는 기능이에요. 열감·붓기 진정(순수 쿨링)만 원하면 없어도 됩니다. 온열 모드는 점수에 넣지 않고 참고 표기만 했습니다. 도달 온도를 밝히지 않은 제품은 ‘미공개’로 두고 점수만 낮췄고, 얼음물을 넣어야 나오는 온도·피부 온도 감소폭만 밝힌 제품·재고나 실결제가를 확인하지 못한 제품은 하단 ‘제외(확인 필요)’로 뺐습니다. 가격은 2026년 12월 21일 다나와·에누리·오픈마켓·제조사 판매 페이지에서 배송비 포함 금액으로 확인했습니다.",
    banner: {
      title: "‘-13℃’ ‘-7.8℃’ 숫자부터 의심하세요 — 냉각면 온도인지 먼저 보세요",
      body: "바나브 슈퍼쿨의 -13℃는 ‘차가운 얼음물을 넣으면’ 나오는 최대치이고, 달바·클로의 -7.8℃·3.05℃는 냉각면 온도가 아니라 피부 온도 변화를 잰 시험 결과입니다. 유선형은 전원을 꽂아 방열 팬이 계속 돌기 때문에 배터리식 무선형보다 냉각이 오래 유지됩니다. 같은 값이면 유선형·무선형 구분과 냉각 방식, 도달 온도를 밝힌 쪽을 보세요.",
      tone: "warn",
    },
    filters: [
      { id: "all", label: "전체 비교" },
      { id: "wired", label: "유선형" },
      { id: "wireless", label: "무선형" },
      { id: "ionto", label: "이온토 있는 제품만" },
    ],
    defaultFilter: "all",
    filterNotes: {
      all: "전동 냉각(펠티어·크라이오셀) 기기를 배송비 포함 1개 실결제 가격이 낮은 순으로 정렬했습니다. 냉장고·냉동실에 얼려 쓰는 무전원 냉매 스틱은 비교 대상에서 제외했습니다.",
      wired: "어댑터를 꽂아 쓰는 유선형·거치형만 모았습니다. 방열 팬과 전원 직결로 냉각이 오래 유지되고, 피부샵용 거치형 크라이오셀도 함께 있습니다.",
      wireless: "충전식 배터리로 쓰는 무선형(휴대용)만 모았습니다. 들고 다니며 쓰기 편하지만 장시간 사용하면 발열·배터리 소모로 냉각이 약해질 수 있습니다.",
      ionto: "이온토란? 미세전류(갈바닉·EMS·이온토포레시스)로 앰플·크림 유효성분을 피부 깊숙이 밀어 넣어 흡수를 돕는 기능이에요. 열감·붓기 진정(순수 쿨링)만 원하면 없어도 됩니다. 이온토 기능이 있는 제품만 모았습니다.",
    },
    valueNote:
      "‘진짜가성비’는 배송비 포함 1개 가격을 스펙 점수로 나눈 값이 낮은 순(같은 값이면 스펙 점수가 높은 순)으로 정합니다. 화면에는 어려운 ‘1점당 금액’ 대신 1개 실결제 가격과 스펙 점수·핵심 스펙을 나란히 보여 줍니다. 스펙 점수는 냉각 방식(펠티어 3점)·도달 온도 공개(영하 3점)·이온토(2점)·제조국 공개(1점)·A/S 공개(1점)를 표기한 제품일수록 높아, 정보를 많이 밝힌 제품이 유리합니다. 이 점수는 표기·정보 공개 충실도 기준이며 실제 냉각 성능이나 피부 효과를 보증하지 않습니다. 확인이 필요한 제품은 이 순위에서 빼고 번호 없이 아래에 따로 모았습니다.",
    contentSortNote:
      "냉각 방식(펠티어 반도체 3점 · 거치형 크라이오셀 2점 · 전동 냉각 1점) → 도달 온도 공개(영하 3점 · 0~5℃ 2점 · 6~10℃ 1점) → 이온토(갈바닉·EMS) 2점 → 제조국 공개 1점 → A/S 공개 1점을 더해 최대 10점으로 매기고, 높은 점수 순입니다. 점수가 같으면 더 낮은 온도를 밝힌 제품, 그것도 같으면 1개 값이 낮은 순입니다. 온열 모드는 점수에 넣지 않았습니다.",
    expandLabel: "전체",
    rankLabels: { content: "고스펙" },
    rankNotes: {
      price: "배송비 포함 1개 실결제 가격이 낮은 순",
      content: "냉각 방식·도달 온도·이온토·제조국·A/S 표기를 점수화한 스펙 점수 순 (최대 10점)",
      value: "가격 대비 스펙 점수가 높은 순 (1개 가격을 스펙 점수로 나눠 비교 — 싼 제품이 1위가 아닙니다)",
    },
    safetyLegend: [
      {
        label: "비교 가능",
        desc: "전동 냉각 제품으로, 냉각 방식과 온도·이온토·제조국·A/S 중 확인된 값을 점수에 반영했습니다.",
        tone: "ok",
      },
      {
        label: "정보 부족",
        desc: "냉각 방식이나 도달 온도를 밝히지 않아 스펙 점수가 낮게 계산됩니다. 순위에는 올립니다.",
        tone: "warn",
      },
      {
        label: "순위 제외",
        desc: "얼음물 조건의 온도·피부 온도 감소폭만 밝힌 제품, 재고·실결제가를 확인할 수 없는 제품, 눈 전용 제품은 ‘확인 필요’로 뺐습니다.",
        tone: "out",
      },
    ],
    cautionTitle: "참고 상품",
    cautionNote:
      "순위에 넣지 않은 참고 상품입니다. 아래 참고 상품은 주황색 구매 버튼으로 판매처에 바로 갈 수 있습니다.",
    cautionRowHint: "순위에 넣지 않은 참고 상품입니다 ↓",
    cautionRankLabel: "참고",
    excludedTitle: "제외(확인 필요) · 스펙·가격·재고가 확인되지 않은 4종 (모든 순위에서 뺐습니다)",
    excludedNote:
      "얼음물을 넣었을 때만 나오는 온도(-13℃), 피부 온도 감소폭만 밝힌 제품, 판매처 재고·실결제가를 확인할 수 없는 제품, 눈 전용 제품입니다. 번호는 매기지 않았지만 확인한 값과 이유는 그대로 적었으니, 구매 전 판매자에게 조건을 확인하세요.",
    formGuide: CRYO_GUIDE,
  },
  {
    id: "hair-oil",
    index: "18",
    kicker: "헤어 케어 · 식물성 오일 vs 실리콘",
    title: "헤어 오일 (식물성 오일·실리콘 베이스 비교)",
    shortTitle: "헤어오일",
    unit: "volume",
    selling: { basis: 100, measure: "ml", label: "100ml당" },
    activeBasis: { basis: 1, measure: "점", label: "1점당", short: "스펙" },
    activeLabel: "성분·스펙 점수 1점당 결제금액",
    content: {
      label: "핵심 식물성 오일",
      short: "식물성 오일",
      note: "전성분에서 확인한 핵심 식물성 오일(아르간·동백·호호바 등)의 배합 위치와 함량입니다. 전성분 1번이 식물성 오일 하나뿐이면 100% 단일 오일로 봤고, 실리콘 베이스 제품은 식물성 오일이 몇 번째에 오는지와 함량 표기를 함께 적었습니다.",
    },
    intro:
      "이름에 ‘아르간 오일’이 들어가도 100% 아르간인 제품은 드뭅니다. ① 전성분이 식물성 오일 하나뿐인 100% 단일 오일 ② 사이클로펜타실록산·다이메티콘 베이스에 식물성 오일을 얹은 실리콘 세럼 ③ 미네랄오일·에스터 베이스에 동백오일을 넣은 제품이 같은 ‘헤어 오일’로 팔립니다. 그래서 ① 배송비 포함 100ml당 값 ② 식물성 오일 배합 위치(4점)·함량 표기(2점)·전성분 공개(2점)·무향(1점)·열보호(1점)를 더한 성분·스펙 점수(최대 10점) ③ 점수 1점당 결제금액을 나란히 뒀습니다. 이 점수는 제품 표기·정보 공개 충실도 기준이며 모발 개선 효과를 보증하지 않습니다. 전성분을 공개하지 않았거나 품절로 실결제가를 확인할 수 없는 제품은 하단 ‘제외(확인 필요)’로 뺐습니다. 가격은 2026년 12월 19일 다나와·에누리·공식몰·오픈마켓·아이허브에서 배송비 포함 금액으로 확인했습니다.",
    banner: {
      title: "‘퓨어 아르간’의 함량은 5.6%일 수도 있습니다 — 전성분 순서부터 보세요",
      body: "모로칸오일은 사이클로메티콘·다이메티콘이 1~2번이고 아르간커넬오일은 3번입니다. 헤나킹 퓨어 아르간 오일은 전성분에 아르간커넬오일이 56,000ppm(5.6%)으로 적혀 있습니다. 반면 전성분이 ‘호호바씨오일 100%’ ‘아르간커넬오일 100%’처럼 하나뿐인 제품은 향료도 실리콘도 없습니다. 같은 100ml라도 6,150원부터 97,440원까지 벌어지므로, 먼저 전성분 1번이 무엇인지 확인하세요.",
      tone: "warn",
    },
    filters: [
      { id: "all", label: "전체 비교" },
      { id: "pure", label: "100% 식물성 오일만" },
      { id: "silicone", label: "실리콘 베이스만" },
      { id: "nofragrance", label: "무향만" },
      { id: "heat", label: "열보호 표기" },
    ],
    defaultFilter: "all",
    filterNotes: {
      all: "배송비 포함 100ml당 값이 낮은 순으로 정렬했습니다. 성분·실결제가가 확인되지 않은 제품은 맨 아래 ‘제외(확인 필요)’로 뺐습니다.",
      pure: "전성분이 식물성 오일 하나뿐인 100% 단일 오일만 남겼습니다. 향료·실리콘·보존제가 없습니다.",
      silicone: "사이클로펜타실록산·다이메티콘·다이메티콘올 같은 실리콘 오일이 전성분 앞쪽(1~2번)에 오는 제품만 모았습니다.",
      nofragrance: "향료가 들어가지 않은 무향 제품만 남겼습니다. 100% 단일 오일과 무향 세럼입니다.",
      heat: "드라이어·고데기 등의 열로부터 보호한다고 표기한 제품만 남겼습니다. 열보호를 숫자(℃)로 밝힌 제품은 케라스타즈뿐입니다.",
    },
    valueNote:
      "성분·스펙 점수 1점을 얻는 데 드는 결제금액입니다. 식물성 오일이 전성분 앞쪽에 오고 함량·전성분을 밝힌 제품일수록 점수가 높아, 정보를 많이 공개한 제품이 유리해집니다. 이 점수는 표기·정보 공개 충실도 기준이며 모발 개선 효과를 보증하지 않습니다. 전성분을 공개하지 않았거나 품절로 실결제가를 확인할 수 없는 제품은 이 순위에서 빼고 번호 없이 아래에 따로 모았습니다.",
    contentSortNote:
      "식물성 오일 중심도(전성분 1번 식물성 오일 4점 · 2~5번 3점 · 6~15번 2점 · 그 뒤 또는 함량만 1점) → 핵심 오일 함량 표기(100% 단일 또는 10% 이상 표기 2점 · 함량 미표기 또는 10% 미만 표기 1점) → 전성분 공개(전체 2점 · 주요 성분만 1점) → 무향 1점 → 열보호 표기 1점을 더해 최대 10점으로 매기고, 높은 점수 순입니다. 점수가 같으면 핵심 오일 함량이 높은 제품, 그것도 같으면 100ml당 값이 낮은 순입니다.",
    expandLabel: "전체",
    rankLabels: { content: "고스펙" },
    rankNotes: {
      price: "배송비 포함 100ml당 값이 낮은 순",
      content: "식물성 오일 배합 위치·함량·전성분 공개·무향·열보호를 점수화한 성분·스펙 점수 순 (최대 10점)",
      value: "성분·스펙 점수 1점당 결제금액이 낮은 순 (싼 제품이 1위가 아닙니다)",
    },
    safetyLegend: [
      {
        label: "비교 가능",
        desc: "전성분이 공개돼 식물성 오일 배합 위치와 실리콘·향료·열보호 표기를 확인해 점수에 넣은 제품입니다.",
        tone: "ok",
      },
      {
        label: "정보 부족",
        desc: "전성분은 있지만 오일 함량(%), 열보호 표기가 없는 제품입니다. 점수는 낮지만 순위에 올립니다.",
        tone: "warn",
      },
      {
        label: "순위 제외",
        desc: "전성분을 공개하지 않았거나, 공식몰 품절로 실결제가를 확인할 수 없는 제품은 ‘확인 필요’로 빼고 번호를 주지 않습니다.",
        tone: "out",
      },
    ],
    excludedTitle: "제외(확인 필요) · 성분·실결제가가 확인되지 않은 3종 (모든 순위에서 뺐습니다)",
    excludedNote:
      "전성분 목록을 공개하지 않아 식물성 오일 함량·실리콘 비중을 확인할 수 없거나, 공식몰 품절로 현재 실결제가를 확인할 수 없는 제품입니다. 번호는 매기지 않았지만 확인한 값과 이유는 그대로 적었으니, 구매 전 판매자에게 전성분과 현재 판매가를 확인하세요.",
    formGuide: HAIR_OIL_GUIDE,
  },
  {
    id: "potato-chips",
    index: "19",
    kicker: "오리지널 · 생감자 vs 성형",
    title: "감자칩 (오리지널·생감자 비교)",
    shortTitle: "감자칩",
    unit: "weight",
    selling: { basis: 100, measure: "g", label: "100g당" },
    activeBasis: { basis: 1, measure: "점", label: "점", short: "스펙" },
    activeLabel: "성분·스펙 점수 1점당 결제금액",
    content: {
      label: "성분·스펙 점수",
      short: "성분·스펙",
      note: "맛 시즈닝 제품을 제외한 오리지널(솔트) 감자칩만 대상으로, ① 원감자 형태·함량(4점) ② 오일 종류(3점) ③ 전성분 단순성(2점) ④ 100g당 나트륨(1점)을 더한 최대 10점입니다. 제품 표기·정보 공개 충실도 기준이며 건강 효과를 보증하지 않습니다.",
    },
    intro:
      "맛을 낸 조미 시즈닝 제품을 제외한 오리지널(솔트) 감자칩만 비교합니다. 같은 오리지널이라도 생감자를 얇게 썰어 튀긴 제품과 감자플레이크에 전분을 섞어 성형한 제품은 원료부터 다르고, 튀김 기름도 팜올레인유·해바라기유·올리브유·아보카도유까지 벌어집니다. 그래서 ① 원감자 형태·함량(4점) ② 오일 종류(3점) ③ 전성분 단순성(2점) ④ 100g당 나트륨(1점)을 더한 성분·스펙 점수(최대 10점)와 배송비 포함 100g당 가격을 나란히 뒀습니다. 포카칩 오리지널도 ‘생감자 90%’ 뒤에 합성향료가 들어가고, 커클랜드 케틀칩은 감자 67%지만 오일·소금 외 첨가물이 없어 점수가 갈립니다. 식감 기준으로 케틀칩(소량 배치 저온 튀김·두껍고 단단한 칩)과 얇은 칩(얇게 썬 일반 슬라이스 칩)을 배지로 구분했고, ‘얇은 칩만’ 필터로 케틀칩을 빼고 볼 수 있습니다. 감자플레이크로 성형한 프링글스·노브랜드 감자칩·굿크리스프는 오리지널이어도 같은 저울이 아니어서 하단 참고로 뺐습니다. 가격은 2026년 12월 22일 에누리닷컴·다나와·코스트코·G마켓·크로켓·공식몰에서 배송비 포함 금액으로 확인했습니다.",
    banner: {
      title: "‘오리지널’이라도 생감자 90%와 감자플레이크 성형은 다릅니다",
      body: "조미 시즈닝 제품을 제외한 오리지널(솔트) 감자칩만 비교합니다. 프링글스·노브랜드 감자칩·굿크리스프처럼 감자플레이크에 전분·유화제를 섞어 성형한 제품은 오리지널이어도 생감자칩과 원료·함량이 달라 순위에서 뺐습니다. 국내 생감자 오리지널 대부분은 팜올레인유(또는 미강유+팜유)로 튀겨 오일 점수가 0점이고, 아보카도유·올리브유로 튀긴 수입 오리지널만 3점을 받습니다.",
      tone: "warn",
    },
    filters: [
      { id: "all", label: "전체 비교" },
      { id: "thin", label: "얇은 칩만" },
      { id: "fresh", label: "생감자만" },
      { id: "cleanoil", label: "클린오일" },
      { id: "simple", label: "무첨가" },
    ],
    defaultFilter: "all",
    filterNotes: {
      all: "조미 시즈닝 제품을 제외한 오리지널(솔트) 감자칩만 모아 배송비 포함 100g당 가격이 낮은 순으로 정렬했습니다. 감자플레이크·전분으로 성형한 제품은 맨 아래 참고로 뺐습니다.",
      thin: "케틀칩(소량 배치 저온 튀김·두껍고 단단한 식감)을 빼고 얇게 썬 일반 슬라이스 칩만 남겼습니다. 포카칩·수미칩·포테토칩·생생감자칩 같은 국내 생감자 오리지널과 레이즈 클래식·토레스·라치나타 같은 얇은 수입 칩이 여기에 속하고, 커클랜드·볼더캐년·케틀 브랜드·시에테 케틀칩은 빠집니다.",
      fresh: "생감자를 얇게 썰어 튀긴 오리지널 제품만 남겼습니다. 감자플레이크·전분으로 성형한 제품은 빠집니다.",
      cleanoil: "아보카도유·올리브유로 튀긴 오리지널 제품만 남겼습니다. 해바라기·홍화유(2점)나 팜올레인유(0점)보다 오일 점수가 높습니다.",
      simple: "감자·오일·소금 외에 향료·조미료·전분·유화제가 없는 제품만 남겼습니다.",
    },
    valueNote:
      "성분·스펙 점수 1점을 얻는 데 드는 결제금액입니다. ① 원감자 형태·함량(생감자 90% 이상 4점 · 80~89% 3점 · 60~79% 2점 · 성형 0점) ② 오일(아보카도·올리브 3점 · 해바라기·홍화 2점 · 옥수수·카놀라·미강 1점 · 팜올레인유 0점) ③ 전성분 단순성(감자·오일·소금뿐 2점 · 단순 조미 1점 · 합성향료·MSG·감미료·유화제 0점) ④ 100g당 나트륨(300mg 이하 1점 · 301~450mg 0.5점 · 451mg 이상 0점)을 더한 최대 10점입니다. 이 점수는 제품 표기·정보 공개 충실도 기준이며 건강 효과를 보증하지 않습니다. 품절 등으로 실결제가를 확인할 수 없는 제품은 이 순위에서 빼고 번호 없이 아래에 따로 모았습니다.",
    contentSortNote:
      "성분·스펙 점수(최대 10점)가 높은 순입니다. 점수가 같으면 100g당 나트륨이 낮은 제품, 그것도 같으면 100g당 값이 낮은 순입니다. 가격은 맨 마지막에만 봅니다.",
    expandLabel: "전체",
    rankLabels: { content: "고스펙" },
    rankNotes: {
      price: "배송비 포함 100g당 값이 낮은 순",
      content: "원감자 형태·함량·오일·전성분 단순성·나트륨을 점수화한 성분·스펙 점수 순 (최대 10점)",
      value: "성분·스펙 점수 1점당 결제금액이 낮은 순 (싼 제품이 1위가 아닙니다)",
    },
    safetyLegend: [
      {
        label: "비교 가능",
        desc: "생감자를 얇게 썰어 튀긴 오리지널 제품으로, 전성분·오일·나트륨을 확인해 순위에 올렸습니다.",
        tone: "ok",
      },
      {
        label: "점수 낮음",
        desc: "팜유로 튀기거나 합성향료·첨가물이 들어가 점수가 낮게 계산됩니다. 순위에는 올립니다.",
        tone: "warn",
      },
      {
        label: "순위 제외",
        desc: "감자플레이크·전분으로 성형한 제품은 참고로, 품절로 실결제가를 확인할 수 없는 제품은 ‘제외(확인 필요)’로 뺐습니다.",
        tone: "out",
      },
    ],
    cautionTitle: "참고 · 성형감자칩 (감자플레이크·전분 베이스 — 순위 제외)",
    cautionNote:
      "감자플레이크에 전분·유화제를 섞어 반죽한 뒤 성형해 튀긴 오리지널 제품입니다. 맛은 오리지널(솔트)이지만 생감자를 얇게 썬 감자칩과 원료·함량이 달라 최저가·고스펙·진짜가성비 순위에서 뺐습니다. 가격만 보고 고르실 때 참고하세요.",
    cautionRowHint: "성형감자(감자플레이크·전분)라 순위에서 뺐습니다 ↓",
    cautionRankLabel: "참고",
    excludedTitle: "제외(확인 필요) · 품절로 실결제가를 확인할 수 없는 2종 (모든 순위에서 뺐습니다)",
    excludedNote:
      "감자·아보카도유·천일염(또는 감자·식물성유지·천일염)뿐인 오리지널이지만, 2026-12-22 기준 국내 구매처가 품절(재입고일 미정)이라 실결제가를 확인할 수 없어 번호를 매기지 않았습니다. 재고가 확인되면 순위에 올리겠습니다.",
    formGuide: POTATO_CHIP_GUIDE,
  },
  {
    id: "olive-oil-evoo",
    index: "20",
    kicker: "생식용 · 엑스트라버진",
    title: "올리브유 (생식용·엑스트라버진)",
    shortTitle: "올리브유 생식용",
    unit: "volume",
    selling: { basis: 100, measure: "ml", label: "100ml당" },
    activeBasis: { basis: 1, measure: "점", label: "점", short: "스펙" },
    activeLabel: "성분·스펙 점수 1점당 결제금액",
    content: {
      label: "성분·스펙 점수",
      short: "성분·스펙",
      note: "샐러드·드레싱·공복 음용처럼 생으로 먹는 엑스트라버진 올리브유만 대상으로, ① 산도(3점) ② 냉압착·저온 추출 표기(2점) ③ 품종·원산지(2점) ④ 용기(차광 유리 2 · 유리 1.5 · 플라스틱 0점) ⑤ 유기농·PDO/IGP 인증(1점)을 더한 최대 10점입니다. 제품 표기·정보 공개 충실도 기준이며 건강 효과를 보증하지 않습니다.",
    },
    intro:
      "샐러드·드레싱에 두르거나 공복에 한 숟가락씩 먹는 생식용은 엑스트라버진 올리브유입니다. 같은 엑스트라버진이라도 산도가 0.22%와 0.5%로 갈리고, 냉압착(COLD EXTRACTED) 표기가 있는 제품과 ‘압착올리브유 100%’만 적힌 제품, 차광 유리병과 투명 유리병·플라스틱이 다릅니다. 그래서 ① 산도(0.2% 이하 3 · 0.21~0.3% 2.5 · 0.31~0.5% 2 · 0.51~0.8% 1.5 · 미표기 1점) ② 냉압착·저온 추출 표기(2점) ③ 품종·원산지(단일 품종 2 · 단일 원산지 1.5 · 혼합 1점) ④ 용기(차광 유리 2 · 유리 1.5 · 플라스틱 0점) ⑤ 유기농·PDO/IGP 인증(1점)을 더한 성분·스펙 점수(최대 10점)와 배송비 포함 100ml당 가격을 나란히 뒀습니다. 퓨어(정제+압착)와 포마스(올리브박), 다국적 혼합유는 생식용 저울이 아니어서 이 품목에서 빼고 ‘올리브유(튀김·고열 조리용)’ 품목에 따로 두었습니다. 가격은 2026년 12월 24일 코스트코·다나와·에누리·마켓컬리·G마켓·공식몰에서 배송비 포함 금액으로 확인했습니다.",
    banner: {
      title: "같은 엑스트라버진이라도 산도 0.22%·냉압착·차광 유리병인지가 점수를 가릅니다",
      body: "엑스트라버진은 산도 0.8% 이하가 기준이지만 시중 제품은 0.22%(폰타나)부터 0.8% 미만(올리타리아)·최대 0.5%(커클랜드)까지 벌어집니다. ‘압착올리브유 100%’만으로는 냉압착인지 알 수 없어 COLD EXTRACTED·냉압착·저온 압착 표기가 있어야 점수를 줬고, 빛에 취약한 투명 유리병(커클랜드 시유라나·데체코)과 플라스틱(오뚜기)은 차광 유리병보다 낮게 봤습니다. 플라스틱·퓨어·포마스 제품은 생식용 순위에서 아예 빼 두었습니다.",
      tone: "info",
    },
    filters: [
      { id: "all", label: "전체 비교" },
      { id: "lowacid", label: "저산도 0.3% 이하" },
      { id: "cold", label: "냉압착" },
      { id: "darkglass", label: "차광 유리" },
      { id: "certified", label: "유기농·PDO" },
    ],
    defaultFilter: "all",
    filterNotes: {
      all: "생식용 엑스트라버진 올리브유만 모아 배송비 포함 100ml당 가격이 낮은 순으로 정렬했습니다. 퓨어·포마스·혼합유는 이 품목에서 뺐습니다.",
      lowacid: "산도 0.3% 이하로 표기된 저산도 엑스트라버진만 남겼습니다.",
      cold: "냉압착·저온 추출(COLD EXTRACTED) 표기가 있는 제품만 남겼습니다.",
      darkglass: "짙은 차광 유리병 제품만 남겼습니다. 투명 유리병·플라스틱은 빠집니다.",
      certified: "유기농 인증 또는 PDO·IGP 원산지 보호 표기가 있는 제품만 남겼습니다.",
    },
    valueNote:
      "성분·스펙 점수 1점을 얻는 데 드는 결제금액(100ml당 가격 ÷ 점수)입니다. ① 산도(0.2% 이하 3 · 0.21~0.3% 2.5 · 0.31~0.5% 2 · 0.51~0.8% 1.5 · 미표기 1점) ② 냉압착·저온 추출 표기(2점 · 미표기 1점) ③ 품종·원산지(단일 품종 2 · 단일 원산지 1.5 · 혼합 1점) ④ 용기(차광 유리 2 · 유리 1.5 · 플라스틱 0점) ⑤ 유기농·PDO/IGP 인증(1점)을 더한 최대 10점입니다. 이 점수는 제품 표기·정보 공개 충실도 기준이며 건강 효과를 보증하지 않습니다.",
    contentSortNote:
      "성분·스펙 점수(최대 10점)가 높은 순입니다. 점수가 같으면 산도 점수가 높은 제품, 그것도 같으면 100ml당 값이 낮은 순입니다.",
    expandLabel: "전체",
    rankLabels: { content: "고스펙" },
    rankNotes: {
      price: "배송비 포함 100ml당 값이 낮은 순",
      content: "산도·냉압착·품종·원산지·용기·인증을 점수화한 성분·스펙 점수 순 (최대 10점)",
      value: "성분·스펙 점수 1점당 결제금액이 낮은 순 (싼 제품이 1위가 아닙니다)",
    },
    formGuide: OLIVE_OIL_EVOO_GUIDE,
  },
  {
    id: "olive-oil-frying",
    index: "21",
    kicker: "튀김·고열 조리용 · 퓨어·포마스",
    title: "올리브유 (튀김·고열 조리용)",
    shortTitle: "올리브유 튀김용",
    unit: "volume",
    selling: { basis: 100, measure: "ml", label: "100ml당" },
    activeBasis: { basis: 1, measure: "점", label: "점", short: "스펙" },
    activeLabel: "성분·스펙 점수 1점당 결제금액",
    content: {
      label: "성분·스펙 점수",
      short: "성분·스펙",
      note: "튀김·부침·볶음용으로 파는 퓨어·라이트·포마스 올리브유만 대상으로, ① 등급·발연점(퓨어·라이트 3 · 포마스 2 · 엑스트라버진 1점) ② 정제·추출 투명 표기(퓨어: 정제+압착 비율 공개 2 · 미공개 1 · 포마스 1점) ③ 용기(차광 유리·캔 2 · 유리 1.5 · 플라스틱 0.5점) ④ 원산지(단일 2 · 혼합 1점) ⑤ HACCP 등 표기(1점)를 더한 최대 10점입니다. 제품 표기·정보 공개 충실도 기준이며 건강 효과를 보증하지 않습니다.",
    },
    intro:
      "튀김·부침처럼 고온으로 오래 가열할 때는 정제 과정을 거친 올리브유가 맞습니다. ‘퓨어’는 최상급이 아니라 정제올리브유에 압착올리브유를 섞은 조리용 등급이고(정제 95%+압착 5%부터 정제 80%+압착 20%까지), ‘포마스’는 압착 후 남은 올리브박에서 기름을 추출해 정제한 등급입니다. 포마스는 잔여 과육을 용매(헥산 등)로 추출한 뒤 정제하는 공정이 일반적이지만 국내 한글 표기에는 ‘정제포마스올리브유’로만 적혀 용매 추출 여부가 별도로 표시되지 않습니다. 그래서 ① 등급·발연점(퓨어·라이트 3 · 포마스 2 · 엑스트라버진 1점) ② 정제·추출 투명 표기(퓨어: 정제+압착 비율 공개 2 · 비율 미공개 1 · 포마스 1점) ③ 용기(차광 유리·캔 2 · 유리 1.5 · 플라스틱 0.5점) ④ 원산지(단일 2 · 혼합 1점) ⑤ HACCP 등 표기(1점)를 더한 성분·스펙 점수(최대 10점)와 배송비 포함 100ml당 가격을 나란히 뒀습니다. 발연점이 낮은 엑스트라버진(해표 압착 올리브유 등)은 이 품목 순위에서 빼고 맨 아래 참고로만 두었습니다. 가격은 2026년 12월 24일 다나와·에누리·마켓컬리·G마켓·공식몰에서 배송비 포함 금액으로 확인했습니다.",
    banner: {
      title: "‘퓨어’는 최상급이 아니라 정제+압착 혼합, ‘포마스’는 올리브박에서 뽑은 기름입니다",
      body: "퓨어 올리브유는 정제올리브유 80~95%에 압착올리브유를 섞어 발연점을 높인 조리용 등급입니다. 포마스는 올리브를 압착한 뒤 남은 과육(올리브박)에서 기름을 추출해 정제한 것으로, 값이 가장 싸지만 용매 추출 여부가 라벨에 별도로 적혀 있지 않습니다. ‘올리브유 100%’라고만 적힌 제품도 등급이 퓨어인지 포마스인지, 정제 비율이 몇 %인지까지 확인해야 제대로 비교한 것입니다. 발연점이 낮은 엑스트라버진은 튀김용 순위에서 빼고 참고로만 두었습니다.",
      tone: "warn",
    },
    filters: [
      { id: "all", label: "전체 비교" },
      { id: "pure", label: "퓨어·라이트" },
      { id: "pomace", label: "포마스" },
      { id: "darkglass", label: "차광 유리·캔" },
      { id: "big", label: "2L 이상 대용량" },
    ],
    defaultFilter: "all",
    filterNotes: {
      all: "튀김·고열 조리용 퓨어·라이트·포마스 올리브유만 모아 배송비 포함 100ml당 가격이 낮은 순으로 정렬했습니다. 엑스트라버진은 맨 아래 참고로 뺐습니다.",
      pure: "정제올리브유에 압착올리브유를 섞은 퓨어·라이트 등급만 남겼습니다. 포마스·엑스트라버진은 빠집니다.",
      pomace: "올리브박에서 기름을 추출해 정제한 포마스 등급만 남겼습니다. 값은 가장 싸지만 등급은 퓨어보다 낮습니다.",
      darkglass: "빛을 막는 차광 유리병·캔 제품만 남겼습니다. 투명·옅은 유리병과 플라스틱은 빠집니다.",
      big: "2L 이상 대용량 구성만 남겼습니다. 올리타리아 퓨어 5L 캔이 여기에 해당합니다.",
    },
    valueNote:
      "성분·스펙 점수 1점을 얻는 데 드는 결제금액(100ml당 가격 ÷ 점수)입니다. ① 등급·발연점(퓨어·라이트 3 · 포마스 2 · 엑스트라버진 1점) ② 정제·추출 투명 표기(퓨어: 정제+압착 비율 공개 2 · 비율 미공개 1 · 포마스 1점) ③ 용기(차광 유리·캔 2 · 유리 1.5 · 플라스틱 0.5점) ④ 원산지(단일 2 · 혼합 1점) ⑤ HACCP 등 표기(1점)를 더한 최대 10점입니다. 포마스의 용매 추출 여부는 국내 라벨에 별도로 적혀 있지 않아 투명 표기 점수를 낮게 주었습니다. 이 점수는 제품 표기·정보 공개 충실도 기준이며 건강 효과를 보증하지 않습니다.",
    contentSortNote:
      "성분·스펙 점수(최대 10점)가 높은 순입니다. 점수가 같으면 100ml당 값이 낮은 순입니다. 가격은 맨 마지막에만 봅니다.",
    expandLabel: "전체",
    rankLabels: { content: "고스펙" },
    rankNotes: {
      price: "배송비 포함 100ml당 값이 낮은 순",
      content: "등급·정제 표기·용기·원산지·인증을 점수화한 성분·스펙 점수 순 (최대 10점)",
      value: "성분·스펙 점수 1점당 결제금액이 낮은 순 (싼 제품이 1위가 아닙니다)",
    },
    cautionTitle: "참고 · 엑스트라버진(압착올리브유 100% — 발연점이 낮아 순위 제외)",
    cautionNote:
      "해표 압착 올리브유는 엑스트라버진(압착올리브유 100%)입니다. 100ml당 1,184원으로 이 품목에서 가장 싸지만 엑스트라버진은 발연점이 퓨어보다 낮아 반복 튀김·고온 조리에는 맞지 않고, 플라스틱 용기입니다. 가격만 보고 고를 때 참고로만 두었습니다. 생식·드레싱용 엑스트라버진은 ‘올리브유(생식용·엑스트라버진)’ 품목에서 비교합니다.",
    cautionRowHint: "엑스트라버진(생식용)이라 튀김 순위에서 뺐습니다 ↓",
    cautionRankLabel: "참고",
    formGuide: OLIVE_OIL_FRY_GUIDE,
  },
  {
    id: "fisetin",
    index: "22",
    kicker: "플라보노이드 · 캡슐",
    title: "피세틴 (Fisetin) 캡슐·정",
    shortTitle: "피세틴",
    unit: "weight",
    // 병마다 총 피세틴이 240mg~15,000mg까지 달라도 총 피세틴 mg으로 환산해 피세틴 100mg당 하나의 단위로 비교한다
    selling: { basis: 100, measure: "mg", label: "피세틴 100mg당" },
    activeBasis: { basis: 100, measure: "mg", label: "100mg당", short: "순수 피세틴" },
    content: {
      label: "1회 피세틴 함량",
      short: "피세틴",
      note: "앞면 숫자가 2캡슐 합계이거나, ‘바이오피세틴 고유혼합물 44.5mg’처럼 복합물 총량만 적은 경우가 있습니다. 라벨에서 순수 피세틴 mg을 읽어 1회 피세틴 mg과 병당 총 피세틴 mg으로 다시 계산했습니다.",
    },
    intro:
      "피세틴 캡슐은 같은 100mg이라도 병당 30캡슐과 90캡슐이 섞여 있고, 앞면 ‘500mg’이 2캡슐 합계이거나 98% 추출물 총량인 제품도 있습니다. 라벨의 순수 피세틴 mg을 읽어 병당 총 피세틴으로 환산한 뒤, 배송비 포함 피세틴 100mg당 결제금액으로 줄 세웠습니다. 효능 순위가 아니라 가격 순위이며, ‘노화 역전·수명 연장’ 주장이 사람 임상에서 입증되지 않았다는 팩트 체크와 고용량(세놀리틱) 연구 프로토콜 안내를 위에 고정해 두었습니다. 국내 ‘파이토 피세틴’ 제품 상당수는 라임추출분말 총량만 적고 순수 피세틴 함량을 밝히지 않아 이 순위에서 뺐습니다. 가격은 2026년 12월 26일 아이허브·11번가·에누리·G마켓·옥션·롯데ON에서 배송비 포함 금액으로 확인했습니다.",
    banner: {
      title: "‘노화 역전·수명 연장’은 아직 사람 임상에서 입증되지 않았습니다",
      body: "2026년 9월 Nutrients 리뷰가 피세틴 등록 임상시험 34건을 분석한 결과, 완료돼 결과가 공개된 사람 시험은 4건뿐이고 소규모·탐색적 설계라 노화 억제·질환 예방 효능과 장기 고용량 안전성은 확립되지 않았습니다. 체중 1kg당 하루 20mg을 이틀 먹고 1개월 쉬는 고용량 요법은 메이요 클리닉 등이 임상시험에서 검증 중인 연구 프로토콜이지 시판 제품의 복용 지침이 아닙니다. 그래도 검토한다면 ‘피세틴 500mg’ 같은 앞면 숫자가 아니라 라벨의 순수 피세틴 mg으로 100mg당 가격을 비교하세요.",
      tone: "warn",
    },
    factCheck: FISETIN_FACT_CHECK,
    filters: [
      { id: "all", label: "전체 비교" },
      { id: "single", label: "피세틴 단일 성분만" },
      { id: "novusetin", label: "노부세틴 원료" },
    ],
    defaultFilter: "all",
    filterNotes: {
      all: "피세틴 캡슐·정을 모두 모아 배송비 포함 피세틴 100mg당 가격이 낮은 순으로 정렬했습니다. 1회 피세틴 함량은 각 행에 따로 적었습니다.",
      single: "피세틴 외에 다른 유효성분(갈락토만난·비타민C·바이오페린 등)이 섞인 제품을 빼고, 피세틴 단일 성분 캡슐만 남겼습니다.",
      novusetin: "살크연구소 라이선스 원료 ‘노부세틴(Novusetin, Rhus succedanea)’을 쓴 제품만 남겼습니다.",
    },
    valueNote:
      "병당 총 피세틴 mg으로 나눈 피세틴 100mg당 단가입니다. 1회 함량이 아니라 실제 피세틴에 얼마를 내는지 보여 주는 숫자이고, 이 품목에서는 판매 단가와 같은 기준입니다.",
    contentSortNote:
      "1캡슐 기준 순수 피세틴 mg(최대 30점) + 추출물 순도 %(10점) + 원료 브랜드·원산지(Novusetin™·BeFisetin 등, 25점) + 제3자 품질 인증·시험(20점) + 부원료·첨가물 클린도(15점) = 100점 만점 ‘영양제 스펙 점수’ 순입니다. ‘추출물 500mg’처럼 원료량만 적힌 제품은 순수 피세틴으로 환산해 감점합니다. 동점이면 순수 함량(mg) → 인증 개수 → 판매 단가 순이며, 표기되지 않은 항목은 0점입니다.",
    rankLabels: { content: "고스펙" },
    expandLabel: "전체",
    rankNotes: {
      price: "배송비 포함 피세틴 100mg당 결제금액이 낮은 순",
      content: "1캡슐 기준 순수 피세틴·트랜스-레스베라트롤 mg + 순도 % + 원료 브랜드·원산지 + 인증·시험 + 첨가물을 더한 100점 영양제 스펙 점수 순 (동점이면 순수 함량 → 인증 개수 → 가격)",
      value: "병당 총 피세틴 mg으로 환산한 100mg당 결제금액이 낮은 순",
    },
    benefits: BENEFITS_FISETIN,
  },
  {
    id: "resveratrol",
    index: "23",
    kicker: "폴리페놀 · 트랜스-레스베라트롤",
    title: "레스베라트롤 (Resveratrol) 캡슐",
    shortTitle: "레스베라트롤",
    unit: "weight",
    // 병마다 총 트랜스-레스베라트롤이 2,400mg~63,000mg까지 달라도 총 트랜스-레스베라트롤 mg으로 환산해 100mg당 하나의 단위로 비교한다
    selling: { basis: 100, measure: "mg", label: "트랜스-레스베라트롤 100mg당" },
    activeBasis: { basis: 100, measure: "mg", label: "100mg당", short: "순수 트랜스-레스베라트롤" },
    content: {
      label: "1회 트랜스-레스베라트롤",
      short: "트랜스-레스베라트롤",
      note: "‘레스베라트롤 600mg’이 호장근 추출물(복합물) 총량이거나 50% 트랜스 환산인 경우가 있습니다. 라벨에서 순수 트랜스-레스베라트롤 mg을 읽어 1회 mg과 병당 총 mg으로 다시 계산했습니다.",
    },
    intro:
      "레스베라트롤 캡슐은 앞면 숫자만으로 비교하면 실제 트랜스-레스베라트롤 양을 놓치기 쉽습니다. ‘600mg’이 호장근 추출물 복합물 총량이거나 50% 트랜스 환산인 제품(나우푸드 200·350, 닥터스베스트 200), ‘레스베라트롤 엘리트’처럼 복합물 222mg 중 실제 트랜스-레스베라트롤이 40mg뿐인 제품까지 라벨의 순수 트랜스-레스베라트롤 mg으로 다시 계산했습니다. 효능 순위가 아니라 배송비 포함 트랜스-레스베라트롤 100mg당 가격 순위이며, 수명 연장·SIRT1 활성화 주장이 사람 임상에서 입증되지 않았다는 팩트 체크를 위에 고정해 두었습니다. 가격은 2026년 12월 26일 아이허브·11번가·에누리·G마켓·롯데ON에서 확인했습니다.",
    banner: {
      title: "수명 연장·SIRT1 활성화 주장은 사람 임상에서 입증되지 않았습니다",
      body: "2009년 SIRT1 활성화는 형광 표지 인공 펩타이드가 만든 실험 오류였고, 2025년 무작위 대조시험 11개 메타분석에서도 사람의 SIRT1 유전자·단백질·혈중 수치는 유의하게 오르지 않았습니다. 2025년 회색쥐여우원숭이 33마리 연구는 전체 사망률·최대 수명을 늘리지 못했고, 2026년 45개 메타분석 종합에서도 높은 확실성 근거는 허리둘레(−0.80cm)·제2형 당뇨 혈압·과체중 성인 총콜레스테롤 같은 대리지표뿐이었습니다. 그래도 검토한다면 ‘레스베라트롤 600mg’ 같은 앞면 숫자가 아니라 라벨의 트랜스-레스베라트롤 mg으로 100mg당 가격을 비교하세요.",
      tone: "warn",
    },
    factCheck: RESVERATROL_FACT_CHECK,
    filters: [
      { id: "all", label: "전체 비교" },
      { id: "single", label: "트랜스-레스베라트롤 단일 성분만" },
      { id: "verite", label: "Veri-te 원료" },
      { id: "complex", label: "복합 제제" },
    ],
    defaultFilter: "all",
    filterNotes: {
      all: "레스베라트롤 캡슐을 모두 모아 배송비 포함 트랜스-레스베라트롤 100mg당 가격이 낮은 순으로 정렬했습니다. 1회 트랜스-레스베라트롤 함량은 각 행에 따로 적었습니다.",
      single: "트랜스-레스베라트롤 외에 다른 유효성분(포도씨 추출물·퀘르세틴·NR 등)을 보태지 않은 단일 성분 제품만 남겼습니다.",
      verite: "이탈리아산 발효 유래 ‘Veri-te’ 트랜스-레스베라트롤 원료를 쓴 제품만 남겼습니다.",
      complex: "트랜스-레스베라트롤 외에 퀘르세틴·NR·포도씨 추출물·폴리페놀 블렌드 등을 함께 넣은 복합 제제만 남겼습니다.",
    },
    valueNote:
      "병당 총 트랜스-레스베라트롤 mg으로 나눈 트랜스-레스베라트롤 100mg당 단가입니다. 1회 함량이 아니라 실제 트랜스-레스베라트롤에 얼마를 내는지 보여 주는 숫자이고, 이 품목에서는 판매 단가와 같은 기준입니다.",
    contentSortNote:
      "1캡슐 기준 순수 트랜스-레스베라트롤 mg(최대 30점) + 추출물 순도 %(10점) + 원료 브랜드·원산지(Veri-te™ 등, 25점) + 제3자 품질 인증·시험(20점) + 부원료·첨가물 클린도(15점) = 100점 만점 ‘영양제 스펙 점수’ 순입니다. 복합물 총량만 적힌 제품은 순수 트랜스-레스베라트롤로 환산해 감점합니다. 동점이면 순수 함량(mg) → 인증 개수 → 판매 단가 순이며, 표기되지 않은 항목은 0점입니다.",
    rankLabels: { content: "고스펙" },
    expandLabel: "전체",
    rankNotes: {
      price: "배송비 포함 트랜스-레스베라트롤 100mg당 결제금액이 낮은 순",
      content: "1캡슐 기준 순수 피세틴·트랜스-레스베라트롤 mg + 순도 % + 원료 브랜드·원산지 + 인증·시험 + 첨가물을 더한 100점 영양제 스펙 점수 순 (동점이면 순수 함량 → 인증 개수 → 가격)",
      value: "병당 총 트랜스-레스베라트롤 mg으로 환산한 100mg당 결제금액이 낮은 순",
    },
    benefits: BENEFITS_RESVERATROL,
  },
  {
    id: "avocado-oil",
    index: "24",
    kicker: "비정제 엑스트라버진 · 정제",
    title: "아보카도유 (엑스트라버진·정제)",
    shortTitle: "아보카도유",
    unit: "volume",
    selling: { basis: 100, measure: "ml", label: "100ml당" },
    activeBasis: { basis: 1, measure: "점", label: "점", short: "스펙" },
    activeLabel: "성분·스펙 점수 1점당 결제금액",
    content: {
      label: "성분·스펙 점수",
      short: "성분·스펙",
      note: "아보카도유를 대상으로 ① 유형·등급(엑스트라버진 3 · 버진 2.5 · 퓨어(정제) 2 · 혼합 0점) ② 원물·가공 표기(아보카도 100% + 냉압착·비정제 또는 정제 표기 2점) ③ 원산지·품종(단일 품종 2 · 단일 원산지 1.5 · 혼합·미표기 1점) ④ 용기(짙은 차광 유리 2 · 녹색·투명 유리·캔 1.5 · 플라스틱 0.5점) ⑤ 인증·표기(1점)를 더한 최대 10점입니다. 제품 표기·정보 공개 충실도 기준이며 건강 효과를 보증하지 않습니다.",
    },
    intro:
      "같은 아보카도유라도 냉압착·비정제 엑스트라버진과 압착 후 정제한 퓨어(정제)는 쓰임이 다릅니다. 엑스트라버진은 진한 초록빛과 아보카도 향이 남아 생식·드레싱용이고, 정제유는 맑고 무향이지만 발연점이 260~270℃로 높아 튀김·부침에 맞습니다. 이름의 ‘퓨어(Pure)’는 최상급이 아니라 정제유라는 뜻이고, ‘아보카도오일’ 이름으로 팔리면서 아보카도 51%에 올리브유·해바라기유를 섞은 혼합유(블렌드)도 있어 식품 유형부터 확인해야 합니다. 그래서 ① 유형·등급(엑스트라버진 3 · 버진 2.5 · 퓨어(정제) 2 · 혼합 0점) ② 원물·가공 표기(아보카도 100% + 냉압착·비정제 또는 정제 표기 2 · 100%만 1.5 · 미표기 0.5점) ③ 원산지·품종(단일 품종 2 · 단일 원산지 1.5 · 혼합·미표기 1점) ④ 용기(짙은 차광 유리 2 · 녹색·투명 유리·캔 1.5 · 플라스틱 0.5점) ⑤ 인증·표기(1점)를 더한 성분·스펙 점수(최대 10점)와 배송비 포함 100ml당 가격을 나란히 뒀습니다. 화장·모발용으로 나온 비식용 제품은 순위에서 뺐고, 혼합유는 맨 아래 참고 카드로만 두었습니다. 가격은 2026년 12월 29일 다나와·에누리·코스트코·아이허브·오아시스마켓에서 배송비 포함 금액으로 확인했습니다.",
    banner: {
      title: "‘퓨어’는 정제유, ‘아보카도오일’ 이름이어도 51% 혼합유가 있습니다",
      body: "초슨푸드 퓨어는 코스트코 상품 설명에 ‘압착 후 정제’, 아이허브 표기는 ‘Naturally Refined’이고 발연점이 500°F(약 260℃)입니다. 사보르델수르·백설 유러피안도 정제 아보카도유입니다. 반대로 아보케어 블렌드 프리미엄은 식품 유형이 혼합식용유이고 아보카도오일 51% + 올리브유 25% + 고올레산 해바라기유 24%를 섞은 제품입니다. 병이 짙은 녹색·갈색 유리인지, 원산지·품종(HASS)이 표기됐는지도 점수를 가릅니다.",
      tone: "info",
    },
    filters: [
      { id: "all", label: "전체 비교" },
      { id: "evoo", label: "엑스트라버진(비정제)" },
      { id: "pure", label: "정제(퓨어)" },
      { id: "darkglass", label: "차광 유리" },
    ],
    defaultFilter: "all",
    filterNotes: {
      all: "엑스트라버진(비정제)과 정제(퓨어) 아보카도유를 모두 모아 배송비 포함 100ml당 가격이 낮은 순으로 정렬했습니다. 혼합유(블렌드)는 맨 아래 참고로 뺐습니다.",
      evoo: "냉압착·저온압착·비정제 엑스트라버진 아보카도유만 남겼습니다. 정제(퓨어)는 빠집니다.",
      pure: "압착 후 정제한 퓨어(정제) 아보카도유만 남겼습니다. 엑스트라버진은 빠집니다.",
      darkglass: "짙은 녹색·갈색의 차광 유리병 제품만 남겼습니다. 녹색·투명 유리병은 빠집니다.",
    },
    valueNote:
      "성분·스펙 점수 1점을 얻는 데 드는 결제금액(100ml당 가격 ÷ 점수)입니다. ① 유형·등급(엑스트라버진 3 · 버진 2.5 · 퓨어(정제) 2 · 혼합 0점) ② 원물·가공 표기(2점 · 미표기 0.5점) ③ 원산지·품종(단일 품종 2 · 단일 원산지 1.5 · 혼합·미표기 1점) ④ 용기(짙은 차광 유리 2 · 녹색·투명 유리·캔 1.5 · 플라스틱 0.5점) ⑤ 인증·표기(1점)를 더한 최대 10점입니다. 이 점수는 제품 표기·정보 공개 충실도 기준이며 건강 효과를 보증하지 않습니다.",
    contentSortNote:
      "성분·스펙 점수(최대 10점)가 높은 순입니다. 점수가 같으면 100ml당 값이 낮은 순입니다.",
    expandLabel: "전체",
    rankLabels: { content: "고스펙" },
    rankNotes: {
      price: "배송비 포함 100ml당 값이 낮은 순",
      content: "유형·원물·원산지·용기·인증을 점수화한 성분·스펙 점수 순 (최대 10점)",
      value: "성분·스펙 점수 1점당 결제금액이 낮은 순 (싼 제품이 1위가 아닙니다)",
    },
    cautionTitle: "참고 · 이름만 아보카도유인 혼합유(순위 제외)",
    cautionNote:
      "아보케어 블렌드 프리미엄은 ‘아보카도 오일’ 이름으로 팔리지만 식품 유형이 혼합식용유이고, 아보카도오일 51% + 올리브유 25% + 고올레산 해바라기유 24%를 섞은 제품입니다. 100ml당 1,980원(오아시스 1L 16,800원 + 배송비 3,000원)으로 싸 보이지만 아보카도 순도가 100%가 아니라 아보카도유 순위에서 뺐습니다. G마켓에서는 2L 29,900원 무료배송으로 팔립니다.",
    cautionRowHint: "혼합식용유(아보카도 51%)라 순위에서 뺐습니다 ↓",
    cautionRankLabel: "참고",
    formGuide: AVOCADO_OIL_GUIDE,
  },
  {
    id: "humidifier",
    index: "25",
    kicker: "가열식 · 자연기화식 · 복합식 · 초음파식",
    title: "가습기 (가열식·자연기화식·복합식·초음파식)",
    shortTitle: "가습기",
    unit: "volume",
    selling: { basis: 1, measure: "L", label: "1L당" },
    activeBasis: { basis: 1, measure: "점", label: "점", short: "품질" },
    activeLabel: "품질 점수 1점당 결제금액",
    content: {
      label: "품질 점수",
      short: "품질",
      note: "가습기를 대상으로 ① 방식·살균(가열식 3 · 복합식 2.5 · 자연기화식 2 · 초음파식 1.5, UV살균이 있으면 초음파식 2점) ② 수조 소재(316 스테인리스 2 · 스테인리스 수조 1.5 · 진동자·가열판 등 부분 1 · 미표기·플라스틱 0.5점) ③ 세척·건조(완벽세척+자동건조·자동세척 2 · 1개(+UV) 1.5 · 간편세척 1 · 표기 없음 0.5점) ④ 물통 용량(6L 이상 1 · 4~5.9L 0.75 · 3~3.9L 0.5 · 3L 미만 0.25점) ⑤ 최대 분무량(500cc/h 이상 0.5 · 400~499cc 0.4 · 300~399cc 0.3 · 미표기 0점) ⑥ 필터·유지비(필터 없음 1 · 세척용 필터 0.75 · 교체형 필터 0.5점) ⑦ 안전장치(3개 이상 0.5 · 2개 0.4 · 1개 0.25점)를 더한 최대 10점입니다. 제품 표기·정보 공개 충실도 기준이며 실제 살균력·소음·전기요금을 보증하지 않습니다.",
    },
    intro:
      "가습기는 방식부터 다릅니다. 가열식은 물을 끓여 스팀으로 내보내 백분이 없고 살균에 강하지만 전력(390~800W)이 쓰이고, 자연기화식은 필터에 물을 적셔 바람으로 말리기 때문에 전력이 8~14W로 적은 대신 필터 관리가 필요합니다. 복합식은 초음파 진동자에 가열·UV를 더한 절충형이고, 초음파식은 가장 저렴하지만 수돗물 미네랄 백분과 세균이 함께 분사될 수 있어 통세척·UV 유무를 봐야 합니다. 그래서 대용량 가성비를 가늠하는 물통 1L당 실결제액과 함께, 방식·스테인리스 여부·세척·살균·필터비·소음·안전장치를 최대 10점 품질 점수로 매겨 나란히 뒀습니다. 가격은 2026년 12월 30일 다나와·에누리에서 배송비 포함 금액으로 확인했습니다.",
    banner: {
      title: "‘대용량’만 보고 사면 방식·소재·세척에서 갈립니다",
      body: "같은 4L라도 가열식 올스텐(316) 제품과 초음파 플라스틱 제품은 위생 관리 난이도가 다릅니다. 초음파식은 수돗물의 미네랄이 흰 가루(백분)로 날아다니고 세균이 물방울과 함께 분사될 수 있어 UV살균·통세척 여부를 확인하세요. 가열식은 100℃ 가까운 스팀을 45~65℃로 식혀 내보내는 제품(루메나 85℃→45℃, 조지루시 65℃)이 화상 위험이 적습니다. ‘퓨어·무연·자연기화’ 같은 이름만으로는 방식을 알 수 없어 스펙의 ‘가습방식’을 먼저 보세요.",
      tone: "info",
    },
    filters: [
      { id: "all", label: "전체 비교" },
      { id: "heating", label: "가열식" },
      { id: "evaporative", label: "자연기화식" },
      { id: "hybrid", label: "복합식" },
      { id: "ultrasonic", label: "초음파식" },
      { id: "stainless", label: "스테인리스 수조" },
    ],
    defaultFilter: "all",
    filterNotes: {
      all: "가열식·자연기화식·복합식·초음파식 18종을 모두 모아 배송비 포함 물통 1L당 실결제액이 낮은 순으로 정렬했습니다.",
      heating: "물을 끓여 스팀으로 내보내는 가열식만 남겼습니다. 백분이 없고 살균에 강하지만 소비전력이 390~800W로 큽니다.",
      evaporative: "필터에 물을 적셔 바람으로 증발시키는 자연기화식만 남겼습니다. 전력이 8~14W로 적고 수증기에 세균이 덜 실리지만 필터를 세척·교체해야 합니다.",
      hybrid: "초음파 진동자에 가열·UV·자동건조를 더한 복합식만 남겼습니다.",
      ultrasonic: "진동자로 물방울을 분무하는 초음파식만 남겼습니다. 가장 저렴하지만 백분·세균 분사 위험이 있어 UV살균·통세척 여부를 확인하세요.",
      stainless: "스테인리스 수조(316 내솥 포함)를 표기한 제품만 남겼습니다. 진동자·가열판만 스테인리스인 제품과 수조 재질 미표기 제품은 빠집니다.",
    },
    valueNote:
      "물통 1L당 실결제액을 품질 점수로 나눈 값(원 / 1L당 품질 1점)입니다. ① 방식·살균(3) ② 수조 소재(2) ③ 세척·건조(2) ④ 물통 용량(1) ⑤ 최대 분무량(0.5) ⑥ 필터·유지비(1) ⑦ 안전장치(0.5)를 더한 최대 10점 기준이며, 제품 표기·정보 공개 충실도 기준입니다.",
    contentSortNote: "품질 점수(최대 10점)가 높은 순입니다. 점수가 같으면 물통 1L당 값이 낮은 순입니다.",
    expandLabel: "전체",
    rankLabels: { content: "고품질" },
    rankNotes: {
      price: "배송비 포함 물통 1L당 실결제액이 낮은 순 (대용량 가성비)",
      content: "방식·살균·수조 소재·세척·용량·가습량·유지비·안전장치를 점수화한 품질 점수 순 (최대 10점)",
      value: "물통 1L당 값 ÷ 품질 점수 — 품질 1점을 얻는 데 드는 결제금액이 낮은 순 (싼 제품이 1위가 아닙니다)",
    },
    formGuide: HUMIDIFIER_GUIDE,
  },
  {
    id: "keyboard",
    index: "26",
    kicker: "사무 · 타건 · 게이밍 · 디자인",
    title: "키보드 (사무·타건·기계식·디자인)",
    shortTitle: "키보드",
    unit: "count",
    selling: { basis: 1, measure: "개", label: "1개당" },
    activeBasis: { basis: 1, measure: "점", label: "점", short: "완성도" },
    activeLabel: "완성도 점수 1점당 결제금액",
    content: {
      label: "완성도 점수",
      short: "완성도",
      note: "키보드를 ① 타건·구조(최대 4점: 정전용량 무접점 또는 CNC 풀알루미늄+가스켓+다층 흡음재 4.0 · 가스켓 마운트+흡음재 3.25 · 로우프로파일 전용 설계(알루미늄 프레임·사무용 최상급 펜타그래프) 2.75 · 광축·로우프로파일 기계식 등 정밀 스위치 설계 2.25 · 스텝스컬쳐2·스테빌라이저·흡음재 보강 표준 기계식 1.75 · 기본 펜타그래프 1.5 · 기본 구조 1.25 · 기본 멤브레인 0.75) ② 하우징 재질(CNC 풀알루미늄 1.0 · 알루미늄 프레임·상판 0.75 · 플라스틱 0.25) ③ 연결 방식(3모드 1.5 · 유선+블루투스 멀티페어링 또는 블루투스+전용 동글 1.25 · 무선 단독 1.0 · 유선 전용 0.5) ④ 키캡(PBT 이중사출·염료승화 1.0 · ABS·미표기 0.5) ⑤ 소프트웨어·리맵(QMK/VIA·ZMK 또는 아날로그 감도까지 설정하는 전용 소프트웨어 1.0 · 제조사 리맵·매크로 소프트웨어 0.5 · 없음 0) ⑥ 기능·확장(래피드트리거·아날로그 0.5 · 8000Hz 0.25 · 핫스왑 0.25 · 노브·터치바 0.25 · 백라이트 0.25, 합계 최대 1.0) ⑦ 보증(2년 0.5 · 1년 0.25 · 미표기 0)을 더한 최대 10점입니다. 기계식(가스켓·핫스왑)에 치우치지 않도록 정전용량 무접점·사무용 로우프로파일 펜타그래프·광축/자석축 게이밍·CNC 풀알루미늄 디자인이 각각 타건·구조와 하우징·기능에서 최상급 배점을 받게 나눴습니다. 디자인/감성 필터에는 컬러가 뚜렷한 감성 모델만 넣었고, 3만 원대 멤브레인(AULA S102)·펜타그래프(프리플로우 Archon AK39)도 포함하되 같은 기준으로 점수를 매겼습니다. 배터리 용량은 충전 주기 차이만 보여 스펙 표에만 적고 점수에는 넣지 않았습니다. 제품 표기·정보 공개 기준이며 실제 타건감·내구성을 보증하지 않습니다.",
    },
    intro:
      "키보드는 입력 방식부터 다릅니다. 기계식은 축을 갈아 끼우는 핫스왑·가스켓 마운트로 타건감을 다듬고, 정전용량 무접점(리얼포스·해피해킹)은 전기 용량으로 인식해 정숙하고 수명이 깁니다. 광축·자석축은 감도 0.1~4.0mm와 래피드트리거로 게이밍에 맞춰져 있고, 로우프로파일 펜타그래프는 멀티페어링·백라이트를 갖춘 사무용 완성형이며, 멤브레인은 조용하고 저렴한 입문용입니다. 그래서 배송비 포함 1개 실결제액과 함께, 타건·구조·하우징·연결·키캡·소프트웨어·기능·보증을 최대 10점 완성도 점수로 매겨 나란히 뒀습니다. 사무·타건·게이밍 라인 14종과 별도로, 핑크·딸기우유·딸기라떼·말차라떼·라벤더·라일락·블러쉬 핑크 컬러가 뚜렷한 감성 키보드 7종(108키 풀배열 6종 + 미니 1종)을 디자인/감성 필터에 모았습니다. 해외구매·병행수입 제품은 카드에 국내 정품 A/S가 제한된다는 점을 적었고, 해외구매와 국내 정품이 나뉘는 제품(AULA F99·리얼포스 R3)은 어느 구성을 대표로 삼았는지 명시했습니다. 가격은 2026년 12월 30일~31일 다나와·에누리에서 배송비 포함 금액으로 확인했습니다.",
    banner: {
      title: "‘기계식’만 보고 사면 사무용·무접점·컬러 감성을 놓칩니다 — 정품 구분부터 확인하세요",
      body: "같은 기계식이라도 가스켓·흡음재·핫스왑을 갖춘 커스텀 계열과 표준 제품은 타건감이 다르고, 사무용으로는 로지텍 MX Keys S 같은 로우프로파일 펜타그래프가 더 편할 수 있습니다. 책상을 꾸미고 싶다면 디자인/감성 필터에서 핑크·딸기우유·딸기라떼·말차라떼·라벤더·라일락·블러쉬 핑크 컬러의 108키 풀배열(숫자키 포함) 감성 모델을 고를 수 있고, 그중 AULA S102(22,900원)는 멤브레인, 프리플로우 Archon AK39(29,900원)는 펜타그래프라 타건감이 기계식과 다릅니다. 해외구매·병행수입(AULA F99·로프리 FLOW 2·Wooting 80HE·HHKB)은 가격이 싸도 국내 정품 A/S가 제한되고, AULA F99처럼 국내 정품(한글·76,000원)과 해외구매(영문·55,110원)가 나뉘는 제품은 무엇을 산 것인지 확인하세요. 키보드는 스위치 취향이 크니 무료 반품·교환 조건도 함께 보세요.",
      tone: "warn",
    },
    filters: [
      { id: "all", label: "전체 비교" },
      { id: "office", label: "사무/무선" },
      { id: "typing", label: "타건/기계식" },
      { id: "design", label: "디자인/감성" },
    ],
    defaultFilter: "all",
    filterNotes: {
      all: "정품·해외구매를 포함한 키보드 21종을 모두 모아 배송비 포함 1개 실결제액이 낮은 순으로 정렬했습니다. 대표 구성은 국내 정품(병행·해외 구매만 있는 제품은 해외구매) 기준입니다.",
      office: "사무·문서 작업용으로 많이 고르는 로우프로파일 펜타그래프·무접점·풀배열 3모드 제품만 남겼습니다. 로지텍 MX Keys S·K380S·MX Mechanical, 리얼포스 R3 BT, 레오폴드 FC750RBT, 앱코 K561이 들어갑니다.",
      typing: "기계식·광축·자석축·정전용량 무접점처럼 타건감을 보고 고르는 제품만 남겼습니다. 커스텀 기계식(가스켓·핫스왑), 게이밍 고성능(래피드트리거·8000Hz), 정전용량 무접점(HHKB), CNC 풀알루미늄(로프리 FLOW 2·NuPhy AIR75 V2)이 함께 있습니다. 컬러 감성 기계식은 디자인/감성 필터에 따로 모았습니다.",
      design: "컬러가 뚜렷한 감성 키보드 7종만 남겼습니다 — AULA S102(핑크·108키 멤브레인), 프리플로우 Archon AK39(말차라떼·108키 펜타그래프), 프리플로우 archon AK68 DualDial(딸기라떼·108키 기계식), QSENN Q108(라벤더·108키 기계식), SPM PL108W 아라(딸기우유·108키 기계식), AULA F108 Pro V2(블러쉬 핑크·108키 기계식), 로지텍 POP ICON KEYS(라일락·미니 85키 펜타그래프). 숫자키가 있는 104~108키 풀배열이 6종, 미니가 1종이며 블랙·그레이·화이트 같은 무채색 제품은 이 필터에 넣지 않았습니다.",
    },
    valueNote:
      "실결제액을 완성도 점수로 나눈 값(원 / 완성도 1점)입니다. ① 타건·구조(4) ② 하우징 재질(1) ③ 연결 방식(1.5) ④ 키캡(1) ⑤ 소프트웨어·리맵(1) ⑥ 기능·확장(1) ⑦ 보증(0.5)을 더한 최대 10점 기준이며, 제품 표기·정보 공개 기준입니다.",
    contentSortNote: "완성도 점수(최대 10점)가 높은 순입니다. 점수가 같으면 1개 실결제액이 낮은 순입니다.",
    expandLabel: "전체",
    rankLabels: { content: "고스펙" },
    rankNotes: {
      price: "배송비 포함 1개 실결제액이 낮은 순 (정품·대표 구성 기준)",
      content: "타건·구조, 하우징, 연결, 키캡, 소프트웨어, 기능, 보증을 점수화한 완성도 점수 순 (최대 10점)",
      value: "실결제액 ÷ 완성도 점수 — 완성도 1점을 얻는 데 드는 결제금액이 낮은 순 (싼 제품이 1위가 아닙니다)",
    },
    formGuide: KEYBOARD_GUIDE,
  },
  ...SKINCARE_CATEGORIES,
  ...BATCH2_CATEGORIES,
  ...BATCH3_CATEGORIES,
  ...BEAUTY4_CATEGORIES,
];

/* 크레아틴 모노하이드레이트: 분자량 149.15 중 크레아틴 131.13 → 87.9% (Kreider et al., Nutrients 2022) */
const CREATINE_RATIO = 0.879;
/* 크레아퓨어 원료 공식 표기 기준(87.8%) */
const CREAPURE_RATIO = 0.878;

function creatinePure(monoGrams: number): number {
  return Math.round(monoGrams * CREATINE_RATIO * 100) / 100;
}

function creapurePure(monoGrams: number): number {
  return Math.round(monoGrams * CREAPURE_RATIO * 100) / 100;
}

export const products: Product[] = [
  /* ── 알로에 ─────────────────────────────────────────────── */
      {
      id: "aromatica-aloe",
      category: "aloe",
      name: "수딩 알로에 베라 젤",
      maker: "아로마티카",
      claims: [
        "정제수 0%",
        "무향료",
        "무에탄올"
      ],
      ingredients: {
        waterFree: true,
        fragranceFree: true,
        ethanolFree: true
      },
      active: {
        contentValue: 96,
        contentUnit: "%",
        activeTotal: 960,
        source: "브랜드 공식 전성분 — 알로에베라잎즙 96%"
      },
      offers: [
        {
          label: "리필 500ml × 2개",
          price: 18700,
          size: 1000,
          primary: true
        },
        {
          label: "본품 500ml",
          price: 10700,
          size: 500
        }
      ],
      note: "정제수 없이 만든 젤 타입. 리필 2개 구성이 단가를 가장 낮게 만듭니다. 2026-12-25 다나와·에누리 기준 리필 2개 최저 상품가는 17,600원(배송비 3,000원 별도)이고, 배송비 포함 실결제액 최저는 18,700원(무료배송)입니다.",
      tags: [
        "water-free",
        "clean"
      ],
      buyUrl: "https://link.coupang.com/a/jhnSldX3IG",
    rating: { shop: "다나와 종합평점", score: 4.6, reviews: 531, source: "다나와 가격비교 상품평", checkedOn: "2026-12-25" },
    dealTip: "에누리 기준 현대백화점카드 7% 즉시할인 시 16,370원(상품가 17,600원 · 배송비 3,000원 별도, 12/27까지). 카드 조건에 따라 달라지며 순위에는 넣지 않았습니다.",
      imageUrl: "https://img.29cm.co.kr/item/202609/11f1adb02434b79d9446f7e6170d4152.jpg?width=1200&format=webp",
      imageAlt: "수딩 알로에 베라 젤",
      imageCredit: "제조사 제공 · 29CM",
      imageScale: 1.04,
  },
  {
    id: "sidmool-aloe-96",
    category: "aloe",
    name: "알로에 베라 96 수딩겔",
    maker: "시드물",
    claims: ["정제수 0%"],
    ingredients: { waterFree: true },
    active: { contentValue: 96, contentUnit: "%", activeTotal: 115.2, source: "제품명 표기 — 알로에 베라 96" },
    offers: [{ label: "120ml", price: 9600, size: 120, primary: true }],
    note: "소용량이라 단가는 높지만, 구성이 단순한 편이라 민감한 피부에 먼저 검토할 만합니다. 쿠팡 파트너스에는 없고 시드물 공식몰에서 9,600원에 팝니다(2만 원 이상 무료배송, 1개만 사면 배송비가 붙습니다).",
    tags: ["water-free"],
    buyUrl: "https://www.sidmool.com/shop/shopdetail.html?branduid=76941",
    imageUrl: "https://www.sidmool.com/shopimages/sidmool/0220080000113.jpg",
    imageAlt: "알로에 베라 96 수딩겔",
    imageCredit: "제조사 제공 · 시드물 공식몰",
  },
  {
    id: "bringgreen-99",
    category: "aloe",
    name: "알로에 99% 수딩젤 300ml",
    maker: "브링그린",
    claims: ["알로에베라잎즙 99%", "정제수는 6번째 소량", "무향료"],
    // 전성분(13개): 알로에베라잎즙(99%), 글리세린, 알지닌, 카보머, 1,2-헥산다이올, 정제수(6번째),
    // 부틸렌글라이콜, 브로콜리·자주개자리·양배추·밀싹·유채·무씨추출물. 향료 표기는 없습니다.
    ingredients: { waterFree: false, waterFirst: false, fragranceFree: true, ethanolFree: true },
    active: {
      contentValue: 99,
      contentUnit: "%",
      activeTotal: 297,
      source: "브랜드 전성분 — 알로에베라잎즙 99%(전성분 1번), 정제수는 6번째 소량",
      caveatShort: "정제수는 6번째 소량",
    },
    offers: [{ label: "300ml", price: 6400, size: 300, primary: true }],
    note: "전성분 1번이 알로에베라잎즙 99%이고 정제수는 6번째에 소량 들어갑니다. 향료가 없어 알로에즙이 실제 베이스인 99% 제품 중에서는 가장 흔하고 저렴한 구성입니다.",
    caution: "같은 브랜드에 ‘알로에 97% 수딩젤’이 따로 있어 이름만 보고 고르면 헷갈립니다. 99%는 전성분 1번이 알로에베라잎즙 99%이고, 97%는 1번 알로에베라잎수 87% + 2번 알로에베라잎즙 9.9%로 구성이 다릅니다. 앞면 숫자와 성분표를 함께 확인하세요.",
    cautionLabel: "혼동 주의",
    tags: ["with-water", "clean"],
    buyUrl: "https://link.coupang.com/a/jhn0Iy99zM",
    rating: { shop: "다나와 종합평점", score: 4.6, reviews: 70, source: "다나와 가격비교 상품평", checkedOn: "2026-12-25" },
    imageUrl: "https://newimage.pawco.kr/zj0s7vDbqH/46/5a/0b/144c08fb1a34757e906234a9b225362c99.jpg?quality=85&type=w&w=1200&anilimit=100",
    imageAlt: "알로에 99% 수딩젤 300ml",
    imageCredit: "제조사 제공 · 파우더룸",
    imageScale: 1.05,
  },
      {
      id: "bringgreen-97",
      category: "aloe",
      name: "알로에 97% 수딩젤 300ml × 2",
      maker: "브링그린",
      claims: [
        "잎수 87% + 잎즙 9.9%",
        "정제수는 7번째 소량",
        "무향료"
      ],
      ingredients: {
        waterFree: false,
        waterFirst: false,
        fragranceFree: true,
        ethanolFree: true
      },
      active: {
        contentValue: 97,
        contentUnit: "%",
        activeTotal: 582,
        source: "브랜드 전성분 — 알로에베라잎수 87%(1번) + 알로에베라잎즙 9.9%(2번), 정제수는 7번째 소량",
        caveatShort: "잎수·잎즙 베이스 · 정제수 7번째"
      },
      offers: [
        {
          label: "300ml × 2개",
          price: 9300,
          size: 600,
          primary: true
        }
      ],
      note: "전성분 1번이 알로에베라잎수 87%, 2번이 알로에베라잎즙 9.9%로 알로에 두 원료가 베이스이고 정제수는 7번째 소량입니다. 1번 잎수는 알로에 잎을 물로 우려낸 원료라 잎즙 99% 제품과 같은 97%로 단순 비교하기는 어렵지만, 정제수를 거의 넣지 않은 알로에 베이스 제품입니다. 2개 묶음 기준 2026-12-29 에누리 배송비 포함 최저가는 9,300원 무료배송(100ml당 1,550원)이고, 최저 상품가는 11번가 8,580원 + 배송비 2,000원 = 10,580원입니다. 100ml당 판매 단가가 가장 낮습니다.",
      tags: [
        "with-water",
        "clean"
      ],
      buyUrl: "https://link.coupang.com/a/jhn2cqW7Cm",
    rating: { shop: "다나와 종합평점", score: 4.6, reviews: 103, source: "다나와 가격비교 상품평", checkedOn: "2026-12-25" },
      imageUrl: "https://img.danuri.io/catalog-image/078/868/076/332f248bbfed4651b6e92757418956a1.jpg",
      imageAlt: "알로에 97% 수딩젤 300ml × 2",
      imageCredit: "제조사 제공 · 다나와",
      imageScale: 1.18,
  },
  {
    id: "holika-holika-99",
    category: "aloe",
    name: "알로에 99% 수딩젤 250ml × 3 (잎 모양 용기 · 프레쉬)",
    maker: "홀리카홀리카",
    claims: ["99% 표기", "알로에잎즙이 첫 성분", "향료·페녹시에탄올 포함"],
    // 전성분 1번은 알로에베라잎즙(Aloe Barbadensis Leaf Juice)이고 정제수는 14번째 소량입니다.
    // 정제수가 들어 있고 향료·페녹시에탄올이 있어 정제수 0%·무향료 제품 아래에 둡니다.
    ingredients: { waterFree: false },
    active: {
      contentValue: 99,
      contentUnit: "%",
      activeTotal: 742.5,
      source:
        "상품명 표기 — 알로에베라잎즙 99% · 전성분 1번 알로에베라잎즙(Aloe Barbadensis Leaf Juice), 정제수는 14번째 소량",
      caveatShort: "정제수는 14번째 · 향료 포함",
    },
    offers: [{ label: "250ml × 3개", price: 18040, size: 750, primary: true }],
    note: "홀리카홀리카의 ‘알로에 99% 수딩젤(잎 모양 용기 · 프레쉬)’입니다. 전성분 1번이 알로에베라잎즙이라 브링그린 99%와 성분 구성은 비슷하지만, 이 제품은 향료와 페녹시에탄올이 들어 있습니다. 같은 브랜드에 ‘96% 하이드로 포뮬라’가 따로 있어 이름만 보고 고르면 헷갈리니 용기 모양과 성분표를 확인하세요. 3개 묶음이지만 낱개 단가가 높아 같은 99% 제품 중에서는 가장 비쌉니다.",
    caution:
      "홀리카홀리카는 ‘알로에 99% 수딩젤(잎 모양 용기 · 프레쉬)’ 외에 ‘96% 하이드로 포뮬라’ 등 유사 제품이 따로 있어 구매 전 용기와 성분표를 꼭 확인하세요. 이 제품은 전성분 1번이 알로에베라잎즙이고 정제수는 14번째 소량이지만, 향료와 페녹시에탄올이 들어 있어 ‘무향료’ 제품은 아닙니다.",
    cautionLabel: "혼동 주의",
    tags: ["with-water"],
    buyUrl: "https://link.coupang.com/a/jhnYemya3U",
    rating: { shop: "다나와 종합평점", score: 4.8, reviews: 562, source: "다나와 가격비교 상품평(프레쉬 250ml)", checkedOn: "2026-12-25" },
    imageUrl: "https://img.danuri.io/catalog-image/352/460/116/7b386ac05c6d491393efc00274b2ad2a.jpg",
    imageAlt: "알로에 99% 수딩젤 250ml × 3 (잎 모양 용기 · 프레쉬)",
    imageCredit: "제조사 제공 · 다나와",
  },
  {
    id: "lowcost-purity-100",
    category: "aloe",
    name: "‘순도 100%’ 표기 저가 수딩젤 (데이랑스 등)",
    maker: "저가 표기군",
    claims: ["순도 100% 표기", "정제수 1번 성분"],
    ingredients: { waterFree: false, waterFirst: true },
    active: {
      contentValue: 0.5,
      contentUnit: "%",
      // 300ml × 0.5% = 1.5ml — 이 값으로 단가를 나누면 10만원대 숫자가 나와 의미가 없으므로 표시하지 않는다
      activeTotal: 1.5,
      priceNote: "원료 환산형 (실배합 0.5%)",
      claimNote: "원료 환산 표기 100% · 배합 0.5%",
      source: "상품명 ‘순도 100%’ — 200배 농축 분말 0.5% + 정제수 99.5% 배합",
      caveatShort: "배합 0.5% · 환산 표기 100%",
      blendNote:
        "전성분 1번 정제수 · 배합 비율: 200배 농축 분말 0.5% (원료 환산 표기 100%). 표기 100%는 원료를 환산한 값이고, 실제 배합에서 분말이 차지하는 비율은 0.5%입니다.",
    },
    offers: [{ label: "300ml", price: 1670, size: 300, primary: true }],
    note: "100ml당 557원대로 가장 싸 보이지만, ‘순도 100%’는 200배 농축 분말 0.5%를 원료 기준으로 환산한 표기입니다.",
    caution:
      "전성분 1번이 정제수입니다. 표기 100%는 원료 환산 값이고 실제 배합은 분말 0.5% + 정제수 99.5%입니다. 이 배합으로 ‘알로에 100ml당’ 가격을 억지로 나누면 10만원대 숫자가 나오지만 실제로 사는 알로에의 양을 뜻하지 않아, 유효성분 단가는 숫자 대신 ‘원료 환산형(실배합 0.5%)’으로 표시했습니다.",
    cautionLabel: "성분 확인",
    tags: ["with-water"],
    buyUrl: "https://link.coupang.com/a/jhn3r1kL24",
    tone: "caution",
    rating: { shop: "다나와 종합평점", score: 4.7, reviewsText: "999+", source: "다나와 가격비교 상품평(데이랑스 100 수딩젤 300ml)", checkedOn: "2026-12-25" },
    imageUrl: "https://gdimg.gmarket.co.kr/4650651425/still/1000?ver=1",
    imageAlt: "‘순도 100%’ 표기 저가 수딩젤 (데이랑스 등)",
    imageCredit: "제조사 제공 · G마켓",
    imageScale: 1.53,
  },

  /* ── 비타민C ────────────────────────────────────────────── */
      {
      id: "koriwon-vitc",
      category: "vitamin-c",
      supplement: {
        serving: "100g 기준",
        additiveFree: true,
        certs: [],
        source: "claims ‘100% 아스코르빈산’",
      },
      name: "비타민C 분말 1kg",
      maker: "코리원",
      claims: [
        "100% 아스코르빈산",
        "분말"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 100,
        contentUnit: "%",
        activeTotal: 1000,
        source: "100% 아스코르빈산"
      },
      offers: [
        {
          label: "1kg (배송비 포함)",
          price: 13790,
          size: 1000,
          primary: true
        }
      ],
      shops: [
        {
          shop: "11번가",
          price: 13790,
          shipping: "배송비 3,000원 포함",
          note: "10,790원 + 배송비 3,000원 · 100g당 138원",
          url: "https://price.enuri.com/catalog/69999149"
        },
        {
          shop: "G마켓",
          price: 13800,
          shipping: "배송비 3,000원 포함",
          note: "10,800원 + 배송비 3,000원 · 판매자 코리원",
          url: "https://bitl.bz/AyVsPo"
        },
        {
          shop: "옥션",
          price: 13800,
          shipping: "배송비 3,000원 포함",
          note: "10,800원 + 배송비 3,000원 · 판매자 코리원",
          url: "https://lpweb.kr/click.php?m=auction&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fitempage3.auction.co.kr%2FDetailView.aspx%3Fitemno%3DC736201988"
        },
        {
          shop: "코리원 공식몰",
          price: 13800,
          shipping: "배송비 3,000원 포함",
          note: "10,800원 + 배송비 3,000원",
          url: "https://coreonemall.com/product/%EB%B9%84%ED%83%80%EB%AF%BCc-1kg%EC%95%84%EC%8A%A4%EC%BD%94%EB%A5%B4%EB%B9%88%EC%82%B0-%EC%A2%85%ED%95%A9-%EB%B9%84%ED%83%80%EB%AF%BC%EC%94%A8-%EC%8B%9D%ED%92%88-%EB%B6%84%EB%A7%90/1432/"
        }
      ],
      note: "10g당 138원(배송비 포함). 1kg 대용량이라 오래 쓰지만, 습기를 피해 밀폐 보관이 필요합니다. 쿠팡 파트너스에는 없고 코리원 공식몰·G마켓·옥션은 상품가 10,800원 + 배송비 3,000원 = 13,800원이고, 11번가가 10,790원 + 배송비 3,000원 = 13,790원으로 가장 쌉니다(2026-12-29 확인).",
      tags: [
        "powder"
      ],
      buyUrl: "https://price.enuri.com/catalog/69999149",
      imageUrl: "https://img.danuri.io/catalog-image/043/878/017/7d1a2e0a857a4cf8a1b47194405d1484.jpg",
      imageAlt: "비타민C 분말 1kg",
      imageCredit: "제조사 제공 · 에누리 가격비교",
    },
      {
      id: "nowfoods-vitc",
      category: "vitamin-c",
      supplement: {
        serving: "100g 기준",
        origin: "미국",
        additiveFree: true,
        certs: ["GMP", "Non-GMO"],
        source:
          "iHerb 390 라벨 Pharmaceutical Grade·Non-GMO·Kosher·Halal·GMP Quality Assured·Other ingredients: None·Packaged and quality tested in the USA · https://kr.iherb.com/pr/now-foods-vitamin-c-crystals-3-lbs-1-361-g/390",
      },
      name: "순수 비타민C 파우더 1,361g",
      maker: "나우푸드",
      claims: [
        "100% 아스코르빈산",
        "분말"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 100,
        contentUnit: "%",
        activeTotal: 1361,
        source: "100% 아스코르빈산"
      },
      offers: [
        {
          label: "1,361g",
          price: 48062,
          size: 1361,
          primary: true
        }
      ],
      shops: [
        {
          shop: "아이허브",
          price: 48062,
          shipping: "4만원 이상 무료배송",
          note: "직구 판매가 · 2026-12-20",
          url: "https://bestmore.net/click.php?m=iherb&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fkr.iherb.com%2Fpr%2Fnow-foods-vitamin-c-crystals-3-lbs-1-361-g%2F390"
        },
        {
          shop: "옥션",
          price: 53900,
          shipping: "무료배송",
          note: "판매자 아이허브iHerb · 해외직구",
          url: "https://lpweb.kr/click.php?m=auction&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fitempage3.auction.co.kr%2FDetailView.aspx%3Fitemno%3DD303755418"
        }
      ],
      note: "수입 브랜드 중에서는 단가가 낮은 편. 10g당 353원으로 코리원의 세 배 수준입니다. 아이허브에서 4만 원이 넘어 배송비 없이 받습니다. 2026-12-20 확인 판매처는 아이허브 48,062원(정가 56,543원)과 옥션 53,900원(무료배송)입니다. 미국 GMP 품질 보증·Non-GMO·Kosher·Halal 제품이고 기타 원료가 없습니다.",
      tags: [
        "powder"
      ],
      buyUrl: "https://bestmore.net/click.php?m=iherb&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fkr.iherb.com%2Fpr%2Fnow-foods-vitamin-c-crystals-3-lbs-1-361-g%2F390",
      imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/now/now00792/l/53.jpg",
      imageAlt: "순수 비타민C 파우더 1,361g",
      imageCredit: "제조사 제공 · iHerb",
    },
  {
    id: "puresfood-vitc-stick",
    category: "vitamin-c",
    supplement: {
      serving: "100g 기준",
      additiveFree: true,
      certs: [],
      source: "claims ‘100% 아스코르빈산’",
    },
    name: "비타민C 스틱 300g",
    maker: "순수식품",
    claims: ["100% 아스코르빈산", "스틱 개별포장"],
    ingredients: { waterFree: true },
    active: { contentValue: 100, contentUnit: "%", activeTotal: 300, source: "100% 아스코르빈산" },
    offers: [{ label: "300g (스틱 100포)", price: 14770, size: 300, primary: true }],
    note: "개별 포장이라 들고 다니기 편합니다. 그 편의가 10g당 492원에 포함된 셈입니다. 쿠팡에서 14,770원(로켓배송)이라 11번가 27,120원·마켓컬리 19,900원(배송 포함)보다 쌉니다.",
    tags: ["stick"],
    buyUrl:
      "https://link.coupang.com/re/AFFSDP?lptag=AF6163657&pageKey=2297957714&itemId=3958683153&vendorItemId=92089477630",
    imageUrl: "https://cdn.011st.com/11dims/resize/600x600/quality/75/11src/dl/v2/9/1/2/6/7/7/QmJAd/3042912677_245910985.webp",
    imageAlt: "비타민C 스틱 300g",
    imageCredit: "제조사 제공 · 11번가",
  },
      {
      id: "dsm-vitc",
      category: "vitamin-c",
      supplement: {
        serving: "100g 기준",
        brand: "DSM",
        origin: "영국산 원료",
        additiveFree: true,
        certs: [],
        source: "name·claims ‘영국 DSM’ · claims ‘영국산 원료’·‘100% 아스코르빈산’",
      },
      name: "영국 DSM 비타민C 분말 500g",
      maker: "DSM",
      claims: [
        "100% 아스코르빈산",
        "영국산 원료"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 100,
        contentUnit: "%",
        activeTotal: 500,
        source: "100% 아스코르빈산"
      },
      offers: [
        {
          label: "500g",
          price: 31600,
          size: 500,
          primary: true
        }
      ],
      note: "영국산 원료를 내세운 제품. 원료 이력을 중시하면 선택지가 되지만 단가는 가장 높습니다.",
      tags: [
        "powder"
      ],
      buyUrl: "https://link.coupang.com/a/jhn9IO2d8C",
      imageUrl: "https://godomall-storage.cdn-nhncommerce.com/8a2a2d74974f8423fd3f911c970698e4/goods/1000000122/image/detail/1000000122_detail_044.jpg",
      imageAlt: "영국 DSM 비타민C 분말 500g",
      imageCredit: "제조사 제공 · 광명식품 공식몰",
      imageScale: 1.05,
    },

  /* ── NMN 알약(캡슐·정) ─────────────────────────────────── */
      {
      id: "nutricost-nmn-capsule",
      category: "nmn-pill",
      supplement: {
        serving: "1캡슐",
        pureMg: 250,
        origin: "미국",
        additives: [
          "히프로멜로스(캡슐)",
          "미결정셀룰로스",
          "스테아린산마그네슘",
          "이산화규소",
          "규산칼슘",
        ],
        certs: ["GMP", "3자 검사", "Non-GMO"],
        source:
          "iHerb 145577 라벨 Other ingredients ‘Hypromellose capsule, microcrystalline cellulose, magnesium stearate, silica, calcium silicate’·GMP Compliant Facility·Non-GMO·Third Party Tested·made in USA · https://kr.iherb.com/pr/nutricost-nmn-60-capsules-250-mg-per-capsule/145577",
      },
      name: "NMN 500mg 60캡슐",
      maker: "뉴트리코스트",
      claims: [
        "캡슐",
        "총 NMN 15g",
        "30일분"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 500,
        contentUnit: "mg",
        activeTotal: 15,
        source: "라벨 — β-NMN 500mg/2캡슐 · GMP·3자 검사(순도 % 미표기)",
        caveatShort: "500mg은 2캡슐 합계"
      },
      offers: [
        {
          label: "250mg × 60캡슐 (총 NMN 15g)",
          price: 25862,
          size: 15,
          primary: true
        }
      ],
      shops: [
        {
          shop: "아이허브",
          price: 25862,
          shipping: "4만원 이상 무료배송",
          note: "직구 판매가 · 2026-12-20",
          url: "https://bestmore.net/click.php?m=iherb&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fnutricost-nmn-60-capsules-250-mg-per-capsule%2F145577"
        },
        {
          shop: "G마켓",
          price: 27250,
          shipping: "배송비 4,500원 포함",
          note: "22,750원 + 배송비 4,500원 · 아이허브 판매",
          url: "https://bitl.bz/0JLdUA"
        },
        {
          shop: "옥션",
          price: 31770,
          shipping: "무료배송",
          note: "쿠폰 적용가 · 판매자 비타짐글로벌",
          url: "https://lpweb.kr/click.php?m=auction&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fitempage3.auction.co.kr%2FDetailView.aspx%3Fitemno%3DE843313317"
        }
      ],
      note: "1일 2캡슐에 NMN 500mg. 60캡슐은 60일분이 아니라 30일분이고, 앞면 500mg도 2캡슐 합계입니다. 순도는 표기하지 않았습니다. 2026-12-20 확인 판매처는 아이허브 25,862원, G마켓 27,250원(22,750원+배송비 4,500원), 옥션 31,770원 순입니다. 미국 제조이고 캡슐은 히프로멜로스와 부형제(미결정셀룰로스·스테아린산마그네슘·이산화규소·규산칼슘)로 이뤄졌습니다. NSF는 시설 인증이라 제품 인증 점수에는 넣지 않았습니다.",
      tags: [
        "capsule"
      ],
      buyUrl: "https://bestmore.net/click.php?m=iherb&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fnutricost-nmn-60-capsules-250-mg-per-capsule%2F145577",
    rating: { shop: "다나와 종합평점", score: 4.6, reviews: 38, source: "다나와 VS검색 상품평", checkedOn: "2026-12-25" },
      imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/ncs/ncs67335/l/25.jpg",
      imageAlt: "NMN 500mg 60캡슐",
      imageCredit: "제조사 제공 · iHerb",
  },
      {
      id: "cgn-nmn-capsule",
      category: "nmn-pill",
      supplement: {
        serving: "1캡슐",
        pureMg: 175,
        purityPct: 98,
        certs: ["GRAS"],
        source: "active.source ‘β-NMN 175mg/캡슐 · GRAS 98% (효소 생산)’",
      },
      name: "NMN 175mg 60베지캡슐",
      maker: "캘리포니아골드뉴트리션",
      claims: [
        "베지캡슐",
        "순도 98% 표기",
        "60일분"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 175,
        contentUnit: "mg",
        activeTotal: 10.5,
        source: "라벨 — β-NMN 175mg/캡슐 · GRAS 98% (효소 생산)"
      },
      offers: [
        {
          label: "175mg × 60캡슐 (총 NMN 10.5g)",
          price: 21540,
          size: 10.5,
          primary: true
        }
      ],
      note: "캡슐 하나가 1일분(175mg)이라 한 병이 60일분입니다. 순도를 98%로 밝힌 몇 안 되는 제품이지만, 인체시험에서 쓰인 250mg/일보다는 낮은 용량입니다.",
      tags: [
        "capsule"
      ],
      buyUrl: "https://bestmore.net/click.php?m=iherb&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fkr.iherb.com%2Fpr%2Fcalifornia-gold-nutrition-nmn-175-mg-60-veggie-capsules%2F104104",
      imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/cgn/cgn01920/l/280.jpg",
      imageAlt: "NMN 175mg 60베지캡슐",
      imageCredit: "제조사 제공 · iHerb",
    },
      {
      id: "prohealth-nmn-1000",
      category: "nmn-pill",
      supplement: {
        serving: "1캡슐",
        pureMg: 500,
        purityPct: 99,
        brand: "Uthever®",
        origin: "미국",
        additives: ["히프로멜로스(캡슐)", "쌀가루"],
        certs: ["3자 검사", "중금속 검사", "GMP"],
        source:
          "공식몰 Other Ingredients ‘Hypromellose (capsule), rice flour’·GMP-certified facility·3rd-party tested USA·COA · iHerb ‘GMP Certified, Heavy Metal Tested, 3rd Party Lab Tested’ · https://www.prohealth.com/products/prohealth-longevity-nmn-pro-1000-enhanced-absorption-featuring-uthever-nmn-60-capsules-ph593",
      },
      name: "NMN Pro 1000, 60캡슐",
      maker: "프로헬스",
      claims: [
        "캡슐",
        "Uthever 99%+",
        "총 NMN 30g"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 1000,
        contentUnit: "mg",
        activeTotal: 30,
        source: "라벨 — Uthever β-NMN 1,000mg/2캡슐 · 3자 검사·중금속 검사"
      },
      offers: [
        {
          label: "500mg × 60캡슐 (총 NMN 30g)",
          price: 80100,
          size: 30,
          primary: true
        }
      ],
      note: "2캡슐로 1,000mg, 알약 중 1일 함량이 가장 높습니다. 다만 같은 Uthever 원료의 분말(10g당 13,533원)보다 2.2배 비쌉니다. 미국 GMP 시설 제조이고 3자 검사·중금속 검사를 거치며, 캡슐은 히프로멜로스와 쌀가루로 이뤄져 있습니다.",
      tags: [
        "capsule"
      ],
      buyUrl: "https://bestmore.net/click.php?m=iherb&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fkr.iherb.com%2Fpr%2Fprohealth-longevity-nmn-pro-1000-60-capsules-500-mg-per-capsule%2F114167",
    rating: { shop: "다나와 종합평점", score: 4.6, reviews: 3, source: "다나와 VS검색 상품평", checkedOn: "2026-12-25" },
      imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/phv/phv77904/l/40.jpg",
      imageAlt: "NMN Pro 1000, 60캡슐",
      imageCredit: "제조사 제공 · iHerb",
  },
      {
      id: "rokit-nmn-ptero",
      category: "nmn-pill",
      supplement: {
        serving: "1캡슐",
        pureMg: 125,
        purityPct: 99.9,
        brand: "ROKIT NMN®",
        origin: "미국",
        certs: ["KOPTRI", "3자 검사", "GRAS", "cGMP"],
        coIngredients: ["프테로스틸벤 250mg/2캡슐"],
        additives: ["쌀겨추출물", "베지캡슐"],
        source:
          "로킷헬스케어 2026-12-09 보도자료 — KOPTRI HPLC-DAD 99.71~99.91% · 미국 Certified Laboratories 완제품 HPLC · GLP 6종 독성시험 · Self-Affirmed GRAS(AIBMR) · FDA 등록·NSF cGMP 미국 시설 제조 · https://rokithealthcare.com/kr/newsroom/news/news?category=All&id=203&page=0",
      },
      name: "NMN 프테로스틸벤 60캡슐",
      maker: "로킷아메리카",
      claims: [
        "캡슐",
        "NMN 99.9% 원료",
        "프테로스틸벤 배합"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 250,
        contentUnit: "mg",
        activeTotal: 7.5,
        claimNote: "500mg = NMN 250 + 프테로 250",
        source: "라벨 — NMN 250mg + 프테로스틸벤 250mg/2캡슐 · NMN 원료 99.9%(KOPTRI)",
        caveatShort: "앞면 500mg은 합계"
      },
      offers: [
        {
          label: "250mg × 60캡슐 (총 NMN 7.5g)",
          price: 62100,
          size: 7.5,
          primary: true
        }
      ],
      note: "병 앞면 500mg은 NMN 250mg과 프테로스틸벤 250mg의 합계입니다. NMN만 보면 10g당 단가가 알약 중 가장 높고, 프테로스틸벤 값이 함께 들어 있습니다. 로킷헬스케어 보도자료(2026-12-09) 기준 ROKIT NMN® 원료는 KOPTRI HPLC-DAD 순도 99.71~99.91%, 완제품은 미국 Certified Laboratories HPLC로 표시량 250mg을 웃돈다고 밝혔습니다. Self-Affirmed GRAS·cGMP 미국 시설 제조이며, 원재료에 쌀겨추출물과 베지캡슐이 들어 있습니다.",
      tags: [
        "capsule"
      ],
      buyUrl: "https://link.coupang.com/a/jU4vnpBcfk",
      imageUrl: "https://ecimg.cafe24img.com/pg2119b85111614019/rokitamerica/web/product/big/20251015/a557f6775903656fcd4338541956ebdd.jpg",
      imageAlt: "NMN 프테로스틸벤 60캡슐",
      imageCredit: "제조사 제공 · 로킷아메리카 공식몰",
    },
      {
      id: "denps-nmn-250",
      category: "nmn-pill",
      supplement: {
        serving: "1정",
        pureMg: 125,
        origin: "미국산 효모발효분말",
        additives: ["브로콜리농축분말 35.72%"],
        certs: ["3자 검사"],
        source: "active.source ‘1일 2정에 NMN 250mg · 효모발효분말(미국산) · 순도 미표기’ · note ‘첫 원재료가 브로콜리농축분말 35.72%’ · 코스트코 판매페이지 완제품 시험성적서(한국기능식품연구원, 2025-01-06) 게시",
      },
      name: "엔엠엔 NMN 250, 700mg × 60정",
      maker: "덴프스",
      claims: [
        "정제",
        "총 NMN 7.5g",
        "브로콜리농축분말"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 250,
        contentUnit: "mg",
        activeTotal: 7.5,
        source: "라벨 — 1일 2정(1,400mg)에 NMN 250mg · 효모발효분말(미국산) · 순도 미표기",
        caveatShort: "700mg은 정제 총중량"
      },
      offers: [
        {
          label: "700mg × 60정 (총 NMN 7.5g)",
          price: 31100,
          size: 7.5,
          primary: true
        }
      ],
      note: "정제 700mg은 총중량이고 NMN은 2정에 250mg입니다. 첫 원재료가 브로콜리농축분말 35.72%이고 식품유형은 과채가공품입니다. 2026-12-29 에누리 기준 배송비 포함 최저가는 HueStore 31,100원(무료배송)이고, 11번가 29,820원 + 배송비 3,500원 = 33,320원입니다.",
      tags: [
        "capsule"
      ],
      buyUrl: "https://price.enuri.com/catalog/134865048",
      shops: [
        {
          shop: "11번가",
          price: 33320,
          shipping: "배송비 3,500원 포함",
          note: "29,820원 + 배송비 3,500원 · 당일 배송",
          url: "https://price.enuri.com/catalog/134865048"
        },
        {
          shop: "옥션",
          price: 33330,
          shipping: "배송비 3,500원 포함",
          note: "29,830원 + 배송비 3,500원",
          url: "https://price.enuri.com/catalog/134865048"
        },
        {
          shop: "G마켓",
          price: 33340,
          shipping: "배송비 3,500원 포함",
          note: "29,840원 + 배송비 3,500원",
          url: "https://price.enuri.com/catalog/134865048"
        },
        {
          shop: "코스트코",
          price: 35990,
          shipping: "배송비 포함",
          note: "35,990원 배송비 포함 · 매장가와 다를 수 있음",
          url: "https://www.costco.co.kr/HealthSupplement/Other-Health-Supplement/Other-Health-Supplements/Denps-NMN-250-700mg-x-60-ea/p/680575"
        }
      ],
      imageUrl: "https://www.costco.co.kr/medias/sys_master/images/hf6/h19/332308004831262.jpg",
      imageAlt: "엔엠엔 NMN 250, 700mg × 60정",
      imageCredit: "제조사 제공 · 코스트코",
      imageScale: 1.18,
    },

  /* ── NMN 가루(파우더) ──────────────────────────────────── */
      {
      id: "neurogan-nmn-powder",
      category: "nmn-powder",
      supplement: {
        serving: "1회 1g(2스쿱)",
        pureMg: 1000,
        purityPct: 99.9,
        origin: "미국",
        certs: ["cGMP", "3자 검사"],
        additiveFree: true,
        source:
          "Vitacost·공식몰 — 99.9% 순수 NMN 분말 60g·unflavored·no additives·Made in USA cGMP·Lab Tested·GMP Certified · https://www.vitacost.com/products/neurogan-health-nmn-powder-2-1-oz-60-g-160750",
      },
      name: "NMN 파우더 60g",
      maker: "뉴로간헬스",
      claims: [
        "가루",
        "99.9% 순도",
        "60일분"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 1000,
        contentUnit: "mg",
        activeTotal: 60,
        source: "라벨 — 99.9% 순수 NMN 분말, 2스쿱(1g)에 1,000mg · 미국 cGMP"
      },
      offers: [
        {
          label: "60g (1g × 60회)",
          price: 44861,
          size: 60,
          primary: true
        }
      ],
      note: "1회가 2스쿱(1g)이라 1스쿱만 넣으면 절반 용량입니다. 60g 제품이 1g/일 기준 60일분이고, 조사한 제품 중 10g당 단가가 가장 낮습니다. 미국 cGMP 제조이고 3자 검사(Lab Tested) 제품입니다.",
      tags: [
        "powder"
      ],
      buyUrl: "https://bestmore.net/click.php?m=iherb&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fkr.iherb.com%2Fpr%2Fneurogan-health-nmn-powder-2-1-oz-60-g%2F160750",
      imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/neg/neg55301/l/2.jpg",
      imageAlt: "NMN 파우더 60g",
      imageCredit: "제조사 제공 · iHerb",
    },
      {
      id: "cgn-nmn-powder",
      category: "nmn-powder",
      supplement: {
        serving: "1스쿱 0.3g",
        pureMg: 300,
        purityPct: 98,
        certs: ["GRAS"],
        source: "active.source ‘1스쿱 0.3g에 NMN 300mg · GRAS 98% (효소 생산)’",
      },
      name: "NMN 파우더 90g",
      maker: "캘리포니아골드뉴트리션",
      claims: [
        "가루",
        "순도 98% 표기",
        "300회분"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 300,
        contentUnit: "mg",
        activeTotal: 90,
        source: "라벨 — 1스쿱 0.3g에 NMN 300mg · GRAS 98% (효소 생산)"
      },
      offers: [
        {
          label: "90g (0.3g × 300회)",
          price: 96814,
          size: 90,
          primary: true
        }
      ],
      note: "1스쿱이 0.3g(300mg)이라 90g이 300회분입니다. 1g씩 먹는 것으로 오해하면 90일분으로 잘못 계산합니다.",
      tags: [
        "powder"
      ],
      buyUrl: "https://bestmore.net/click.php?m=iherb&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fkr.iherb.com%2Fpr%2Fcalifornia-gold-nutrition-nmn-powder-3-18-oz-90-g%2F137255",
      imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/cgn/cgn02419/l/29.jpg",
      imageAlt: "NMN 파우더 90g",
      imageCredit: "제조사 제공 · iHerb",
    },
      {
      id: "prohealth-nmn-powder",
      category: "nmn-powder",
      supplement: {
        serving: "1스쿱 1g",
        pureMg: 1000,
        purityPct: 99,
        brand: "Uthever®",
        origin: "미국",
        certs: ["3자 검사", "중금속 검사", "GMP"],
        additiveFree: true,
        source:
          "공식몰 Other Ingredients: None·GMP-certified FDA-registered facility·Third-Party Tested USA·COA · Vitacost ‘GMP Certified, Heavy Metal Tested, USA manufactured’ · https://www.prohealth.com/products/prohealth-nmn-pro-powder-100-grams-ph529",
      },
      name: "NMN Pro Pure 파우더 100g",
      maker: "프로헬스",
      claims: [
        "가루",
        "Uthever 99%+",
        "100일분"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 1000,
        contentUnit: "mg",
        activeTotal: 100,
        source: "라벨 — Uthever β-NMN 1g 스쿱에 1,000mg · 3자 검사·중금속 검사"
      },
      offers: [
        {
          label: "100g (1g × 100회)",
          price: 135327,
          size: 100,
          primary: true
        }
      ],
      note: "원료 그대로 담은 분말로 1g에 1,000mg입니다. 같은 Uthever 원료의 캡슐(10g당 29,609원)보다 2.2배 쌉니다. 미국 GMP 인증 시설 제조이고 3자 검사·중금속 검사를 거친 무첨가 제품입니다.",
      tags: [
        "powder"
      ],
      buyUrl: "https://bestmore.net/click.php?m=iherb&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fkr.iherb.com%2Fpr%2Fprohealth-longevity-nmn-pro-pure-nmn-powder-100-g%2F114173",
      imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/phv/phv41071/l/10.jpg",
      imageAlt: "NMN Pro Pure 파우더 100g",
      imageCredit: "제조사 제공 · iHerb",
    },
  {
    id: "justglow-nmn-powder",
    category: "nmn-powder",
    supplement: {
      serving: "1스쿱 1g",
      pureMg: 1000,
      purityPct: 99,
      brand: "Uthever®",
      origin: "캐나다",
      additiveFree: true,
      certs: ["3자 검사", "GMP", "중금속 검사"],
      source:
        "공식몰 ‘Non-medicinal Ingredients: None’·‘Proudly Made in Canada’·3자 검사 12종(purity·potency·heavy metals·microbiology)·캐나다 GMP·NPN · https://just-glow.com/ko/products/uthever-nmn-100g",
    },
    name: "UTHEVER NMN 파우더 100g",
    maker: "저스트글로우",
    claims: ["가루", "Uthever 99%+", "100일분"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 1000,
      contentUnit: "mg",
      activeTotal: 100,
      source: "라벨 — Uthever β-NMN 1g 스쿱에 1,000mg · 3자 검사 12종",
    },
    offers: [{ label: "100g (1g × 100회)", price: 138000, size: 100, primary: true }],
    note: "같은 Uthever 원료·같은 100g인데 10g당 13,800원으로 프로헬스 분말(100g 135,327원·10g당 13,533원)보다 10g당 267원 비쌉니다(2027-01-02 확인). 공식몰의 68,000원은 50g 기준으로 보입니다. 공식몰 기준 첨가물 없음(Non-medicinal Ingredients: None), 캐나다 제조(GMP·NPN), 3자 검사 12종(순도·함량·중금속·미생물) 제품입니다.",
    tags: ["powder"],
    buyUrl: linkprice("11st", "https://www.11st.co.kr/products/7599971929"),
    imageUrl: "https://ecimg.cafe24img.com/pg2208b60587924057/justglowkr/web/product/big/20251222/59820864b355e61a6c7822242475a4f9.jpg",
    imageAlt: "UTHEVER NMN 파우더 100g",
    imageCredit: "제조사 제공 · 저스트글로우 공식몰",
    imageScale: 1.03,
  },

  /* ── NMN 주의 상품 ─────────────────────────────────────── */
  {
    id: "ckd-nmn-1000",
    category: "nmn-pill",
    supplement: {
      serving: "1정",
      pureMg: 100,
      additives: ["발효 부산물·말토덱스트린·정제 부형제"],
      certs: [],
      source: "active.source ‘효모발효분말(NMN 50%) 1정당 NMN 100mg’ · caution ‘발효 부산물·말토덱스트린과 정제 부형제’",
    },
    name: "NMN 엔엠엔 1,000mg × 30정",
    maker: "종근당건강",
    claims: ["정제 총중량 1,000mg", "실제 NMN 100mg/정", "총 NMN 3g"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 100,
      contentUnit: "mg",
      activeTotal: 3,
      claimNote: "표기 1,000mg = 정제 총중량",
      source: "제품 고시 — 효모발효분말(NMN 50%) 1정당 NMN 100mg",
      caveatShort: "실제 NMN은 표기의 10%",
    },
    offers: [{ label: "1,000mg × 30정 (총 NMN 3g)", price: 8910, size: 3, primary: true }],
    note: "제품명 1,000mg은 정제 총중량이고 실제 NMN은 1정 100mg입니다. 원료가 NMN 50% 효모발효분말이라 한 병에 NMN이 3g뿐입니다. 2026-12-25 기준 GS SHOP·롯데ON에서 8,910원(무료배송)입니다.",
    caution:
      "앞면 ‘1,000mg’의 10%만 NMN입니다. 나머지는 발효 부산물·말토덱스트린과 정제 부형제이고, 30정 한 병에 NMN은 3g입니다. 병 가격은 8,910원(GS SHOP·롯데ON 무료배송)으로 싸 보여도 10g당 29,700원으로 알약 중 비싼 편입니다(2026-12-25 확인).",
    cautionLabel: "성분 확인",
    tags: ["capsule"],
    buyUrl: "https://ckdhc.com/product/productView.do?category=CKD_CATE00000044&prodCode=CHC0000232",
    tone: "caution",
    rating: { shop: "다나와 종합평점", score: 4.8, reviews: 84, source: "다나와 VS검색 상품평", checkedOn: "2026-12-25" },
    imageUrl: "https://ckdhc.com/upload/images/2026/12/10/edbd608aacd349f84f843a3295d453714c517767cb69d119526d5c726a074f57",
    imageAlt: "NMN 엔엠엔 1,000mg × 30정",
    imageCredit: "제조사 제공 · 종근당건강 공식몰",
    imageScale: 1.53,
  },
  {
    id: "celluvita-nmn-stick",
    category: "nmn-powder",
    supplement: {
      serving: "1포 2g",
      certs: [],
      source: "claims ‘NMN mg 미표기’ · note ‘NMN이 몇 mg인지는 공개하지 않았습니다’",
    },
    name: "NMN 스틱 파우더 2g × 14포",
    maker: "셀루비타",
    claims: ["스틱 가루", "NMN mg 미표기", "14포"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "mg",
      activeTotal: 0,
      priceNote: "NMN mg 미표기 — 단가 비교 불가",
      source: "판매 페이지 — 2g은 스틱 총중량, NMN mg는 고시정보에 없음",
      caveatShort: "NMN 함량 공개 안 됨",
    },
    offers: [{ label: "2g × 14포 (배송 포함)", price: 39500, size: 28, primary: true }],
    note: "2g은 스틱 총중량이고 NMN이 몇 mg인지는 공개하지 않았습니다. ‘고함량’ 문구만으로는 함량을 확인할 수 없어 단가 비교에서 뺐습니다.",
    caution:
      "NMN mg가 표기되지 않아 10g당 단가를 낼 수 없습니다. 14포에 39,500원(배송 포함)이라 1포가 2,800원 안팎인데, 그 값에 NMN이 얼마나 들어 있는지는 알 수 없습니다.",
    cautionLabel: "함량 미표기",
    tags: ["powder"],
    buyUrl: "https://bitl.bz/dzmU9o",
    tone: "caution",
    rating: { shop: "다나와 판매처 평점", score: 4.72, reviews: 225, source: "다나와 통합검색 잠언헬스케어 평점", checkedOn: "2026-12-25" },
    imageUrl: "https://gdimg.gmarket.co.kr/4751802821/still/1000?ver=1",
    imageAlt: "NMN 스틱 파우더 2g × 14포",
    imageCredit: "제조사 제공 · G마켓",
    imageScale: 1.55,
  },

  /* ── 크레아틴 알약(캡슐·정) ────────────────────────────── */
      {
      id: "nutricost-creatine-capsule",
      category: "creatine-pill",
      supplement: {
        serving: "1캡슐",
        pureMg: 659.3,
        purityPct: 100,
        origin: "미국(글로벌 원료)",
        additives: ["젤라틴 캡슐", "스테아린산마그네슘(식물성)"],
        certs: ["GMP", "3자 검사", "Non-GMO"],
        source:
          "iHerb 141672 라벨 Other ingredients ‘Gelatin capsule, magnesium stearate (vegetable source)’·‘Made and quality tested in the USA’·Non-GMO·Third Party Tested·GMP Compliant Facility · https://kr.iherb.com/pr/nutricost-performance-creatine-monohydrate-500-capsules-0-75-g-per-capsule/141672",
      },
      name: "크레아틴 모노하이드레이트 500캡슐",
      maker: "뉴트리코스트",
      claims: [
        "캡슐",
        "375g",
        "모노 100%"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 100,
        contentUnit: "%",
        activeTotal: 329.63,
        source: "라벨 — 크레아틴 모노하이드레이트 750mg × 500캡슐 · GMP·3자 검사"
      },
      offers: [
        {
          label: "750mg × 500캡슐 (375g)",
          price: 34530,
          size: 375,
          primary: true
        }
      ],
      note: "500캡슐은 125일분(3g/일)입니다. 375g에 34,530원으로 알약 중 단가가 압도적으로 낮고, 하루 3g이 276원으로 크레아퓨어 가루와 비슷합니다. 캡슐은 젤라틴이고 스테아린산마그네슘(식물성)이 들어 있으며, 미국에서 글로벌 원료로 제조한 Non-GMO 제품입니다.",
      tags: [
        "pill"
      ],
      buyUrl: "https://price.enuri.com/catalog/43758784",
    rating: { shop: "다나와 종합평점", score: 4.7, reviews: 107, source: "다나와 통합검색 상품평", checkedOn: "2026-12-25" },
      imageUrl: "https://img.danuri.io/catalog-image/768/985/028/2dd618ad1878449fb164962fcdc7782b.png",
      imageAlt: "크레아틴 모노하이드레이트 500캡슐",
      imageCredit: "제조사 제공 · 에누리 가격비교",
      imageScale: 1.2,
  },
      {
      id: "samdae500-creatine-tablet",
      category: "creatine-pill",
      supplement: {
        serving: "1정",
        pureMg: 659.3,
        purityPct: 62.5,
        certs: ["식약처 공시"],
        additives: ["결정셀룰로스", "카복시메틸셀룰로스칼슘", "스테아린산", "이산화규소", "HPMC"],
        source: "active.source ‘1일 4정(4,800mg) 중 모노하이드레이트 3,000mg’ → 1정 750mg×87.9% · caution 부형제 목록",
      },
      name: "크레아틴 모노하이드레이트 정제 120정",
      maker: "삼대오백",
      claims: [
        "정제 1,200mg",
        "모노 62.5%",
        "144g"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 62.5,
        contentUnit: "%",
        activeTotal: 79.11,
        claimNote: "표기 ‘100% 순수’ · 정제 중 모노 62.5%",
        source: "식약처 공시 — 1일 4정(4,800mg) 중 크레아틴 모노하이드레이트 3,000mg",
        caveatShort: "정제 무게의 62.5%만 주원료"
      },
      offers: [
        {
          label: "1,200mg × 120정 (144g)",
          price: 15600,
          size: 144,
          primary: true
        }
      ],
      note: "4정 4,800mg 중 모노하이드레이트가 3,000mg(62.5%)이고 나머지는 부형제입니다. 판매 단가로는 2위지만 순수 크레아틴으로 계산하면 10g당 2,263원으로 내려갑니다.",
      caution: "공식 문구는 ‘첨가물 없는 100% 순수 크레아틴’이지만, 식약처 공시 원재료는 1일 4정(4,800mg) 중 크레아틴 모노하이드레이트 3,000mg(62.5%)입니다. 나머지 37.5%는 결정셀룰로스·카복시메틸셀룰로스칼슘·스테아린산·이산화규소·HPMC입니다. 144g 120정도 크레아틴 144g이 아니라 모노 90g, 순수 크레아틴 79.1g입니다.",
      cautionLabel: "성분 확인",
      tags: [
        "pill"
      ],
      buyUrl: "https://link.coupang.com/a/jU4sJTeDOm",
      imageUrl: "https://gdimg.gmarket.co.kr/4634247821/still/1000?ver=1",
      imageAlt: "크레아틴 모노하이드레이트 정제 120정",
      imageCredit: "제조사 제공 · G마켓",
    },
      {
      id: "optimum-creatine-200",
      category: "creatine-pill",
      supplement: {
        serving: "1캡슐",
        pureMg: 1098.8,
        purityPct: 100,
        origin: "미국(Glanbia 제조)",
        additives: ["젤라틴", "스테아린산마그네슘"],
        certs: ["3자 검사"],
        source:
          "ON 공식 지원페이지 ‘Creatine … Informed-Choice Certified’ · Informed Choice 레지스트리 ‘Micronized Creatine Capsules(2019-10-24)’ · iHerb 68618 라벨 Other ingredients ‘Gelatin, magnesium stearate’ · https://support.optimumnutrition.com/en/support/solutions/articles/80000803058-are-your-products-informed-choice-certified-",
      },
      name: "크레아틴 2500mg 캡슐 200정",
      maker: "옵티멈뉴트리션",
      claims: [
        "캡슐",
        "250g",
        "모노 100%"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 100,
        contentUnit: "%",
        activeTotal: 219.75,
        source: "라벨 — 크레아틴 모노하이드레이트 1.25g × 200캡슐 · 미분화 원료"
      },
      offers: [
        {
          label: "1.25g × 200캡슐 (250g)",
          price: 52630,
          size: 250,
          primary: true
        }
      ],
      note: "2캡슐이 2.5g이라 5g을 먹으려면 4캡슐입니다. 같은 제품 100정(29,926원·125g, 10g당 2,394원)보다 200정(10g당 2,105원)이 10g당 약 12% 쌉니다(2027-01-02 아이허브 기준). 미국 Glanbia 원료이고 Informed Choice(금지약물 검사) 인증 제품이며, 캡슐은 젤라틴과 스테아린산마그네슘으로 이뤄져 있습니다.",
      tags: [
        "pill"
      ],
      buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/optimum-nutrition-micronized-creatine-capsules-200-capsules-1-25-g-per-capsule/68618"),
      imageUrl: "https://thumbnail.coupangcdn.com/thumbnails/remote/640x640ex/image/vendor_inventory/4ce9/7619cb0ff9640fd03c711812edc268b7f2320b7ed1339838c07b926176b9.jpg",
      imageAlt: "크레아틴 2500mg 캡슐 200정",
      imageCredit: "제조사 제공 · 쿠팡",
    },
      {
      id: "musclekingkong-creatine",
      category: "creatine-pill",
      supplement: {
        serving: "1캡슐",
        pureMg: 439.5,
        purityPct: 100,
        origin: "독일산 원료 · 뉴밀 제조",
        additives: ["히드록시프로필메틸셀룰로스(HPMC·식물성 캡슐)"],
        certs: ["건강기능식품", "GMP", "식약처 공시"],
        source:
          "G마켓 2426908559 고시 ‘크레아틴(독일산) 100%’·제조업소 뉴밀(경산) · 식약처 품목제조신고 202400247571 · 뉴밀 GMP 지정 제조사 · https://item.gmarket.co.kr/Item?goodscode=2426908559 · https://healthbus.co.kr/p/202400247571/",
      },
      name: "크레아틴 500mg × 180캡슐",
      maker: "머슬킹콩",
      claims: [
        "식물성 캡슐",
        "90g",
        "모노 100%"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 100,
        contentUnit: "%",
        activeTotal: 79.11,
        source: "라벨 — 크레아틴 모노하이드레이트 500mg × 180캡슐"
      },
      offers: [
        {
          label: "500mg × 180캡슐 (90g)",
          price: 22900,
          size: 90,
          primary: true
        }
      ],
      note: "500mg 캡슐이라 3g을 채우려면 6캡슐, 180캡슐이 한 달치입니다. 알약 4종 중 10g당 단가가 가장 높습니다. 원료는 독일산 크레아틴 100%이고 경산의 뉴밀(건강기능식품·GMP)이 제조합니다. 캡슐은 HPMC(식물성)이며 삼대오백과 같은 기준으로 첨가물 0점 처리했습니다.",
      tags: [
        "pill"
      ],
      buyUrl: "https://kingkong-factory.com/product/detail.html?cate_no=12&display_group=1&product_no=323",
      imageUrl: "https://gdimg.gmarket.co.kr/2426908559/still/1000?ver=1",
      imageAlt: "크레아틴 500mg × 180캡슐",
      imageCredit: "제조사 제공 · G마켓",
    },

  /* ── 크레아틴 가루(파우더) ─────────────────────────────── */
      {
      id: "jambaekee-creatine-1200",
      category: "creatine-powder",
      supplement: {
        serving: "1스쿱 3g",
        additiveFree: true,
        certs: [],
        source: "claims ‘모노 100%’ · note ‘99.9% 고순도는 원료 불순물 기준이고 크레아퓨어는 아님’",
      },
      name: "저스트 크레아틴 모노하이드레이트 1.2kg",
      maker: "잠백이",
      claims: [
        "가루",
        "1,200g",
        "모노 100%"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 100,
        contentUnit: "%",
        activeTotal: 1054.8,
        source: "라벨 — 크레아틴 모노하이드레이트 100% · 원산지 미표기"
      },
      offers: [
        {
          label: "1.2kg (3g × 400회)",
          price: 24990,
          size: 1200,
          primary: true
        }
      ],
      note: "3g씩 400일분, 5g씩 240일분입니다. 하루 3g이 60~67원으로 조사한 9종 가운데 가장 쌉니다. ‘99.9% 고순도’는 원료 불순물 기준이고 크레아퓨어는 아닙니다.",
      tags: [
        "powder"
      ],
      buyUrl: "https://link.coupang.com/a/jU4BWsvcho",
      imageUrl: "https://jambaekee.com/web/product/big/202512/e31ff8617b246ff970022e8df544c3d3.jpg",
      imageAlt: "저스트 크레아틴 모노하이드레이트 1.2kg",
      imageCredit: "제조사 제공 · 잠백이 공식몰",
      imageScale: 1.05,
    },
  {
    id: "forcefactor-creatine-1000",
    category: "creatine-powder",
    supplement: {
      serving: "1스쿱 5g",
      additiveFree: true,
      certs: [],
      source: "claims ‘모노 100%’ · active.source ‘모노하이드레이트 100% · 무맛 1kg’",
    },
    name: "크레아틴 모노하이드레이트 1kg",
    maker: "포스팩터",
    claims: ["가루", "1,000g", "모노 100%"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 100,
      contentUnit: "%",
      activeTotal: creatinePure(1000),
      source: "라벨 — 크레아틴 모노하이드레이트 100% · 무맛 1kg",
    },
    offers: [{ label: "1kg (5g × 200회)", price: 35147, size: 1000, primary: true }],
    note: "10g당 351원으로 가루 2위. 쿠팡 로켓직구 가격이 3주 사이 오르내려 구매 전에 확인이 필요합니다.",
    tags: ["powder"],
    buyUrl: "https://www.couspi.com/products/8785085914?itemId=95364358646",
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/foa/foa66253/l/24.jpg",
    imageAlt: "크레아틴 모노하이드레이트 1kg",
    imageCredit: "제조사 제공 · iHerb",
  },
      {
      id: "nowfoods-creatine-1000",
      category: "creatine-powder",
      supplement: {
        serving: "1스쿱 5g",
        additiveFree: true,
        certs: [],
        source: "claims ‘모노 100%’ · active.source ‘모노하이드레이트 5g, 기타 원료 없음’",
      },
      name: "크레아틴 모노하이드레이트 퓨어 파우더 1kg",
      maker: "나우푸드",
      claims: [
        "가루",
        "1,000g",
        "모노 100%"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 100,
        contentUnit: "%",
        activeTotal: 879,
        source: "라벨 — 1½작은술(약 5g)에 모노하이드레이트 5g, 기타 원료 없음"
      },
      offers: [
        {
          label: "1kg (5g × 200회)",
          price: 51824,
          size: 1000,
          primary: true
        }
      ],
      note: "수입 대용량의 기준선입니다. 스쿱이 들어 있지 않고, 하루 3g이 116원입니다.",
      tags: [
        "powder"
      ],
      buyUrl: "https://bestmore.net/click.php?m=iherb&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fkr.iherb.com%2Fpr%2Fnow-foods-sports-micronized-creatine-monohydrate-2-2-lbs-1-kg%2F140145",
      imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/now/now02036/l/26.jpg",
      imageAlt: "크레아틴 모노하이드레이트 퓨어 파우더 1kg",
      imageCredit: "제조사 제공 · iHerb",
    },
      {
      id: "healthorigins-creatine-creapure-600",
      category: "creatine-powder",
      supplement: {
        serving: "1스쿱 5g",
        brand: "Creapure®",
        origin: "독일 AlzChem",
        additiveFree: true,
        certs: ["GMP", "ISO", "3자 검사"],
        source:
          "라벨 Other Ingredients: None · Creapure® 공식 품질 페이지(FSSC 22000·GMP·HACCP·ISO 9001/14001/50001·Cologne List·전 배치 HPLC) · 식약처 수입 한글표시 ALZCHEM TROSTBERG GMBH(독일) · https://www.creapure.com/en/creapure/quality-manufacturing/",
      },
      name: "수프림 크레아틴 600g",
      maker: "헬시오리진스",
      claims: [
        "가루",
        "크레아퓨어 100%",
        "600g"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 100,
        contentUnit: "%",
        activeTotal: 526.8,
        claimNote: "크레아퓨어(독일 AlzChem)",
        source: "라벨 — 크레아퓨어 크레아틴 모노하이드레이트 100% · 5g × 120회"
      },
      offers: [
        {
          label: "600g (5g × 120회)",
          price: 41400,
          size: 600,
          primary: true
        }
      ],
      note: "크레아퓨어 100% 제품 중 가장 쌉니다. 가격이 한 달 새 30,960~41,800원을 오갔으니 결제 전에 확인하세요. 하루 3g이 182~208원입니다. Creapure 공식 품질 기준(FSSC 22000·GMP·HACCP·ISO 9001/14001/50001·Cologne List 독립기관 검사·전 배치 HPLC)을 통과한 원료이고, 라벨에 기타 원료가 없다고 표기돼 있습니다.",
      tags: [
        "powder",
        "creapure"
      ],
      buyUrl: "https://link.coupang.com/a/jU4DgJe5oO",
      imageUrl: "https://thumbnail6.coupangcdn.com/thumbnails/remote/640x640ex/image/vendor_inventory/d3cd/95d9fca47234dafc88e12855b1dab33908c60a5b1e97daac540c0663fda0.png",
      imageAlt: "수프림 크레아틴 600g",
      imageCredit: "제조사 제공 · 쿠팡",
      imageScale: 1.13,
    },
  {
    id: "jambaekee-creatine-creapure-300",
    category: "creatine-powder",
    supplement: {
      serving: "1스쿱 3g",
      brand: "Creapure®",
      origin: "독일산",
      additiveFree: true,
      certs: ["GMP", "ISO", "3자 검사"],
      source:
        "공식몰 — 제조업소 AlzChem Trostberg GmbH(독일)·원료 ‘크레아틴 100%(독일산 Creapure®)’·건강기능식품 · Creapure® 공식 품질 페이지(GMP·ISO·Cologne List·전 배치 HPLC) · https://jambaekee.com/product/%EC%9E%A0%EB%B0%B1%EC%9D%B4-%ED%81%AC%EB%A0%88%EC%95%84%ED%93%A8%EC%96%B4-%ED%81%AC%EB%A0%88%EC%95%84%ED%8B%B4-300g/173/category/78/display/1/",
    },
    name: "크레아퓨어 크레아틴 300g",
    maker: "잠백이",
    claims: ["가루", "크레아퓨어 100%", "300g"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 100,
      contentUnit: "%",
      activeTotal: creapurePure(300),
      claimNote: "크레아퓨어(독일산)",
      source: "라벨 — 크레아퓨어 크레아틴 모노하이드레이트 100% · 3g × 100회",
    },
    offers: [{ label: "300g (3g × 100회)", price: 26800, size: 300, primary: true }],
    note: "같은 크레아퓨어인 헬시오리진스 600g(10g당 690원)보다 29~47% 비쌉니다. 소용량·국내 브랜드 프리미엄이고, 하루 3g이 268원입니다. AlzChem Trostberg GmbH 제조·독일산 Creapure®이고, Creapure 공식 품질 인증(GMP·ISO·Cologne List·전 배치 HPLC)을 통과한 원료입니다.",
    tags: ["powder", "creapure"],
    buyUrl: "https://jambaekee.com/product/잠백이-크레아퓨어-크레아틴-300g/173",
    imageUrl: "https://image.msscdn.net/images/goods_img/20240523/4152102/4152102_17424509163867_500.png",
    imageAlt: "크레아퓨어 크레아틴 300g",
    imageCredit: "제조사 제공 · 무신사",
    imageScale: 1.31,
  },

  /* ── 콜라겐 가루·스틱 ───────────────────────────────────── */
      {
      id: "evercollagen-time-biotin",
      category: "collagen-powder",
      supplement: {
        serving: "1포 3g",
        pureMg: 1000,
        purityPct: 33.3,
        certs: ["건강기능식품"],
        additives: ["포도당", "트레할로스", "향", "산미료"],
        source: "active.source ‘저분자콜라겐펩타이드 1,000mg/포(3g의 33.3%)’ · claims ‘건강기능식품’ · note 첨가물",
      },
      name: "타임 비오틴 3g × 30포",
      maker: "에버콜라겐(뉴트리)",
      claims: [
        "3g 스틱",
        "1포 콜라겐 1,000mg",
        "건강기능식품"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 1000,
        contentUnit: "mg",
        activeTotal: 30,
        source: "제품 고시 — 저분자콜라겐펩타이드 1,000mg/포(3g의 33.3%) · 30포 총 콜라겐 30g",
        caveatShort: "포 3g 중 콜라겐 1g"
      },
      offers: [
        {
          label: "3g × 30포 (90g)",
          price: 25300,
          size: 90,
          primary: true
        }
      ],
      note: "3g 한 포 가운데 콜라겐은 1g(33%)이고, 나머지 2g은 포도당·트레할로스·향·산미료입니다. 2026-12-29 에누리 기준 배송비 포함 최저가는 25,300원 무료배송이고, 최저 상품가는 22,780원 + 배송비 3,000원 = 25,780원입니다. 같은 브랜드의 ‘타임 제로’(2g)·‘업’(3g)도 콜라겐은 1,000mg으로 같습니다.",
      tags: [
        "powder"
      ],
      buyUrl: "https://price.enuri.com/catalog/49271425",
      imageUrl: "https://img.danuri.io/catalog-image/523/626/011/8f22555895d5430daaf677c35ebba17f.jpg",
      imageAlt: "타임 비오틴 3g × 30포",
      imageCredit: "제조사 제공 · 에누리 가격비교",
    },
      {
      id: "bblab-collagen-s",
      category: "collagen-powder",
      supplement: {
        serving: "1포 2g",
        pureMg: 1200,
        purityPct: 60,
        additives: ["이소말트", "포도당", "향", "색소", "유산균"],
        certs: [],
        source: "active.source ‘1포 2g 중 저분자피쉬콜라겐 1,200mg(60%)’ · note ‘0.8g은 이소말트·포도당·향·색소·유산균’",
      },
      name: "저분자 콜라겐 S 2g × 30포",
      maker: "비비랩(뉴트리원)",
      claims: [
        "2g 스틱",
        "1포 콜라겐 1,200mg",
        "기타가공품"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 1200,
        contentUnit: "mg",
        activeTotal: 36,
        source: "공식 FAQ — 1포 2g 중 저분자피쉬콜라겐 1,200mg(60%) · 30포 총 콜라겐 36g",
        caveatShort: "포 2g 중 콜라겐 1.2g"
      },
      offers: [
        {
          label: "2g × 30포 (60g)",
          price: 18500,
          size: 60,
          primary: true
        }
      ],
      note: "2g 한 포 중 콜라겐이 1.2g이고, 0.8g은 이소말트·포도당·향·색소·유산균입니다. 공식몰 1통 18,500원(25% 할인, 무료배송) 기준입니다. 이름이 비슷한 ‘S 인텐시브’는 1포 1,000mg으로 콜라겐이 200mg 적습니다.",
      tags: [
        "powder"
      ],
      buyUrl: "https://www.nutrione.co.kr/item/dtl/1000217741",
      imageUrl: "https://nutrionemall.edge.naverncp.com/upload/item/1000217741/760_1000217741_MODEL2026071352479.webp",
      imageAlt: "저분자 콜라겐 S 2g × 30포",
      imageCredit: "제조사 제공 · 뉴트리원 공식몰",
    },
      {
      id: "ckd-allatme-collagen-3270",
      category: "collagen-powder",
      supplement: {
        serving: "1포 3g",
        pureMg: 1635,
        purityPct: 54.5,
        certs: ["건강기능식품"],
        additives: ["자일리톨", "에리스리톨", "포도당", "향", "색소"],
        source: "active.source ‘피쉬콜라겐펩타이드 1,635mg/포(3g의 54.5%)’ · claims ‘건강기능식품’ · note 첨가물",
      },
      name: "올앳미 콜라겐3270 3g × 60포 × 2박스",
      maker: "종근당건강",
      claims: [
        "3g 스틱",
        "2포 합계 3,270mg",
        "건강기능식품"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 3270,
        contentUnit: "mg",
        activeTotal: 196.2,
        source: "제품 고시 — 피쉬콜라겐펩타이드 1,635mg/포(3g의 54.5%) · 2포 3,270mg · 2박스 총 콜라겐 196.2g",
        caveatShort: "제품명 3270은 2포 합계"
      },
      offers: [
        {
          label: "3g × 60포 × 2박스 (360g)",
          price: 38330,
          size: 360,
          primary: true
        }
      ],
      note: "제품명 ‘3270’은 2포 합계입니다. 1포는 1,635mg이고, 3g 중 나머지 1.365g은 자일리톨·에리스리톨·포도당·향·색소입니다. 2026-12-29 에누리 기준 배송비 포함 최저가는 38,330원 무료배송입니다(최저 상품가 11번가 37,200원 + 배송비 2,500원 = 39,700원). 국내 스틱 중 콜라겐 1g당 가격이 가장 낮습니다.",
      tags: [
        "powder"
      ],
      buyUrl: "https://price.enuri.com/catalog/72242222",
    dealTip: "NH농협카드 결제 시 1통 상품가 18,300원(11번가, 배송비 2,500원 별도). 카드 조건에 따라 달라지며 순위에는 넣지 않았습니다.",
      imageUrl: "https://img.danuri.io/catalog-image/833/622/014/02830a688bd348b08319153a2b6b84a8.jpg",
      imageAlt: "올앳미 콜라겐3270 3g × 60포 × 2박스",
      imageCredit: "제조사 제공 · 에누리 가격비교",
      imageScale: 1.05,
  },
  {
    id: "gnm-collagen-300da",
    category: "collagen-powder",
    supplement: {
      serving: "1포 2g",
      pureMg: 800,
      purityPct: 40,
      coIngredients: ["비타민C"],
      additives: ["부형제", "향"],
      certs: [],
      source: "active.source ‘1포 2g 중 저분자콜라겐 800mg(40%)’ · note ‘나머지 1.2g은 부형제·비타민C·향’",
    },
    name: "저분자 콜라겐 300달톤 2g × 30포 × 2박스",
    maker: "GNM 자연의품격",
    claims: ["2g 스틱", "1포 콜라겐 800mg", "300Da 표기"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 800,
      contentUnit: "mg",
      activeTotal: 48,
      source: "제품 표기 — 1포 2g 중 저분자콜라겐 800mg(40%) · 2박스 총 콜라겐 48g",
      caveatShort: "포 2g 중 콜라겐 0.8g",
    },
    offers: [{ label: "2g × 30포 × 2박스 (120g)", price: 17900, size: 120, primary: true }],
    note: "한 통 8,950원으로 가장 싸 보이지만 2g 중 콜라겐은 800mg이고, 나머지 1.2g은 부형제·비타민C·향입니다. 2박스 17,900원 무료배송입니다.",
    tags: ["powder"],
    buyUrl: "https://gnmart.co.kr/product/300%EB%8B%AC%ED%86%A4-%EC%A0%80%EB%B6%84%EC%9E%90-%EC%BD%9C%EB%9D%BC%EA%B2%90-%EB%B9%84%ED%83%80%EB%AF%BCc-%EB%B9%84%EC%98%A4%ED%8B%B4-2%EB%B0%95%EC%8A%A4-%EC%B4%9D-60%ED%8F%AC/955/",
    imageUrl: "https://img.danuri.io/catalog-image/472/605/120/20b35c28288b424c96f00f2cc8a52290.jpg",
    imageAlt: "저분자 콜라겐 300달톤 2g × 30포 × 2박스",
    imageCredit: "제조사 제공 · 에누리 가격비교",
  },
      {
      id: "cgn-collagenup-464",
      category: "collagen-powder",
      supplement: {
        serving: "1스쿱 5g",
        pureMg: 5000,
        purityPct: 100,
        additiveFree: true,
        certs: ["3자 검사", "cGMP", "중금속 검사"],
        source:
          "iHerb 64902 라벨 Other Ingredients: None·Produced in a 3rd Party Audited cGMP Registered Facility·Third-Party Tested(iTested)·Quality Pick ‘ISO/IEC 17025 lab label accuracy, microbes, heavy metals’ · https://kr.iherb.com/pr/california-gold-nutrition-collagenup-hydrolyzed-marine-collagen-peptides-with-hyaluronic-acid-unflavored-1-02-lb-464-g/64902",
      },
      name: "CollagenUP 가수분해 마린 콜라겐 464g",
      maker: "California Gold Nutrition",
      claims: [
        "무맛 파우더",
        "1스쿱 5,000mg",
        "사실상 100% 콜라겐"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 5000,
        contentUnit: "mg",
        activeTotal: 465,
        source: "라벨 — 가수분해 해양 콜라겐 펩타이드 5,000mg/스쿱(5g) · 93회분 · 총 콜라겐 약 465g"
      },
      offers: [
        {
          label: "464g (5g 스쿱 × 93회)",
          price: 50910,
          size: 464,
          primary: true
        }
      ],
      note: "스쿱 5g이 사실상 전부 콜라겐이라 부풀리기가 없습니다. 464g 50,910원(쿠팡 무료배송, 2026-12-25 확인)으로 4만 원 이상이라 무료배송이고, 콜라겐 1g당 110원으로 국내 스틱보다 3~7배 쌉니다. 다만 대용량이라 휴대가 불편하고 스쿱 계량 오차가 있습니다. 제3자 감사 cGMP 시설 제조이고 ISO/IEC 17025 시험기관에서 라벨 정확도·미생물·중금속을 검사했으며, 기타 원료가 없다고 표기돼 있습니다.",
      tags: [
        "powder"
      ],
      buyUrl: "https://bestmore.net/click.php?m=iherb&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fkr.iherb.com%2Fpr%2Fcalifornia-gold-nutrition-collagenup-hydrolyzed-marine-collagen-peptides-with-hyaluronic-acid-unflavored-1-02-lb-464-g%2F64902",
      imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/cgn/cgn01032/l/530.jpg",
      imageAlt: "CollagenUP 가수분해 마린 콜라겐 464g",
      imageCredit: "제조사 제공 · iHerb",
    },

  /* ── 콜라겐 알약·캡슐 ──────────────────────────────────── */
  {
    id: "lifill-derma-signature-rn",
    category: "collagen-pill",
    supplement: {
      serving: "1정",
      pureMg: 550,
      purityPct: 85.3,
      origin: "국내 제조(노바렉스)",
      additives: [
        "부형제·향·색소 등 13종(히드록시프로필셀룰로스·HPMC·스테아린산마그네슘·이산화규소·이산화티타늄·카민·페퍼민트향 등)",
      ],
      certs: ["건강기능식품", "GMP", "식약처 공시"],
      source:
        "식약처 품목제조신고 200400200083254(건강기능식품·제조사 노바렉스, 저분자콜라겐펩타이드NS) · 노바렉스 식약처 GMP 지정업소 · https://healthbus.co.kr/p/200400200083254/",
    },
    name: "더마콜라겐 시그니처RN 645mg × 84정 × 2박스",
    maker: "라이필(농심)",
    claims: ["정제 645mg", "3정 콜라겐 1,650mg", "173Da"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 1650,
      contentUnit: "mg",
      activeTotal: 92.4,
      source: "제품 고시 — 3정(1,935mg) 중 저분자콜라겐펩타이드NS 1,650mg(85.3%) · 2박스 총 콜라겐 92.4g",
      claimNote: "전면 74.25mg = 지표성분(Gly-Pro), 콜라겐 총량 아님",
    },
    offers: [{ label: "645mg × 84정 × 2박스 (108.36g)", price: 33890, size: 108.36, primary: true }],
    note: "3정 1,935mg 중 콜라겐 1,650mg이고, 나머지 285mg은 부형제입니다. 전면에 내세운 Gly-Pro 다이펩타이드 74.25mg은 콜라겐 총량이 아니라 지표성분입니다. 2박스 33,890원 무료배송입니다. 식약처 품목제조신고 기준 건강기능식품이며 노바렉스 GMP 지정업소에서 국내 제조합니다.",
    tags: ["pill"],
    buyUrl: "https://price.enuri.com/catalog/138472924",
    imageUrl: "https://img.danuri.io/catalog-image/021/414/098/267313493c984015b0d8411fc3e33480.webp",
    imageAlt: "더마콜라겐 시그니처RN 645mg × 84정 × 2박스",
    imageCredit: "제조사 제공 · 에누리 가격비교",
    imageScale: 1.61,
  },
  {
    id: "paleo-collagen-biotin-elastin",
    category: "collagen-pill",
    supplement: {
      serving: "1정",
      pureMg: 495,
      purityPct: 99,
      certs: [],
      source: "active.source ‘1정 500mg 중 저분자피쉬콜라겐 495mg(99%)’",
    },
    name: "저분자 콜라겐 비오틴 엘라스틴 500mg × 60정 × 6박스",
    maker: "팔레오",
    claims: ["정제 500mg", "2정 콜라겐 990mg", "한 병 29.7g"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 990,
      contentUnit: "mg",
      activeTotal: 178.2,
      source: "제품 고시 — 1정 500mg 중 저분자피쉬콜라겐 495mg(99%) · 60정 한 병 29,700mg · 6박스 총 콜라겐 178.2g",
      caveatShort: "‘29,700mg’은 한 병 전체",
    },
    offers: [{ label: "500mg × 60정 × 6박스 (180g)", price: 49900, size: 180, primary: true }],
    note: "제품 설명의 ‘29,700mg’은 60정 한 병 전체 합계입니다. 하루 2정으로 나누면 990mg입니다. 6박스 49,900원(3만 원 이상 무료배송)이고, 1박스만 사면 14,900원(상품가 11,900 + 배송 3,000)으로 콜라겐 1g당 502원이 됩니다.",
    tags: ["pill"],
    buyUrl: "https://paleo.co.kr/product/%ED%8C%94%EB%A0%88%EC%98%A4-%EC%A0%80%EB%B6%84%EC%9E%90-%EC%BD%9C%EB%9D%BC%EA%B2%90-%EB%B9%84%EC%98%A4%ED%8B%B4-%EC%97%98%EB%9D%BC%EC%8A%A4%ED%8B%B4-1%EB%B0%95%EC%8A%A4-1%EA%B0%9C%EC%9B%94%EB%B6%84/2916/",
    imageUrl: "https://img.fashionplus.co.kr/mall/assets/product_img/781447/plg781447_58273639_781447.jpg",
    imageAlt: "저분자 콜라겐 비오틴 엘라스틴 500mg × 60정 × 6박스",
    imageCredit: "제조사 제공 · 패션플러스",
    imageScale: 1.11,
  },
      {
      id: "nutridday-signature-collagen",
      category: "collagen-pill",
      supplement: {
        serving: "1정",
        pureMg: 400,
        purityPct: 50,
        additives: ["포도당", "향", "색소", "부형제"],
        certs: [],
        source: "active.source ‘1정 800mg 중 피쉬콜라겐 400mg(50%)’ · note ‘나머지 절반은 포도당·향·색소·부형제’",
      },
      name: "시그니처 콜라겐 비오틴 800mg × 60정",
      maker: "뉴트리디데이",
      claims: [
        "씹는 정 800mg",
        "1정 콜라겐 400mg",
        "60일분"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 400,
        contentUnit: "mg",
        activeTotal: 24,
        source: "제품 고시 — 1정 800mg 중 피쉬콜라겐 400mg(50%) · 60정 총 콜라겐 24g",
        caveatShort: "정 800mg 중 콜라겐 400mg"
      },
      offers: [
        {
          label: "800mg × 60정 (48g)",
          price: 9390,
          size: 48,
          primary: true
        }
      ],
      note: "800mg은 정제 총중량이고 콜라겐은 400mg입니다. 나머지 절반은 포도당·향·색소·부형제입니다. 60일분이라 하루 157원으로 가장 싸 보이지만 하루 콜라겐은 400mg뿐입니다. 2026-12-29 에누리 기준 배송비 포함 최저가는 건강엔H몰 9,390원(무료배송)이고, 최저 상품가는 롯데ON 8,260원 + 배송비 3,000원 = 11,260원입니다.",
      tags: [
        "pill"
      ],
      buyUrl: "https://price.enuri.com/catalog/101738285",
      imageUrl: "https://img.danuri.io/catalog-image/348/920/015/a332069d50574e32b271b072e91707c4.jpg",
      imageAlt: "시그니처 콜라겐 비오틴 800mg × 60정",
      imageCredit: "제조사 제공 · 에누리 가격비교",
      imageScale: 1.06,
    },
      {
      id: "doctors-best-collagen-1-3",
      category: "collagen-pill",
      supplement: {
        serving: "1캡슐",
        pureMg: 500,
        brand: "Peptan®",
        additives: [
          "미결정셀룰로스",
          "젤라틴(캡슐)",
          "스테아린산마그네슘(식물성)",
          "이산화규소",
        ],
        certs: ["Non-GMO", "cGMP"],
        source:
          "공식몰 ‘Other Ingredients: Microcrystalline cellulose, gelatin (capsule), magnesium stearate (vegetable source), silicon dioxide’·Non-GMO·cGMP 시설 제조 · https://doctorsbest.com/products/doctor-s-best-collagen-types-1-3-vitamin-c-240-capsules-38474",
      },
      name: "Collagen Types 1&3 비타민C 240캡슐",
      maker: "Doctor's Best",
      claims: [
        "캡슐 240정",
        "4캡슐 2,000mg",
        "Peptan 원료"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 2000,
        contentUnit: "mg",
        activeTotal: 120,
        source: "라벨 — 가수분해 우피 콜라겐 타입1·3 2,000mg/4캡슐 · 240캡슐 총 콜라겐 120g",
        claimNote: "캡슐 총중량 미표기 — 순수 콜라겐 120g 기준"
      },
      offers: [
        {
          label: "240캡슐 (콜라겐 120g)",
          price: 20283,
          size: 120,
          primary: true
        }
      ],
      note: "2,000mg은 캡슐 4정 합계이고, 캡슐 총중량은 표기하지 않아 콜라겐 양으로만 계산했습니다. 라벨 권장량인 4캡슐 1일 2회를 따르면 한 통이 30일분입니다. 20,283원으로 4만 원 미만이라 배송비가 붙을 수 있습니다(아이허브 2026-12-20). 2026-12-25 아이허브에서도 20,283원(★4.8, 리뷰 7,291개)으로 확인했습니다. 공식몰 기준 Non-GMO이고 cGMP 시설 제조이며, 미결정셀룰로스·젤라틴 캡슐·스테아린산마그네슘(식물성)·이산화규소가 들어 있습니다.",
      tags: [
        "pill"
      ],
      buyUrl: "https://bestmore.net/click.php?m=iherb&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fkr.iherb.com%2Fpr%2Fdoctor-s-best-collagen-types-1-3-vitamin-c-240-capsules%2F38474",
    rating: { shop: "아이허브", score: 4.8, reviews: 7291, source: "아이허브 상품평", checkedOn: "2026-12-25" },
      imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/drb/drb00263/l/185.jpg",
      imageAlt: "Collagen Types 1&3 비타민C 240캡슐",
      imageCredit: "제조사 제공 · iHerb",
  },

  /* ── 한스킨 블레미쉬 커버 컨실러 12g ─────────────────── */
  {
    id: "celltrion-11st-1plus1",
    category: "blemish-cover",
    name: "블레미쉬 커버 컨실러 12g 2개 + 스펀지 20매",
    maker: "셀트리온뷰티몰 (11번가)",
    claims: ["1+1", "무료배송", "스펀지 20매 증정"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 24,
      contentUnit: "g",
      activeTotal: 24,
      source: "11번가 상품 페이지 — 1개 12g · 2개 구성 17,800원 · 무료배송(1만원 이상)",
    },
    offers: [{ label: "12g × 2개 (배송비 포함)", price: 17800, size: 24, primary: true }],
    note: "한스킨 브랜드를 만드는 셀트리온스킨큐어가 11번가에서 직접 파는 1+1 구성입니다. 1만원 이상이면 배송비가 없어 2개 17,800원이 그대로 총 결제금액이고, 집 스펀지 20매가 함께 옵니다. 네이버 셀트리온스킨큐어 공식스토어도 같은 17,800원입니다.",
    tags: ["bundle"],
    buyUrl: "https://bitl.bz/3TawSs",
    imageUrl: "https://cdn.011st.com/11dims/resize/600x600/quality/75/11src/dl/v2/9/5/9/2/2/6/ghuez/6171959226_245452077.webp",
    imageAlt: "블레미쉬 커버 컨실러 12g 2개 + 스펀지 20매",
    imageCredit: "제조사 제공 · 11번가",
    imageScale: 1.06,
  },
  {
    id: "coupang-2pack",
    category: "blemish-cover",
    name: "블레미쉬 커버 컨실러 12g 2개 (로켓배송)",
    maker: "쿠팡 · 한스킨 브랜드샵",
    claims: ["1+1", "로켓배송"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 24,
      contentUnit: "g",
      activeTotal: 24,
      source: "쿠팡 상품 페이지 — 1개 12g · 정가 24,000원 · 웰컴백 쿠폰 적용가 17,800원",
    },
    offers: [
      { label: "12g × 2개 (쿠폰 적용가)", price: 17800, size: 24, primary: true },
      { label: "12g × 3개 (계정 쿠폰 적용 시)", price: 6700, size: 36 },
    ],
    note: "로켓배송 2개 구성입니다. 17,800원은 계정에 받은 웰컴백 쿠폰을 적용한 값이고 정가는 24,000원입니다. 19,800원 미만 주문은 와우 여부에 따라 배송비가 붙을 수 있으니 결제 직전 결제금액을 확인하세요.",
    caution:
      "쿠팡 가격은 계정 쿠폰에 따라 크게 달라집니다. 2026-12-08 확인 시 이 계정에는 3개(36g) 구성이 일반할인가 6,700원(10g당 1,861원), 와우쿠폰할인가 2,690원까지 보였습니다. 5일 남은 1회성 쿠폰이라 다음 방문에 사라질 수 있고, 쿠폰을 쓰지 않으면 10g당 10,000원대로 올라갑니다. 결제 전 쿠폰함을 확인하세요.",
    cautionLabel: "쿠폰 조건",
    tags: ["bundle"],
    buyUrl:
      "https://link.coupang.com/re/AFFSDP?lptag=AF6163657&pageKey=8400416827&itemId=15597828772&vendorItemId=86285154328",
      imageUrl: "https://img.danuri.io/catalog-image/103/055/096/d648616a0d714c44a152898d33f60137.jpg",
      imageAlt: "블레미쉬 커버 컨실러 12g 2개 (로켓배송)",
      imageCredit: "제조사 제공 · 에누리 가격비교",
  },
  {
    id: "musinsa-single",
    category: "blemish-cover",
    name: "블레미쉬 커버 컨실러 12g 1개",
    maker: "무신사 · 한스킨 브랜드스토어",
    claims: ["무료배송", "낱개"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 12,
      contentUnit: "g",
      activeTotal: 12,
      source: "무신사 상품 페이지 — 1개 12g · 16,000원에서 33% 할인 10,800원 · 전 상품 무료배송",
    },
    offers: [{ label: "12g × 1개 (배송비 포함)", price: 10800, size: 12, primary: true }],
    note: "정가 16,000원에서 33% 내린 10,800원이고 무신사는 전 상품 무료배송이라 배송비가 붙지 않습니다. 2개 기획(19,800원)도 있어 10g당 8,250원까지 내려갑니다.",
    tags: ["onepack"],
    buyUrl: "https://www.musinsa.com/products/6177377",
    imageUrl: "https://image.msscdn.net/images/goods_img/20260323/6177377/6177377_17748617232288_500.jpg",
    imageAlt: "블레미쉬 커버 컨실러 12g 1개",
    imageCredit: "제조사 제공 · 무신사",
  },
  {
    id: "ssf-single",
    category: "blemish-cover",
    name: "블레미쉬 커버 컨실러 12g 1개",
    maker: "SSF샵 (신세계)",
    claims: ["무료배송", "낱개"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 12,
      contentUnit: "g",
      activeTotal: 12,
      source: "SSF샵 상품 페이지 — 원가 16,000원 · 32% 할인 10,900원 · 무료배송",
    },
    offers: [{ label: "12g × 1개 (배송비 포함)", price: 10900, size: 12, primary: true }],
    note: "입점사 배송 상품으로 10,900원 무료배송입니다. 낱개 중에서는 가장 싸지만 공식 1+1(10g당 7,417원)보다는 22% 비쉽니다.",
    tags: ["onepack"],
    buyUrl: "https://www.ssfshop.com/HANSKIN/GQBY26070943000/good",
    imageUrl: "https://img.ssfshop.com/goods/BETY/26/07/09/GQBY26070943000_0_ORGINL_20260709125827608.jpg",
    imageAlt: "블레미쉬 커버 컨실러 12g 1개",
    imageCredit: "제조사 제공 · SSF샵",
    imageScale: 1.1,
  },
      {
      id: "lotteon-1plus1",
      category: "blemish-cover",
      name: "블레미쉬 커버 컨실러 12g 1+1",
      maker: "롯데ON (에바다)",
      claims: [
        "1+1",
        "무료배송"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 24,
        contentUnit: "g",
        activeTotal: 24,
        source: "롯데ON 상품 페이지 — 1개 12g · 1+1 19,550원 · 무료배송(2026-12-20)"
      },
      offers: [
        {
          label: "12g × 2개 (배송비 포함)",
          price: 19550,
          size: 24,
          primary: true
        }
      ],
      note: "롯데ON 개인 판매자(에바다)의 1+1 구성입니다. 무료배송이지만 셀트리온 공식 1+1(17,800원)보다 1,750원 비쉽니다.",
      tags: [
        "bundle"
      ],
      buyUrl: "https://lpweb.kr/click.php?m=lotteon&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.lotteon.com%2Fm%2Fproduct%2FLO2714210210",
      imageUrl: "https://img.ssfshop.com/goods/BETY/26/07/09/GQBY26070943001_0_ORGINL_20260709125832905.jpg",
      imageAlt: "블레미쉬 커버 컨실러 12g 1+1",
      imageCredit: "제조사 제공 · SSF샵",
      imageScale: 1.1,
    },
      {
      id: "gmarket-2pack",
      category: "blemish-cover",
      name: "블레미쉬 커버 컨실러 12g 2개",
      maker: "G마켓 (딜라이트)",
      claims: [
        "1+1",
        "무료배송"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 24,
        contentUnit: "g",
        activeTotal: 24,
        source: "G마켓 상품 페이지 — 1개 12g · 2개 25,500원 · 무료배송"
      },
      offers: [
        {
          label: "12g × 2개 (배송비 포함)",
          price: 25500,
          size: 24,
          primary: true
        }
      ],
      note: "G마켓 개인 판매자의 2개 구성입니다. 무료배송이지만 같은 2개를 쿠팡·11번가에서는 17,800원에 팔아 10g당 값이 47% 더 높습니다.",
      tags: [
        "bundle"
      ],
      buyUrl: "https://bitl.bz/xTcd8v",
      imageUrl: "https://gdimg.gmarket.co.kr/4252856943/still/1000",
      imageAlt: "블레미쉬 커버 컨실러 12g 2개",
      imageCredit: "제조사 제공 · G마켓",
    },
  {
    id: "lotteimall-single",
    category: "blemish-cover",
    name: "블레미쉬 커버 컨실러 12g 1개",
    maker: "롯데홈쇼핑",
    claims: ["낱개", "배송비 2,500원"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 12,
      contentUnit: "g",
      activeTotal: 12,
      source: "롯데홈쇼핑 상품 페이지 — 11,000원 · 배송비 2,500원(15,000원 이상 무료)",
    },
    offers: [
      { label: "12g × 1개 (배송비 2,500원 포함)", price: 13500, size: 12, primary: true },
      { label: "12g × 2개 (15,000원 이상 무료배송)", price: 22000, size: 24 },
    ],
    note: "11,000원에 배송비 2,500원이 붙어 1개는 13,500원(10g당 11,250원)입니다. 2개를 사면 15,000원을 넘어 무료배송이라 10g당 9,167원으로 내려갑니다.",
    tags: ["onepack"],
    buyUrl: "https://bitl.bz/wAB3Bv",
    imageUrl: "https://gdimg.gmarket.co.kr/2877523964/still/1000",
    imageAlt: "블레미쉬 커버 컨실러 12g 1개",
    imageCredit: "제조사 제공 · G마켓",
  },
      {
      id: "kurly-single",
      category: "blemish-cover",
      name: "블레미쉬 커버 12g 1개",
      maker: "마켓컬리",
      claims: [
        "낱개",
        "배송비 3,000원"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 12,
        contentUnit: "g",
        activeTotal: 12,
        source: "마켓컬리 상품 페이지 — 9,800원 + 배송비 3,000원 = 12,800원(4만원 이상 무료배송)"
      },
      offers: [
        {
          label: "12g × 1개 (배송비 3,000원 포함)",
          price: 12800,
          size: 12,
          primary: true
        },
        {
          label: "12g × 4개 (4만원 이상 무료배송)",
          price: 47200,
          size: 48
        }
      ],
      note: "9,800원에 배송비 3,000원이 붙어 12,800원(10g당 10,667원)입니다. 4개를 채워 4만원을 넘기면 무료배송이라 10g당 9,833원까지 내려갑니다.",
      tags: [
        "onepack"
      ],
      buyUrl: "https://www.kurly.com/goods/5127481",
      imageUrl: "https://img-cf.kurly.com/shop/data/goods/164966118863z0.jpg",
      imageAlt: "블레미쉬 커버 12g 1개",
      imageCredit: "제조사 제공 · 마켓컬리",
    },

  /* ── 로열젤리 프레시(생로얄젤리) ──────────────── */
  {
    id: "jinhae-royal-jelly-4",
    category: "royal-jelly-fresh",
    supplement: {
      serving: "50g",
      origin: "국산",
      additiveFree: true,
      certs: [],
      source: "claims ‘국산 100%’ · 카테고리 안내 ‘비교한 생로얄젤리는 모두 로열젤리 100%’",
    },
    name: "생로얄제리 국산 50g × 4병 (1개월분)",
    maker: "진해양봉",
    claims: ["국산 100%", "1일 3스푼", "냉동보관"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 200,
      contentUnit: "g",
      activeTotal: 200,
      source:
        "브랜드스토어 — 국산 생로얄제리 50g×4병 230,000원(정가 260,000원) · 1일 3스푼 · 냉동보관 안내",
    },
    offers: [
      { label: "50g × 4병 (1개월분)", price: 230000, size: 200, primary: true },
      { label: "50g × 1병", price: 59000, size: 50 },
      { label: "50g × 24병 (6개월분)", price: 1150000, size: 1200 },
    ],
    note: "1937년부터 이어온 양봉농가 브랜드로 국산만 취급합니다. 50g 한 병을 하루 3스푼으로 먹어 7일 남짓이고 4병이 한 달분입니다. 10g당 11,500원으로 국산 중에서도 비싼 편이지만, 24병 세트(1,150,000원)는 10g당 9,583원까지 내려갑니다. 채취·소분일을 표기하고 아이스팩을 넣어 보냅니다.",
    tags: ["fresh"],
    buyUrl: "https://brand.naver.com/honeyjh/products/11663843549",
    imageUrl: "https://shop-phinf.pstatic.net/20250401_225/1743494053571Y175n_JPEG/77626845673228661_817251303.jpg?type=o1000",
    imageAlt: "생로얄제리 국산 50g × 4병 (1개월분)",
    imageCredit: "제조사 제공 · 진해양봉 공식스토어",
  },
  {
    id: "haechan-royal-jelly-2",
    category: "royal-jelly-fresh",
    supplement: {
      serving: "50g",
      origin: "국내산",
      additiveFree: true,
      certs: [],
      source: "claims ‘국내산 100%’",
    },
    name: "국내산 100% 생로얄제리 50g × 2병",
    maker: "해찬골벌꿀",
    claims: ["국내산 100%", "1일 2스푼", "냉동보관"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 100,
      contentUnit: "g",
      activeTotal: 100,
      source: "네이버 가격비교 — 국내산 100% 생로얄제리 50g×2병 69,000원 · 1일 2스푼 · 냉동보관",
    },
    offers: [{ label: "50g × 2병", price: 69000, size: 100, primary: true }],
    note: "산지에서 바로 보내는 국내산 생로얄제리입니다. 하루 2스푼, 냉동보관 안내이고 100g당 69,000원입니다. 꿀을 섞지 않은 원액이라 시고 쓴맛이 강합니다. 리뷰 1,400건이 넘고 평점 4.87입니다.",
    tags: ["fresh"],
    buyUrl: "https://search.shopping.naver.com/catalog/82688561221",
    imageUrl: "https://photo3.enuri.info/data/images/service/dnw/master/52077000/52077137.jpg",
    imageAlt: "국내산 100% 생로얄제리 50g × 2병",
    imageCredit: "제조사 제공 · 에누리 가격비교",
    imageScale: 1.16,
  },
  {
    id: "kkulbarun-royal-jelly-1",
    category: "royal-jelly-fresh",
    supplement: {
      serving: "50g",
      origin: "국산",
      additiveFree: true,
      certs: [],
      source: "claims ‘국산’ · 카테고리 안내 ‘비교한 생로얄젤리는 모두 로열젤리 100%’",
    },
    name: "생로얄제리 국산 50g",
    maker: "꿀바른",
    claims: ["국산", "1일 2스푼", "배송비 3,000원"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 50,
      contentUnit: "g",
      activeTotal: 50,
      source: "네이버 가격비교 — 상품가 35,000원 + 배송비 3,000원 · 1일 2스푼 · 7일분",
    },
    offers: [{ label: "50g × 1병 (배송비 포함)", price: 38000, size: 50, primary: true }],
    note: "상품가 35,000원에 배송비 3,000원이 붙어 38,000원입니다. 50g 한 병이 7일분 안팎이고 100g당 76,000원입니다. 낱병이라 처음 맛을 보기에는 부담이 적고, 여러 병을 사면 배송비가 한 번만 붙어 단가가 내려갑니다.",
    tags: ["fresh"],
    buyUrl: "https://search.shopping.naver.com/catalog/82624495902",
    imageUrl: "https://thumbnail8.coupangcdn.com/thumbnails/remote/640x640ex/image/vendor_inventory/image_audit/stage/manual/a0efa43d251f2e9c2e121a5e218b6b56dc8faa8bba9cc2005bcca8e500bb_1750913892828.jpg",
    imageAlt: "생로얄제리 국산 50g",
    imageCredit: "제조사 제공 · 쿠팡",
    imageScale: 1.13,
  },
  {
    id: "hampyeong-royal-jelly-5",
    category: "royal-jelly-fresh",
    supplement: {
      serving: "50g",
      origin: "국산",
      additiveFree: true,
      certs: [],
      source: "claims ‘국산’ · 카테고리 안내 ‘비교한 생로얄젤리는 모두 로열젤리 100%’",
    },
    name: "국산 프리미엄 생로얄젤리 50g × 5병",
    maker: "함평청정꿀",
    claims: ["국산", "1일 1스푼", "냉동보관"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 250,
      contentUnit: "g",
      activeTotal: 250,
      source: "네이버 가격비교 — 국산 생로얄젤리 50g×5병 130,000원 · 냉동보관",
    },
    offers: [{ label: "50g × 5병 (250g)", price: 130000, size: 250, primary: true }],
    note: "5병 묶음(250g) 130,000원으로 국산 생로얄젤리 중 100g당 52,000원으로 가장 낮습니다. 냉동보관 안내이고 리뷰 156건에 평점 4.94입니다. 한 병씩 냉장으로 옮겨 먹는 방식이 편합니다.",
    tags: ["fresh"],
    buyUrl: "https://search.shopping.naver.com/catalog/88279787900",
    imageUrl: "https://image.hmall.com/static/2/4/66/30/2230664225_0.jpg?RS=600x600",
    imageAlt: "국산 프리미엄 생로얄젤리 50g × 5병",
    imageCredit: "제조사 제공 · 현대Hmall",
  },
  {
    id: "hoabee-royal-jelly-1kg",
    category: "royal-jelly-fresh",
    supplement: {
      serving: "100g",
      hdaPct: 1.6,
      origin: "베트남 달랏 산지",
      additiveFree: true,
      certs: [],
      source: "claims ‘10-HDA 1.6% 이상 선별’ — 수치 검사 성적서는 페이지에서 확인되지 않음(caution)",
    },
    name: "생로얄젤리 1kg (베트남산)",
    maker: "호아비",
    claims: ["베트남산", "10-HDA 1.6% 이상 선별", "냉동보관"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 1000,
      contentUnit: "g",
      activeTotal: 1000,
      source:
        "옥션·G마켓·11번가·롯데ON·호아비 공식몰 — 1kg 81,790원(옥션 쿠폰가)~95,000원 · 베트남 달랏 산지 · ‘10-HDA 1.6 이상만 선별’ 안내",
    },
    offers: [{ label: "1kg", price: 81790, size: 1000, primary: true }],
    shops: [
      {
        shop: "옥션",
        price: 81790,
        shipping: "무료배송",
        note: "쿠폰 적용가 · 판매자 호아비",
        url: linkprice("auction", "https://itempage3.auction.co.kr/DetailView.aspx?itemno=E891890069"),
      },
      {
        shop: "G마켓",
        price: 84640,
        shipping: "무료배송",
        note: "쿠폰 적용가 · 판매자 호아비",
        url: "https://bitl.bz/BZCVgS",
      },
      {
        shop: "11번가",
        price: 90250,
        shipping: "무료배송",
        note: "신세계몰 판매",
        url: "https://bitl.bz/pwiCP1",
      },
      {
        shop: "롯데ON",
        price: 95000,
        shipping: "무료배송",
        note: "판매자 호아비 · 내일ON다",
        url: "https://lpweb.kr/click.php?m=lotteon&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.lotteon.com%2Fp%2Fproduct%2FLO2464022109",
      },
      {
        shop: "호아비 공식몰",
        price: 95000,
        shipping: "무료배송",
        note: "정가 129,000원",
        url: "https://hoabee.com/shop_view/?idx=7",
      },
    ],
    note: "베트남 달랏 고산지대에서 채취한 생로얄젤리 1kg입니다. 지금 확인한 오픈마켓 최저가는 옥션 81,790원(쿠폰 적용가, 100g당 8,179원)이고 G마켓 84,640원, 11번가 90,250원, 롯데ON·공식몰 95,000원 순입니다. 네이버 가격비교 기준으로는 쿠팡이 85,800원으로 잡힙니다. 국산 100g당 5만~12만 원과 비교하면 10분의 1 수준이라 오래 먹을 때 유리합니다. 1kg은 냉동실 자리가 필요합니다.",
    caution:
      "국산이 아니라 베트남산입니다. 제품 페이지에는 ‘10-HDA 1.6% 이상만 선별한다’고만 적혀 있고, 수치를 적은 검사 성적서는 페이지에서 확인되지 않았습니다. 국내 기준(생로얄젤리 10-HDA 1.6% 이상)에 맞춘 제품이라고 밝히는 수준으로 보고 원산지를 꼭 확인하세요.",
    cautionLabel: "원산지",
    tags: ["fresh"],
    buyUrl: linkprice("auction", "https://itempage3.auction.co.kr/DetailView.aspx?itemno=E891890069"),
    imageUrl: "https://cdn-optimized.imweb.me/upload/S2026032396d9a821c0a10/1b8ba99c8afdc.png?w=750",
    imageAlt: "생로얄젤리 1kg (베트남산)",
    imageCredit: "제조사 제공 · 호아비 공식몰",
  },

  /* ── 로열젤리 분말 ──────────────────────────── */
  {
    id: "agblue-royal-jelly-powder",
    category: "royal-jelly-powder",
    supplement: {
      serving: "1g",
      hdaClaim: "식약처 기준 125%",
      origin: "캐나다산",
      additiveFree: true,
      certs: [],
      source: "active.claimNote ‘10-HDA 표기 — 식약처 기준 125%’(수치 % 미표기) · claims ‘동결건조 100%’",
    },
    name: "동결건조 로얄제리 분말 50g × 4통 (3+1)",
    maker: "에이지블루",
    claims: ["캐나다산", "동결건조 100%", "실온보관"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 200,
      contentUnit: "g",
      activeTotal: 200,
      source:
        "브랜드스토어 — 캐나다산 동결건조 로얄젤리 파우더 100% · 50g×4통(3+1) 60,000원 · 1일 1스푼 · 10-HDA ‘식약처 기준 125%’ 표기",
      claimNote: "10-HDA 표기 — 식약처 기준 125%",
    },
    offers: [{ label: "50g × 4통 (200g)", price: 60000, size: 200, primary: true }],
    note: "3통 값을 내면 1통을 더 주는 구성으로, 200g에 60,000원(10g당 3,000원)입니다. 쿠폰을 적용하면 54,000원(10g당 2,700원)까지 내려갑니다. ‘350% 고농축’은 생로얄젤리 대비 농축 배수 표기이고, 10-HDA는 ‘식약처 기준 125%’라고만 적어 수치(%)를 직접 쓰지 않았습니다. 1일 1스푼, 실온보관입니다.",
    tags: ["powder"],
    buyUrl: "https://smartstore.naver.com/agblue/products/2377724947",
    imageUrl: "https://shop-phinf.pstatic.net/20240624_259/1719223251257cPwqo_JPEG/9498233114819685_627600545.jpg",
    imageAlt: "동결건조 로얄제리 분말 50g × 4통 (3+1)",
    imageCredit: "제조사 제공 · 에이지블루 스마트스토어",
  },
      {
      id: "duson-royal-jelly-powder",
      category: "royal-jelly-powder",
      supplement: {
        serving: "1g",
        origin: "호주산",
        additiveFree: true,
        certs: [],
        source: "claims ‘호주산’·‘100% 분말’ · note ‘10-HDA 함량은 표기하지 않았습니다’",
      },
      name: "동결건조 로얄젤리 분말 100g (호주산)",
      maker: "두손애약초",
      claims: [
        "호주산",
        "100% 분말",
        "실온보관"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 100,
        contentUnit: "g",
        activeTotal: 100,
        source: "2026-12-29 확인 · 에누리 카탈로그 42670657 — 이마트몰·SSG 38,320원 무료배송(최저) · G마켓 36,400원 + 배송비 4,000원 = 40,400원 · 1일 1스푼"
      },
      offers: [
        {
          label: "100g × 1통 (배송비 포함)",
          price: 38320,
          size: 100,
          primary: true
        },
        {
          label: "100g × 5통 (배송비 포함)",
          price: 211520,
          size: 500
        }
      ],
      note: "2026-12-29 에누리 기준 배송비 포함 최저가는 38,320원 무료배송(이마트몰·SSG.COM)이고, 최저 상품가는 G마켓 36,400원 + 배송비 4,000원 = 40,400원입니다(10g당 3,832원). 5통(500g)은 211,520원으로 10g당 4,230원까지 내려갑니다. 10-HDA 함량은 표기하지 않았습니다. 리뷰 94건에 평점 4.91입니다.",
      tags: [
        "powder"
      ],
      buyUrl: "https://price.enuri.com/catalog/42670657",
      shops: [
        {
          shop: "이마트몰",
          price: 38320,
          shipping: "무료배송",
          note: "38,320원 무료배송 · 2026-12-29",
          url: "https://price.enuri.com/catalog/42670657"
        },
        {
          shop: "SSG.COM",
          price: 38320,
          shipping: "무료배송",
          note: "38,320원 무료배송 · 2026-12-29",
          url: "https://price.enuri.com/catalog/42670657"
        },
        {
          shop: "G마켓",
          price: 40400,
          shipping: "배송비 4,000원 포함",
          note: "36,400원 + 배송비 4,000원 · 2026-12-29",
          url: "https://price.enuri.com/catalog/42670657"
        },
        {
          shop: "롯데ON",
          price: 42330,
          shipping: "배송비 3,000원 포함",
          note: "39,330원 + 배송비 3,000원",
          url: "https://price.enuri.com/catalog/42670657"
        }
      ],
      imageUrl: "https://img.danuri.io/catalog-image/538/904/039/26c2e039100c4f3e81926ece5580afd9.jpg",
      imageAlt: "동결건조 로얄젤리 분말 100g (호주산)",
      imageCredit: "제조사 제공 · 에누리 가격비교",
    },
      {
      id: "envital-royal-jelly-30",
      category: "royal-jelly-powder",
      supplement: {
        serving: "1포 1g",
        hdaPct: 6.26,
        origin: "호주산",
        additiveFree: true,
        certs: [],
        source:
          "엔바이탈 공식 옥션스토어 ‘하이드록시데센산 6.26%’ · 오늘의집 표시사항 ‘동결건조 로열젤리 분말(호주산) 100%’·생산자 (주)케이지앤에프 · https://stores.auction.co.kr/envital · https://store.ohou.se/goods/2778485",
      },
      name: "퀸 로얄젤리 100 1g × 30포",
      maker: "엔바이탈",
      claims: [
        "호주산",
        "동결건조",
        "1일 1포",
        "하이드록시데센산 6.26%"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 30,
        contentUnit: "g",
        activeTotal: 30,
        source: "2026-12-29 확인 · 에누리 카탈로그 109381886 — SSG.COM·신세계몰·현대Hmall 모두 39,900원 무료배송 · 식품 유형 ‘로열젤리제품’ · 1일 1포 · 실온보관"
      },
      offers: [
        {
          label: "1g × 30포 (배송비 포함 · 현대Hmall)",
          price: 39900,
          size: 30,
          primary: true
        }
      ],
      note: "1g 스틱 30포로 하루 1포면 30일분입니다. 2026-12-29 에누리 기준 SSG.COM·신세계몰·현대Hmall 모두 39,900원 무료배송(10g당 13,300원)입니다. 엔바이탈 공식 옥션스토어 상품명에 하이드록시데센산(10-HDA) 6.26%가 적혀 있고, 오늘의집 표시사항의 원재료는 동결건조 로열젤리 분말(호주산) 100%(생산자 (주)케이지앤에프)입니다. 10-HDA 수치는 판매처 표기라 제품 라벨 사진으로 한 번 더 확인하는 게 좋습니다. 리뷰 600건에 평점 4.82입니다.",
      tags: [
        "powder"
      ],
      buyUrl: "https://price.enuri.com/catalog/109381886",
      shops: [
        {
          shop: "SSG.COM",
          price: 39900,
          shipping: "무료배송",
          note: "39,900원 무료배송 · 2026-12-29",
          url: "https://price.enuri.com/catalog/109381886"
        },
        {
          shop: "신세계몰",
          price: 39900,
          shipping: "무료배송",
          note: "39,900원 무료배송",
          url: "https://price.enuri.com/catalog/109381886"
        },
        {
          shop: "현대Hmall",
          price: 39900,
          shipping: "무료배송",
          note: "39,900원 무료배송 · 2026-12-29 갱신",
          url: "https://lpweb.kr/click.php?m=hmall&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.hmall.com%2Fmd%2Fpda%2FitemPtc%3FslitmCd%3D2249592789"
        }
      ],
      imageUrl: "https://img.danuri.io/catalog-image/309/300/029/ae8c00265e2c46b1a277eb917e2037fc.jpg",
      imageAlt: "퀸 로얄젤리 100 1g × 30포",
      imageCredit: "제조사 제공 · 에누리 가격비교",
      imageScale: 1.05,
    },

  /* ── 로열젤리 캡슐·정 ──────────────────────── */
  {
    id: "agblue-royal-jelly-60",
    category: "royal-jelly-pill",
    supplement: {
      serving: "1정",
      hdaClaim: "식약처 기준 125%",
      origin: "캐나다산",
      additiveFree: true,
      certs: [],
      source: "note ‘10-HDA는 식약처 기준 125%로 표기’(수치 % 미표기) · claims ‘동결건조 분말 100%’",
    },
    name: "로얄제리 500mg 60정 × 4통 (3+1)",
    maker: "에이지블루",
    claims: ["캐나다산", "동결건조 분말 100%", "1일 2정 = 1,000mg"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 120,
      contentUnit: "g",
      activeTotal: 120,
      source:
        "브랜드스토어 — 캐나다산 로열제리 500mg×60정 4통(240정) 60,000원 · 1일 2정 · 동결건조 로얄젤리 분말 100%",
    },
    offers: [{ label: "60정 × 4통 (240정, 120g)", price: 60000, size: 120, primary: true }],
    note: "500mg 캡슐 60정을 4통(240정) 받는 구성으로 60,000원, 10g당 5,000원입니다. 하루 2정이면 1일 로열젤리 1,000mg으로 4개월분입니다. 10-HDA는 ‘식약처 기준 125%’로 표기했습니다. 리뷰 6,900건이 넘습니다.",
    tags: ["pill"],
    buyUrl: "https://smartstore.naver.com/agblue/products/3481866700",
    imageUrl: "https://shop-phinf.pstatic.net/20240622_21/1718987243246Nossm_JPEG/49702741070048046_1967126798.jpg",
    imageAlt: "로얄제리 500mg 60정 × 4통 (3+1)",
    imageCredit: "제조사 제공 · 에이지블루 스마트스토어",
  },
  {
    id: "agblue-royal-jelly-premium",
    category: "royal-jelly-pill",
    supplement: {
      serving: "1정",
      hdaPct: 6,
      origin: "캐나다산",
      certs: [],
      source: "claims ‘10-HDA 6% 표기’ · note ‘데센산(10-HDA) 6%를 표기’",
    },
    name: "로얄제리 프리미엄정 500mg 30포",
    maker: "에이지블루",
    claims: ["캐나다산", "개별 파우치", "1일 1정 = 500mg", "10-HDA 6% 표기"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 15,
      contentUnit: "g",
      activeTotal: 15,
      source:
        "브랜드스토어 — 로얄제리 프리미엄정 500mg×30포 25,000원(정가 100,000원) · 1일 1정 · 데센산 6% 표기",
    },
    offers: [{ label: "500mg × 30포 (15g)", price: 25000, size: 15, primary: true }],
    note: "500mg 한 정을 개별 파우치에 담아 하루 1정(1일 로열젤리 500mg)씩 30일분입니다. 25,000원(정가 100,000원)으로 10g당 16,667원이라 캡슐·정 중에서는 가장 비쌉니다. 3+1 구성은 4박스 75,000원입니다. 이 제품은 데센산(10-HDA) 6%를 표기했습니다.",
    tags: ["pill"],
    buyUrl: "https://smartstore.naver.com/agblue/products/6041609103",
    imageUrl: "https://shop-phinf.pstatic.net/20211128_197/1638071430242iHSYN_JPEG/39207213938618193_252344353.jpg",
    imageAlt: "로얄제리 프리미엄정 500mg 30포",
    imageCredit: "제조사 제공 · 에이지블루 스마트스토어",
  },
      {
      id: "now-royal-jelly-500",
      category: "royal-jelly-pill",
      supplement: {
        serving: "1캡슐",
        hdaPct: 6,
        origin: "미국",
        additives: ["히프로멜로스(캡슐)", "아스코빌팔미테이트"],
        certs: ["GMP", "Non-GMO"],
        source:
          "iHerb 811 Overview ‘6% 10-HDA, Non-GMO, GMP Quality Assured’ · Other ingredients ‘Hypromellose (cellulose capsule), ascorbyl palmitate’ · ‘Made and quality tested in the USA’ · https://kr.iherb.com/pr/now-foods-royal-jelly-60-capsules-500-mg-per-capsule/811",
      },
      name: "Royal Jelly 500mg 60캡슐",
      maker: "나우푸드(NOW Foods)",
      claims: [
        "동결건조",
        "10-HDA 6%",
        "생 로열젤리 1,500mg 환산",
        "1일 1캡슐"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 30,
        contentUnit: "g",
        activeTotal: 30,
        source: "아이허브 — 로열젤리 500mg(동결건조, 10-HDA 6%) 60캡슐 · 1일 1캡슐 · 생 로열젤리 1,500mg 환산"
      },
      offers: [
        {
          label: "500mg × 60캡슐 (30g)",
          price: 23530,
          size: 30,
          primary: true
        }
      ],
      note: "캡슐 한 정이 동결건조 분말 500mg이고 생 로열젤리 1,500mg에 해당한다고 표기합니다. 하루 1캡슐이면 2개월분입니다. 23,530원(10g당 7,843원)이고, 아이허브는 4만 원 이상이 무료배송이라 1개만 사면 배송비가 붙습니다 — 결제 화면에서 확인하세요. 10-HDA 6%(30mg)를 숫자로 표기한 몇 안 되는 제품입니다. Non-GMO·GMP 품질 보증 제품이며 미국에서 제조하고, 캡슐은 히프로멜로스와 아스코빌팔미테이트로 이뤄져 있습니다.",
      tags: [
        "pill"
      ],
      buyUrl: "https://bestmore.net/click.php?m=iherb&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fkr.iherb.com%2Fpr%2Fnow-foods-royal-jelly-60-capsules-500-mg-per-capsule%2F811",
      imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/now/now02565/l/62.jpg",
      imageAlt: "Royal Jelly 500mg 60캡슐",
      imageCredit: "제조사 제공 · iHerb",
    },
  {
    id: "vitatree-royal-jelly-1600",
    category: "royal-jelly-pill",
    supplement: {
      serving: "1캡슐",
      origin: "호주",
      certs: [],
      source: "claims ‘호주 직구’·‘10-HDA 미표기’ · caution ‘1,600mg이 1정 기준인지 1회 기준인지 불명확’",
    },
    name: "슈퍼 로얄제리 1600mg × 365캡슐",
    maker: "비타트리(VITATREE)",
    claims: ["호주 직구", "10-HDA 미표기", "캡슐 총량 기준"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 584,
      contentUnit: "g",
      activeTotal: 584,
      source:
        "네이버 가격비교 — 비타트리 슈퍼 로얄제리 1600mg×365캡슐 · 배송비 포함 최저 41,180원(11번가)",
    },
    offers: [{ label: "365캡슐 (584g)", price: 41180, size: 584, primary: true }],
    note: "365캡슐 41,180원(배송비 포함)으로 캡슐 한 알이 113원입니다. 하루 1캡슐이면 1년분이라 단가만 보면 가장 쌉니다. 다만 10-HDA 함량을 표기하지 않았고, 제품명의 ‘1,600mg’이 캡슐 1정 기준인지 1회(2캡슐) 기준인지도 페이지에 분명하지 않습니다.",
    caution:
      "한국소비자원이 2021년 시험한 비타트리 ‘Premium Gold Super Royal Jelly’는 10-HDA가 0.18%로 로열젤리제품 기준(0.56%)에 못 미쳐 교환 조치됐습니다. 지금 파는 ‘Super Royal Jelly 1600’은 그때 문제가 된 제품과 다른 구성이고 10-HDA를 표기하지 않습니다. 브랜드 전체를 같은 제품으로 보면 안 되지만, 성분 수치를 밝히지 않는 점은 구매 전에 확인하세요.",
    cautionLabel: "성분 확인",
    tags: ["pill"],
    tone: "caution",
    buyUrl: "https://search.shopping.naver.com/catalog/62330488683",
    imageUrl: "https://gi.esmplus.com/tpharm_7/shop/data/goods_main_image/Vitatree/VT_Super_Royal_Jelly_1600_365caps_01.jpg",
    imageAlt: "슈퍼 로얄제리 1600mg × 365캡슐",
    imageCredit: "제조사 제공 · 하우투바이",
    imageScale: 1.38,
  },

  /* ── MTS 마이크로니들 롤러 ──────────────────────── */
  {
    id: "broki-mts-540",
    category: "mts-roller",
    name: "MTS 홈케어 더마 롤러 540니들 (0.2~3.0mm)",
    maker: "브로키",
    claims: ["540핀", "길이 0.2~3.0mm 선택", "재질 표기 없음"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 540,
      contentUnit: "핀",
      activeTotal: 540,
      source:
        "2026-12-24 확인 · G마켓 상품 1419934904(다온무역) — 브로키 MTS 홈케어 더마 롤러 540 니들 0.2mm-3mm · 3,500원 + 배송비 3,000원(7만 원 이상 무료) · 12/28(월) 출발 예정 / 다나와에는 이 상품이 판매처 1곳짜리 ‘검색 상품’으로만 올라와 있어 가격비교 최저가도 G마켓 3,500원이고, 에누리에는 등록이 없습니다",
      claimNote: "재질·멸균 표기 없음",
    },
    offers: [
      { label: "1개 (배송비 포함)", price: 6500, size: 1, primary: true },
      { label: "5개 한 번에 (배송비 1회)", price: 20500, size: 5 },
      { label: "10개 한 번에 (배송비 1회)", price: 38000, size: 10 },
      { label: "20개 한 번에 (무료배송)", price: 70000, size: 20 },
    ],
    bundleNote:
      "묶음 상품은 따로 없고, 한 주문에 담으면 배송비 3,000원이 한 번만 붙습니다. 1개 6,500원 → 5개 20,500원(개당 4,100원) → 10개 38,000원(개당 3,800원) → 20개 70,000원(개당 3,500원, 7만 원 넘어 배송비 0원). 8~10회 쓰고 바꾸는 제품이라 10개면 80~100회분입니다.",
    note:
      "바늘 수를 540핀으로 적은 제품 중 가장 쌉니다. 3,500원에 배송비 3,000원이 붙어 1개 6,500원이고, 0.2mm부터 3.0mm까지 길이를 골라 살 수 있습니다. 다만 바늘 재질(티타늄·스테인리스)과 멸균 포장 여부는 페이지에 적혀 있지 않고, 케이스 포함 여부도 확인되지 않습니다. 7만 원 이상이면 배송비가 빠지므로 여러 개를 살 때는 한 번에 담는 편이 낫습니다.",
    caution:
      "재질과 멸균 여부가 표기되지 않았습니다. 길이(0.2~3.0mm)는 고를 수 있지만 소재를 확인할 수 없어 순위에서 뺐습니다. 0.5mm 이상을 고르면 같은 값이라도 자극이 훨씬 커지니, 홈케어에서는 0.25~0.3mm를 권합니다.",
    cautionLabel: "소재 미확인",
    tags: ["pins"],
    mts: {
      lengths: [0.25, 0.3],
      lengthLabel: "0.2~3.0mm 선택",
      lengthSource: "G마켓 상품 1419934904 옵션 — 길이를 골라 담는 방식",
      needles: 540,
      material: null,
      sterilization: null,
      origin: null,
      packaging: null,
      headReplaceable: null,
      specCheckedOn: "2026-12-14",
      priceCheckedOn: "2026-12-24",
      specSource:
        "G마켓 상품정보 고시(브로키·다온무역) — 원산지·제조국·제조자 모두 ‘상세페이지 참조’로만 적혀 있고, 페이지 본문에도 재질·멸균 표기가 없습니다",
    },
    buyUrl: "https://bitl.bz/iOjdsa",
    imageUrl: "https://gdimg.gmarket.co.kr/1419934904/still/1000?ver=1",
    imageAlt: "MTS 홈케어 더마 롤러 540니들 (0.2~3.0mm)",
    imageCredit: "제조사 제공 · G마켓",
    imageScale: 1.34,
  },
  {
    id: "stk-titanium-roller",
    category: "mts-roller",
    name: "티타늄 더마 롤러 0.25 · 0.3 · 0.5mm",
    maker: "에스티케이(STK)",
    claims: ["티타늄 니들", "0.25·0.3·0.5mm 동일가", "중국 OEM"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "핀",
      activeTotal: 0,
      priceNote: "바늘 수 미표기",
      source:
        "2026-12-24 확인 · G마켓 상품 3776827274(에스티케이) — 티타늄 더마 롤러 · 8,500원 → 7,910원(쿠폰가) 무료배송 · 옵션 0.25mm·0.3mm·0.5mm 동일가 · 원산지 중국 OEM · 오늘출발(오후 3시 전) / 다나와·에누리 모두 이 상품의 가격비교 등록이 없어 G마켓 단독 판매입니다",
    },
    offers: [
      { label: "1개 (쿠폰가 · 무료배송)", price: 7910, size: 1, primary: true },
      { label: "3개 한 번에 (쿠폰가 · 무료배송)", price: 23730, size: 3 },
    ],
    bundleNote:
      "무료배송이라 여러 개를 담아도 개당 값이 7,910원 그대로입니다. 묶음 상품이 없어 이 제품만으로는 개당 단가를 낮출 수 없고, 7,910원은 쿠폰을 받아야 나오는 값이니 담은 뒤 쿠폰 적용을 확인하세요.",
    note:
      "7,910원에 배송비가 없어 표기 가격 그대로 결제됩니다. 티타늄 니들이라고 적었고 0.25mm·0.3mm·0.5mm를 같은 값에 고를 수 있습니다. 바늘 수(192핀·540핀)와 멸균 포장 여부는 페이지에 없어 비교할 숫자가 없습니다. 같은 값이라도 0.5mm를 고르면 자극이 훨씬 크니 처음이면 0.25mm를 선택하세요.",
    tags: ["titanium"],
    mts: {
      lengths: [0.25, 0.3],
      lengthLabel: "0.25·0.3·0.5mm",
      lengthSource: "G마켓 상품 3776827274 옵션 — 0.25mm·0.3mm·0.5mm 동일가",
      needles: null,
      material: "티타늄",
      sterilization: null,
      origin: "중국",
      packaging: null,
      headReplaceable: null,
      specCheckedOn: "2026-12-14",
      priceCheckedOn: "2026-12-24",
      specSource:
        "G마켓 상품정보 고시(에스티케이) — 품명 ‘티타늄 더마 롤러’, 제조국 ‘중국 OEM’ / 바늘 수·멸균·포장 단위는 표기 없음",
    },
    buyUrl: "https://bitl.bz/eKveBG",
    imageUrl: "https://gdimg.gmarket.co.kr/3776827274/still/1000?ver=1",
    imageAlt: "티타늄 더마 롤러 0.25 · 0.3 · 0.5mm",
    imageCredit: "제조사 제공 · G마켓",
  },
      {
      id: "neria-face-mts-025",
      category: "mts-roller",
      name: "페이스 MTS롤러 0.25mm 티타늄 니들",
      maker: "네리아",
      claims: [
        "티타늄 니들",
        "0.25mm",
        "1+1 · 3개 묶음"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 0,
        contentUnit: "핀",
        activeTotal: 0,
        priceNote: "바늘 수 미표기",
        source: "2026-12-29 확인 · 에누리 catalog 112956597(갱신 2026.12.29) — G마켓 13,870원 + 배송비 3,000원 = 16,870원(최저) · 신세계몰·SSG.COM·이마트몰 14,910원 + 3,000원 = 17,910원 · 옥션 15,480원 + 3,000원 = 18,480원"
      },
      offers: [
        {
          label: "1개 (배송비 포함 · G마켓)",
          price: 16870,
          size: 1,
          primary: true
        },
        {
          label: "3개 묶음 (무료배송)",
          price: 41400,
          size: 3
        },
        {
          label: "1+1 (2개, 배송비 포함)",
          price: 30800,
          size: 2
        }
      ],
      bundleNote: "1개 16,870원(G마켓 13,870원 + 배송비 3,000원)이고, 3개 묶음 41,400원(무료배송)은 개당 13,800원으로 낱개보다 3,070원 싸고, 1+1(30,800원)도 개당 15,400원으로 1,470원 쌉니다. 다만 3개 묶음은 42,720원·45,420원짜리 매물도 있어 담을 때 가격을 확인하세요.",
      shops: [
        {
          shop: "G마켓",
          price: 16870,
          shipping: "배송비 3,000원 포함",
          note: "13,870원 + 배송비 3,000원 · 2026-12-29 갱신",
          url: "https://price.enuri.com/catalog/112956597"
        },
        {
          shop: "신세계몰",
          price: 17910,
          shipping: "배송비 3,000원 포함",
          note: "14,910원 + 배송비 3,000원",
          url: "https://price.enuri.com/catalog/112956597"
        },
        {
          shop: "SSG.COM",
          price: 17910,
          shipping: "배송비 3,000원 포함",
          note: "14,910원 + 배송비 3,000원",
          url: "https://price.enuri.com/catalog/112956597"
        },
        {
          shop: "이마트몰",
          price: 17910,
          shipping: "배송비 3,000원 포함",
          note: "14,910원 + 배송비 3,000원",
          url: "https://price.enuri.com/catalog/112956597"
        },
        {
          shop: "옥션",
          price: 18480,
          shipping: "배송비 3,000원 포함",
          note: "15,480원 + 배송비 3,000원",
          url: "https://price.enuri.com/catalog/112956597"
        }
      ],
      note: "2026-12-29 에누리 기준 G마켓 13,870원에 배송비 3,000원이 붙어 1개 16,870원입니다. 신세계몰·SSG·이마트몰 17,910원, 옥션 18,480원입니다. 3개 묶음(41,400원 무료배송)은 개당 13,800원, 1+1(30,800원)은 개당 15,400원이라 묶어 사는 쪽이 낱개보다 쌉니다. 0.25mm 티타늄 니들이라고만 적었고 바늘 수와 멸균 여부는 표기하지 않았습니다. 같은 판매자가 0.5mm도 함께 팔고 있으니 길이를 확인하고 담으세요.",
      tags: [
        "titanium"
      ],
      mts: {
        lengths: [
          0.25
        ],
        lengthLabel: "0.25mm",
        lengthSource: "상품명·에누리 catalog 112956597 — ‘페이스 MTS롤러 0.25mm’",
        needles: null,
        material: "티타늄",
        sterilization: null,
        origin: null,
        packaging: null,
        headReplaceable: null,
        specCheckedOn: "2026-12-14",
        priceCheckedOn: "2026-12-29",
        specSource: "에누리 카탈로그·G마켓 상품명 ‘티타늄 니들 0.25mm’ / G마켓 상품정보 고시는 원산지·제조국 ‘상세설명 참조’, 바늘 수·멸균 표기 없음"
      },
      buyUrl: "https://price.enuri.com/catalog/112956597",
      imageUrl: "https://img.danuri.io/catalog-image/227/065/019/1d5eb1b4550a411d9f5aaf33ac4066d2.jpeg",
      imageAlt: "페이스 MTS롤러 0.25mm 티타늄 니들",
      imageCredit: "제조사 제공 · 에누리 가격비교",
    },
  {
    id: "luthione-dermaboost-540",
    category: "mts-roller",
    name: "더마부스트 MTS 롤러 540 니들 (0.25mm)",
    maker: "루치온(LUTHIONE)",
    claims: ["스테인레스 니들", "540핀", "0.25mm"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 540,
      contentUnit: "핀",
      activeTotal: 540,
      source:
        "2026-12-29 확인 · 에누리 catalog 135149898(가격 갱신 2026.12.29) — 옥션·G마켓 8,000원 + 배송비 3,300원 = 11,300원(최저) · 월드비젼팜 8,500원 + 3,000원 = 11,500원 · 하프클럽 9,400원 + 3,300원 = 12,700원 / 패션플러스 상품정보 고시(15074523A) — 주요사양 ‘스테인레스 외’, 니들사이즈 0.25mm, 제조국 중국(Guangzhou Zhimei Electronic Technology)",
      claimNote: "멸균·개별 포장 표기 없음",
    },
    offers: [
      { label: "1개 (배송비 포함 · 옥션·G마켓)", price: 11300, size: 1, primary: true },
    ],
    bundleNote:
      "묶음 상품은 확인되지 않았고, 1개 값은 옥션·G마켓 8,000원에 배송비 3,300원을 더한 11,300원입니다. 월드비젼팜은 8,500원에 배송비 3,000원이라 11,500원으로 200원 차이입니다.",
    shops: [
      {
        shop: "옥션",
        price: 11300,
        shipping: "배송비 3,300원 포함",
        note: "8,000원 + 배송비 3,300원 · 2026-12-24 갱신",
        url: "https://price.enuri.com/catalog/135149898",
      },
      {
        shop: "G마켓",
        price: 11300,
        shipping: "배송비 3,300원 포함",
        note: "8,000원 + 배송비 3,300원",
        url: "https://price.enuri.com/catalog/135149898",
      },
      {
        shop: "월드비젼팜",
        price: 11500,
        shipping: "배송비 3,000원 포함",
        note: "8,500원 + 배송비 3,000원",
        url: "https://price.enuri.com/catalog/135149898",
      },
      {
        shop: "하프클럽",
        price: 12700,
        shipping: "배송비 3,300원 포함",
        note: "9,400원 + 배송비 3,300원",
        url: "https://price.enuri.com/catalog/135149898",
      },
    ],
    note:
      "540니들이라고 적은 0.25mm 스테인리스 니들 롤러입니다. 옥션·G마켓에서 8,000원에 배송비 3,300원이 붙어 1개 11,300원입니다. 니들 소재는 스테인레스이고 니들 길이는 0.25mm로 확인됩니다. 멸균 포장 여부와 개별 포장 단위는 판매 페이지에 적혀 있지 않아 미확인입니다. 중국(광저우)에서 만들어졌고, 바늘 수가 540개로 적혀 있어 스펙·정보 공개 점수에서 바늘 수 1점을 받았습니다.",
    tags: ["stainless", "pins"],
    mts: {
      lengths: [0.25],
      lengthLabel: "0.25mm",
      lengthSource: "에누리 catalog 135149898·다나와 검색 ‘루치온 더마부스트 MTS 롤러 0.25mm’ / 패션플러스 상품정보 고시 ‘니들사이즈 0.25mm’",
      needles: 540,
      material: "스테인레스",
      sterilization: null,
      origin: "중국",
      packaging: null,
      headReplaceable: null,
      specCheckedOn: "2026-12-24",
      priceCheckedOn: "2026-12-29",
      specSource:
        "패션플러스 상품정보 고시(15074523A) — 주요사양 ‘스테인레스 외’, 니들사이즈 0.25mm, 제조국 중국, 제조자 Guangzhou Zhimei Electronic Technology / 에누리·다나와 상품명 ‘540 니들’ — 멸균·개별 포장·헤드 교체 표기 없음",
    },
    buyUrl: "https://price.enuri.com/catalog/135149898",
    imageUrl: "https://photo3.enuri.info/data/images/service/dnw/master/135149000/135149898.jpg",
    imageAlt: "더마부스트 MTS 롤러 540 니들 (0.25mm)",
    imageCredit: "제조사 제공 · 에누리 가격비교",
    imageScale: 2.13,
  },
  {
    id: "bellrose-mts-4set",
    category: "mts-roller",
    name: "헤드교체형 티타늄 MTS 롤러 4종세트",
    maker: "벨로즈",
    claims: ["티타늄 니들", "헤드 교체형", "0.25·0.3mm 선택", "리필 헤드 별매"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "핀",
      activeTotal: 0,
      priceNote: "바늘 수 미표기",
      source:
        "2026-12-24 확인 · 네이버 브랜드스토어(쓰리에이치비) 상품 9591604644 — 헤드교체형 티타늄 MTS 롤러 4종세트 15,900원(정가 99,900원, 84% 할인) + 배송비 3,000원(14만 원 이상 무료) · 세트 0.25mm·0.3mm 동일가 · 원산지 중국산(3HB) · 리필용 헤드(단품)는 3,000원이고 0.3mm만 남아 품절 · 평점 4.78(리뷰 1,279건) / 다나와·에누리 등록 없음",
    },
    offers: [
      { label: "4종세트 1개 (배송비 포함)", price: 18900, size: 1, primary: true },
      { label: "4종세트 2개 (배송비 1회)", price: 34800, size: 2 },
      { label: "4종세트 3개 (배송비 1회)", price: 50700, size: 3 },
    ],
    bundleNote:
      "세트 하나에 헤드가 4종 들어 있어 헤드 1개당 4,725원(배송비 포함)입니다. 세트를 2개 사면 배송비가 한 번만 붙어 헤드당 4,350원, 3개면 4,225원까지 내려가고, 9세트(143,100원)면 14만 원을 넘겨 배송비도 0원이 되어 헤드당 3,975원이 됩니다. 헤드만 따로 사는 리필 단품은 3,000원인데 지금 0.3mm만 남고 그마저 품절입니다 — 풀리면 리필 4개(12,000원 + 배송비 3,000원 = 15,000원)가 헤드당 3,750원으로 세트보다 쌉니다.",
    shops: [
      {
        shop: "네이버 브랜드스토어",
        price: 18900,
        shipping: "배송비 3,000원 포함",
        note: "정가 99,900원 → 15,900원 · 0.25·0.3mm 동일가",
        url: "https://brand.naver.com/bellrose/products/9591604644",
      },
      {
        shop: "네이버 브랜드스토어 · 3세트",
        price: 50700,
        shipping: "배송비 1회만",
        note: "15,900원 × 3 + 배송비 3,000원 → 세트당 16,900원",
        url: "https://brand.naver.com/bellrose/products/9591604644",
        size: 3,
      },
      {
        shop: "네이버 브랜드스토어 · 2세트",
        price: 34800,
        shipping: "배송비 1회만",
        note: "15,900원 × 2 + 배송비 3,000원 → 세트당 17,400원",
        url: "https://brand.naver.com/bellrose/products/9591604644",
        size: 2,
      },
      {
        shop: "벨로즈 자사몰",
        price: 34900,
        shipping: "배송비 3,000원 포함",
        note: "정가 44,900원 → 31,900원",
        url: "https://bellrose.co.kr/product/%EB%AA%A8%EA%B3%B5%ED%83%84%EB%A0%A5-%EC%8A%A4%ED%82%A8%EB%B6%80%EC%8A%A4%ED%84%B0-mts%EC%84%B8%ED%8A%B8/37/",
      },
    ],
    note:
      "몸통 하나에 헤드를 갈아 끼우는 세트입니다. 네이버 브랜드스토어에서 15,900원(정가 99,900원)에 팔고 있어 1세트 18,900원으로 들어가고, 같은 세트를 자사몰에서는 31,900원(정가 44,900원)에 팔아 채널에 따라 두 배 가까이 차이 납니다. 세트는 0.25mm·0.3mm 모두 고를 수 있고, 리필용 헤드는 3,000원인데 0.3mm만 남아 그마저 품절입니다. 티타늄 니들이라고 적었지만 바늘 수와 멸균 포장 여부는 표기하지 않았습니다. 중국산(쓰리에이치비)이고, 헤드 4종이 한 세트라 단품 한 개와 1:1로만 비교할 수는 없어 헤드 1개당으로는 4,725원입니다.",
    tags: ["titanium", "refill"],
    mts: {
      lengths: [0.25, 0.3],
      lengthLabel: "0.25·0.3mm 세트",
      lengthSource: "네이버 브랜드스토어 상품 9591604644 옵션 — 0.25mm·0.3mm 동일가",
      needles: null,
      material: "티타늄",
      sterilization: null,
      origin: "중국",
      packaging: null,
      headReplaceable: true,
      specCheckedOn: "2026-12-14",
      priceCheckedOn: "2026-12-24",
      specSource:
        "네이버 브랜드스토어 상품명 ‘헤드교체형 티타늄 MTS 롤러 4종세트’ · 리필 헤드 별매 3,000원 / 판매처는 쓰리에이치비(중국) / 바늘 수·멸균·포장 단위 표기 없음",
    },
    buyUrl: "https://brand.naver.com/bellrose/products/9591604644",
    imageUrl: "https://shop-phinf.pstatic.net/20260201_232/1769957999217dzRz6_PNG/24656300313318752_1498638953.png?type=o1000",
    imageAlt: "헤드교체형 티타늄 MTS 롤러 4종세트",
    imageCredit: "제조사 제공 · 벨로즈 브랜드스토어",
  },
  {
    id: "tramicell-titanium-600",
    category: "mts-roller",
    name: "티타늄 MTS롤러 헤드교체형 (600니들)",
    maker: "트라미셀(에버코스텍)",
    claims: ["티타늄 600니들", "헤드 교체형", "헤드 추가구매 가능", "길이 표기 없음", "자사몰 품절(12-24)"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 600,
      contentUnit: "핀",
      activeTotal: 600,
      source:
        "2026-12-24 확인 · TRAMICELL 자사몰(품절 확인) — 티타늄 MTS롤러[헤드교체형] 19,800원 + 배송비 3,000원 · ‘티타늄 600니들’ 표기 · 본품1개(팩2개 증정) 19,800원 / 본품1개+헤드1개 29,600원 / 헤드 추가구매 3개 26,000원 · 리뷰 0건 / 다나와·에누리 등록 없음",
      claimNote: "바늘 길이 표기 없음",
    },
    offers: [
      { label: "본품 1개 (배송비 포함)", price: 22800, size: 1, primary: true },
      { label: "본품 1개 + 헤드 1개 (배송비 포함)", price: 32600, size: 2 },
      { label: "본품 1개 + 헤드 3개 (배송비 포함)", price: 48800, size: 4 },
    ],
    bundleNote:
      "헤드는 본품과 함께 살 때 9,800원(29,600원 − 19,800원)이고, 헤드만 3개를 한 번에 담으면 26,000원이라 개당 8,667원으로 내려갑니다. 본품+헤드3개는 45,800원 + 배송비 3,000원 = 48,800원으로 헤드 4개를 개당 12,200원씩 사는 셈입니다. 헤드 2개 옵션 가격은 페이지에서 확인되지 않았습니다.",
    note:
      "티타늄 600니들이라고 적은 헤드교체형입니다. 본품 19,800원에 배송비 3,000원이 붙어 22,800원이고, 본품과 헤드를 함께 사는 옵션(29,600원)과 헤드 1~3개 추가구매(3개 26,000원)도 있습니다. 다만 바늘 길이(mm)를 페이지 글자로 적지 않아 홈케어용 0.25mm인지 확인되지 않고, 멸균 포장 여부도 표기하지 않았습니다. 리뷰가 아직 없는 신규 상품이고, 다나와·에누리에는 올라와 있지 않아 이 가격이 유일한 판매가입니다. 2026-12-24 다시 열어 보니 자사몰이 SOLD OUT(재입고 알림만 가능)이라 지금은 바로 살 수 없습니다.",
    caution:
      "바늘 길이(mm)와 소재를 글자로 적지 않았습니다. 같은 600니들이라도 길이에 따라 자극이 크게 달라지고, 재질을 모르면 스펙을 견줄 수 없어 순위에서 뺐습니다. 모델명 CMR025가 0.25mm를 뜻하는 것으로 보이지만 판매 페이지에 길이 표기가 없어 확인 전에는 구매를 권하지 않습니다.",
    cautionLabel: "길이·소재 미확인",
    tags: ["titanium", "refill", "pins"],
    mts: {
      lengths: [],
      lengthLabel: "표기 없음",
      lengthSource: "자사몰 상품요약정보·옵션에 바늘 길이(mm) 표기 없음",
      needles: 600,
      material: "티타늄",
      sterilization: null,
      origin: null,
      packaging: null,
      headReplaceable: true,
      specCheckedOn: "2026-12-14",
      priceCheckedOn: "2026-12-24",
      specSource:
        "TRAMICELL 자사몰 product_no=23 — ‘티타늄 600니들’만 적고 바늘 길이(mm)·멸균·제조국 표기 없음 / 2026-12-24 기준 자사몰 SOLD OUT(재입고 알림만 가능)",
    },
    buyUrl: "https://tramicell.com/product/detail.html?product_no=23",
    imageUrl: "https://ecimg.cafe24img.com/pg785b13067160005/cho4880/web/product/big/20240925/5f4a0fe7dca978188fc9139d13e189d4.png",
    imageAlt: "티타늄 MTS롤러 헤드교체형 (600니들)",
    imageCredit: "제조사 제공 · 트라미셀 공식몰",
    imageScale: 1.03,
  },
  {
    id: "mts600-cmr025",
    category: "mts-roller",
    name: "MTS 600롤러 (국내생산 · 감마멸균)",
    maker: "엠티에스(MTS)",
    claims: ["600 마이크로 디스크니들", "감마멸균", "국내생산", "360도 회전 헤드", "특허 13건"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 600,
      contentUnit: "핀",
      activeTotal: 600,
      source:
        "2026-12-24 확인 · G마켓 상품 4730340778(공감만렙) — MTS 600롤러(CMR025) 79,000원 → 5% 뷰티 깜짝쿠폰(−3,950원) 적용 75,050원 무료배송 · 오늘출발 마감으로 내일출발 예정 · 다나와 pcode 18855893은 판매처 전부 품절(최근 최저가 86,900원, 26.09.29) · 제조사 페이지 '600개 마이크로 디스크니들·360도 회전·감마멸균·국내생산·13개 특허' 표기",
      claimNote: "밀리(mm) 길이 글자 표기 없음",
    },
    offers: [{ label: "1개 (5% 쿠폰 적용 · 무료배송)", price: 75050, size: 1, primary: true }],
    bundleNote:
      "묶음 상품이 없고 무료배송이라 여러 개를 담아도 개당 값이 75,050원 그대로입니다. 다나와 등록은 일시 품절로 잠겨 있어 다나와로는 살 수 없고, 지금 실제로 주문할 수 있는 곳은 G마켓(5% 쿠폰 적용 75,050원)과 제조사 계열 EM스토어(79,000원, 12-24 확인) 둘입니다.",
    shops: [
      {
        shop: "G마켓 · 공감만렙",
        price: 75050,
        shipping: "무료배송",
        note: "79,000원 → 5% 쿠폰 적용 75,050원 · 쿠폰가",
        url: "https://bitl.bz/FVsg5K",
      },
      {
        shop: "EM스토어",
        price: 79000,
        shipping: "배송비 별도(금액 미확인)",
        note: "제조사 직계열 몰 · 모델명 CMR025 · 12-24 확인",
        url: "https://store.emapp.cc/product/%ed%94%bc%eb%b6%80%ea%b3%bc%ec%97%90%ec%84%9c-%ec%93%b0%eb%8a%94-%ed%99%94%ec%9e%a5%ed%92%88%ed%9d%a1%ec%88%98-%ec%9c%a0%eb%8f%84%ea%b8%b0-mts-600%eb%a1%a4%eb%9f%ac-%ea%b5%ad%eb%82%b4%ec%83%9d/",
      },
    ],
    note:
      "국내에서 만든 제품으로 감마멸균 포장, 360도 회전하는 600개 마이크로 디스크니들, 13개 특허를 내세웁니다. G마켓에서 정가 79,000원에 5% 뷰티 깜짝쿠폰(−3,950원)을 받으면 75,050원 무료배송이고, 쿠폰을 받지 않으면 79,000원으로 제조사 계열 몰(EM스토어)과 같은 값입니다. G마켓 쿠폰은 로그인해야 받을 수 있으니 담은 뒤 쿠폰 적용 여부를 확인하세요. 600니들 중에서는 가장 비싸지만 멸균 포장과 국내생산이 가격에 반영된 제품입니다. 바늘 길이(mm)는 글자로 적지 않았고 모델명이 CMR025입니다. 상품평이 없어 후기를 기대하기는 어렵습니다.",
    tags: ["pins"],
    mts: {
      lengths: [],
      lengthLabel: "표기 없음",
      lengthSource: "G마켓·EM스토어 상품 페이지에 바늘 길이(mm) 글자 표기 없음",
      needles: 600,
      material: null,
      sterilization: "감마멸균",
      origin: "대한민국",
      packaging: null,
      headReplaceable: null,
      specCheckedOn: "2026-12-14",
      priceCheckedOn: "2026-12-24",
      specSource:
        "G마켓 상품정보 고시(공감만렙) — 제조국 대한민국·제조자 (주)앰티에스 / 다나와 pcode 18855893 ‘600니들·감마멸균·360회전헤드’ / EM스토어 모델명 CMR025 — 바늘 길이·소재 표기 없음",
    },
    buyUrl: "https://bitl.bz/FVsg5K",
    imageUrl: "https://gdimg.gmarket.co.kr/4730340778/still/1000?ver=1",
    imageAlt: "MTS 600롤러 (국내생산 · 감마멸균)",
    imageCredit: "제조사 제공 · G마켓",
  },

  /* ── 두루마리 화장지 (3겹) ────────────────────────
     총 길이(m) = 롤 수 × 1롤 길이. 단가는 10m당으로 환산한다.
     평량(g/㎡)은 한국소비자원 2026.10 시험값과 실측값을 구분해 적었다. */
      {
      id: "kleenex-deco-white-38",
      category: "toilet-paper",
      name: "데코앤소프트 화이트 3겹 38m × 24롤",
      maker: "크리넥스 (유한킴벌리)",
      claims: [
        "3겹",
        "천연펄프 100%(코튼 0.1%)",
        "무형광",
        "무향",
        "무색(무잉크)",
        "물만으로 합지",
        "더마테스트"
      ],
      ingredients: {
        waterFree: true,
        fragranceFree: true
      },
      active: {
        contentValue: 48.2,
        contentUnit: "g/㎡",
        activeTotal: 1824,
        source: "올리브영 상품 B000000249739 — 3겹 38m×24롤·폭 102mm·원료 ‘펄프 99%(천연펄프 100%-코튼펄프 0.1% 함유), 합지용풀’·무형광·무향·무색·더마테스트 표기 · 평량은 38m 제품 1롤 187g(심 제외)을 폭 102mm×38m=3.876㎡로 나눈 실측 48.2g/㎡(2025.03 블로그 실측) · 가격은 에누리 가격비교 카탈로그 71651156(2팩 48롤 54,000원·1팩 24롤 30,080원, 2026.12.29 갱신분)"
      },
      offers: [
        {
          label: "2팩 48롤 (배송비 포함)",
          price: 54000,
          size: 1824,
          primary: true
        },
        {
          label: "1팩 24롤 (배송비 포함)",
          price: 27060,
          size: 912
        }
      ],
      shops: [
        {
          shop: "에누리 최저가",
          price: 54000,
          shipping: "무료배송",
          note: "2팩 48롤 배송비 포함 최저가 · 10m당 296원 · 2026-12-29 갱신",
          url: "https://price.enuri.com/catalog/71651156"
        }
      ],
      caution: "1롤 38m는 지름이 커서 덮개가 있는 휴지걸이에는 들어가지 않을 수 있습니다(38m 실측 후기). 걸이 안쪽 지름을 먼저 재 보세요.",
      cautionLabel: "걸이 확인",
      note: "24롤이지만 1롤이 38m라 1팩이 912m, 2팩이면 1,824m로 30롤 30m(900m) 두 팩과 비슷한 양입니다. 폭도 102mm로 98mm 제품보다 4mm 넓습니다. 겹을 붙일 때 합지용 풀 대신 물만 쓰는 아쿠아프레시 방식이고, 향을 심에 분사하지 않은 화이트(무향) 버전입니다. 평량은 실측 48.2g/㎡로 이번 비교에서 가장 도톰합니다. 값은 2026-12-29 에누리 기준 2팩 54,000원 무료배송이면 10m당 296원이고, 1팩만 사면 쿠팡 27,060원(무료배송, 297원)입니다(1팩은 2026-12-25 확인). 올리브영 1팩 32,900원(361원)보다 2팩 구성이 20%가량 쌉니다. 쿠팡 와우회원가 17,640원(10m당 193원)에 팔린 기록도 있습니다(2026.08). 같은 이름의 27m·30롤 제품은 부케향과 색소가 들어간 다른 제품이고, 에누리에서 1팩으로 잡히는 ‘데코 앤 소프트 38m 24롤’(카탈로그 117632616)도 색소·유향 제품이니 상자의 ‘화이트’ 표기를 확인하세요. 최근 후기는 갈립니다 — 2025~2026년 1~3점 후기 146건 가운데 68건이 ‘전보다 얇아졌다·폭이 좁다·마트 제품과 다르다’, 36건이 ‘젖으면 풀린다·잘 찢어진다’, 32건이 ‘향이 강하다’, 26건이 ‘먼지·가루가 난다’를 꼽았습니다(alpool 2026.10 정리). 같은 상품명에 27m·28m·33m·37m 옵션이 섞여 있어, 38m·102mm인지 상자 표기를 확인해야 합니다.",
      tags: [
        "clean",
        "thick"
      ],
      specTier: 5,
      ply: 3,
      widthMm: 102,
      buyUrl: "https://price.enuri.com/catalog/71651156",
      imageUrl: "https://img.danuri.io/catalog-image/770/024/102/f165bfdc96b24d8ea31369188f4c298c.jpg",
      imageAlt: "크리넥스 데코앤소프트 화이트 3겹 38m × 24롤",
      imageCredit: "제조사 제공 · 에누리 가격비교",
    },
      {
      id: "kleenex-deco-white-25",
      category: "toilet-paper",
      name: "데코앤소프트 화이트 3겹 25m × 30롤",
      maker: "크리넥스 (유한킴벌리)",
      claims: [
        "3겹",
        "천연펄프",
        "무형광",
        "무향",
        "무색",
        "폭 98mm",
        "1롤 25m",
        "더마테스트"
      ],
      ingredients: {
        waterFree: true,
        fragranceFree: true
      },
      active: {
        contentValue: 0,
        contentUnit: "g/㎡",
        activeTotal: 1500,
        source: "에누리 가격비교 카탈로그 129806098 — 3겹·천연펄프·폭 98mm·무형광 O·무색·무향·더마테스트(유한킴벌리 제공 정보), 에누리 2팩 60롤 28,900원 무료배송(10m당 193원) · 11번가 상품 7774272289 — 28,900원 무료배송(배송비 포함 최저가) · 가격 갱신일 2026.12.20 · 평량은 이 25m·98mm 규격의 시험값·실측값이 확인되지 않아 적지 않음(38m·102mm 제품의 실측 48.2g/㎡는 다른 규격이라 옮길 수 없음)"
      },
      offers: [
        {
          label: "2팩 60롤 (배송비 포함)",
          price: 31790,
          size: 1500,
          primary: true
        }
      ],
      shops: [
        {
          shop: "11번가",
          price: 34900,
          shipping: "무료배송",
          note: "2026-12-25 다나와 기준 11번가 · 10m당 233원",
          url: "https://bitl.bz/8dz58V"
        },
        {
          shop: "에누리 최저가(엘라스토어83)",
          price: 31790,
          shipping: "무료배송",
          note: "2팩 60롤 배송비 포함 최저가 · 10m당 212원 · 2026-12-25 갱신",
          url: "https://price.enuri.com/catalog/129806098"
        }
      ],
      note: "1롤이 25m라 2팩 60롤이면 1,500m로, 30m×30롤 두 팩(1,800m)보다 종이가 300m 적습니다. 폭은 98mm이고 무향·무색 화이트에 무형광·천연펄프, 더마테스트까지 표기된 제품입니다. 2026-12-25 다나와 기준 2팩 60롤 배송비 포함 최저가는 엘라스토어83 31,790원(무료배송, 10m당 212원)이고, 쿠팡 32,100원(무료배송), G마켓 31,360원 + 배송비 3,500원 = 34,860원, 옥션 32,410원(무료배송)입니다. 평량은 이 25m·98mm 규격의 시험값도 실측값도 확인되지 않아 적지 않았습니다. 30롤 1팩만 파는 상품은 대개 색소와 은은한 부케향이 들어간 다른 제품(에누리 카탈로그 101823738)이라 상자의 ‘화이트’ 표기를 확인해야 하고, 에누리가 잡은 4팩(120롤)은 83,980원으로 10m당 280원이라 2팩이 낫습니다.",
      tags: [
        "clean"
      ],
      specTier: 5,
      ply: 3,
      widthMm: 98,
      buyUrl: "https://bitl.bz/8dz58V",
      imageUrl: "https://img.danuri.io/catalog-image/207/132/071/c233dad752624f0883e620a97bbd5ed6.jpg",
      imageAlt: "크리넥스 데코앤소프트 화이트 3겹 25m × 30롤",
      imageCredit: "제조사 제공 · 에누리 가격비교",
      imageScale: 1.01,
    },
      {
      id: "kleenex-deco-soothing-25",
      category: "toilet-paper",
      name: "데코앤소프트 수딩플러스 3겹 25m × 30롤",
      maker: "크리넥스 (유한킴벌리)",
      claims: [
        "3겹",
        "천연펄프 100%(코튼 0.1%)",
        "무형광",
        "부케향(유향)",
        "색소 사용",
        "로션 0.8%",
        "더마테스트",
        "폭 98mm",
        "1롤 25m"
      ],
      ingredients: {
        waterFree: true,
        fragranceFree: false
      },
      active: {
        contentValue: 0,
        contentUnit: "g/㎡",
        activeTotal: 1500,
        source: "에누리 가격비교 카탈로그 129817835 — 3겹·천연펄프·폭 98mm·무형광 O·색소사용·유향(부케향)·더마테스트·로션성분함유(유한킴벌리 제공 정보), 2팩 60롤 33,150원 무료배송(2026.12.29 갱신)·3팩 90롤 48,860원 무료배송·1팩 15,120원+배송비 3,000원 · 원료 표기는 노써치 스펙의 같은 수딩플러스 라인(27m 24롤) ‘펄프 98%(천연펄프 100%-코튼펄프 0.1% 함유), 합지용풀, 로션함량 0.8%(보습로션 중 알로에추출물 0.5ppm 함유), 색소’ · 평량은 이 25m·98mm 규격의 시험값·실측값이 확인되지 않아 적지 않음"
      },
      offers: [
        {
          label: "2팩 60롤 (배송비 포함)",
          price: 33150,
          size: 1500,
          primary: true
        },
        {
          label: "3팩 90롤 (배송비 포함)",
          price: 48860,
          size: 2250
        }
      ],
      shops: [
        {
          shop: "에누리 최저가",
          price: 33150,
          shipping: "무료배송",
          note: "2팩 60롤 배송비 포함 최저가 · 10m당 221원 · 2026-12-29 갱신",
          url: "https://price.enuri.com/catalog/129817835"
        },
        {
          shop: "11번가 · 모두다팔아2",
          price: 36200,
          shipping: "무료배송",
          note: "같은 구성 (24+6)롤 × 2팩 판매가",
          url: "https://bitl.bz/HdnwWt"
        }
      ],
      note: "1롤이 25m라 2팩 60롤이면 1,500m입니다. 3겹·천연펄프 100%·무형광에 더마테스트까지 받았지만, 은은한 부케향과 색소를 넣은 라인이라 무향·무색인 ‘데코앤소프트 화이트 25m’와 다른 제품입니다(화이트 25m 2팩 31,790원, 2026-12-29). 향과 색 대신 부드러움을 고른 쪽으로, 보습로션 0.8%에 알로에추출물 0.5ppm이 들어 있습니다. 2026-12-29 에누리 기준 배송비 포함 최저가는 33,150원 무료배송으로 10m당 221원이고, 최저 상품가는 11번가 33,100원 + 배송비 3,000원 = 36,100원입니다. 3팩은 48,860원(217원, 2026-12-20 확인)입니다. 모두다팔아2 셀러의 11번가·G마켓 상품은 36,200원입니다. 평량은 이 25m·98mm 규격의 시험값도 실측값도 확인되지 않아 적지 않았습니다.",
      caution: "같은 25m·30롤이라도 라인이 다릅니다. 이 제품은 부케향·색소를 넣은 ‘수딩플러스’이고, 무향·무색인 ‘화이트’는 2팩 28,900원으로 더 쌉니다. 상자 앞면의 ‘수딩플러스’ 표기를 확인하세요. 최근 1~3점 후기에서 ‘향이 강하다’가 146건 중 32건이었던 것도 같은 이름의 향 제품군 이야기입니다.",
      cautionLabel: "라인 구분",
      tags: [],
      specTier: 3,
      ply: 3,
      widthMm: 98,
      buyUrl: "https://price.enuri.com/catalog/129817835",
      imageUrl: "https://img.danuri.io/catalog-image/660/069/071/b9cc000c5f614c179ed35a4eb82995be.jpg",
      imageAlt: "크리넥스 데코앤소프트 수딩플러스 3겹 25m × 30롤",
      imageCredit: "제조사 제공 · 에누리 가격비교",
    },
  {
    id: "kirkland-premium-40",
    category: "toilet-paper",
    name: "시그니춰 프리미엄 3겹 40m × 30롤",
    maker: "커클랜드 (코스트코)",
    claims: ["3겹", "천연펄프 100%", "무형광·FSC", "무색·무향", "폭 108mm", "1롤 40m"],
    ingredients: { waterFree: true, fragranceFree: true },
    active: {
      contentValue: 45.3,
      contentUnit: "g/㎡",
      activeTotal: 1200,
      source:
        "코스트코 코리아 상품 701285 — 3겹 40m×30롤·폭 108mm·25,990원(배송비 포함, 10m당 217원)·‘FSC 인증 무형광 100% 순수 천연펄프’·‘무색무향’ 표기 · 평량 45.3g/㎡은 한국소비자원 2026.10 시험값(같은 40m×108mm·30롤 제품)",
    },
    offers: [{ label: "1팩 30롤 (배송비 포함)", price: 25990, size: 1200, primary: true }],
    shops: [
      {
        shop: "코스트코",
        price: 25990,
        shipping: "배송비 포함",
        note: "공식 온라인몰 정상가",
        url: "https://www.costco.co.kr/BeautyHouseholdPersonal-Care/BathFacial-Tissue/BathFacial-Tissue/Kirkland-Signature-Premium-Bath-Tissue-40m-x-30/p/701285",
      },
      {
        shop: "G마켓",
        price: 28490,
        shipping: "무료배송",
        note: "정가 29,990원 → 쿠폰가",
        url: "https://bitl.bz/L81rOb",
      },
      {
        shop: "로즈마트",
        price: 29900,
        shipping: "배송비 4,000원 포함",
        note: "상품가 25,900원 + 배송비",
        url: "http://www.rosemart.co.kr/shop/goods/goods_view.php?goodsno=900",
      },
    ],
    note:
      "이번 비교에서 폭(108mm)과 1롤 길이(40m)가 가장 큽니다. 30롤이면 총 길이 1,200m로 25m×30롤(750m) 제품의 1.6배입니다. FSC 인증 무형광 100% 천연펄프에 무색·무향이고, 소비자원 시험에서 평량 45.3g/㎡로 시험 11개 중 가장 도톰했습니다. 다만 파열강도·가루는 ‘양호(★★)’였고 벌크 유연성은 큰 편입니다. 코스트코 온라인몰 25,990원(배송비 포함)이 가장 싸고 G마켓은 28,490원 무료배송입니다. 회원제 매장 상품이라 매장 가격은 다를 수 있습니다.",
    tags: ["clean", "thick"],
    specTier: 5,
    ply: 3,
    widthMm: 108,
    buyUrl:
      "https://www.costco.co.kr/BeautyHouseholdPersonal-Care/BathFacial-Tissue/BathFacial-Tissue/Kirkland-Signature-Premium-Bath-Tissue-40m-x-30/p/701285",
    imageUrl: "https://www.costco.co.kr/medias/sys_master/images/h6a/h8b/505482534060062.jpg",
    imageAlt: "커클랜드 시그니춰 프리미엄 3겹 40m × 30롤",
    imageCredit: "제조사 제공 · 코스트코 공식몰",
  },
      {
      id: "kleenex-cleancare-25",
      category: "toilet-paper",
      name: "클린케어 3겹 25m × 30롤",
      maker: "크리넥스 (유한킴벌리)",
      claims: [
        "3겹",
        "천연펄프 100%",
        "무형광",
        "무색·무향",
        "더마테스트",
        "1롤 25m"
      ],
      ingredients: {
        waterFree: true,
        fragranceFree: true
      },
      active: {
        contentValue: 44.5,
        contentUnit: "g/㎡",
        activeTotal: 1500,
        source: "에누리 catalog 33600704(갱신 2026.12.29) — 3겹 25m×30롤 2팩 31,900원 무료배송(10m당 213원)·11번가 31,890원+배송비 3,500원·1팩 16,120원+3,000원(2026-12-20) · ‘무색무향’ 표기 · 평량 44.5g/㎡은 한국소비자원 2026.10 시험값(25m×98mm·30롤)"
      },
      offers: [
        {
          label: "2팩 60롤 (배송비 포함)",
          price: 31900,
          size: 1500,
          primary: true
        },
        {
          label: "1팩 30롤 (배송비 포함)",
          price: 16120,
          size: 750
        }
      ],
      note: "1롤이 25m로 짧아 30롤이면 750m뿐입니다. 같은 값이면 30m·40m 제품보다 종이 양이 적으니 10m당으로 봐야 합니다. 소비자원 2026년 시험에서 평량 44.5g/㎡로 커클랜드 다음으로 도톰했고, 무색·무향·무형광에 더마테스트를 받았습니다. 다만 같은 시험에서 10m당 가격이 11개 중 가장 비쌌습니다(2026.06 공식몰 2팩 기준 226원). 2026-12-29 에누리 기준 배송비 포함 최저는 2팩 31,900원 무료배송(10m당 213원)이고, 최저 상품가는 11번가 31,890원 + 배송비 3,500원 = 35,390원입니다. 1팩만 사면 16,120원(215원, 2026-12-20 확인)이라 2팩 구성이 낫습니다.",
      tags: [
        "clean",
        "thick"
      ],
      specTier: 5,
      ply: 3,
      widthMm: 98,
      buyUrl: "https://price.enuri.com/catalog/33600704",
      imageUrl: "https://img.danuri.io/catalog-image/746/590/013/f27a6476df604434a65daebfd137d43f.jpg",
      imageAlt: "크리넥스 클린케어 3겹 25m × 30롤",
      imageCredit: "제조사 제공 · 에누리 가격비교",
      shops: [
        {
          shop: "에누리 최저가",
          price: 31900,
          shipping: "무료배송",
          note: "2팩 60롤 배송비 포함 최저가 · 10m당 213원 · 2026-12-29 갱신",
          url: "https://price.enuri.com/catalog/33600704"
        }
      ]
    },
  {
    id: "zalzip-natural-30",
    category: "toilet-paper",
    name: "순수내추럴 3겹 30m × 30롤",
    maker: "잘풀리는집 (미래생활)",
    claims: ["3겹", "천연펄프 100%", "무형광", "무향", "무인쇄", "파열강도 우수"],
    ingredients: { waterFree: true, fragranceFree: true },
    active: {
      contentValue: 42.8,
      contentUnit: "g/㎡",
      activeTotal: 1800,
      source:
        "11번가 상품 7259987478 — 3겹 30m×30롤 2팩·‘무향/무형광/무인쇄’ 표기 · 에누리 가격비교 목록 2팩 30,850원 무료배송(10m당 171원) · 평량 42.8g/㎡은 한국소비자원 2026.10 시험값(30m×96mm·30롤)",
    },
    offers: [{ label: "2팩 60롤 (배송비 포함)", price: 30850, size: 1800, primary: true }],
    note:
      "폭 96mm로 98mm 제품보다 2mm 좁고, 1롤 30m라 30롤이면 900m입니다. 무향·무형광·무인쇄에 평량 42.8g/㎡로, 소비자원 2026년 시험에서 파열강도가 ‘우수(★★★)’였던 4개 중 하나입니다. 2팩 30,850원이면 10m당 171원으로, 평량 43g/㎡에 살짝 못 미치는 대신 값이 쌉니다. 11번가에서는 같은 2팩이 36,900원(205원)이라 판매처에 따라 차이가 큽니다.",
    tags: ["clean"],
    specTier: 5,
    ply: 3,
    widthMm: 96,
    buyUrl: "https://bitl.bz/nnVCeY",
    imageUrl: "https://thumbnail.coupangcdn.com/thumbnails/remote/1000x1000ex/image/vendor_inventory/ffd5/a7a478e14fafebb59cc437b58d01b8d8fa1e153e8b619fdca42f25f92979.jpg",
    imageAlt: "잘풀리는집 순수내추럴 3겹 30m × 30롤",
    imageCredit: "제조사 제공 · 쿠팡",
    imageScale: 1.51,
  },
  {
    id: "kodi-soonsoo-30",
    category: "toilet-paper",
    name: "코디 순수 3겹 30m × 30롤",
    maker: "코디 (쌍용C&B)",
    claims: ["3겹", "천연펄프 100%", "무형광", "무색", "무향", "1롤 30m"],
    ingredients: { waterFree: true, fragranceFree: true },
    active: {
      contentValue: 41.8,
      contentUnit: "g/㎡",
      activeTotal: 1800,
      source:
        "에누리 가격비교 카탈로그 39185650 — 3겹 30m×30롤 2팩 26,550원 무료배송(10m당 148원)·3팩 33,690원(125원) · 상품정보 ‘천연펄프·무형광·무색·무향’ · 평량 41.8g/㎡은 한국소비자원 2026.10 시험값(30m×98mm·30롤)",
    },
    offers: [
      { label: "2팩 60롤 (배송비 포함)", price: 26550, size: 1800, primary: true },
      { label: "3팩 90롤 (배송비 포함)", price: 33690, size: 2700 },
    ],
    shops: [
      {
        shop: "에누리 최저가",
        price: 26550,
        shipping: "무료배송",
        note: "여러 판매처 중 배송비 포함 최저가",
        url: "https://price.enuri.com/catalog/39185650",
      },
      {
        shop: "신세계쇼핑",
        price: 34560,
        shipping: "무료배송",
        note: "정가 38,390원 → 10% 할인가",
        url: "https://m.shinsegaetvshopping.com/display/detail/30041061",
      },
    ],
    note:
      "1롤 30m·폭 98mm로 무난한 구성이고, 천연펄프·무형광·무색·무향을 모두 표기했습니다. 소비자원 2026년 시험에서 평량 41.8g/㎡, 파열강도·가루는 ‘양호(★★)’였습니다. 2팩 26,550원이면 10m당 148원으로, 무향·무형광을 확인한 제품 중 가장 쌉니다. 3팩은 33,690원으로 10m당 125원까지 내려갑니다.",
    tags: ["clean"],
    specTier: 5,
    ply: 3,
    widthMm: 98,
    buyUrl: "https://price.enuri.com/catalog/39185650",
    imageUrl: "https://img.danuri.io/catalog-image/857/012/102/050c0d329ab4496c883fc60e061016f8.jpg",
    imageAlt: "코디 순수 3겹 30m × 30롤",
    imageCredit: "제조사 제공 · 에누리 가격비교",
  },
      {
      id: "soom-premium-black-30",
      category: "toilet-paper",
      name: "프리미엄 블랙 3겹 30m × 30롤",
      maker: "숨 (광진산업)",
      claims: [
        "3겹",
        "천연펄프 100%",
        "무형광",
        "비데겸용",
        "폭 95mm",
        "무향 미표기"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 0,
        contentUnit: "g/㎡",
        activeTotal: 1800,
        priceNote: "무향·무색소 표기 미확인",
        source: "마켓컬리 상품 1001533332 — 3겹 30m×30롤 2팩 20,900원 무료배송(컬리 표기 10m당 116원)·‘100% 천연펄프·무형광’ 표기 · 롯데ON 1팩 13,900원 무료배송(10m당 154원)"
      },
      offers: [
        {
          label: "2팩 60롤 (컬리, 배송비 포함)",
          price: 21200,
          size: 1800,
          primary: true
        },
        {
          label: "1팩 30롤 (롯데ON, 배송비 포함)",
          price: 11950,
          size: 900
        }
      ],
      note: "1롤 30m·폭 95mm로 98mm 제품보다 3mm 좁지만 총 길이는 같습니다. 2팩 21,200원이면 10m당 118원이고, 1팩은 쿠팡 11,950원(무료배송, 133원)입니다(2026-12-25 확인). 다만 제품 페이지에는 ‘100% 천연펄프·무형광·비데겸용’만 적혀 있고 무향·무색소 표기는 확인되지 않았습니다. 노써치 분석 글은 향과 색소를 넣지 않았다고 소개하지만, 표기로 확인되지 않아 성분 확인 순위(진짜가성비)에서는 맨 뒤에 두었습니다.",
      caution: "무향·무색소 표기가 제품 페이지에서 확인되지 않았습니다. 표기를 확인한 제품만 모은 ‘무향·무형광·천연펄프’ 필터와 진짜가성비 순위에서는 빠지고, 가격만 보는 최저가 순위에서는 1위입니다.",
      cautionLabel: "표기 확인",
      tags: [],
      specTier: 3,
      ply: 3,
      widthMm: 95,
      buyUrl: "https://www.kurly.com/goods/1001533332",
      imageUrl: "https://3p-image.kurly.com/files/94254d47-3958-4a40-ad00-1f03e39104a0/40d805e7-4879-4387-9334-7b4a080bb846.jpg",
      imageAlt: "숨 프리미엄 블랙 3겹 30m × 30롤",
      imageCredit: "제조사 제공 · 마켓컬리",
      imageScale: 1.14,
    },
  {
    id: "nobrand-3ply-33",
    category: "toilet-paper",
    name: "노브랜드 3겹 화장지 33m × 30롤",
    maker: "노브랜드 (이마트)",
    claims: ["3겹", "재생펄프", "1롤 33m", "무형광 미표기"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "g/㎡",
      activeTotal: 0,
      priceNote: "재생펄프 — 진짜가성비 비교 제외",
      source:
        "G마켓 상품 4538434928 — 3겹 33m×30롤 10,580원 + 배송비 3,000원(3만 원 이상 무료) = 13,580원(10m당 137원) · 에누리 상품정보 ‘재생펄프·너비 98mm’ · SSG 최적가 10,580원(10m당 107원)",
    },
    offers: [{ label: "1팩 30롤 (배송비 포함)", price: 13580, size: 990, primary: true }],
    note:
      "재생펄프(우유팩·종이컵 재활용) 3겹으로, 1롤 33m라 30롤이면 990m입니다. G마켓 10,580원에 배송비 3,000원이 붙어 13,580원, 10m당 137원으로 이번 비교에서 가장 쌉니다. SSG에서는 10,580원(10m당 107원)에 팔았습니다. 상품 정보에는 겹수·펄프·너비만 있고 무형광 표기가 없습니다. 성분은 접고 가격만 보시려면 이 제품이 답입니다.",
    tags: ["recycled"],
    tone: "caution",
    cautionLabel: "원료 구분",
    specTier: 0,
    ply: 3,
    widthMm: 98,
    buyUrl: "https://bitl.bz/Ujwbva",
    imageUrl: "https://img.danuri.io/catalog-image/649/969/016/d4a4334f254248c0b7b81c4f3b32f9aa.jpg",
    imageAlt: "노브랜드 3겹 화장지 33m × 30롤",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.11,
  },

  /* ── 크리넥스 대안으로 추가한 프리미엄 라인 (2026-12-12 조사) ──
     4겹은 평량을 공개하지 않아 겹수로 비교하고, 3겹은 평량이 확인된 제품만 평량을 적었다. */
      {
      id: "paseo-4ply-wide-107",
      category: "toilet-paper",
      name: "파세오 4겹 프리미엄 디럭스 와이드 25m × 30롤 (107mm)",
      maker: "모나리자 (파세오)",
      claims: [
        "4겹",
        "천연펄프 100%",
        "무형광·형광증백제 무첨가",
        "무색·무향",
        "피부저자극 테스트",
        "마이크로필로우 엠보싱",
        "폭 107mm",
        "1롤 25m"
      ],
      ingredients: {
        waterFree: true,
        fragranceFree: true
      },
      active: {
        contentValue: 0,
        contentUnit: "g/㎡",
        activeTotal: 750,
        source: "마켓컬리 상품 1001868605 — 4겹 25m×30롤·폭 107mm·24,210원 + 배송비 3,000원(상품가 기준 10m당 323원) · 2026.12.20 갱신 · 다나와 DPG 2026.07.07 모나리자·APP그룹 파세오 론칭 기사 — 4겹, 100% 천연펄프, 무색·무향, 형광증백제 무첨가, 피부저자극 테스트, 와이드 107mm · 평량은 공개되지 않아 적지 않음"
      },
      offers: [
        {
          label: "1팩 30롤 (배송비 포함)",
          price: 27210,
          size: 750,
          primary: true
        }
      ],
      shops: [
        {
          shop: "마켓컬리",
          price: 27210,
          shipping: "배송비 3,000원 포함",
          note: "상품가 24,210원 + 배송비(4만 원 미만) · 10m당 323원(상품가 기준)",
          url: "https://www.kurly.com/goods/1001868605"
        }
      ],
      note: "이번 비교에서 폭이 가장 넓은 4겹입니다. 파세오는 뉴질랜드에서 1위를 차지한 APP그룹의 럭셔리 위생용품 브랜드로, 모나리자가 2026년 7월 4겹 두루마리 2종을 들여왔습니다. 4겹에 마이크로필로우 엠보싱, 100% 천연펄프·무색·무향·형광증백제 무첨가, 피부저자극 테스트까지 갖췄습니다. 다만 25m×30롤이 750m뿐이라 10m당 358원(배송비 포함)으로, 크리넥스 데코앤소프트 화이트(102mm·38m·291원)보다 54원 비쌉니다. 값이 아니라 겹과 폭을 사는 제품입니다.",
      tags: [
        "clean",
        "ply4"
      ],
      specTier: 5,
      ply: 4,
      widthMm: 107,
      buyUrl: "https://www.kurly.com/goods/1001868605",
      imageUrl: "https://3p-image.kurly.com/files/ec5b0cfa-feda-4513-bf95-4b35011eca4d/c79408d3-a1c1-4010-82bf-8ba62b2a2cc0.jpg",
      imageAlt: "파세오 4겹 프리미엄 디럭스 와이드 25m × 30롤 (107mm)",
      imageCredit: "제조사 제공 · 마켓컬리",
    dealTip: "마켓컬리 +15% 쿠폰 적용 시 22,865원(기본 26,900원 · 배송비 3,000원 별도, 4만원 이상 무료배송 · 후기 3,680건). 쿠폰 적용가는 순위에 넣지 않았습니다.",
  },
      {
      id: "paseo-4ply-98",
      category: "toilet-paper",
      name: "파세오 4겹 프리미엄 디럭스 25m × 30롤 (98mm)",
      maker: "모나리자 (파세오)",
      claims: [
        "4겹",
        "천연펄프 100%",
        "무형광·형광증백제 무첨가",
        "무색·무향",
        "피부저자극 테스트",
        "마이크로필로우 엠보싱",
        "폭 98mm",
        "1롤 25m"
      ],
      ingredients: {
        waterFree: true,
        fragranceFree: true
      },
      active: {
        contentValue: 0,
        contentUnit: "g/㎡",
        activeTotal: 750,
        source: "마켓컬리 상품 1001868596 — 4겹 25m×30롤·폭 98mm·24,900원 + 배송비 3,000원(상품가 기준 10m당 332원) · 2026.12.20 갱신 · 쿠팡 로켓배송 21,160원(10m당 282원)은 타이밍 가격추적 2026.12.12 값 · 다나와 DPG 2026.07.07 — 4겹, 100% 천연펄프, 무색·무향, 형광증백제 무첨가, 피부저자극 테스트 · 평량은 공개되지 않아 적지 않음"
      },
      offers: [
        {
          label: "1팩 30롤 (배송비 포함)",
          price: 27900,
          size: 750,
          primary: true
        }
      ],
      shops: [
        {
          shop: "마켓컬리",
          price: 27900,
          shipping: "배송비 3,000원 포함",
          note: "상품가 24,900원 + 배송비(4만 원 미만) · 10m당 332원(상품가 기준)",
          url: "https://www.kurly.com/goods/1001868596"
        },
        {
          shop: "오피스디포",
          price: 29900,
          shipping: "배송비 3,000원 포함",
          note: "회원가 26,900원 + 배송비(3만 원 미만)",
          url: "https://www.officedepot.co.kr/item/itemView.do?itemId=10030025708440"
        }
      ],
      note: "와이드(107mm)의 98mm 버전입니다. 4겹·천연펄프 100%·무색·무향·형광증백제 무첨가·피부저자극 테스트는 같고 폭만 9mm 좁습니다. 컬리에서 배송비를 더하면 27,900원(10m당 372원)이고, 쿠팡 로켓배송에서는 21,160원(282원)에 팔린 기록이 있습니다(2026.12.12 가격추적). 25m라 30롤이 750m뿐인 점은 같아, 30m 30롤(900m)보다 150m 적어 같은 기간에 더 자주 갈게 됩니다.",
      tags: [
        "clean",
        "ply4"
      ],
      specTier: 5,
      ply: 4,
      widthMm: 98,
      buyUrl: "https://www.kurly.com/goods/1001868596",
      imageUrl: "https://3p-image.kurly.com/files/ec5b0cfa-feda-4513-bf95-4b35011eca4d/84e7906f-86ea-4467-bfd8-3570e81205ac.jpg",
      imageAlt: "파세오 4겹 프리미엄 디럭스 25m × 30롤 (98mm)",
      imageCredit: "제조사 제공 · 마켓컬리",
      imageScale: 1.04,
    },
      {
      id: "kleannara-4ply-first-25",
      category: "toilet-paper",
      name: "4겹 순수 프리미엄 더퍼스트 25m × 30롤",
      maker: "깨끗한나라",
      claims: [
        "4겹",
        "천연펄프",
        "무형광",
        "무색·무향",
        "폭 98mm",
        "더마테스트",
        "피부자극테스트"
      ],
      ingredients: {
        waterFree: true,
        fragranceFree: true
      },
      active: {
        contentValue: 0,
        contentUnit: "g/㎡",
        activeTotal: 1500,
        source: "다나와 상품 92154620 — 4겹 25m×30롤·폭 98mm·천연펄프·무형광 O·무색·무향·더마테스트·피부자극테스트, 2팩 40,390원 무료배송(10m당 269원, 2026-12-29 에누리)·1팩 21,520원(287원) · 다나와 2026.12.20 가격갱신 · 깨끗한나라몰 3팩 73,900원 무료배송(2,250m·10m당 328원) · 쿠팡 1팩 23,190원(10m당 309원)은 로우차트 2026.12.12 값 · 평량은 공개되지 않아 적지 않음"
      },
      offers: [
        {
          label: "2팩 60롤 (배송비 포함)",
          price: 40390,
          size: 1500,
          primary: true
        },
        {
          label: "1팩 30롤 (배송비 포함)",
          price: 21520,
          size: 750
        }
      ],
      shops: [
        {
          shop: "G마켓",
          price: 40390,
          shipping: "무료배송",
          note: "2팩 60롤 · 10m당 269원 · 2026-12-29 갱신",
          url: "https://price.enuri.com/catalog/135514328"
        },
        {
          shop: "옥션",
          price: 40800,
          shipping: "무료배송",
          note: "2팩 60롤 · 10m당 272원",
          url: "https://price.enuri.com/catalog/135514328"
        },
        {
          shop: "11번가",
          price: 42690,
          shipping: "무료배송",
          note: "2팩 60롤",
          url: "https://price.enuri.com/catalog/135514328"
        },
        {
          shop: "깨끗한나라몰",
          price: 73900,
          shipping: "무료배송",
          size: 2250,
          note: "3팩 90롤 구성 · 10m당 328원",
          url: "https://www.kleannaramall.com/goods/goods_view.php?goodsNo=1000001066"
        }
      ],
      note: "다나와에 2025년 6월 등록된 깨끗한나라 4겹 라인으로, 4겹에 더마테스트와 피부자극 테스트를 함께 받았습니다. 25m라 30롤이 750m뿐이어서 10m당 323원으로 3겹 30m 제품(171~229원)보다 100원가량 비쌉니다. 2026-12-29 에누리 기준 2팩 60롤 배송비 포함 최저가는 40,390원 무료배송으로 10m당 269원입니다. 1팩(21,520원·287원, 2026-12-20 확인)보다 2팩 구성이 쌉니다. 4겹 중에서는 파세오와 함께 무향·무색·무형광·천연펄프를 모두 표기한 제품입니다.",
      tags: [
        "clean",
        "ply4"
      ],
      specTier: 5,
      ply: 4,
      widthMm: 98,
      buyUrl: "https://price.enuri.com/catalog/135514328",
      imageUrl: "https://kleanntr7225.cdn-nhncommerce.com/data/goods/25/07/29/1000001066/1000001066_magnify_030.png",
      imageAlt: "깨끗한나라 4겹 순수 프리미엄 더퍼스트 25m × 30롤",
      imageCredit: "제조사 제공 · 깨끗한나라 공식몰",
      imageScale: 1.09,
    },
      {
      id: "soom-signature-4ply-30",
      category: "toilet-paper",
      name: "시그니처 4겹 30m × 30롤",
      maker: "숨 (광진산업)",
      claims: [
        "4겹",
        "천연펄프 100%",
        "무형광",
        "450℃ 고온스팀",
        "피부저자극 테스트",
        "폭 95mm",
        "1롤 30m",
        "무향 표기 미확인"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 0,
        contentUnit: "g/㎡",
        activeTotal: 1800,
        source: "에누리 카탈로그 100887210 — 4겹 30m×30롤·폭 95mm·천연펄프·무형광 O·피부자극테스트, 2팩 25,500원 무료배송(10m당 142원) · 2026.12.29 갱신(에누리, 11번가) · 다나와 14951912 — 4겹·95mm·천연펄프·무형광 · 광진산업 상품 정보에 향 표기가 없어 무향은 확인하지 못함 · 마켓컬리 1팩 15,500원 무료배송(10m당 172원)"
      },
      offers: [
        {
          label: "2팩 60롤 (배송비 포함)",
          price: 25500,
          size: 1800,
          primary: true
        },
        {
          label: "1팩 30롤 (마켓컬리, 배송비 포함)",
          price: 15500,
          size: 900
        }
      ],
      shops: [
        {
          shop: "에누리 최저가",
          price: 25500,
          shipping: "무료배송",
          note: "11번가 · 2팩 60롤 · 10m당 142원 · 2026-12-29 갱신",
          url: "https://price.enuri.com/catalog/100887210"
        },
        {
          shop: "마켓컬리",
          price: 15500,
          shipping: "무료배송",
          size: 900,
          note: "1팩 30롤 · 10m당 172원",
          url: "https://www.kurly.com/goods/1001931093"
        },
        {
          shop: "11번가 · 한진페이퍼",
          price: 28990,
          shipping: "무료배송",
          note: "2팩 60롤 판매가",
          url: "https://bitl.bz/DiWUjL"
        }
      ],
      note: "30m×60롤이 1,800m로 2026-12-29 에누리 기준 25,500원 무료배송(11번가), 10m당 142원입니다. 3겹 코디 순수(148원)보다 조금 쌉니다. 4겹·천연펄프 100%·무형광·피부저자극 테스트는 확인되지만, 상품 정보에 무향·무색 표기가 없습니다. 후기 3,254건 평점 4.7로 ‘도톰하고 먼지가 적다’가 많지만, ‘보들보들하진 않고 단단하다’, ‘싼 만큼 양이 적다’는 평도 섞여 있습니다. 95mm로 98mm 제품보다 3mm 좁습니다.",
      caution: "무향·무색 표기가 상품 정보에서 확인되지 않았습니다. ‘무향·무형광·천연펄프’ 필터와 진짜가성비 순위에서는 빠지고, 최저가 순위에서만 보입니다.",
      cautionLabel: "표기 확인",
      tags: [
        "ply4"
      ],
      specTier: 3,
      ply: 4,
      widthMm: 95,
      buyUrl: "https://price.enuri.com/catalog/100887210",
      imageUrl: "https://3p-image.kurly.com/files/94254d47-3958-4a40-ad00-1f03e39104a0/2c074aa4-2bcc-4887-8971-25680d6bd696.jpg",
      imageAlt: "숨 시그니처 4겹 30m × 30롤",
      imageCredit: "제조사 제공 · 마켓컬리",
      imageScale: 1.32,
    },
      {
      id: "monalisa-botanic-prestige-40",
      category: "toilet-paper",
      name: "보타닉포레 프레스티지 3겹 40m × 30롤 (106mm)",
      maker: "모나리자",
      claims: [
        "3겹",
        "천연펄프",
        "무형광",
        "무색·무향",
        "폭 106mm",
        "1롤 40m",
        "데코 엠보싱"
      ],
      ingredients: {
        waterFree: true,
        fragranceFree: true
      },
      active: {
        contentValue: 0,
        contentUnit: "g/㎡",
        activeTotal: 2400,
        source: "에누리 카탈로그 53355856 — 3겹 40m×30롤·폭 106mm·천연펄프·무형광 O·무색·무향, 2팩 35,360원 무료배송(10m당 147원) · 62574375 — 1팩 21,790원 + 배송비 3,000원 = 24,790원 · 2026.12.20 갱신 · 포장 표기 ‘100% 천연펄프·무형광 순수원단·106mm 와이드·무색 무향·3겹 데코’(colaydle 2026.10 후기) · 다나와 후기 1,312건 평균 4.77 — 도톰 115건·먼지 적음 100건·폭 넓다 80건, 보풀·먼지 불만 17건 · 평량은 시험·실측값이 확인되지 않아 적지 않음"
      },
      offers: [
        {
          label: "2팩 60롤 (배송비 포함)",
          price: 35360,
          size: 2400,
          primary: true
        },
        {
          label: "1팩 30롤 (마켓컬리, 배송비 포함)",
          price: 24330,
          size: 1200
        }
      ],
      shops: [
        {
          shop: "에누리 최저가",
          price: 35360,
          shipping: "무료배송",
          note: "2팩 60롤 무료배송 최저가 · 10m당 147원 · 2026-12-29 갱신",
          url: "https://price.enuri.com/catalog/53355856"
        },
        {
          shop: "마켓컬리",
          price: 24330,
          shipping: "배송비 3,000원 포함",
          size: 1200,
          note: "1팩 30롤 · 상품가 21,330원 + 배송비(4만 원 미만) · 10m당 203원",
          url: "https://www.kurly.com/goods/1002177920"
        },
        {
          shop: "에누리 · 1팩",
          price: 24790,
          shipping: "배송비 3,000원 포함",
          size: 1200,
          note: "11번가 21,790원 + 배송비 3,000원 · 10m당 207원",
          url: "https://price.enuri.com/catalog/62574375"
        }
      ],
      note: "1롤 40m·폭 106mm로 이번 비교에서 커클랜드(40m·108mm) 다음으로 넓고 깁니다. 2팩이면 2,400m, 10m당 147원으로 4겹 프리미엄(309~345원)의 절반도 안 됩니다. 후기 1,312건에서 ‘길어서 오래 간다’가 250건가량, ‘도톰하다’ 115건가량, ‘먼지 적다’ 100건가량, ‘폭이 넓다’ 80건가량이고, 보풀·먼지 불만은 17건가량이었습니다. 다만 휴지걸이가 좁으면 106mm 폭이 들어가지 않을 수 있고, 1팩만 사면 10m당 193~207원으로 올라갑니다. 2026-12-29 에누리 기준 2팩 60롤 배송비 포함 최저가는 35,360원(무료배송)입니다.",
      caution: "폭 106mm·1롤 40m라 덮개형 휴지걸이에는 들어가지 않을 수 있습니다. 사기 전에 걸이 안쪽 폭을 재 보세요.",
      cautionLabel: "폭 확인",
      tags: [
        "clean"
      ],
      specTier: 5,
      ply: 3,
      widthMm: 106,
      buyUrl: "https://price.enuri.com/catalog/53355856",
      imageUrl: "https://3p-image.kurly.com/files/ec5b0cfa-feda-4513-bf95-4b35011eca4d/03b8655c-4d6a-4aec-bba4-d1c8edb992d7.jpeg",
      imageAlt: "모나리자 보타닉포레 프레스티지 3겹 40m × 30롤 (106mm)",
      imageCredit: "제조사 제공 · 마켓컬리",
      imageScale: 1.22,
    },
      {
      id: "kleannara-first-3ply-30-wide",
      category: "toilet-paper",
      name: "순수 프리미엄 더퍼스트 3겹 30m × 30롤 (107mm)",
      maker: "깨끗한나라",
      claims: [
        "3겹",
        "천연펄프",
        "무형광",
        "무색·무향",
        "폭 107mm",
        "1롤 30m",
        "피부자극테스트"
      ],
      ingredients: {
        waterFree: true,
        fragranceFree: true
      },
      active: {
        contentValue: 0,
        contentUnit: "g/㎡",
        activeTotal: 2700,
        source: "깨끗한나라몰 상품 1000000096 — 3겹 30m×30롤×3팩·폭 107mm·2026-12-29 에누리 배송비 포함 최저 59,030원 무료배송(10m당 219원) · 깨끗한나라몰 회원가 61,900원(229원) · 다나와 31268528 — 3겹·107mm·천연펄프·무형광 O·무색·무향·피부자극테스트, 3팩 59,030원(219원)·2팩 41,490원(231원)·1팩 21,290원(237원) · 평량은 공개되지 않아 적지 않음"
      },
      offers: [
        {
          label: "3팩 90롤 (배송비 포함)",
          price: 59030,
          size: 2700,
          primary: true
        }
      ],
      note: "폭 107mm에 1롤 30m로, 크리넥스 데코앤소프트 화이트(102mm·38m)보다 폭이 5mm 넓고 10m당은 229원으로 62원 쌉니다. 다만 4겹이 아니라 3겹입니다. 무색·무향·무형광·천연펄프에 피부자극 테스트까지 갖췄고, 3팩이 2,700m로 2026-12-29 에누리 기준 배송비 포함 최저 59,030원 무료배송이면 10m당 219원입니다(NH카드 56,080원). 1팩만 사면 237원으로 올라가 3팩 구성이 낫습니다. 깨끗한나라 순수 프리미엄 라인은 같은 이름에 25m·27m·30m·107mm 구성이 많아 상자의 길이·폭 표기를 확인하세요.",
      tags: [
        "clean"
      ],
      specTier: 5,
      ply: 3,
      widthMm: 107,
      buyUrl: "https://price.enuri.com/catalog/13002687",
      imageUrl: "https://kleanntr7225.cdn-nhncommerce.com/data/goods/23/07/29/1000000096/1000000096_magnify_045.png",
      imageAlt: "깨끗한나라 순수 프리미엄 더퍼스트 3겹 30m × 30롤 (107mm)",
      imageCredit: "제조사 제공 · 깨끗한나라 공식몰",
      imageScale: 1.08,
      shops: [
        {
          shop: "옥션",
          price: 59030,
          shipping: "무료배송",
          note: "3팩 90롤 · 10m당 219원 · 2026-12-29 갱신",
          url: "https://price.enuri.com/catalog/13002687"
        },
        {
          shop: "G마켓",
          price: 59030,
          shipping: "무료배송",
          note: "3팩 90롤 · 10m당 219원",
          url: "https://price.enuri.com/catalog/13002687"
        },
        {
          shop: "깨끗한나라몰",
          price: 61900,
          shipping: "무료배송",
          note: "회원가 61,900원 무료배송(10m당 229원)",
          url: "https://www.kleannaramall.com/goods/goods_view.php?goodsNo=1000000096"
        }
      ]
    },
  {
    id: "renova-blacklabel-6",
    category: "toilet-paper",
    name: "블랙라벨 컬러티슈 3겹 16.1m × 6롤",
    maker: "레노바 (포르투갈)",
    claims: ["3겹", "천연펄프", "무형광", "색상 티슈(염색)", "6롤 소량", "1롤 16.1m"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "g/㎡",
      activeTotal: 96.6,
      source:
        "마켓컬리 상품 1000180284 — 3겹 16.1m×6롤·15,900원 무료배송(10m당 1,646원) · 에누리 90027627 — 최저 14,300원 + 배송비 3,000원(10m당 1,791원), 2026.12.12 갱신 · 레노바 공식몰 15,900원 + 배송비 3,000원(3만 원 이상 무료) · 원료는 천연펄프·무형광이지만 색상 염색 제품이라 ‘무색’ 조건에는 맞지 않음",
    },
    offers: [{ label: "1팩 6롤 (배송비 포함)", price: 15900, size: 96.6, primary: true }],
    shops: [
      {
        shop: "마켓컬리",
        price: 15900,
        shipping: "무료배송",
        note: "1팩 6롤 · 10m당 1,646원",
        url: "https://www.kurly.com/goods/1000180284",
      },
      {
        shop: "에누리 최저가",
        price: 17300,
        shipping: "배송비 3,000원 포함",
        note: "상품가 14,300원 + 배송비 3,000원 · 10m당 1,791원",
        url: "https://price.enuri.com/catalog/90027627",
      },
      {
        shop: "레노바 공식몰",
        price: 18900,
        shipping: "배송비 3,000원 포함",
        note: "상품가 15,900원 + 배송비(3만 원 미만)",
        url: "https://m.myrenova.co.kr/goods/goods_view.php?goodsNo=1000000011",
      },
    ],
    note:
      "포르투갈 레노바의 색상 티슈로, 화장지 자체를 염색한 제품입니다. 3겹·천연펄프·무형광이지만 색소를 쓰므로 이 표의 ‘무색’ 조건에는 맞지 않고, 6롤이 96.6m뿐이라 10m당 1,646원으로 이번 비교에서 가장 비쌉니다. 집들이·선물·인테리어 소품에 가까운 제품이라 값으로는 다른 화장지와 비교할 대상이 아닙니다.",
    caution:
      "색상 염색 제품이라 무색 조건에 맞지 않고, 6롤 소량이라 10m당 1,646원입니다. 값 비교용이 아니라 선물·인테리어용으로만 참고하세요.",
    cautionLabel: "용도 구분",
    tags: [],
    tone: "caution",
    specTier: 0,
    ply: 3,
    buyUrl: "https://www.kurly.com/goods/1000180284",
    imageUrl: "https://3p-image.kurly.com/product-image/e6b723c9-8904-4190-a962-e6844edd2587/2b316d49-78e0-468f-b55f-9fc1ae9f9389.jpg",
    imageAlt: "레노바 블랙라벨 컬러티슈 3겹 16.1m × 6롤",
    imageCredit: "제조사 제공 · 마켓컬리",
    imageScale: 1.16,
  },

  /* ── 소독용 에탄올 (83% 의약외품)
     대표 가격은 배송비를 더한 실결제액. 단가는 그 값을 총 용량으로 나눠 100ml당으로 환산한다.
     2026-12-16 에누리닷컴·다나와에서 확인한 값만 적었다. */
      {
      id: "dana-ethanol-18",
      category: "ethanol",
      name: "다나 소독용 에탄올(83%) 18L",
      maker: "다나제약 (조은팜)",
      claims: [
        "의약외품 83%",
        "18L 말통",
        "정제수 희석 원액",
        "피부·의료용구용 미표기"
      ],
      ingredients: {
        waterFree: false,
        fragranceFree: true
      },
      active: {
        contentValue: 83,
        contentUnit: "%",
        activeTotal: 18000,
        source: "2026-12-29 확인 · 에누리 catalog 47286035(갱신 2026.12.29) — 롯데ON 35,130원 + 배송비 3,000원 = 38,130원(100ml당 212원) · 최저 상품가는 35,520원+3,000원, 35,660원+3,000원, 35,880원+3,000원 · 롯데카드 결제 시 34,080원",
        claimNote: "의약외품"
      },
      offers: [
        {
          label: "1통 18L (배송비 포함 · 롯데ON)",
          price: 38130,
          size: 18000,
          primary: true
        }
      ],
      shops: [
        {
          shop: "롯데ON",
          price: 38130,
          shipping: "배송비 3,000원 포함",
          note: "상품가 35,130원 + 배송비 3,000원 · 100ml당 212원 · 2026-12-29",
          url: "https://price.enuri.com/catalog/47286035"
        },
        {
          shop: "옥션",
          price: 39870,
          shipping: "배송비 5,000원 포함",
          note: "상품가 34,870원 + 배송비 5,000원 · 100ml당 222원",
          url: "https://price.enuri.com/catalog/47286035"
        },
        {
          shop: "G마켓",
          price: 40100,
          shipping: "배송비 5,000원 포함",
          note: "상품가 35,100원 + 배송비 5,000원 · 100ml당 223원",
          url: "https://price.enuri.com/catalog/47286035"
        },
        {
          shop: "11번가",
          price: 40520,
          shipping: "배송비 5,000원 포함",
          note: "상품가 35,520원 + 배송비 5,000원 · 100ml당 225원",
          url: "https://price.enuri.com/catalog/47286035"
        }
      ],
      bundleNote: "18L보다 큰 구성은 없습니다. 말통은 무게 때문에 배송비가 3,000~5,000원으로 갈리니, 같은 상품가라도 배송비가 싼 판매처를 골라야 100ml당이 5원 이상 내려갑니다. 개봉 후 6개월 안에 다 쓰기 어려우니 1L·4L 용기에 나눠 담고 개봉일을 적어 두는 편이 좋습니다.",
      note: "이번 비교에서 100ml당이 가장 낮습니다(두원 18L 212원과 거의 같습니다). 다만 18L 말통은 한 번 열면 6개월 안에 다 쓰기 어려운 업소·학교용 크기라, 집에서 MTS 롤러나 상처 소독용으로 쓰기에는 4L·1L가 현실적입니다. 에탄올 83%·정제수만 든 원액이고, ‘피부·의료용구용’ 표기는 상품 페이지에서 확인되지 않았습니다. 같은 제품 1L(100ml당 530원)보다 318원, 4L(250원)보다 38원 쌉니다.",
      tags: [
        "bottle"
      ],
      specTier: 3,
      buyUrl: "https://price.enuri.com/catalog/47286035",
      imageUrl: "https://img.danuri.io/catalog-image/037/138/088/323f16e28eb04540b915f4490b15a19c.jpg",
      imageAlt: "다나 소독용 에탄올(83%) 18L",
      imageCredit: "제조사 제공 · 에누리 가격비교",
      imageScale: 1.13,
    rating: { shop: "다나와 종합평점", score: 4.7, reviewsText: "999+", source: "다나와 가격비교 상품평(다나 에탄올 18L)", checkedOn: "2026-12-25" },
  },
      {
      id: "duwon-ethanol-18",
      category: "ethanol",
      name: "두원 소독용 에탄올(83%) 18L",
      maker: "두원사이언스",
      claims: [
        "의약외품 83%",
        "18L 말통",
        "피부·의료용구용",
        "정제수 희석 원액"
      ],
      ingredients: {
        waterFree: false,
        fragranceFree: true
      },
      active: {
        contentValue: 83,
        contentUnit: "%",
        activeTotal: 18000,
        source: "2026-12-29 확인 · 에누리 catalog 19205690(갱신 2026.12.29) — 옥션 32,760원 + 배송비 5,000원 = 37,760원(100ml당 210원) · G마켓 33,480원 + 배송비 5,000원 = 38,480원 · 다나와 pcode 88139366에서도 판매처가 옥션·G마켓 2곳뿐이고 상품가가 같음 · 품목 표기 ‘소독용품(에탄올) / 용기형 / 피부, 의료용구용’",
        claimNote: "의약외품"
      },
      offers: [
        {
          label: "1통 18L (배송비 포함 · 옥션)",
          price: 37760,
          size: 18000,
          primary: true
        }
      ],
      shops: [
        {
          shop: "옥션",
          price: 37760,
          shipping: "배송비 5,000원 포함",
          note: "상품가 32,760원 + 배송비 5,000원 · 100ml당 210원 · 2026-12-29",
          url: "https://price.enuri.com/catalog/19205690"
        },
        {
          shop: "G마켓",
          price: 38480,
          shipping: "배송비 5,000원 포함",
          note: "상품가 33,480원 + 배송비 5,000원 · 100ml당 214원",
          url: "https://price.enuri.com/catalog/19205690"
        }
      ],
      bundleNote: "묶음 구성이 없고 판매처도 옥션·G마켓 두 곳뿐입니다. 두 곳 모두 배송비가 5,000원이라, 다나 18L(롯데ON 38,130원)보다 370원 쌉니다.",
      note: "‘피부, 의료용구용’ 표기가 있는 83% 18L 중에서는 가장 쌉니다. 배송비를 더하면 2026-12-29 에누리 기준 37,760원으로 다나(롯데ON 38,130원)보다 370원 쌉니다. 손·피부와 의료용구 소독 용도를 함께 표기한 제품이라면 이쪽을 고를 이유가 충분합니다. 판매처가 옥션·G마켓 두 곳뿐이라 품절이 나면 바로 값이 오를 수 있습니다.",
      tags: [
        "bottle"
      ],
      specTier: 4,
      buyUrl: "https://price.enuri.com/catalog/19205690",
      imageUrl: "https://img.danuri.io/catalog-image/366/139/088/5b8011f8be244c278b25ced6daa3b9ad.jpg",
      imageAlt: "두원 소독용 에탄올(83%) 18L",
      imageCredit: "제조사 제공 · 에누리 가격비교",
      imageScale: 1.15,
    },
      {
      id: "green-ethanol-4",
      category: "ethanol",
      name: "그린 소독용 에탄올(83%) 4L",
      maker: "그린제약",
      claims: [
        "의약외품 83%",
        "4L",
        "피부·의료용구용",
        "반창고닷컴 무료배송"
      ],
      ingredients: {
        waterFree: false,
        fragranceFree: true
      },
      active: {
        contentValue: 83,
        contentUnit: "%",
        activeTotal: 4000,
        source: "2026-12-20 확인 · 에누리 catalog 10620464(갱신 2026.12.20) — 반창고닷컴 10,000원 무료배송(100ml당 250원, 멤버십 최대 적립 시 9,500원) · 11번가 9,460원·롯데ON 9,470원·G마켓 10,080원은 배송비 3,000원 별도(12,460~13,240원) · 품목 표기 ‘소독용품(에탄올) / 용기형 / 피부, 의료용구용 / 에탄올 83%’ · 에누리 옵션의 3통 29,830원·4통 39,610원은 옵션 상품가로 배송비 별도",
        claimNote: "의약외품"
      },
      offers: [
        {
          label: "1통 4L (배송비 포함 · 반창고닷컴)",
          price: 10000,
          size: 4000,
          primary: true
        }
      ],
      shops: [
        {
          shop: "반창고닷컴",
          price: 10000,
          shipping: "무료배송",
          note: "10,000원 무료배송 → 100ml당 250원 · 최저가",
          url: "https://price.enuri.com/catalog/10620464"
        },
        {
          shop: "11번가",
          price: 12460,
          shipping: "배송비 3,000원 포함",
          note: "상품가 9,460원 + 배송비 3,000원 → 100ml당 312원",
          url: "https://price.enuri.com/catalog/10620464"
        },
        {
          shop: "롯데ON",
          price: 12470,
          shipping: "배송비 3,000원 포함",
          note: "상품가 9,470원 + 배송비 3,000원 → 100ml당 312원",
          url: "https://price.enuri.com/catalog/10620464"
        },
        {
          shop: "G마켓",
          price: 13410,
          shipping: "배송비 3,000원 포함",
          note: "상품가 10,410원 + 배송비 3,000원 → 100ml당 335원",
          url: "https://price.enuri.com/catalog/10620464"
        }
      ],
      bundleNote: "상품가만 보면 11번가 9,460원이 가장 싸지만 배송비 3,000원이 붙어 12,460원이 되고, 무료배송인 반창고닷컴 10,000원이 실제 결제액으로 2,460원 쌉니다. 여러 통이 필요하면 에누리 옵션에 3통 29,830원(통당 9,943원)·4통 39,610원 구성이 올라 있지만 배송비가 별도로 붙어 1통 무료배송(250원)보다 싸지는지는 판매처에서 확인해야 합니다.",
      note: "배송비를 포함하면 4L 중 가장 쌉니다. 상품가가 낮은 11번가·롯데ON보다 무료배송인 반창고닷컴이 2,400원 넘게 싸서 100ml당이 312원에서 250원으로 내려갑니다. ‘피부·의료용구용’ 표기가 있고 판매처가 130곳 넘어 재고가 끊길 위험이 적습니다. 집에서 6개월 안에 쓰기 좋은 크기입니다.",
      tags: [
        "bottle",
        "home"
      ],
      specTier: 4,
      buyUrl: "https://price.enuri.com/catalog/10620464",
      imageUrl: "https://img.danuri.io/catalog-image/730/249/004/0bc95ff5bb704b3890fca443eef6fdc7.jpg",
      imageAlt: "그린 소독용 에탄올(83%) 4L",
      imageCredit: "제조사 제공 · 에누리 가격비교",
      imageScale: 1.02,
    },
      {
      id: "duwon-ethanol-4",
      category: "ethanol",
      name: "두원 소독용 에탄올(83%) 4L",
      maker: "두원사이언스",
      claims: [
        "의약외품 83%",
        "4L",
        "피부·의료용구용",
        "옥션·G마켓 오늘출발"
      ],
      ingredients: {
        waterFree: false,
        fragranceFree: true
      },
      active: {
        contentValue: 83,
        contentUnit: "%",
        activeTotal: 4000,
        source: "2026-12-29 확인 · 에누리 catalog 11540962(갱신 2026.12.29) — 옥션 7,640원 + 배송비 3,000원 = 10,640원(100ml당 266원) · G마켓 8,650원 + 배송비 3,000원 = 11,650원 · 다나와 pcode 88143044에서도 최저가가 옥션 7,740원·G마켓 8,650원 2곳이고, 같은 페이지의 11번가 10,330원·롯데ON 12,870원·CJ온스타일 13,030원은 ‘메디탑’ 상품이라 이 제품 가격이 아님 · 품목 표기 ‘소독용품(에탄올) / 용기형 / 피부, 의료용구용’",
        claimNote: "의약외품"
      },
      offers: [
        {
          label: "1통 4L (배송비 포함 · 옥션)",
          price: 10640,
          size: 4000,
          primary: true
        }
      ],
      shops: [
        {
          shop: "옥션",
          price: 10640,
          shipping: "배송비 3,000원 포함",
          note: "상품가 7,640원 + 배송비 3,000원 → 100ml당 266원 · 최저가",
          url: "https://price.enuri.com/catalog/11540962"
        },
        {
          shop: "G마켓",
          price: 11650,
          shipping: "배송비 3,000원 포함",
          note: "상품가 8,650원 + 배송비 3,000원 → 100ml당 291원",
          url: "https://price.enuri.com/catalog/11540962"
        }
      ],
      bundleNote: "묶음 구성이 없습니다. 상품가가 7,640원으로 그린제약(9,460원)보다 1,820원 싸지만, 그린은 무료배송 판매처가 있어 배송비를 더하면 그린(10,000원)이 640원 더 쌉니다.",
      note: "상품가만 보면 4L 중 가장 싸고(옥션 7,640원), 배송비 3,000원을 더해도 10,640원(100ml당 266원)으로 4L에서 두 번째입니다. 2026-12-29 에누리 기준이며 그린제약 무료배송(10,000원)보다는 640원 비싸지만, ‘피부·의료용구용’ 표기가 있는 4L 가운데서는 값이 낮은 편이고 다나와에 판매처가 23곳 올라 있어 품절 위험은 낮습니다. 에누리 목록에는 같은 이름의 다른 제품(메디탑)이 섞여 나오니, 담을 때 용량과 제조사를 확인하세요.",
      tags: [
        "bottle",
        "home"
      ],
      specTier: 4,
      buyUrl: "https://price.enuri.com/catalog/11540962",
      imageUrl: "https://img.danuri.io/catalog-image/044/143/088/03fa6ccb7df54451bbe43d45f158dc2c.jpg",
      imageAlt: "두원 소독용 에탄올(83%) 4L",
      imageCredit: "제조사 제공 · 에누리 가격비교",
      imageScale: 1.13,
    },
      {
      id: "dana-ethanol-4",
      category: "ethanol",
      name: "다나 소독용 에탄올(83%) 4L",
      maker: "다나제약 (조은팜)",
      claims: [
        "의약외품 83%",
        "4L",
        "롯데ON 무료배송",
        "피부·의료용구용 미표기"
      ],
      ingredients: {
        waterFree: false,
        fragranceFree: true
      },
      active: {
        contentValue: 83,
        contentUnit: "%",
        activeTotal: 4000,
        source: "2026-12-20 확인 · 에누리 catalog 102426977(갱신 2026.12.20) — 옥션 8,900원 + 배송비 3,000원 = 11,900원(100ml당 297원) · G마켓 8,910원 + 3,000원 = 11,910원 · 롯데ON 9,130원 + 3,000원 = 12,130원 · 11번가 9,710원 + 3,000원 = 12,710원 · 2통 20,420원(롯데ON 무료배송) · 4통 36,050원(11번가 무료배송) · 품목 표기 ‘소독용품(에탄올) / 용기형 / 에탄올83%’, 용도 표기 없음",
        claimNote: "의약외품"
      },
      offers: [
        {
          label: "1통 4L (배송비 포함 · 옥션)",
          price: 11900,
          size: 4000,
          primary: true
        },
        {
          label: "2통 8L (배송비 포함 · 롯데ON)",
          price: 20420,
          size: 8000
        },
        {
          label: "4통 16L (무료배송 · 11번가)",
          price: 36050,
          size: 16000
        }
      ],
      shops: [
        {
          shop: "옥션",
          price: 11900,
          shipping: "배송비 3,000원 포함",
          note: "8,900원 + 배송비 3,000원 → 100ml당 297원 · 2026-12-20",
          url: "https://price.enuri.com/catalog/102426977"
        },
        {
          shop: "G마켓",
          price: 11910,
          shipping: "배송비 3,000원 포함",
          note: "8,910원 + 배송비 3,000원 → 100ml당 298원",
          url: "https://price.enuri.com/catalog/102426977"
        },
        {
          shop: "롯데ON",
          price: 12130,
          shipping: "배송비 3,000원 포함",
          note: "9,130원 + 배송비 3,000원 → 100ml당 303원",
          url: "https://price.enuri.com/catalog/102426977"
        },
        {
          shop: "11번가",
          price: 12710,
          shipping: "배송비 3,000원 포함",
          note: "9,710원 + 배송비 3,000원 → 100ml당 318원",
          url: "https://price.enuri.com/catalog/102426977"
        },
        {
          shop: "옥션 · 4통",
          price: 36050,
          shipping: "무료배송",
          size: 16000,
          note: "4통 16L 100ml당 225원 (11번가 최저)",
          url: "https://price.enuri.com/catalog/102434257"
        }
      ],
      bundleNote: "1통 11,900원(100ml당 297원) → 2통 20,420원 무료배송(롯데ON, 255원) → 4통 36,050원 무료배송(11번가, 225원)입니다. 4통은 16L라 18L 말통과 비슷한 양이지만, 뚜껑이 닫힌 4L 통 4개라 나눠 두고 오래 쓰기에는 18L보다 낫습니다.",
      note: "1통으로는 그린 4L(10,000원·100ml당 250원)과 두원 4L(10,740원·269원)보다 비쌉니다(11,900원·297원). 2통은 롯데ON 무료배송 20,420원(255원), 4통은 11번가 36,050원(225원)으로 내려갑니다. 4L 통은 개봉 후 6개월 안에 쓰기 좋은 크기이고, ‘피부·의료용구용’ 표기는 상품 페이지에서 확인되지 않았습니다.",
      tags: [
        "bottle",
        "home"
      ],
      specTier: 3,
      buyUrl: "https://price.enuri.com/catalog/102426977",
      imageUrl: "https://img.danuri.io/catalog-image/567/686/015/e298a2a39eae4f3da071cf75381a3e4b.jpg",
      imageAlt: "다나 소독용 에탄올(83%) 4L",
      imageCredit: "제조사 제공 · 에누리 가격비교",
    rating: { shop: "다나와 종합평점", score: 4.7, reviewsText: "999+", source: "다나와 가격비교 상품평(다나 에탄올 4L)", checkedOn: "2026-12-25" },
  },
      {
      id: "dana-ethanol-1",
      category: "ethanol",
      name: "다나 소독용 에탄올(83%) 1L",
      maker: "다나제약 (조은팜)",
      claims: [
        "의약외품 83%",
        "1L",
        "롯데ON 무료배송",
        "소분 리필용"
      ],
      ingredients: {
        waterFree: false,
        fragranceFree: true
      },
      active: {
        contentValue: 83,
        contentUnit: "%",
        activeTotal: 1000,
        source: "2026-12-29 확인 · 에누리 catalog 102434158(갱신 2026.12.29) — 롯데ON 5,300원 무료배송(최저) · 11번가 2,960원 + 배송비 3,000원 = 5,960원(100ml당 596원) · 옥션 2,970원 + 3,000원 = 5,970원 · G마켓 3,100원 + 3,000원 = 6,100원",
        claimNote: "의약외품"
      },
      offers: [
        {
          label: "1병 1L (배송비 포함 · 롯데ON)",
          price: 5300,
          size: 1000,
          primary: true
        }
      ],
      shops: [
        {
          shop: "롯데ON",
          price: 5300,
          shipping: "무료배송",
          note: "5,300원 무료배송 · 2026-12-29 갱신 · 100ml당 530원 · 최저가",
          url: "https://price.enuri.com/catalog/102434158"
        },
        {
          shop: "11번가",
          price: 5860,
          shipping: "배송비 3,000원 포함",
          note: "상품가 2,960원 + 배송비 3,000원 → 100ml당 596원 · 2026-12-29",
          url: "https://price.enuri.com/catalog/102434158"
        },
        {
          shop: "옥션",
          price: 5970,
          shipping: "배송비 3,000원 포함",
          note: "상품가 2,970원 + 배송비 3,000원 → 100ml당 597원",
          url: "https://price.enuri.com/catalog/102434158"
        },
        {
          shop: "G마켓",
          price: 6100,
          shipping: "배송비 3,000원 포함",
          note: "상품가 3,100원 + 배송비 3,000원 → 100ml당 610원",
          url: "https://price.enuri.com/catalog/102434158"
        }
      ],
      bundleNote: "2026-12-29 에누리 기준 배송비 포함 최저는 롯데ON 5,300원 무료배송입니다. 최저 상품가는 11번가 2,960원 + 배송비 3,000원 = 5,960원이고, 옥션 5,970원, G마켓 6,100원입니다.",
      note: "1L는 배송비 비중이 가장 큰 크기입니다. 2026-12-29 에누리 기준 배송비 포함 최저는 롯데ON 5,300원 무료배송(100ml당 530원)이고, 최저 상품가 11번가 2,960원에 배송비 3,000원을 더하면 5,960원(596원)입니다. 4L(250원)의 1.9배입니다.",
      tags: [
        "bottle",
        "home"
      ],
      specTier: 3,
      buyUrl: "https://price.enuri.com/catalog/102434158",
      imageUrl: "https://img.danuri.io/catalog-image/223/150/088/12f02704095a43d38449b32a64c260ca.jpg",
      imageAlt: "다나 소독용 에탄올(83%) 1L",
      imageCredit: "제조사 제공 · 에누리 가격비교",
    },
  {
    id: "duwon-ethanol-1",
    category: "ethanol",
    name: "두원 소독용 에탄올(83%) 1L",
    maker: "두원사이언스 (두원셀텍)",
    claims: ["의약외품 83%", "1L", "G마켓 묶음 무료배송", "피부·의료용구용 미표기"],
    ingredients: { waterFree: false, fragranceFree: true },
    active: {
      contentValue: 83,
      contentUnit: "%",
      activeTotal: 1000,
      source:
        "2026-12-16 확인 · G마켓 DM메디칼 2,990원 + 배송비 3,000원 = 5,990원(100ml당 599원) · G마켓 메디건강 3,200원 + 3,000원 = 6,200원 · G마켓 더이든스토어 2개 6,200원 + 3,000원 = 9,200원 / 3개 13,000원 무료배송 / 5개 15,600원 + 3,000원 = 18,600원 · 다나와에서 같은 제품 1L 최저가 2,630~2,990원대, 판매처 6곳 이상 · 품목 표기 ‘소독용품’, 용도(피부·의료용구용) 표기는 확인되지 않음",
      claimNote: "의약외품",
    },
    offers: [
      { label: "1병 1L (배송비 포함 · G마켓)", price: 5990, size: 1000, primary: true },
      { label: "2병 2L (배송비 포함)", price: 9200, size: 2000 },
      { label: "3병 3L (무료배송)", price: 13000, size: 3000 },
      { label: "5병 5L (배송비 포함)", price: 18600, size: 5000 },
    ],
    shops: [
      {
        shop: "G마켓",
        price: 5990,
        shipping: "배송비 3,000원 포함",
        note: "상품가 2,990원 + 배송비 3,000원 → 100ml당 599원 · 최저가 (DM메디칼)",
        url: "https://bitl.bz/0J0cjW",
      },
      {
        shop: "G마켓",
        price: 6200,
        shipping: "배송비 3,000원 포함",
        note: "상품가 3,200원 + 배송비 3,000원 → 100ml당 620원 (메디건강)",
        url: "https://bitl.bz/uv1fwN",
      },
    ],
    bundleNote:
      "1병 5,990원(100ml당 599원) → 2병 9,200원(460원) → 3병 13,000원 무료배송(433원) → 5병 18,600원(372원)입니다. 3병부터 무료배송이라 개수를 늘릴수록 100ml당이 꾸준히 내려갑니다. 다만 5병(372원)도 4L 원액(250원)에는 못 미치고, 한 번에 5L를 들이는 구성이라 한두 병만 필요한 집에는 1병이 현실적입니다.",
    note:
      "1L는 배송비가 값의 절반을 차지합니다. 2,990원짜리에 배송비 3,000원이 붙어 5,990원(100ml당 599원)이 되고, 같은 1L인 다나(롯데ON 무료배송 5,300원·530원)보다 690원 비쌉니다. 다나 1L처럼 무료배송으로 파는 판매처가 이 제품에는 없어, 한 병만 살 거면 다나 1L가, 여러 병을 쌓아 둘 거면 G마켓 묶음(3병 433원·5병 372원)이 낫습니다. ‘피부·의료용구용’ 표기는 상품 페이지에서 확인되지 않았습니다.",
    tags: ["bottle", "home"],
    specTier: 3,
    buyUrl: "https://bitl.bz/0J0cjW",
    imageUrl: "https://gdimg.gmarket.co.kr/3486439562/still/1000",
    imageAlt: "두원 소독용 에탄올(83%) 1L",
    imageCredit: "제조사 제공 · G마켓",
  },
      {
      id: "joeun-ethanol-spray-500",
      category: "ethanol",
      name: "소독용 에탄올 스프레이형 500ml",
      maker: "조은 (다나제약)",
      claims: [
        "의약외품 83%",
        "스프레이형 500ml",
        "분무기 일체형",
        "기구소독 표기"
      ],
      ingredients: {
        waterFree: false,
        fragranceFree: true
      },
      active: {
        contentValue: 83,
        contentUnit: "%",
        activeTotal: 500,
        source: "2026-12-20 확인 · 에누리 catalog 102423567(갱신 2026.12.20) — 11번가 2,670원 + 배송비 3,000원 = 5,670원(100ml당 1,134원) · 옥션 2,680원 + 3,000원 = 5,680원 · 롯데ON 2,700원 + 3,000원 = 5,700원 · G마켓 3,360원 + 3,000원 = 6,360원 · 묶음은 2개 8,690원·3개 11,500원·10개 31,390원 모두 무료배송 · 품목 표기 ‘소독용품 / 스프레이형 / 에탄올 83%’"
      },
      offers: [
        {
          label: "1개 500ml (배송비 포함 · 11번가)",
          price: 5670,
          size: 500,
          primary: true
        },
        {
          label: "2개 1L (무료배송)",
          price: 8690,
          size: 1000
        },
        {
          label: "3개 1.5L (무료배송)",
          price: 11500,
          size: 1500
        }
      ],
      shops: [
        {
          shop: "11번가",
          price: 5670,
          shipping: "배송비 3,000원 포함",
          note: "상품가 2,670원 + 배송비 3,000원 → 100ml당 1,134원 · 최저가",
          url: "https://price.enuri.com/catalog/102423567"
        },
        {
          shop: "옥션",
          price: 5680,
          shipping: "배송비 3,000원 포함",
          note: "상품가 2,680원 + 배송비 3,000원 → 100ml당 1,136원",
          url: "https://price.enuri.com/catalog/102423567"
        },
        {
          shop: "롯데ON",
          price: 5700,
          shipping: "배송비 3,000원 포함",
          note: "상품가 2,700원 + 배송비 3,000원 → 100ml당 1,140원",
          url: "https://price.enuri.com/catalog/102423567"
        },
        {
          shop: "G마켓",
          price: 6360,
          shipping: "배송비 3,000원 포함",
          note: "상품가 3,360원 + 배송비 3,000원 → 100ml당 1,272원",
          url: "https://price.enuri.com/catalog/102423567"
        },
        {
          shop: "옥션 · 2개",
          price: 8690,
          shipping: "무료배송",
          note: "2개 8,690원 → 개당 4,345원 · 100ml당 869원",
          url: "https://price.enuri.com/catalog/102423567",
          size: 1000
        }
      ],
      bundleNote: "1개 5,670원(100ml당 1,134원) → 2개 8,690원(개당 4,345원·869원) → 3개 11,500원(개당 3,833원·767원)입니다. 묶음은 무료배송이라 개수를 늘릴수록 개당 값이 꾸준히 내려갑니다. 10개(5L) 31,390원이면 100ml당 628원까지 내려가지만 개봉 후 6개월 안에 다 쓰기 어려운 양입니다.",
      note: "분무기 일체형이라 따로 용기를 살 필요가 없습니다. 대신 분무기값이 붙어 100ml당 1,134원으로 4L 원액(250원)의 4.5배입니다. MTS 롤러처럼 좁은 곳에 뿌려 쓰기보다는, 컵에 담가 소독하는 쪽이 값도 위생도 낫습니다. 여러 개를 살 거면 3개 묶음(개당 3,833원)이 가장 쌉니다.",
      tags: [
        "spray",
        "home"
      ],
      specTier: 2,
      buyUrl: "https://price.enuri.com/catalog/102423567",
      imageUrl: "https://img.danuri.io/catalog-image/013/138/088/0a7fa6ea85274b3bbd622d552793212c.jpg",
      imageAlt: "소독용 에탄올 스프레이형 500ml",
      imageCredit: "제조사 제공 · 에누리 가격비교",
    },
      {
      id: "ethanol-70-450",
      category: "ethanol",
      name: "소독용알콜 에탄올(70%) 450ml",
      maker: "제조사 미표기 (G마켓 판매자 상품)",
      claims: [
        "70%",
        "450ml",
        "제조사 미표기",
        "G마켓 단독"
      ],
      ingredients: {
        waterFree: false,
        fragranceFree: true
      },
      active: {
        contentValue: 70,
        contentUnit: "%",
        activeTotal: 450,
        source: "2026-12-29 확인 · 에누리 catalog 47999062(갱신 2026.12.29) — G마켓 6,560원 + 배송비 3,300원 = 9,860원(100ml당 2,191원) · 같은 상품 7,200원 + 배송비 3,000원 = 10,200원 · 판매처 2곳 모두 G마켓 · 품목 표기 ‘소독용품(에탄올) / 용기형’",
        claimNote: "용량 450ml"
      },
      offers: [
        {
          label: "1병 450ml (배송비 포함 · G마켓)",
          price: 9860,
          size: 450,
          primary: true
        }
      ],
      shops: [
        {
          shop: "G마켓",
          price: 9860,
          shipping: "배송비 3,300원 포함",
          note: "상품가 6,560원 + 배송비 3,300원 → 100ml당 2,191원 · 최저가",
          url: "https://price.enuri.com/catalog/47999062"
        },
        {
          shop: "G마켓",
          price: 10200,
          shipping: "배송비 3,000원 포함",
          note: "상품가 7,200원 + 배송비 3,000원 → 100ml당 2,267원",
          url: "https://price.enuri.com/catalog/47999062"
        }
      ],
      bundleNote: "묶음 구성이 없습니다. 450ml 한 병에 배송비 3,300원이 붙어 100ml당이 2,191원까지 올라갑니다.",
      note: "70%도 소독은 되지만(살균력이 좋은 60~80% 구간), 450ml 소량이라 100ml당 2,191원으로 83% 4L(250원)의 8.8배입니다. 제조사가 표기되지 않았고 판매처도 G마켓 두 곳뿐이라, 굳이 70%를 고를 이유가 없습니다. 70%가 필요한 상황(희석이 어려운 용도)이 아니라면 83%를 고르세요.",
      caution: "제조사·의약외품 표기가 페이지에서 확인되지 않고, 100ml당 2,173원으로 이번 비교에서 가장 비쌉니다. 소량 한 병이 급할 때 고, 평소에는 83% 4L·1L을 쓰는 편이 낫습니다.",
      cautionLabel: "가격·표기 확인",
      tags: [
        "bottle",
        "home"
      ],
      specTier: 1,
      buyUrl: "https://price.enuri.com/catalog/47999062",
      imageUrl: "https://img.danuri.io/catalog-image/105/522/032/8a03451458e44df7b8e23fda2742e871.jpg",
      imageAlt: "소독용알콜 에탄올(70%) 450ml",
      imageCredit: "제조사 제공 · 에누리 가격비교",
    },
      {
      id: "crova-anhydrous-19",
      category: "ethanol",
      name: "무수 에탄올 99.5% 19L",
      maker: "크로바케미칼",
      claims: [
        "무수 99.5%",
        "19L",
        "의약외품 아님",
        "희석해서 사용"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 99.5,
        contentUnit: "%",
        activeTotal: 19000,
        source: "2026-12-29 확인 · 에누리 catalog 104504239(갱신 2026.12.29) — 옥션 52,890원 무료배송(100ml당 278원) · G마켓 53,900원 무료배송 · 11번가 57,800원 · 품목 표기 ‘소독용품(에탄올) / 용기형’",
        claimNote: "물 거의 없음"
      },
      offers: [
        {
          label: "1통 19L (무료배송 · 옥션)",
          price: 52890,
          size: 19000,
          primary: true
        }
      ],
      shops: [
        {
          shop: "옥션",
          price: 52890,
          shipping: "무료배송",
          note: "52,890원 무료배송 → 100ml당 278원 · 최저가",
          url: "https://price.enuri.com/catalog/104504239"
        },
        {
          shop: "G마켓",
          price: 53900,
          shipping: "무료배송",
          note: "53,900원 무료배송 → 100ml당 284원",
          url: "https://price.enuri.com/catalog/104504239"
        },
        {
          shop: "11번가",
          price: 57800,
          shipping: "무료배송",
          note: "57,800원 무료배송 → 100ml당 304원",
          url: "https://price.enuri.com/catalog/104504239"
        }
      ],
      bundleNote: "무료배송이라 여러 통을 담아도 100ml당 값이 그대로입니다. 같은 크로바 83% 4L를 옥션에서 사면 8,400원 + 배송비 3,000원 = 11,400원(100ml당 285원)이라, 19L가 12%가량 쌉니다.",
      note: "물이 거의 없는 99.5% 원액입니다. 100ml당 278원으로 83% 4L(250~269원)보다 비싸고 소독용이 아닙니다 — 에탄올 농도가 95%를 넘으면 세균 표면의 단백질을 겉만 굳혀 살균력이 오히려 떨어지므로, 물로 70~80%까지 희석해야 합니다. 희석·계량이 필요하고 인화 위험도 더 큽니다. 세척·공업용으로만 쓰세요.",
      caution: "의약외품 소독용이 아니라 공업·세척용 원액입니다. 그대로 쓰면 살균력이 오히려 떨어지고, 물로 희석해도 계량이 어긋나면 효과를 보장할 수 없습니다. 메탄올이 섞인 제품은 피부·기구에 쓰면 안 됩니다.",
      cautionLabel: "용도 구분",
      tags: [],
      specTier: 0,
      tone: "caution",
      buyUrl: "https://price.enuri.com/catalog/104504239",
      imageUrl: "https://img.danuri.io/catalog-image/726/043/091/a758defe5e8a47d9b2007500e44cecb2.jpg",
      imageAlt: "무수 에탄올 99.5% 19L",
      imageCredit: "제조사 제공 · 에누리 가격비교",
      imageScale: 1.02,
    },

  /* ── 스파인코렉터 (필라테스 보드)
     대표 가격은 배송비를 더한 실결제액. 재질·규격·무게·내하중·원산지는 확인한 값만 적고,
     스펙 점수(spineScore)를 ‘고스펙’과 ‘진짜가성비’ 순위에 쓴다.
     2026-12-17 다나와 가격비교(쇼핑몰별 배송비 포함)에서 확인한 값만 적었다. */
      {
      id: "lanewave-spine",
      category: "spine-corrector",
      name: "런웨이브 스파인 코렉터",
      maker: "런웨이브",
      claims: [
        "EPP 재질",
        "98×37×27cm",
        "무게·내하중 미표기",
        "옥션 무료배송"
      ],
      ingredients: {
        waterFree: false
      },
      active: {
        contentValue: 0,
        contentUnit: "kg",
        activeTotal: 1,
        source: "2026-12-20 확인 · 에누리 카탈로그 102302955(갱신 2026.12.20) — 옥션 31,910원 · G마켓 33,920원 · 로켓홈쇼핑 46,350원 — 옥션 31,910원 무료배송(정가 39,900원 20% 할인) · G마켓 33,920원 무료배송 · 11번가 46,200원 · 롯데홈쇼핑 46,350원 · SSG.COM 46,940원 · 다나와 스펙: 재질 EPP, 크기 98x37x27cm, 무게·내하중·원산지 표기 없음"
      },
      offers: [
        {
          label: "1개 (배송비 포함 · 옥션)",
          price: 31910,
          size: 1,
          primary: true
        }
      ],
      shops: [
        {
          shop: "옥션",
          price: 31910,
          shipping: "무료배송",
          note: "정가 39,900원에서 20% 할인 · 1개 값",
          url: "https://lpweb.kr/click.php?m=auction&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fitempage3.auction.co.kr%2FDetailView.aspx%3Fitemno%3DD326235644"
        },
        {
          shop: "G마켓",
          price: 33920,
          shipping: "무료배송",
          note: "쿠폰 적용가 · 1개 값",
          url: "https://bitl.bz/ruSzSL"
        },
        {
          shop: "11번가",
          price: 46200,
          shipping: "무료배송",
          note: "같은 상품이 46,200원",
          url: "https://bitl.bz/tbMl6u"
        },
        {
          shop: "롯데홈쇼핑",
          price: 46350,
          shipping: "무료배송",
          note: "최대 10개월 무이자",
          url: "https://prod.danawa.com/info/?pcode=14715500"
        }
      ],
      bundleNote: "배송비가 모두 무료라 판매처만 바꿔도 1개 값이 31,910~46,940원까지 1만 5천 원 넘게 차이납니다. 옥션·G마켓에서 사면 11번가·롯데홈쇼핑보다 1만 2천 원 이상 싸게 사는 셈입니다. 묶음 구성은 없습니다.",
      note: "이번 비교에서 배송비 포함 1개 값이 가장 낮습니다. 재질이 EPP로 적혀 있고 규격(98×37×27cm)도 확인됩니다. 다만 무게·내하중·원산지가 상품 페이지에 없어 스펙 점수는 4점입니다. 옥션 가격은 정가 39,900원에서 20% 할인된 값이고, 쿠폰·카드 조건에 따라 결제 금액이 달라질 수 있습니다.",
      tags: [
        "epp",
        "long"
      ],
      buyUrl: "https://lpweb.kr/click.php?m=auction&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fitempage3.auction.co.kr%2FDetailView.aspx%3Fitemno%3DD326235644",
      imageUrl: "https://img.danuri.io/catalog-image/500/715/014/2be9ac0bf9614ae68b38ffc98620e7f8.jpg",
      imageAlt: "런웨이브 스파인 코렉터",
      imageCredit: "제조사 제공 · 다나와",
      imageScale: 2.1,
      spine: {
        material: "EPP(발포 폴리프로필렌)",
        materialTier: 3,
        loadKg: null,
        weightKg: null,
        sizeText: "98 × 37 × 27cm",
        foldable: null,
        origin: null,
        extras: [],
        source: "다나와 상품 스펙(2026-12-17): 재질 EPP · 크기 98x37x27cm. 무게·내하중·원산지·분리형 여부는 표기 없음"
      }
    },
      {
      id: "mdbuddy-md1489",
      category: "spine-corrector",
      name: "엠디버디 스파인코렉터 MD-1489",
      maker: "엠디버디",
      claims: [
        "EPP 재질",
        "96×38×26cm",
        "무게 1.6kg",
        "11번가 무료배송"
      ],
      ingredients: {
        waterFree: false
      },
      active: {
        contentValue: 0,
        contentUnit: "kg",
        activeTotal: 1,
        source: "2026-12-20 확인 · 에누리 카탈로그 102324241(갱신 2026.12.20) — 11번가 31,500원 무료배송 · 오늘의집 29,900원 + 배송비 5,000원 = 34,900원 · 옥션·G마켓 47,070원 · 다나와 스펙: 재질 EPP, 크기 96x38x26cm, 무게 1.6kg"
      },
      offers: [
        {
          label: "1개 (배송비 포함 · 11번가)",
          price: 31500,
          size: 1,
          primary: true
        }
      ],
      shops: [
        {
          shop: "11번가",
          price: 31500,
          shipping: "무료배송",
          note: "31,500원 무료배송 · 2026-12-20 최저",
          url: "https://price.enuri.com/catalog/102324241"
        },
        {
          shop: "오늘의집",
          price: 34900,
          shipping: "배송비 5,000원 포함",
          note: "상품가 29,900원 + 배송비 5,000원",
          url: "https://price.enuri.com/catalog/102324241"
        },
        {
          shop: "G마켓",
          price: 47070,
          shipping: "무료배송",
          note: "정가 52,300원에서 10% 할인",
          url: "https://bitl.bz/ELqeFx"
        },
        {
          shop: "옥션",
          price: 47070,
          shipping: "무료배송",
          note: "G마켓과 같은 값",
          url: "https://lpweb.kr/click.php?m=auction&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fitempage3.auction.co.kr%2FDetailView.aspx%3Fitemno%3DF708665191"
        }
      ],
      bundleNote: "무료배송인 11번가가 31,500원으로 가장 낮고, 오늘의집은 상품가 29,900원 + 배송비 5,000원 = 34,900원입니다. 옥션·G마켓은 47,070원으로 1만 2천 원 비쌉니다.",
      note: "재질(EPP)·규격·무게를 모두 적은 제품 중 가장 쌉니다. 스펙 점수 5점으로 이번 비교에서 가장 높아, 표기만 놓고 보면 가장 정보가 많은 제품입니다. 2026-12-20 에누리 기준으로는 11번가 31,500원이 가장 낮고 오늘의집 34,900원입니다. 무게 1.6kg은 EPP 보드 가운데 무거운 편이라 고정해서 쓰기 좋고, 내하중·원산지는 표기가 없습니다.",
      tags: [
        "epp",
        "long"
      ],
      buyUrl: "https://price.enuri.com/catalog/102324241",
      imageUrl: "https://photo3.enuri.info/data/images/service/dnw/master/102324000/102324241.jpg",
      imageAlt: "엠디버디 스파인코렉터 MD-1489",
      imageCredit: "제조사 제공 · 에누리 가격비교",
      imageScale: 2.22,
      spine: {
        material: "EPP(발포 폴리프로필렌)",
        materialTier: 3,
        loadKg: null,
        weightKg: 1.6,
        sizeText: "96 × 38 × 26cm",
        foldable: null,
        origin: null,
        extras: [],
        source: "다나와 상품 스펙(2026-12-17): 재질 EPP · 크기 96x38x26cm · 무게 1.6kg. 내하중·원산지·분리형 여부는 표기 없음"
      }
    },
      {
      id: "spoholic-arc-barrel",
      category: "spine-corrector",
      name: "스포홀릭 아크바렐 스파인코렉터",
      maker: "스포홀릭",
      claims: [
        "아크 바렐(아치 롤)",
        "94×37×26cm",
        "최대하중 150kg",
        "재질 미표기"
      ],
      ingredients: {
        waterFree: false
      },
      active: {
        contentValue: 150,
        contentUnit: "kg",
        activeTotal: 1,
        source: "2026-12-20 확인 · 에누리 카탈로그 147014375(갱신 2026.12.20) — 옥션 35,910원 무료배송(정가 37,410원 3% 할인) · G마켓 35,920원 · 11번가 43,620원 · 롯데ON 50,700원 · 다나와 스펙: 크기 37x26x94cm, 최대하중 150kg, 재질·무게 표기 없음"
      },
      offers: [
        {
          label: "1개 (배송비 포함 · 옥션)",
          price: 35910,
          size: 1,
          primary: true
        }
      ],
      shops: [
        {
          shop: "옥션",
          price: 35910,
          shipping: "무료배송",
          note: "정가 37,410원에서 3% 할인",
          url: "https://lpweb.kr/click.php?m=auction&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fitempage3.auction.co.kr%2FDetailView.aspx%3Fitemno%3DF519962464"
        },
        {
          shop: "G마켓",
          price: 35920,
          shipping: "무료배송",
          note: "옥션과 10원 차이",
          url: "https://bitl.bz/e5Pbgs"
        },
        {
          shop: "11번가",
          price: 43620,
          shipping: "무료배송",
          note: "7,700원 비쌈",
          url: "https://bitl.bz/yJejRR"
        },
        {
          shop: "롯데ON",
          price: 50700,
          shipping: "무료배송",
          note: "가장 비싼 판매처",
          url: "https://prod.danawa.com/info/?pcode=122635541"
        }
      ],
      bundleNote: "옥션과 G마켓이 35,910원·35,920원으로 사실상 같고, 11번가(43,620원)·롯데ON(50,700원)은 8천~1만 5천 원 비쌉니다. 아크 바렐은 길이가 94cm라 90cm 이상 보드와 같은 자세로 눕기 어렵습니다.",
      note: "이번 비교에서 내하중(150kg)을 적은 유일한 제품입니다. 다만 아크 바렐형이라 길이가 94cm로 반원통 곡률이 강해, 등 전체를 걸치는 일반 보드와는 쓰는 자세가 다릅니다. 재질·무게 표기가 없어 스펙 점수는 3점입니다. 하중 150kg은 성인 1명 기준으로는 여유가 큰 값이라, 하중이 높다고 더 좋은 제품은 아닙니다.",
      tags: [
        "arc",
        "long"
      ],
      buyUrl: "https://lpweb.kr/click.php?m=auction&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fitempage3.auction.co.kr%2FDetailView.aspx%3Fitemno%3DF519962464",
      imageUrl: "https://img.danuri.io/catalog-image/541/635/122/a6b6ba2f827c4005a8782dcfc851a9dc.jpg",
      imageAlt: "스포홀릭 아크바렐 스파인코렉터",
      imageCredit: "제조사 제공 · 다나와",
      spine: {
        material: null,
        materialTier: 0,
        loadKg: 150,
        weightKg: null,
        sizeText: "94 × 37 × 26cm",
        foldable: null,
        origin: null,
        extras: [
          "아크 바렐 구조"
        ],
        source: "다나와 상품 스펙(2026-12-17): 크기 37x26x94cm · 최대하중 150kg. 재질·무게·원산지 표기 없음"
      }
    },
      {
      id: "sportler-spt-rc2",
      category: "spine-corrector",
      name: "스포틀러 스파인 코렉터 SPT-RC2",
      maker: "스포틀러",
      claims: [
        "97×37.5×26.5cm",
        "무게 1.4kg",
        "재질 미표기",
        "11번가 배송비 5,000원"
      ],
      ingredients: {
        waterFree: false
      },
      active: {
        contentValue: 0,
        contentUnit: "kg",
        activeTotal: 1,
        source: "2026-12-20 확인 · 에누리 카탈로그 143534856(갱신 2026.12.20) — 11번가 33,820원 + 배송비 5,000원 = 38,820원 · SSG.COM·신세계몰·이마트몰 35,800원 + 배송비 5,000원 = 40,800원 · 다나와 스펙: 크기 97x37.5x26.5cm, 무게 1.4kg, 재질 표기 없음"
      },
      offers: [
        {
          label: "1개 (배송비 포함 · 11번가)",
          price: 38820,
          size: 1,
          primary: true
        }
      ],
      shops: [
        {
          shop: "11번가",
          price: 38820,
          shipping: "배송비 5,000원 포함",
          note: "상품가 33,820원(5% 할인) + 배송비 5,000원",
          url: "https://bitl.bz/Jse7b5"
        },
        {
          shop: "신세계몰",
          price: 40800,
          shipping: "배송비 5,000원 포함",
          note: "상품가 35,800원 + 배송비 5,000원",
          url: "https://price.enuri.com/catalog/143534856"
        },
        {
          shop: "SSG.COM",
          price: 40800,
          shipping: "배송비 5,000원 포함",
          note: "상품가 35,800원 + 배송비 5,000원",
          url: "https://price.enuri.com/catalog/143534856"
        },
        {
          shop: "이마트몰",
          price: 40800,
          shipping: "배송비 5,000원 포함",
          note: "상품가 35,800원 + 배송비 5,000원",
          url: "https://price.enuri.com/catalog/143534856"
        }
      ],
      bundleNote: "네 판매처 모두 배송비가 5,000원이라 상품가 차이가 그대로 결제 금액 차이가 됩니다. 11번가(38,820원)가 SSG·신세계몰·이마트몰(40,800원)보다 1,980원 쌉니다.",
      note: "규격과 무게(1.4kg)가 적혀 있어 EPP 보드 가운데 가벼운 편에 속합니다. 다만 재질 표기가 없어 EPP인지 확인되지 않고, 내하중·원산지도 없습니다. 배송비 5,000원이 붙어 3만 원대 후반이 되므로, 배송비가 무료인 3만 원대 초반 제품과는 실제 결제액이 비슷해집니다.",
      tags: [
        "long"
      ],
      buyUrl: "https://bitl.bz/Jse7b5",
      imageUrl: "https://img.danuri.io/catalog-image/379/132/016/862032ed385f46a2be63284d6071a5c0.jpg",
      imageAlt: "스포틀러 스파인 코렉터 SPT-RC2",
      imageCredit: "제조사 제공 · 에누리 가격비교",
      imageScale: 1.21,
      spine: {
        material: null,
        materialTier: 0,
        loadKg: null,
        weightKg: 1.4,
        sizeText: "97 × 37.5 × 26.5cm",
        foldable: null,
        origin: null,
        extras: [],
        source: "다나와 상품 스펙(2026-12-17): 크기 97x37.5x26.5cm · 무게 1.4kg. 재질·내하중·원산지 표기 없음"
      }
    },
      {
      id: "bodymap-spine",
      category: "spine-corrector",
      name: "바디맵 스파인코렉터 일체형 단품",
      maker: "바디맵",
      claims: [
        "일체형 단품",
        "규격·재질 미표기",
        "옥션 무료배송"
      ],
      ingredients: {
        waterFree: false
      },
      active: {
        contentValue: 0,
        contentUnit: "kg",
        activeTotal: 1,
        priceNote: "규격·재질 미표기 — 스펙 점수 없음",
        source: "2026-12-20 확인 · 에누리 카탈로그 110407351(갱신 2026.12.20) — 옥션 40,770원 무료배송(일체형 단품) · 롯데ON 41,190원 · SK스토아 42,050원 · 11번가 45,950원 · 쿠팡 51,100원 · G마켓 52,280원 · 다나와 스펙: 재질·크기·무게 표기 없음"
      },
      offers: [
        {
          label: "1개 (배송비 포함 · 옥션)",
          price: 40770,
          size: 1,
          primary: true
        }
      ],
      shops: [
        {
          shop: "옥션",
          price: 40770,
          shipping: "무료배송",
          note: "일체형 단품 기준",
          url: "https://lpweb.kr/click.php?m=auction&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fitempage3.auction.co.kr%2FDetailView.aspx%3Fitemno%3DE634218246"
        },
        {
          shop: "롯데ON",
          price: 41190,
          shipping: "무료배송",
          note: "옥션과 420원 차이",
          url: "https://prod.danawa.com/info/?pcode=19562939"
        },
        {
          shop: "11번가",
          price: 45950,
          shipping: "무료배송",
          note: "5,180원 비쌈",
          url: "https://bitl.bz/iq4lIa"
        },
        {
          shop: "쿠팡",
          price: 51100,
          shipping: "무료배송",
          note: "스파인웨이브 97×37.5×27cm 기준",
          url: "https://prod.danawa.com/info/?pcode=19562939"
        }
      ],
      bundleNote: "같은 이름으로 ‘일체형 단품’과 ‘스파인웨이브’가 섞여 팔립니다. 다나와 최저가 40,770원은 일체형 단품 기준이고, 스파인웨이브(97×37.5×27cm)는 쿠팡 51,100원입니다. 사기 전에 어느 구성인지 확인하세요.",
      note: "리뷰 수가 많은 대표 제품이지만, 다나와와 판매처 어디에도 재질·규격·무게가 적혀 있지 않아 스펙 점수를 매길 수 없습니다. 그래서 스펙 점수로 줄을 세우는 고스펙·진짜가성비 순위에서는 번호를 받지 못하고(스펙 순위 아래 ‘제외’ 목록), 1개 값만 보는 최저가 순위에서는 4위입니다. 사려면 판매자에게 재질(EPP 여부)과 규격을 먼저 문의하세요.",
      tags: [],
      caution: "재질·규격·무게가 어디에도 적혀 있지 않아 스펙 점수가 0점입니다. 같은 이름으로 ‘일체형 단품’과 ‘스파인웨이브’가 섞여 팔리니, 산다면 구성과 크기를 판매자에게 확인하세요.",
      cautionLabel: "정보 부족",
      buyUrl: "https://lpweb.kr/click.php?m=auction&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fitempage3.auction.co.kr%2FDetailView.aspx%3Fitemno%3DE634218246",
      imageUrl: "https://image.auction.co.kr/itemimage/53/79/31/53793141f6.jpg",
      imageAlt: "바디맵 스파인코렉터 일체형 단품",
      imageCredit: "제조사 제공 · 옥션",
      imageScale: 2.12,
      spine: {
        material: null,
        materialTier: 0,
        loadKg: null,
        weightKg: null,
        sizeText: null,
        foldable: null,
        origin: null,
        extras: [],
        source: "다나와 상품 스펙(2026-12-17): 재질·크기·무게·최대하중·원산지 모두 표기 없음"
      }
    },
      {
      id: "wsleports-arif-arc",
      category: "spine-corrector",
      name: "우성레포츠 아리프 스파인 코렉터 아크 바렐",
      maker: "우성레포츠(아리프)",
      claims: [
        "아크 바렐",
        "79.5×36×30cm",
        "재질·무게·하중 미표기"
      ],
      ingredients: {
        waterFree: false
      },
      active: {
        contentValue: 0,
        contentUnit: "kg",
        activeTotal: 1,
        source: "2026-12-29 확인 · 다나와 pcode 20327309(갱신 2026.08.24) — 이마트몰·SSG.COM·신세계몰 49,900원 무료배송 · 다나와 스펙: 크기 36x79.5x30cm, 재질·무게·최대하중 표기 없음"
      },
      offers: [
        {
          label: "1개 (배송비 포함 · 이마트몰·SSG)",
          price: 49900,
          size: 1,
          primary: true
        }
      ],
      shops: [
        {
          shop: "이마트몰",
          price: 49900,
          shipping: "무료배송",
          note: "49,900원 무료배송 · 2026-12-29 확인(다나와 갱신 2026-08-24)",
          url: "https://prod.danawa.com/info/?pcode=20327309"
        },
        {
          shop: "SSG.COM",
          price: 49900,
          shipping: "무료배송",
          note: "이마트몰과 같은 값",
          url: "https://prod.danawa.com/info/?pcode=20327309"
        },
        {
          shop: "신세계몰",
          price: 49900,
          shipping: "무료배송",
          note: "같은 값",
          url: "https://prod.danawa.com/info/?pcode=20327309"
        }
      ],
      bundleNote: "판매처가 SSG·신세계몰·이마트몰 세 곳뿐이고 모두 무료배송입니다. 2026-12-29 다나와 기준 세 판매처 모두 49,900원 무료배송입니다(다나와 갱신 2026-08-24). 길이 79.5cm라 90cm 이상 보드보다 짧습니다.",
      note: "아크 바렐형 가운데 등받이 지지대가 넓은 편(36×79.5×30cm)입니다. 규격만 적혀 있고 재질·무게·최대하중이 없어 스펙 점수는 2점으로 낮습니다. 판매처가 세 곳뿐이라 품절이 나면 값이 바로 오를 수 있습니다.",
      tags: [
        "arc"
      ],
      buyUrl: "https://prod.danawa.com/info/?pcode=20327309",
      imageUrl: "https://img.danuri.io/catalog-image/309/327/020/888a9c8914ff45e9b5bc0b3eea066b9a.jpg",
      imageAlt: "우성레포츠 아리프 스파인 코렉터 아크 바렐",
      imageCredit: "제조사 제공 · 다나와",
      imageScale: 1.77,
      spine: {
        material: null,
        materialTier: 0,
        loadKg: null,
        weightKg: null,
        sizeText: "79.5 × 36 × 30cm",
        foldable: null,
        origin: null,
        extras: [
          "아크 바렐 구조"
        ],
        source: "다나와 상품 스펙(2026-12-17): 크기 36x79.5x30cm. 재질·무게·최대하중·원산지 표기 없음"
      }
    },
  {
    id: "motioncare-two-way-wood",
    category: "spine-corrector",
    name: "모션케어필라테스 투웨이 우드 스파인코렉터",
    maker: "모션케어필라테스",
    claims: ["원목(우드) 프레임", "73×50×28cm", "투웨이 높이 조절", "무게·하중 미표기"],
    ingredients: { waterFree: false },
    active: {
      contentValue: 0,
      contentUnit: "kg",
      activeTotal: 1,
      source:
        "2026-12-17 확인 · 다나와 상품 가격비교(pcode 94936376, 가격갱신일 2026.08.29) — 쿠팡 159,600원 무료배송 · 오늘의집 173,800원 + 배송비 10,000원 = 183,800원 · 다나와 스펙: 크기 50x73x28cm, 재질·무게·최대하중 표기 없음(제품명에 우드)",
    },
    offers: [
      { label: "1개 (배송비 포함 · 쿠팡)", price: 159600, size: 1, primary: true },
    ],
    shops: [
      {
        shop: "쿠팡",
        price: 159600,
        shipping: "무료배송",
        note: "오늘의집보다 24,200원 쌈",
        url: "https://prod.danawa.com/info/?pcode=94936376",
      },
      {
        shop: "오늘의집",
        price: 183800,
        shipping: "배송비 10,000원 포함",
        note: "상품가 173,800원 + 배송비 10,000원",
        url: "https://prod.danawa.com/info/?pcode=94936376",
      },
    ],
    bundleNote:
      "판매처가 두 곳뿐이고 배송비가 갈립니다. 쿠팡이 무료배송 159,600원, 오늘의집은 배송비 10,000원이 붙어 183,800원입니다. 원목이라 EPP 보드보다 12만 원 이상 비쌉니다.",
    note:
      "제품명에 ‘우드’가 붙은 원목 프레임입니다. 다나와 스펙에는 재질·무게가 따로 적혀 있지 않아, 제품명 표기만으로 재질 점수를 2점 줬습니다. 투웨이(높이 조절) 구조라 각도를 바꿔 쓸 수 있고, 규격은 73×50×28cm로 일반 보드보다 짧고 높습니다. 처음 사는 사람에게는 권하지 않는 가격대입니다.",
    tags: ["wood"],
    buyUrl: "https://prod.danawa.com/info/?pcode=94936376",
    imageUrl: "https://img.danuri.io/catalog-image/376/936/094/603d8de9afd84fb48b1942f45b625d00.jpg",
    imageAlt: "모션케어필라테스 투웨이 우드 스파인코렉터",
    imageCredit: "제조사 제공 · 다나와",
    spine: {
      material: "원목(우드)",
      materialTier: 2,
      loadKg: null,
      weightKg: null,
      sizeText: "73 × 50 × 28cm",
      foldable: null,
      origin: null,
      extras: ["투웨이(높이 조절) 구조"],
      source: "다나와 상품 스펙(2026-12-17): 크기 50x73x28cm. 재질은 제품명의 ‘우드’ 표기만 확인, 무게·최대하중·원산지 표기 없음",
    },
  },
      {
      id: "wadu-baro-spine-premium",
      category: "spine-corrector",
      name: "휘니스포츠 와두 바로스파인 프리미엄 스파인코렉터",
      maker: "휘니스포츠(와두)",
      claims: [
        "96×38×26cm",
        "무게 4kg",
        "재질 미표기",
        "GS SHOP 무료배송"
      ],
      ingredients: {
        waterFree: false
      },
      active: {
        contentValue: 0,
        contentUnit: "kg",
        activeTotal: 1,
        source: "2026-12-20 확인 · 에누리 카탈로그 141530029(갱신 2026.12.20) — GS SHOP 175,120원(롯데카드 162,870원) · 옥션·G마켓·11번가 189,000원 — GS SHOP 175,120원 무료배송 · G마켓·옥션·11번가 189,000원 무료배송 · 다나와 스펙: 크기 38x96x26cm, 무게 4kg, 재질·최대하중 표기 없음"
      },
      offers: [
        {
          label: "1개 (배송비 포함 · GS SHOP)",
          price: 175120,
          size: 1,
          primary: true
        }
      ],
      shops: [
        {
          shop: "GS SHOP",
          price: 175120,
          shipping: "무료배송",
          note: "최대 16개월 무이자",
          url: "https://prod.danawa.com/info/?pcode=103599725"
        },
        {
          shop: "G마켓",
          price: 189000,
          shipping: "무료배송",
          note: "최대 24개월 무이자",
          url: "https://bitl.bz/KzpiJC"
        },
        {
          shop: "옥션",
          price: 189000,
          shipping: "무료배송",
          note: "최대 24개월 무이자",
          url: "https://lpweb.kr/click.php?m=auction&a=A100712109&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fitempage3.auction.co.kr%2FDetailView.aspx%3Fitemno%3DF368988963"
        },
        {
          shop: "11번가",
          price: 189000,
          shipping: "무료배송",
          note: "최대 16개월 무이자",
          url: "https://bitl.bz/MxSeZl"
        }
      ],
      bundleNote: "GS SHOP이 175,120원으로 G마켓·옥션·11번가(189,000원)보다 13,880원 쌉니다. 모두 무료배송이고 묶음 구성은 없습니다. 후불·무이자 조건은 판매처마다 다릅니다.",
      note: "무게가 4kg으로 EPP 보드(1~1.6kg)의 세 배 가까이 됩니다. 원목에 가까운 무게지만 재질은 표기되지 않아 스펙 점수는 2점입니다. 브랜드 광고에 ‘국내생산’이 적혀 있지만 판매 페이지에서 제조국을 확인하지 못해 원산지 점수는 주지 않았습니다. EPP로 적응한 뒤 더 단단한 자극을 원할 때 보는 가격대입니다.",
      tags: [
        "long"
      ],
      buyUrl: "https://prod.danawa.com/info/?pcode=103599725",
      imageUrl: "https://img.danuri.io/catalog-image/725/599/103/92570bd54ec94a2b9b352d93668c9f00.jpg",
      imageAlt: "휘니스포츠 와두 바로스파인 프리미엄 스파인코렉터",
      imageCredit: "제조사 제공 · 다나와",
      spine: {
        material: null,
        materialTier: 0,
        loadKg: null,
        weightKg: 4,
        sizeText: "96 × 38 × 26cm",
        foldable: null,
        origin: null,
        extras: [],
        source: "다나와 상품 스펙(2026-12-17): 크기 38x96x26cm · 무게 4kg. 재질·최대하중·제조국 표기 없음"
      }
    },
  {
    id: "iwanner-epp-spine",
    category: "spine-corrector",
    name: "아이워너 EPP 스파인 코렉터",
    maker: "아이워너",
    claims: ["EPP 재질", "규격 표기 불일치"],
    ingredients: { waterFree: false },
    active: {
      contentValue: 0,
      contentUnit: "kg",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 다나와 상품 가격비교(pcode 20322719, 갱신 2026.12.29) — 옥션 26,950원 + 3,000원 = 29,950원(최저) · 11번가 26,940원 + 4,500원 = 31,440원 · G마켓 27,600원 + 3,000원 = 30,600원 · 쿠팡 32,800원 + 3,500원 = 36,300원 · 다나와 스펙: 크기 55x30x36cm, 무게 1.4kg, 쿠팡 상품 표기는 795x360x300mm",
    },
    offers: [
      { label: "1개 (배송비 포함 · 옥션)", price: 29950, size: 1, primary: true },
    ],
    shops: [
      {
        shop: "옥션",
        price: 29950,
        shipping: "배송비 3,000원 포함",
        note: "상품가 26,950원 + 배송비 3,000원 · 2026-12-29 최저",
        url: linkprice("auction", "https://itempage3.auction.co.kr/DetailView.aspx?itemno=D495982369"),
      },
      {
        shop: "11번가",
        price: 31440,
        shipping: "배송비 4,500원 포함",
        note: "상품가 26,940원 + 배송비 4,500원",
        url: "https://bitl.bz/N2bJKB",
      },
      {
        shop: "쿠팡",
        price: 36300,
        shipping: "배송비 3,500원 포함",
        note: "상품가 32,800원 + 배송비 3,500원",
        url: "https://prod.danawa.com/info/?pcode=20322719",
      }
    ],
    bundleNote:
      "2026-12-29 다나와 기준으로는 이전에 잡혔던 12,200원(SK스토아·오티마트 판매분)이 목록에서 빠지고 옥션 26,950원 + 배송비 3,000원 = 29,950원이 최저입니다. 11번가 26,940원 + 배송비 4,500원 = 31,440원, G마켓 27,600원 + 배송비 3,000원 = 30,600원, 쿠팡 32,800원 + 배송비 3,500원 = 36,300원입니다. 12,200원 판매분은 규격이 다르게 적혀 있어, 실제로 받는 제품이 같은지 확인하기 전에는 순위에 올리지 않았습니다.",
    note:
      "2026-12-29 다나와 기준 최저는 옥션 26,950원 + 배송비 3,000원 = 29,950원입니다. 이전에 잡혔던 12,200원(SK스토아·오티마트 판매분)은 목록에서 사라졌습니다. 다나와 규격은 55×30×36cm, 쿠팡 상품 표기는 795×360×300mm로 서로 달라 같은 구성인지 확인이 필요합니다. 재질이 EPP로 적혀 있어 스펙 점수는 3점이지만, 규격 표기 불일치 때문에 확인이 끝날 때까지 순위에서 뺐습니다.",
    tags: ["epp"],
    caution:
      "다나와 규격(55×30×36cm)과 쿠팡 상품 표기(795×360×300mm)가 서로 다릅니다. 받아 보고 규격·구성이 다르면 반품 비용이 생길 수 있으니, 사기 전에 판매자에게 크기(가로×세로×높이)와 구성품을 확인하세요.",
    cautionLabel: "규격 표기 확인",
    tone: "caution",
    buyUrl: "https://prod.danawa.com/info/?pcode=20322719",
    imageUrl: "https://img.danuri.io/catalog-image/719/322/020/27e3a6d450144eaaa3e73e81381433c0.jpg",
    imageAlt: "아이워너 EPP 스파인 코렉터",
    imageCredit: "제조사 제공 · 다나와",
    spine: {
      material: "EPP(발포 폴리프로필렌)",
      materialTier: 3,
      loadKg: null,
      weightKg: 1.4,
      sizeText: null,
      foldable: null,
      origin: null,
      extras: [],
      source: "다나와 상품 스펙(2026-12-17): 재질 EPP · 무게 1.4kg. 규격은 다나와 55x30x36cm·쿠팡 795x360x300mm로 서로 달라 미표기 처리",
    },
  },
  {
    id: "allthehere-spine",
    category: "spine-corrector",
    name: "올더히어 스파인 코렉터",
    maker: "올더히어",
    claims: ["규격·재질·제조사 미표기", "쿠팡 무료배송"],
    ingredients: { waterFree: false },
    active: {
      contentValue: 0,
      contentUnit: "kg",
      activeTotal: 1,
      priceNote: "규격·재질 미표기 — 스펙 점수 없음",
      source:
        "2026-12-17 확인 · 다나와 상품 가격비교(pcode 15328664, 가격갱신일 2026.12.17) — 쿠팡 34,900원 무료배송 · G마켓 48,600원 · 옥션 53,000원 · 11번가 54,870원 · SK스토아 61,240원 · 다나와 스펙: 제조사 ‘확인중’, 재질·크기·무게 표기 없음",
    },
    offers: [
      { label: "1개 (배송비 포함 · 쿠팡)", price: 34900, size: 1, primary: true },
    ],
    shops: [
      {
        shop: "쿠팡",
        price: 34900,
        shipping: "무료배송",
        note: "다른 판매처보다 1만 원 이상 쌈",
        url: "https://prod.danawa.com/info/?pcode=15328664",
      },
      {
        shop: "G마켓",
        price: 48600,
        shipping: "무료배송",
        note: "13,700원 비쌈",
        url: "https://bitl.bz/va7j6R",
      },
      {
        shop: "옥션",
        price: 53000,
        shipping: "무료배송",
        note: "최대 24개월 무이자",
        url: linkprice("auction", "https://itempage3.auction.co.kr/DetailView.aspx?itemno=F548568377"),
      },
      {
        shop: "11번가",
        price: 54870,
        shipping: "무료배송",
        note: "가장 비쌈",
        url: "https://bitl.bz/o8YBc4",
      },
    ],
    bundleNote:
      "쿠팡만 34,900원이고 나머지는 48,600~54,870원이라 판매처 선택이 1만 원 이상 차이를 만듭니다. 다만 재질·규격·제조사가 어디에도 적혀 있지 않아, 34,900원이 같은 제품인지 확인하기 어렵습니다.",
    note:
      "가격은 3만 원대로 낮지만 다나와 기준 제조사가 ‘확인중’이고 재질·규격·무게 표기가 없습니다. 스펙 점수가 0점이라 스펙으로 줄을 세우는 고스펙·진짜가성비 순위에서는 번호를 받지 못하고(스펙 순위 아래 ‘제외’ 목록), 1개 값만 보는 최저가 순위에서는 2위입니다. 브랜드 이름으로 검색하면 ‘국산 스파인코렉터’로 소개되는 판매처가 있으니, 사기 전에 판매자에게 재질(EPP 여부)과 규격을 먼저 물어보세요.",
    tags: [],
    caution:
      "제조사·재질·규격이 표기되지 않은 제품입니다. 같은 이름으로 여러 판매처에 올라가 있어도 구성이 다를 수 있으니, 사기 전에 재질과 크기를 확인하세요.",
    cautionLabel: "정보 부족",
    buyUrl: "https://prod.danawa.com/info/?pcode=15328664",
    imageUrl: "https://img.danuri.io/catalog-image/664/328/015/4194f028ffaf46a2ba617bda9faec377.jpeg",
    imageAlt: "올더히어 스파인 코렉터",
    imageCredit: "제조사 제공 · 다나와",
    spine: {
      material: null,
      materialTier: 0,
      loadKg: null,
      weightKg: null,
      sizeText: null,
      foldable: null,
      origin: null,
      extras: [],
      source: "다나와 상품 스펙(2026-12-17): 제조사 ‘확인중’, 재질·크기·무게·최대하중·원산지 모두 표기 없음",
    },
  },

  /* ── 크라이오 쿨링 마사지기
     대표 가격은 배송비를 더한 실결제액. 냉각 방식·도달 온도·이온토·제조국·A/S는 확인한 값만 적고,
     스펙 점수(cryoScore)를 ‘고스펙’과 ‘진짜가성비’ 순위에 쓴다. 온열은 점수에 넣지 않는다.
     전동 냉각(펠티어·크라이오셀) 기기만 싣는다 — 얼려 쓰는 무전원 냉매형은 넣지 않는다.
     유선형(wireless: false)과 무선형(wireless: true)을 tags의 wired / wireless로 고른다.
     2026-12-21 다나와·에누리·오픈마켓·제조사 판매 페이지에서 확인한 값만 적었다. */
      {
      id: "elrosell-ircpm100",
      category: "cryo-cooler",
      name: "이로셀 HOT & COOL 냉온 갈바닉 마사지기 IRC-PM100",
      maker: "이로셀",
      claims: [
        "갈바닉·EMS",
        "온열 42℃ · 쿨링",
        "무선(충전식)",
        "냉각 방식·온도 미공개"
      ],
      ingredients: {
        waterFree: false
      },
      active: {
        contentValue: 0,
        contentUnit: "℃",
        activeTotal: 1,
        source: "2026-12-21 확인 · 에누리 가격비교 카탈로그 95543578(가격 갱신 2026.12.21) — G마켓 58,900원 무료배송(최저) · 같은 상품 58,900원 무료배송 판매처와 127,670원 판매처 별도 · 주요방식 갈바닉·미세전류·LED광선(16개)·온열·쿨링, 충전 3시간·사용 40분, 진동 8,000회/분 · 냉각 방식·도달 온도·제조국·A/S 기간은 표기 확인 안 됨"
      },
      offers: [
        {
          label: "1개 (배송비 포함 · G마켓)",
          price: 58900,
          size: 1,
          primary: true
        }
      ],
      bundleNote: "같은 상품이 58,900원(무료배송)부터 127,670원까지 팔립니다. 모델명 IRC-PM100인지 확인하고 58,900원 판매처에서 고르세요.",
      note: "이번 비교에서 배송비 포함 1개 값이 가장 낮습니다(58,900원). 갈바닉·EMS·LED 16개·온열 42℃·쿨링을 모두 담은 복합기이고, 리뷰 500건 안팎에 평점 4.8입니다. 다만 냉각 방식(펠티어 여부)과 도달 온도를 밝히지 않아 스펙 점수는 2점입니다.",
      tags: ["wireless", "ionto"],
      buyUrl: "https://price.enuri.com/catalog/95543578",
      imageUrl: "https://img.danuri.io/catalog-image/873/630/017/d21e88a70f5149579750e159010ba7df.jpeg",
      imageAlt: "이로셀 HOT & COOL 냉온 갈바닉 마사지기 IRC-PM100",
      imageCredit: "제조사 제공 · 다나와",
      cryo: {
        method: null,
        methodTier: 0,
        minTempC: null,
        tempTier: 0,
        tempLabel: null,
        ionto: true,
        iontoLabel: "갈바닉 · EMS 미세전류",
        heat: true,
        wireless: true,
        origin: null,
        service: null,
        extras: [
          "LED 16개",
          "고주파",
          "진동 8,000회/분",
          "충전 3시간 · 사용 40분"
        ],
        source: "에누리 가격비교(2026-12-21)·GQ Korea 홈 에스테틱 24선(2025-07) — 주요방식 갈바닉·미세전류·LED광선·온열·쿨링, 온열 42℃. 냉각 방식·도달 온도·제조국·A/S 기간 미표기"
      }
    },
  {
    id: "mayhope-ma0100",
    category: "cryo-cooler",
    name: "메이홉 5in1 쿨링 갈바닉 고주파 마사지기 MA-0100",
    maker: "메이홉 (리브로컴퍼니)",
    claims: ["쿨링 8℃", "갈바닉·EMS", "온열 스페셜 모드", "중국 ODM · 1년 무상 A/S"],
    ingredients: { waterFree: false },
    active: {
      contentValue: 0,
      contentUnit: "℃",
      activeTotal: 1,
      source:
        "2026-12-21 확인 · KREAM 52,700원(59,800원에서 11% 할인, 2만 원 이상 무료배송) · 무신사 55,800원 · 29CM·W컨셉 59,800원(30,000원 이상 무료배송) · G마켓 63,800원 무료배송(2026 크리스마스 특가, ~12.25) · 상품 고시(G마켓·W컨셉·29CM): 원산지 중국, 제조자·수입자 리브로컴퍼니 협력사·리브로컴퍼니, 크기 30×160mm·196g, KC R-R-may-MA-0100, 품질보증 1년 무상 A/S · 쿨링 8℃(제조사·사용기 표기), 갈바닉·EMS·클리닝·흡수·아이케어·온열(스페셜 모드) · 냉각 방식(펠티어 여부)·냉각면 도달 온도 표기 없음",
    },
    offers: [{ label: "1개 (배송비 포함 · KREAM)", price: 52700, size: 1, primary: true }],
    shops: [
      {
        shop: "KREAM",
        price: 52700,
        shipping: "무료배송",
        note: "정가 59,800원 11% 할인 · 2만 원 이상 무료배송",
        url: "https://kream.co.kr/products/807968",
      },
      {
        shop: "W컨셉",
        price: 59800,
        shipping: "무료배송",
        note: "정가 79,800원 25% 할인 · 10,000원 미만 배송비 3,000원",
        url: "https://www.wconcept.co.kr/Product/307631100",
      },
      {
        shop: "29CM",
        price: 59800,
        shipping: "무료배송",
        note: "정가 79,800원 25% 할인 · 30,000원 이상 무료배송",
        url: "https://www.29cm.co.kr/products/2850949",
      },
      {
        shop: "G마켓",
        price: 63800,
        shipping: "무료배송",
        note: "2026 크리스마스 특가(~12/25)",
        url: "https://bitl.bz/yaHoxd",
      },
    ],
    bundleNote:
      "KREAM이 52,700원(무료배송)으로 가장 싸고, 무신사 55,800원, W컨셉·29CM 59,800원, G마켓 63,800원 순입니다. 쿠팡 판매가도 날마다 59,700~79,800원 사이로 오르내리니 결제 전에 다시 확인하세요.",
    note:
      "충전식 무선형 5in1 입문용입니다. 8℃ 쿨링과 갈바닉·EMS·클리닝·흡수·아이케어, 스페셜 모드의 온열까지 들어 있습니다. 다만 냉각 방식(펠티어 여부)과 냉각면 도달 온도는 표기하지 않았고, 후기에서 ‘쿨링이 약하다’는 의견도 있습니다. 중국 ODM 제조이고 KC 인증번호와 1년 무상 A/S가 고시되어 있습니다.",
    tags: ["wireless", "ionto"],
    buyUrl: "https://kream.co.kr/products/807968",
    imageUrl: "https://kream-phinf.pstatic.net/MjAyNjAyMjVfMjg3/MDAxNzcyMDAxNjcyNDQ0.gVXYOazCTWq3dWY6XMDLo4nz7BjkwMBK8gEilo4YObcg.MO7TNXASczpJ3smWKKldpRyHGp3KqrUXLhjYoxV8cdUg.PNG/p_e52f1c91a1be49908a26b851ad6ab4dd.png",
    imageAlt: "메이홉 5in1 쿨링 갈바닉 고주파 마사지기 MA-0100",
    imageCredit: "제조사 제공 · KREAM",
    imageScale: 1.55,
    cryo: {
      method: null,
      methodTier: 0,
      minTempC: 8,
      tempTier: 1,
      tempLabel: "8℃ 쿨링 모드",
      ionto: true,
      iontoLabel: "갈바닉 · EMS",
      heat: true,
      wireless: true,
      origin: "중국",
      service: "구입일로부터 1년 무상 A/S",
      extras: ["클리닝(화장솜) 모드", "아이케어(스페셜) 모드", "LED", "30×160mm · 196g"],
      source:
        "29CM·W컨셉·G마켓 상품 고시(2026-12-21)·KREAM: 원산지 중국, KC R-R-may-MA-0100, 품질보증 1년 무상 A/S · 제조사·사용기 표기 쿨링 8℃. 냉각 방식·냉각면 도달 온도 미표기",
    },
  },
      {
      id: "icha-istick-1000",
      category: "cryo-cooler",
      name: "아이차 페이스 쿨링 마사지기 ISTICK-1000",
      maker: "클라우드팩토리",
      claims: [
        "펠티어 반도체",
        "5초 만에 0℃",
        "국내 생산",
        "1년 무상보증"
      ],
      ingredients: {
        waterFree: false
      },
      active: {
        contentValue: -10,
        contentUnit: "℃",
        activeTotal: 1,
        source: "2026-12-21 확인 · 다나와 가격비교(pcode 10590327) 최저 89,500원 무료배송(쿠팡) · 옥션 101,720원+3,000원 · G마켓 113,580원 무료배송 · 에누리 가격비교(가격 갱신 2026.12.21): G마켓 101,720원 + 배송비 3,000원 = 104,720원, 113,580원 무료배송 · 스펙: 충전 6시간·사용 60분·무게 136g·46×143×45mm, KC R-REM-C9F-istick-1000 · 펠티어 소자로 5초 만에 0℃(제조사), 국내 생산·1년 무상보증(제조사 안내·사용기)"
      },
      offers: [
        {
          label: "1개 (배송비 포함 · 다나와 최저가)",
          price: 89500,
          size: 1,
          primary: true
        }
      ],
      shops: [
        {
          shop: "다나와 최저가",
          price: 89500,
          shipping: "무료배송",
          note: "가격갱신 2026-11-27 · 오픈마켓 최저",
          url: "https://prod.danawa.com/info/?pcode=10590327"
        },
        {
          shop: "G마켓",
          price: 104720,
          shipping: "배송비 3,000원 포함",
          note: "상품가 101,720원 + 배송비 3,000원",
          url: "https://price.enuri.com/catalog/118058291"
        }
      ],
      bundleNote: "판매처를 바꾸면 1만 5천 원 넘게 차이납니다 — 다나와 기준 최저 89,500원(무료배송)과 G마켓 101,720원+3,000원(104,720원)은 15,220원 차이입니다. 다나와 최저가는 2026-11-27 갱신 값이라 결제 전에 다시 확인하세요.",
      note: "펠티어 소자로 5초 만에 0℃까지 내려가는 휴대용 쿨링 스틱입니다. 136g으로 가볍고 충전 6시간에 60분 사용, 국내 생산에 1년 무상보증 안내가 있습니다. 갈바닉·EMS 같은 이온토 기능이 없고 진동만 있어, 쿨링만 원하는 분에게 맞습니다. 등록이 2020년이라 온도 조절은 없습니다.",
      tags: ["wireless"],
      buyUrl: "https://prod.danawa.com/info/?pcode=10590327",
      imageUrl: "https://img.danuri.io/catalog-image/327/590/010/593d0d13323346d28aa66c2ad8494718.jpg",
      imageAlt: "아이차 페이스 쿨링 마사지기 ISTICK-1000",
      imageCredit: "제조사 제공 · 다나와",
      imageScale: 1.03,
      cryo: {
        method: "펠티어 반도체",
        methodTier: 3,
        minTempC: 0,
        tempTier: 3,
        tempLabel: "5초 만에 0℃",
        ionto: false,
        iontoLabel: null,
        heat: false,
        wireless: true,
        origin: "대한민국",
        service: "1년 무상보증 A/S (제조사 안내)",
        extras: [
          "미세 음파진동",
          "안전 타이머 15분",
          "배터리 2,500mAh",
          "136g"
        ],
        source: "클라우드팩토리 공식 안내(2026-12-21)·다나와 스펙 — 펠티어 소자로 5초 만에 0℃, 국내 생산·1년 무상보증, 충전 6시간·사용 60분·136g·KC R-REM-C9F-istick-1000"
      }
    },
      {
      id: "vanav-hotcool-skinfit",
      category: "cryo-cooler",
      name: "바나브 핫앤쿨 스킨핏 HCS-1000",
      maker: "닥터스텍",
      claims: [
        "쿨링 5℃·13℃",
        "온열·진동",
        "티타늄 헤드",
        "냉각 방식·A/S 미표기"
      ],
      ingredients: {
        waterFree: false
      },
      active: {
        contentValue: 0,
        contentUnit: "℃",
        activeTotal: 1,
        source: "2026-12-21 확인 · 에누리 가격비교 카탈로그 118073940(가격 갱신 2026.12.21) — 99,000원 무료배송(롯데카드 92,070원), 198,000원 무료배송 판매처 별도 · 주요방식 온열·마사지·진동 · 2019~2020 기사: 13℃ 쿨링 모드·5℃ 타이트닝 모드, 티타늄 헤드 · 냉각 방식·제조국·A/S 표기 확인 안 됨"
      },
      offers: [
        {
          label: "1개 (배송비 포함 · 최저가 판매처)",
          price: 99000,
          size: 1,
          primary: true
        }
      ],
      bundleNote: "같은 상품이 99,000원(무료배송)과 198,000원(무료배송)으로 두 배 차이 납니다. 구매 전에 판매처와 구성을 확인하세요.",
      note: "2017년에 등록된 핫앤쿨 기기이지만 지금도 99,000원에 팔립니다. 쿨링 13℃·타이트닝 5℃와 온열을 오가는 모델이고 티타늄 헤드를 씁니다. 냉각 방식(펠티어 여부)과 제조국·A/S 정보는 판매 페이지에서 확인되지 않았습니다.",
      tags: ["wireless"],
      buyUrl: "https://price.enuri.com/catalog/118073940",
      imageUrl: "https://img.danuri.io/catalog-image/229/837/004/2f62ed93b4a945ebb3045895ddc303ce.jpg",
      imageAlt: "바나브 핫앤쿨 스킨핏 HCS-1000",
      imageCredit: "제조사 제공 · 다나와",
      imageScale: 1.04,
      cryo: {
        method: null,
        methodTier: 0,
        minTempC: 5,
        tempTier: 2,
        tempLabel: "타이트닝 5℃ · 쿨링 13℃",
        ionto: false,
        iontoLabel: null,
        heat: true,
        wireless: true,
        origin: null,
        service: null,
        extras: [
          "티타늄 헤드",
          "진동"
        ],
        source: "에누리 가격비교(2026-12-21)·디지틀조선일보(2020-08) — 13℃ 쿨링 모드·5℃ 타이트닝 모드, 티타늄 헤드. 냉각 방식·제조국·A/S 미표기"
      }
    },
  {
    id: "clo-beaulorang-cx8070",
    category: "cryo-cooler",
    name: "클로 뷰로랑 냉온 갈바닉 고주파 마사지기 CX-8070",
    maker: "클로(CLO)",
    claims: ["RF 고주파·EMS", "냉온(COOL) 모드", "갈바닉", "공식몰 품절 · 쿠팡 128,000원"],
    ingredients: { waterFree: false },
    active: {
      contentValue: 0,
      contentUnit: "℃",
      activeTotal: 1,
      source:
        "2026-12-21 확인 · 클로 공식몰(clostore.co.kr) 판매가 128,000원 무료배송(품절 표시) · 쿠팡 ‘뷰로랑 고주파마사지기 CX-8070’ 128,000원(2026-12 최저가 추적, 115개 평점 5.0) · GQ Korea 2025: 저온 테라피로 피부 온도 3.05℃ 감소, LED, EMS·고주파 3분 내외·쿨링 2분 내외 · RF 1,000,000Hz · 제조국·A/S·냉각 방식 표기 확인 안 됨",
    },
    offers: [{ label: "1개 (배송비 포함 · 쿠팡)", price: 128000, size: 1, primary: true }],
    bundleNote:
      "공식몰은 품절이고 쿠팡에서 128,000원에 팔립니다. 정가 336,000원에서 내려온 값이라 판매처별 가격을 한 번 더 확인하세요.",
    note:
      "고주파(RF)·EMS·갈바닉·LED·냉온을 한 기기에 담은 복합기입니다. 쿨링은 ‘피부 온도 3.05℃ 감소’로 소개되지만 냉각면의 도달 온도와 냉각 방식은 밝히지 않았습니다. 공식몰은 품절이고 쿠팡에서 128,000원에 팔립니다(2026-12 추적). 무선 충전은 안 되고 USB-C로 충전합니다.",
    tags: ["wireless", "ionto"],
    buyUrl: "https://clostore.co.kr/product/%ED%81%B4%EB%A1%9C-%EB%B7%B0%EB%A1%9C%EB%9E%91-%EB%83%89%EC%98%A8-%EA%B0%88%EB%B0%94%EB%8B%89-%EA%B3%A0%EC%A3%BC%ED%8C%8C%EB%A7%88%EC%82%AC%EC%A7%80%EA%B8%B0-%EC%96%BC%EA%B5%B4-%ED%94%BC%EB%B6%80-%EA%B4%80%EB%A6%AC%EA%B8%B0/23/",
    imageUrl: "https://clostore.co.kr/web/product/big/202411/3db22e5376d50776e5d710c1477c5cf9.jpg",
    imageAlt: "클로 뷰로랑 냉온 갈바닉 고주파 마사지기 CX-8070",
    imageCredit: "제조사 제공 · 클로 공식몰",
    imageScale: 1.24,
    buyLabel: "클로 공식몰에서 보기",
    cryo: {
      method: null,
      methodTier: 0,
      minTempC: null,
      tempTier: 1,
      tempLabel: "피부 온도 3.05℃ 감소(제조사 표기)",
      ionto: true,
      iontoLabel: "갈바닉 · EMS · RF 고주파",
      heat: true,
      wireless: true,
      origin: null,
      service: null,
      extras: ["RF 고주파 1,000,000Hz", "LED", "초음파"],
      source:
        "클로 공식몰(2026-12-21)·GQ Korea 홈 에스테틱 24선(2025-07)·사용기 — RF 고주파·EMS·갈바닉·LED·COOL 모드, 피부 온도 3.05℃ 감소. 냉각면 도달 온도·냉각 방식·제조국·A/S 미표기",
    },
  },
  {
    id: "cellmini-5in1",
    category: "cryo-cooler",
    name: "셀미니 5 in 1 홈케어기기 (냉·온·이온토·LED)",
    maker: "메디포유",
    claims: ["최저 -3℃ · 최고 43℃", "이온토포레시스", "Red·Blue LED", "230,000원대 · 리뷰 없음"],
    ingredients: { waterFree: false },
    active: {
      contentValue: -3,
      contentUnit: "℃",
      activeTotal: 1,
      source:
        "2026-12-21 확인 · 메디포유몰(상품코드 P00000BP) 판매가 270,000원, 100,000원 이상 무료배송 · 스펙: 최저 온도 -3℃ / 최고 온도 43℃, 이온토포레시스, Red·Blue LED, 초당 3만 회 미세진동, USB 충전 · 냉각 방식·제조국·A/S 기간은 표기 확인 안 됨(문의 02-912-7748)",
    },
    offers: [{ label: "1개 (배송비 포함 · 메디포유몰)", price: 270000, size: 1, primary: true }],
    bundleNote:
      "270,000원 한 곳에서만 확인됐습니다. 10만 원 이상 구매 시 배송비 4,000원이 무료가 됩니다.",
    note:
      "온도(-3℃·43℃)와 이온토포레시스, LED, 진동을 모두 공개한 몇 안 되는 제품입니다. 다만 냉각 방식(펠티어 여부)과 제조국·A/S 기간이 적혀 있지 않고, 리뷰가 없는 소규모 판매처 상품이라 구매 전 문의가 필요합니다.",
    tags: ["wireless", "ionto"],
    buyUrl: "https://medifoyou.com/product/%EC%85%80%EB%AF%B8%EB%8B%88-5-in-1-%ED%99%88%EC%BC%80%EC%96%B4%EA%B8%B0%EA%B8%B0%EA%B8%B0%EB%83%89%EC%98%A8%EC%9D%B4%EC%98%A8%ED%86%A0led%EB%B0%94%EC%9D%B4%EB%B8%8C%EB%A0%88%EC%9D%B4%EC%85%98/41/",
    imageUrl: "https://medifoyou.com/web/product/big/201903/66c888efd64443cb30ed40acf41861f9.png",
    imageAlt: "셀미니 5 in 1 홈케어기기",
    imageCredit: "제조사 제공 · 메디포유 공식몰",
    imageScale: 1.49,
    cryo: {
      method: null,
      methodTier: 0,
      minTempC: -3,
      tempTier: 3,
      tempLabel: "최저 -3℃ / 최고 43℃",
      ionto: true,
      iontoLabel: "이온토포레시스",
      heat: true,
      wireless: true,
      origin: null,
      service: "판매처 고객센터 02-912-7748 (A/S 기간 미표기)",
      extras: ["Red·Blue LED", "초당 3만 회 미세진동", "USB 충전"],
      source:
        "메디포유몰 상품 상세(2026-12-21) — 최저 온도 -3℃ / 최고 온도 43℃, 이온토포레시스, Red·Blue LED, 초당 3만 회 미세진동. 냉각 방식·제조국·A/S 기간 미표기",
    },
  },
      {
      id: "dalba-allthera-double-shot",
      category: "cryo-cooler",
      name: "달바 시그니처 올쎄라 더블샷",
      maker: "달바 (제조 (주)이지템)",
      claims: [
        "쿨링 -7.8℃ 효과",
        "고주파·초음파",
        "대한민국 제조",
        "1년 보증"
      ],
      ingredients: {
        waterFree: false
      },
      active: {
        contentValue: 0,
        contentUnit: "℃",
        activeTotal: 1,
        source: "2026-12-21 확인 · 에누리 가격비교 카탈로그 130612096(가격 갱신 2026.12.21) — 현대백화점 299,000원 무료배송(현대백화점카드 278,070원) · 다나와(pcode 72972941) 299,000원 · 상품 고시: 제조 (주)이지템, 원산지 대한민국, KC R-R-EYM-D-Signature01 · 쿨링 케어 모드 ‘즉각적인 피부 온도 냉각 효과 -7.8℃’(P&K 피부임상연구센타 22명 시험), 고주파 3MHz·초음파 5MHz, 배터리 3,500mAh · 냉각면 도달 온도·냉각 방식·이온토 유무 표기 없음"
      },
      offers: [
        {
          label: "1개 (배송비 포함 · 현대백화점)",
          price: 299000,
          size: 1,
          primary: true
        }
      ],
      shops: [
        {
          shop: "현대백화점",
          price: 299000,
          shipping: "무료배송",
          note: "H.Point Pay 현대백화점카드 7% 즉시할인 시 278,070원(~12/20)",
          url: "https://price.enuri.com/catalog/130612096"
        },
        {
          shop: "다나와 최저가",
          price: 299000,
          shipping: "무료배송",
          note: "오픈마켓 299,000원(무료배송)",
          url: "https://prod.danawa.com/info/?pcode=72972941"
        }
      ],
      bundleNote: "현대백화점·다나와 모두 299,000원(무료배송)이고, 크림 증정 구성은 384,200원부터입니다. 카드 즉시할인(현대백화점카드 7%)을 쓰면 278,070원까지 내려갑니다.",
      note: "고주파 3MHz·듀얼 초음파 5MHz와 쿨링을 함께 담은 프리미엄 홈케어 기기입니다. 쿨링은 ‘즉각적인 피부 온도 냉각 효과 -7.8℃’라는 임상 시험 결과로 소개되지만, 냉각면의 도달 온도와 냉각 방식(펠티어 여부), 이온토 유무는 밝히지 않았습니다. 무게는 3,500mAh 내장 배터리로 충전식입니다.",
      tags: ["wireless"],
      buyUrl: "https://price.enuri.com/catalog/130612096",
      imageUrl: "https://img.danuri.io/catalog-image/941/972/072/d57bee832a92495ba78151fb9cba216a.jpeg",
      imageAlt: "달바 시그니처 올쎄라 더블샷",
      imageCredit: "제조사 제공 · 다나와",
      imageScale: 1.18,
      cryo: {
        method: null,
        methodTier: 0,
        minTempC: null,
        tempTier: 1,
        tempLabel: "피부 온도 -7.8℃ 냉각 효과(임상 시험)",
        ionto: false,
        iontoLabel: null,
        heat: false,
        wireless: true,
        origin: "대한민국",
        service: "보증기간 1년 (달바 고객센터)",
        extras: [
          "접촉 고주파 3MHz",
          "듀얼 초음파 5MHz",
          "음성 안내",
          "충전 거치대",
          "배터리 3,500mAh"
        ],
        source: "에누리 가격비교(2026-12-21)·상품 고시·제조사 임상 소개 — 제조 (주)이지템, 원산지 대한민국, KC R-R-EYM-D-Signature01, 보증 1년 · 쿨링 케어 모드 -7.8℃는 피부 온도 냉각 효과(임상 22명), 냉각면 도달 온도·냉각 방식 미표기"
      }
    },
  {
    id: "smartcool-cryocell",
    category: "cryo-cooler",
    name: "스마트쿨 개인용 크라이오셀 (냉·온 이온토 마사지기)",
    maker: "에스제이글로벌",
    claims: ["크라이오셀 냉온", "이온토(갈바닉)", "260g · 타이머", "다나와 품절 · 620,000원"],
    ingredients: { waterFree: false },
    active: {
      contentValue: 0,
      contentUnit: "℃",
      activeTotal: 1,
      source:
        "2026-12-21 확인 · 종로메디(jongromedi.com) 판매가 620,000원 무료배송(제주·도서산간 3,000원 추가) · 다나와(pcode 17022440, 등록 2022.05): 주요방식 쿨링·갈바닉·온열, 무게 260g, 타이머 — 일시 품절 · 2013년 출시 기사: 냉동이온영동요법, 피부를 16~20℃로 냉각, 온열 겸용 · 냉각 방식·제조국·A/S 기간 표기 확인 안 됨",
    },
    offers: [{ label: "1개 (배송비 포함 · 종로메디)", price: 620000, size: 1, primary: true }],
    bundleNote:
      "다나와에서는 품절이고 의료기기 쇼핑몰(종로메디)에서 620,000원(무료배송)에 팔립니다. 판매처가 사실상 한 곳뿐입니다.",
    note:
      "병원·관리실에서 쓰던 냉동이온영동요법(크라이오셀)을 개인용으로 줄인 유선형(전원 어댑터 연결·프리볼트) 기기입니다. 갈바닉·온열·쿨링이 들어가고 무게 260g입니다. 온도는 피부를 16~20℃로 내리는 것을 목표로 한다고 소개되며, 냉각 방식과 제조국·A/S 정보는 확인되지 않았습니다.",
    tags: ["wired", "ionto", "cryocell"],
    buyUrl: "https://jongromedi.com/product/%EC%8A%A4%EB%A7%88%ED%8A%B8%EC%BF%A8-%EA%B0%9C%EC%9D%B8%EC%9A%A9-%ED%81%AC%EB%9D%BC%EC%9D%B4%EC%98%A4%EC%85%80-%EC%9D%B4%EC%98%A8%ED%86%A0-%EB%83%89%EC%98%A8%EB%A7%88%EC%82%AC%EC%A7%80-%ED%81%AC%EB%9D%BC%EC%9D%B4%EC%98%A4%ED%85%8C%EB%9D%BC%ED%94%BC-%ED%94%BC%EB%B6%80%EA%B4%80%EB%A6%AC%EA%B8%B0/1902/",
    imageUrl: "https://jongromedi.com/web/product/big/202209/53a2ae2f0738c66b0bd5cdd0bf18bd78.jpg",
    imageAlt: "스마트쿨 개인용 크라이오셀 냉·온 마사지기",
    imageCredit: "제조사 제공 · 종로의료기",
    imageScale: 1.07,
    cryo: {
      method: "크라이오셀(이온토 냉온)",
      methodTier: 2,
      minTempC: null,
      tempTier: 1,
      tempLabel: "피부 온도 16~20℃ 목표(냉동이온영동요법)",
      ionto: true,
      iontoLabel: "갈바닉(이온토)",
      heat: true,
      wireless: false,
      origin: null,
      service: null,
      extras: ["타이머", "무게 260g"],
      source:
        "종로메디·다나와(pcode 17022440)·2013년 출시 기사 — 냉동이온영동요법으로 피부를 16~20℃로 냉각, 갈바닉·온열 겸용, 260g. 냉각 방식·제조국·A/S 미표기",
    },
  },
  {
    id: "medicool-cryo-station",
    category: "cryo-cooler",
    name: "메디쿨 피부미용 냉온관리기기 (거치형 크라이오)",
    maker: "씨라인메디랩",
    claims: ["영하 15℃ · 온열 50℃", "일렉트로·이온토", "거치형(31×26×13cm)", "국내 제조 · 1년 무상"],
    ingredients: { waterFree: false },
    active: {
      contentValue: -15,
      contentUnit: "℃",
      activeTotal: 1,
      source:
        "2026-12-21 확인 · 씨라인메디랩(c-line7.com)·올스킨뷰티(skinnbeauty.co.kr) 판매가 1,800,000원, 60,000원 이상 무료배송 · 상품 고시: 제조국 한국, 사이즈 31×26×13cm, KC 인증 완료 · 일렉트로/이온토/쿨링 영하 15℃ + 히팅 50℃ · A/S: 구매일로부터 1년 무상(이후 유상, 핸드피스 제외) · 냉각 방식(펠티어 여부) 표기 확인 안 됨",
    },
    offers: [{ label: "1개 (배송비 포함 · 씨라인메디랩)", price: 1800000, size: 1, primary: true }],
    bundleNote:
      "씨라인메디랩·올스킨뷰티 모두 1,800,000원(무료배송)입니다. 뷰티샵·관리실용이라 가정에서 쓰기엔 값과 크기가 큽니다.",
    note:
      "뷰티샵·관리실용 거치형 냉온 관리기기입니다. 영하 15℃~50℃로 온도를 조절하고 이온토·일렉트로를 함께 냅니다. 제조국 한국, 1년 무상 A/S를 표기합니다. 가정용으로 쓰기엔 180만 원으로 비싸고, 냉각 방식(펠티어 여부)이 표기되어 있지 않습니다.",
    tags: ["wired", "ionto", "station"],
    buyUrl: "https://www.c-line7.com/goods/goods_view.php?goodsNo=9536",
    imageUrl: "https://godomall-storage.cdn-nhncommerce.com/c353ff5d750b02a2bd5cb9070a2a33bd/goods/9536/image/detail/9536_detail_060.jpg",
    imageAlt: "메디쿨 피부미용 냉온관리기기",
    imageCredit: "제조사 제공 · 씨라인메디랩 공식몰",
    imageScale: 1.02,
    cryo: {
      method: "거치형 크라이오셀(전원 거치형)",
      methodTier: 2,
      minTempC: -15,
      tempTier: 3,
      tempLabel: "쿨링 영하 15℃ · 히팅 50℃",
      ionto: true,
      iontoLabel: "이온토 · 일렉트로",
      heat: true,
      wireless: false,
      origin: "대한민국",
      service: "구매일로부터 1년 무상 (핸드피스 제외)",
      extras: ["사이즈 31×26×13cm", "KC 인증"],
      source:
        "씨라인메디랩·올스킨뷰티 상품 고시(2026-12-21) — 제조국 한국, 31×26×13cm, 영하 15℃~50℃, 일렉트로·이온토, 구매일로부터 1년 무상 A/S",
    },
  },

  /* ── 크라이오 쿨링 마사지기 · 제외(확인 필요) — 번호를 매기지 않고 모든 순위에서 뺀다 */
  {
    id: "vanav-supercool-spc1000",
    category: "cryo-cooler",
    name: "닥터스텍 바나브 슈퍼쿨 SPC-1000",
    maker: "닥터스텍 (바나브)",
    claims: ["수냉식 쿨링", "최대 -13℃(얼음물 조건)", "무선 3,000mAh", "도달 온도 미공개"],
    ingredients: { waterFree: false },
    active: {
      contentValue: 0,
      contentUnit: "℃",
      activeTotal: 1,
      priceNote: "얼음물 조건의 온도만 표기 — 스펙 점수·순위 제외",
      source:
        "2026-12-21 확인 · 에누리 가격비교 카탈로그 134749936(가격 갱신 2026.12.21) — GS SHOP 110,000원 무료배송(하나카드 104,500원) · 다나와(pcode 90502781) 최저 110,000원 · 바나브 공식몰 게시 109,000원 · 금융경제신문 2025-05: 수냉식 쿨링, 3,000mAh 배터리 1시간 이상, 4.4cm 알루미늄 헤드 · 바나브 공식 채널: ‘차가운 얼음물을 넣으면 최대 -13℃’ — 얼음물을 넣지 않았을 때의 도달 온도는 미공개",
    },
    offers: [{ label: "1개 (배송비 포함 · GS SHOP)", price: 110000, size: 1, primary: true }],
    shops: [
      {
        shop: "GS SHOP",
        price: 110000,
        shipping: "무료배송",
        note: "하나카드 104,500원 · 최저가",
        url: "https://price.enuri.com/catalog/134749936",
      },
      {
        shop: "다나와 최저가",
        price: 110000,
        shipping: "무료배송",
        note: "가격갱신 2026-04-23",
        url: "https://prod.danawa.com/info/?pcode=90502781",
      },
    ],
    bundleNote:
      "GS SHOP과 다나와 모두 110,000원(무료배송)입니다. 바나브 공식몰은 109,000원으로 안내되지만 배송비 조건은 확인되지 않았습니다.",
    note:
      "국내 뷰티디바이스 중 처음으로 수냉식 쿨링을 내세운 제품입니다. 무선 3,000mAh로 1시간 넘게 쓰고 헤드가 4.4cm로 넓습니다. 다만 ‘-13℃’는 공식 안내상 ‘차가운 얼음물을 넣으면’ 나오는 최대치이고, 얼음물 없이 쓰는 상온 상태의 도달 온도는 밝히지 않아 스펙 점수·순위에서 뺐습니다. 물을 넣는 구조가 확인되면 순위에 다시 올릴 수 있습니다.",
    caution:
      "최대 -13℃는 얼음물을 넣었을 때 기준이고, 얼음물 없이 쓰는 도달 온도는 밝히지 않았습니다. 구매 전 판매자에게 얼음물 없이 도달하는 온도를 문의하세요.",
    cautionLabel: "확인 필요",
    holdReason: "확인 필요 — -13℃는 얼음물을 넣었을 때 조건, 상온 도달 온도 미공개",
    tags: ["check", "wireless"],
    buyUrl: "https://price.enuri.com/catalog/134749936",
    imageUrl: "https://img.danuri.io/catalog-image/781/502/090/b49e2b9e3afa4b18b4dc04527e325d20.jpg",
    imageAlt: "닥터스텍 바나브 슈퍼쿨 SPC-1000",
    imageCredit: "제조사 제공 · 다나와",
    cryo: {
      method: "수냉식 쿨링",
      methodTier: 1,
      minTempC: null,
      tempTier: 1,
      tempLabel: "얼음물 투입 시 최대 -13℃",
      ionto: false,
      iontoLabel: null,
      heat: false,
      wireless: true,
      origin: "대한민국",
      service: null,
      extras: ["3,000mAh 배터리(1시간 이상)", "알루미늄 헤드 4.4cm", "원버튼"],
      source:
        "금융경제신문(2025-05)·바나브 공식 채널 — 수냉식 쿨링, 3,000mAh, 4.4cm 알루미늄 헤드 · -13℃는 차가운 얼음물을 넣었을 때 최대치, 상온 도달 온도 미공개",
    },
  },
  {
    id: "dailyogu-ionic-cryo-stick",
    category: "cryo-cooler",
    name: "일일오구 이오닉 크라이오 스틱",
    maker: "아몬드앤코",
    claims: ["갈바닉·미세전류", "목표 온도 7℃", "20초 도달", "다나와 품절"],
    ingredients: { waterFree: false },
    active: {
      contentValue: 7,
      contentUnit: "℃",
      activeTotal: 1,
      priceNote: "다나와 품절 · 쿠팡 178,000원(2026-08 기준) — 실결제가 확인 필요",
      source:
        "2026-12-21 확인 · 다나와(pcode 49641938, 등록 2024.04) 일시 품절 — 주요방식 쿨링·갈바닉·미세전류·마사지 · GQ Korea 2025: 목표 7℃, 최저 온도 도달 20초, 최저 온도까지 20초 · 아몬드앤코(쿠팡) 178,000원(2026-08-26 확인) · ‘이오닉 크라이오 스틱 Ultra’는 와디즈 펀딩 235,900~290,000원, 목표 -2℃ · 아몬드앤코는 중국 칭다오 자사 공장 생산",
    },
    offers: [{ label: "1개 (쿠팡 178,000원 · 2026-08 기준)", price: 178000, size: 1, primary: true }],
    bundleNote:
      "다나와에는 품절로 찍히고, 확인된 마지막 판매가는 쿠팡 178,000원(2026-08-26)입니다. 지금 살 수 있는 곳과 실결제가는 판매처에서 다시 확인하세요.",
    note:
      "국내에서 4만 대 넘게 팔린 ‘가성비 쿨링 스틱’입니다. 갈바닉·미세전류와 7℃ 쿨링이 들어가고 최저 온도까지 20초 걸린다고 합니다. 다만 다나와에는 품절로 찍히고 쿠팡 가격은 2026-08 기준 178,000원뿐이라, 오늘의 실결제가를 확인할 수 없어 ‘확인 필요’로 뺐습니다. 같은 회사의 ‘Ultra’ 모델은 목표 온도가 -2℃로 달라 이름을 구분해야 합니다.",
    caution:
      "품절·재고에 따라 가격이 178,000원 안팎으로 오르내리고, ‘이오닉 크라이오 스틱’(7℃)과 ‘Ultra’(-2℃)가 다른 제품입니다. 구매 전 모델명과 실결제가를 확인하세요.",
    cautionLabel: "확인 필요",
    holdReason: "확인 필요 — 다나와 품절, 판매가 178,000원(2026-08 기준)만 확인",
    tags: ["check", "wireless"],
    buyUrl: "https://prod.danawa.com/info/?pcode=49641938",
    imageUrl: "https://img.danuri.io/catalog-image/938/641/049/8154a8dabfa348058570c08c4534cc4f.jpg",
    imageAlt: "일일오구 이오닉 크라이오 스틱",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.02,
    cryo: {
      method: null,
      methodTier: 0,
      minTempC: 7,
      tempTier: 1,
      tempLabel: "목표 7℃ (최저 온도까지 20초)",
      ionto: true,
      iontoLabel: "갈바닉 · 미세전류",
      heat: false,
      wireless: true,
      origin: "중국",
      service: "평생 A/S (브랜드 안내)",
      extras: ["디스플레이창", "거치대"],
      source:
        "다나와(pcode 49641938)·GQ Korea(2025-07)·와디즈 안내 — 목표 7℃·20초, 갈바닉·미세전류, 중국 칭다오 자사 공장 생산. 냉각 방식(펠티어 여부) 미표기",
    },
  },
  {
    id: "icelinker-elathera",
    category: "cryo-cooler",
    name: "아이스링커 엘라테라 ELATA2024 (냉·온 2in1)",
    maker: "아이스링커",
    claims: ["펠티어 반도체", "80초 만에 -10℃", "온열 38·45·55℃", "무선 6,000mAh"],
    ingredients: { waterFree: false },
    active: {
      contentValue: -10,
      contentUnit: "℃",
      activeTotal: 1,
      priceNote: "제조사 소비자가 200,000원 — 판매처 실결제가 미확인",
      source:
        "2026-12-21 확인 · 아이스링커 공식(icelinker.com): ELATA2024, 80초 만에 -10℃, 핫 모드 38/45/55℃, 무게 380g, 배터리 6,000mAh, 제조국 대한민국, 고객센터 070-5067-4240, KC R-R-icE-ELATA2024 · 디일렉 2026-04 인터뷰: 의료기기 소자 펠티어, 소비자가 20만원 · 현재 판매처 실결제가는 확인하지 못함(2026-01 론칭 33% 할인 공지 존재)",
    },
    offers: [{ label: "1개 (제조사 소비자가 · 판매처 실결제가 미확인)", price: 200000, size: 1, primary: true }],
    bundleNote:
      "제조사가 밝힌 소비자가는 20만 원입니다. 2026-01 스마트스토어 론칭 때 33% 할인 공지가 있었지만, 2026-12-21 현재 판매 페이지와 배송비 포함 실결제가는 확인하지 못했습니다.",
    note:
      "이번 조사에서 공개 스펙이 가장 좋은 제품입니다. 펠티어 소자로 80초 만에 -10℃까지 내려가고 온열 38/45/55℃, 무선 6,000mAh입니다. 다만 지금 판매 페이지의 실결제가를 확인하지 못해(제조사 소비자가 20만 원, 대표 인터뷰 기준) 순위에서 빼고 ‘확인 필요’로 두었습니다. 스펙만 보면 8점으로 아이차와 함께 최고점입니다.",
    caution:
      "제조사가 밝힌 소비자가는 20만 원이지만 현재 판매처의 배송비 포함 실결제가를 확인하지 못했습니다. 판매 중인 링크를 확인하면 순위에 올리겠습니다.",
    cautionLabel: "가격 확인 필요",
    holdReason: "확인 필요 — 판매처 실결제가 미확인(제조사 소비자가 200,000원)",
    tags: ["check", "wireless"],
    buyUrl: "http://icelinker.com/page/business01",
    imageUrl: "https://d35156dk3hq0x4.cloudfront.net/uploads/product/thum_5b399895f32a52fef1ab19b220c9b7b2.png",
    imageAlt: "아이스링커 엘라테라 ELATA2024 냉·온 2in1",
    imageCredit: "제조사 제공 · 링크온비즈",
    buyLabel: "제조사 안내 보기",
    cryo: {
      method: "펠티어 반도체",
      methodTier: 3,
      minTempC: -10,
      tempTier: 3,
      tempLabel: "80초 만에 -10℃",
      ionto: false,
      iontoLabel: null,
      heat: true,
      wireless: true,
      origin: "대한민국",
      service: "고객센터 070-5067-4240",
      extras: ["핫 모드 38/45/55℃", "배터리 6,000mAh", "380g", "KC R-R-icE-ELATA2024"],
      source:
        "아이스링커 공식 제품 페이지(2026-12-21) — 펠티어, 80초 만에 -10℃, 핫 모드 38/45/55℃, 6,000mAh, 제조국 대한민국, KC R-R-icE-ELATA2024",
    },
  },
  {
    id: "cojima-iomax",
    category: "cryo-cooler",
    name: "코지마 아이오맥스 냉온열 눈마사지기 CME-630WL",
    maker: "코지마",
    claims: ["펠티어 냉온열", "눈 전용", "무선 90분", "중국 OEM"],
    ingredients: { waterFree: false },
    active: {
      contentValue: 0,
      contentUnit: "℃",
      activeTotal: 1,
      priceNote: "눈 전용 — 얼굴용 쿨링 마사지기와 쓰임이 달라 순위 제외",
      source:
        "2026-12-21 확인 · 코지마 공식몰(cozyma.com, 상품 490) 혜택가 128,000원(판매가 198,000원) · G마켓 코지마공식스토어 129,720원(쿠폰가, 무료배송) · 롯데하이마트 최대혜택가 140,600원 · 상품 고시: CME-630WL, 제조자 복정제형(주) 중국 OEM, 제조국 중국, 310g, 출시 2026.02, KC B742R029-25001 · 금속 패드에 반도체 열전소자(펠티어), 냉온열·쿨링·온열·지압 4모드, 공기압 3단계, 무선 최대 90분 · 도달 온도 표기 없음",
    },
    offers: [{ label: "1개 (배송비 포함 · 코지마 공식몰)", price: 128000, size: 1, primary: true }],
    bundleNote:
      "코지마 공식몰 혜택가 128,000원이 가장 낮고, G마켓 코지마공식스토어 쿠폰가 129,720원(무료배송), 롯데하이마트 최대혜택가 140,600원 순입니다.",
    note:
      "펠티어 열전소자로 눈 주변을 냉각·온열하는 눈 전용 마사지기입니다. 얼굴 전체에 쓰는 크라이오 마사지기와 쓰임이 달라 순위에서 뺐습니다. 공식몰 혜택가 128,000원입니다.",
    caution:
      " 눈 주위 전용 눈 마사지기라 얼굴 전체용 쿨링 마사지기와 같은 저울에 올릴 수 없습니다.",
    cautionLabel: "눈 전용",
    holdReason: "눈 전용 — 얼굴용 크라이오 마사지기와 쓰임이 다름",
    tags: ["check", "wireless"],
    buyUrl: "https://cozyma.com/product/detail/490",
    imageUrl: "https://storage.cozymashop.net/products/images/2026/12/01M9T045D3HRFXCNNR75V50MM4.webp",
    imageAlt: "코지마 아이오맥스 냉온열 눈마사지기 CME-630WL",
    imageCredit: "제조사 제공 · 코지마 공식몰",
    imageScale: 3.22,
    cryo: {
      method: "펠티어 반도체",
      methodTier: 3,
      minTempC: null,
      tempTier: 0,
      tempLabel: null,
      ionto: false,
      iontoLabel: null,
      heat: true,
      wireless: true,
      origin: "중국",
      service: "A/S 031-884-6948 (소형안마기)",
      extras: ["공기압 3단계", "지압", "음성 안내", "힐링 음악", "무선 최대 90분"],
      source:
        "코지마 공식몰·G마켓 상품 고시(2026-12-21)·ZDNet(2026-02) — 반도체 열전소자(펠티어) 냉온열, 4모드, 중국 OEM, 310g, KC B742R029-25001. 도달 온도 미표기",
    },
  },
  /* ── 크라이오 쿨링 마사지기 · 유선형 (2026-12-21 추가 조사: 전원 연결·거치형) */
  {
    id: "thermachera-facetune",
    category: "cryo-cooler",
    name: "행커 써마쎄라 페이스튠 (고주파·크라이오·EMS)",
    maker: "행커 (써마쎄라)",
    claims: ["유선형 · 40W 고주파", "크라이오 -2℃", "EMS 중주파", "1년 무상 A/S"],
    ingredients: { waterFree: false },
    active: {
      contentValue: -2,
      contentUnit: "℃",
      activeTotal: 1,
      source:
        "2026-12-21 확인 · 에누리 가격비교 카탈로그 148663718(가격 갱신 2026.12.21) — 옥션 398,000원 무료배송(최저) · G마켓 448,000원 무료배송(하나카드 446,000원) · 다나와(pcode 124376146): 유선 디바이스, 40W 고주파(바이폴라 0.5MHz), 크라이오쿨링, EMS(30·60kHz), 순은 도금 헤드, 사용시간 10~30분, 무게 148g, 출시가 598,000원 · 제조사 공식: 크라이오 -2℃, 무상 A/S 1년, KC 인증 완료 · 제조국·펠티어 여부 표기 없음",
    },
    offers: [{ label: "1개 (배송비 포함 · 옥션)", price: 398000, size: 1, primary: true }],
    shops: [
      {
        shop: "옥션",
        price: 398000,
        shipping: "무료배송",
        note: "한정수량 특가 · 최저가",
        url: linkprice("auction", "https://itempage3.auction.co.kr/DetailView.aspx?itemno=F479620559"),
      },
      {
        shop: "G마켓",
        price: 448000,
        shipping: "무료배송",
        note: "하나카드 446,000원",
        url: "https://bitl.bz/vZBhCz",
      },
    ],
    bundleNote:
      "옥션이 398,000원(무료배송)으로 G마켓(448,000원)보다 50,000원 쌉니다. 같은 상품이 출시가 598,000원까지 오르니 옥션 398,000원 판매처를 확인하세요.",
    note:
      "전원을 꽂아 쓰는 유선형이라 40W 고주파(0.5MHz)와 크라이오 냉각(-2℃), EMS를 동시에 쓸 수 있습니다. 크라이오는 마지막 5분 동안 -2℃까지 내려가는 방식이고, 고주파·리프팅·크라이오 단독 사용도 가능합니다. 다만 순수 쿨링만 원하면 고주파·EMS까지 딸린 복합기라 배보다 배꼽이 될 수 있고, 펠티어 여부와 제조국은 표기되어 있지 않습니다. KC 인증 완료, 무상 A/S 1년입니다.",
    tags: ["wired", "ionto"],
    buyUrl: linkprice("auction", "https://itempage3.auction.co.kr/DetailView.aspx?itemno=F479620559"),
    imageUrl: "https://image.auction.co.kr/itemimage/5a/d8/1a/5ad81a9dc6.jpg",
    imageAlt: "행커 써마쎄라 페이스튠 고주파·크라이오·EMS",
    imageCredit: "제조사 제공 · 옥션",
    cryo: {
      method: "크라이오 냉각(유선 전동)",
      methodTier: 1,
      minTempC: -2,
      tempTier: 3,
      tempLabel: "-2℃ 크라이오 (마지막 5분)",
      ionto: true,
      iontoLabel: "EMS 중주파",
      heat: false,
      wireless: false,
      origin: null,
      service: "무상 A/S 1년 (제조사 안내)",
      extras: ["40W 고주파(바이폴라 0.5MHz)", "EMS 30·60kHz", "순은 도금 헤드", "148g", "사용시간 10~30분", "KC 인증 완료"],
      source:
        "다나와(pcode 124376146)·에누리(2026-12-21)·와디즈 제조사 Q&A — 유선, 크라이오 -2℃, 40W 고주파, EMS, 순은 도금 헤드, 무상 A/S 1년. 펠티어 여부·제조국 미표기",
    },
  },
  {
    id: "jlu-icool-cryo",
    category: "cryo-cooler",
    name: "아이쿨 i-Cool 크라이오 단일 기능 장비 (거치형)",
    maker: "(주)제이엘유 (JLU)",
    claims: ["유선형 · 샵용 거치형", "크라이오 냉온", "이온봉(이온토)", "국내 제조"],
    ingredients: { waterFree: false },
    active: {
      contentValue: 0,
      contentUnit: "℃",
      activeTotal: 1,
      source:
        "2026-12-21 확인 · 올뷰(allbeau.co.kr) 판매가 1,870,000원, 100,000원 이상 무료배송 · 메디포유몰 렌탈 안내: 핸드피스 구성 COOLING & HEATING 크라이오 + 이온봉(1ea) · 제조사 (주)제이엘유, 원산지 국내 · 도달 온도·A/S 기간 표기 확인 안 됨",
    },
    offers: [{ label: "1개 (배송비 포함 · 올뷰)", price: 1870000, size: 1, primary: true }],
    bundleNote:
      "올뷰에서 1,870,000원(10만 원 이상 무료배송)에 팔립니다. 메디포유몰은 같은 장비를 월 렌탈로도 안내합니다(렌탈 조건 문의 02-912-7748).",
    note:
      "피부샵에서 쓰는 크라이오 단일 기능 거치형 장비입니다. 냉각·온열(COOLING & HEATING) 크라이오 핸드피스와 이온봉(이온토)으로 구성되고 국내 제조입니다. 다만 도달 온도와 A/S 기간이 판매 페이지에 적혀 있지 않고 가정용으로 쓰기엔 187만 원으로 비쌉니다.",
    tags: ["wired", "ionto"],
    buyUrl: "https://allbeau.co.kr/product/%EC%95%84%EC%9D%B4%EC%BF%A8/96/",
    imageUrl: "https://ecimg.cafe24img.com/pg1053b61795368015/allbeaut/web/product/extra/big/20241020/7ae24a2a970350a68cd1b54ec5ecb979.jpg",
    imageAlt: "아이쿨 i-Cool 크라이오 단일 기능 장비",
    imageCredit: "제조사 제공 · 올뷰 공식몰",
    buyLabel: "올뷰에서 보기",
    cryo: {
      method: "크라이오 냉온(샵용 거치형)",
      methodTier: 2,
      minTempC: null,
      tempTier: 0,
      tempLabel: null,
      ionto: true,
      iontoLabel: "이온봉(이온토)",
      heat: true,
      wireless: false,
      origin: "대한민국",
      service: null,
      extras: ["COOLING & HEATING 크라이오", "이온봉(1ea)", "샵용 거치형"],
      source:
        "올뷰 상품 안내(2026-12-21)·메디포유몰 렌탈 안내 — 크라이오 단일 기능, COOLING & HEATING + 이온봉(1ea), 제조사 (주)제이엘유, 원산지 국내. 도달 온도·A/S 미표기",
    },
  },
  {
    id: "cryod-hrs720",
    category: "cryo-cooler",
    name: "크라이오D HR-S720 냉온열기 (일렉트로포레이션 겸용)",
    maker: "에이치알메디텍 (HR Meditech)",
    claims: ["유선형 · 샵용 거치형", "냉온열 + 일렉트로포레이션", "국내 제조", "2,800,000원"],
    ingredients: { waterFree: false },
    active: {
      contentValue: 0,
      contentUnit: "℃",
      activeTotal: 1,
      source:
        "2026-12-21 확인 · 현대교역(shop-open)·예스뷰티·아몬드영 판매가 2,800,000원(소비자가 3,370,000원), 50,000원 이상 무료배송 · 제품명 ‘크라이오디 냉온열기 피부관리기 미용기기 HR-S720 한국’ · 구성: 본체, 냉온열 핸드피스, 일렉트로포레이션 핸드피스(대/소) · 제조사 에이치알메디텍(인천) · 도달 온도·A/S 기간 표기 확인 안 됨",
    },
    offers: [{ label: "1개 (배송비 포함 · 현대교역)", price: 2800000, size: 1, primary: true }],
    bundleNote:
      "현대교역·예스뷰티·아몬드영 모두 2,800,000원(50,000원 이상 무료배송)입니다. 소비자가는 3,370,000원입니다.",
    note:
      "피부관리실용 유선 거치형 냉온열기입니다. 냉온열 핸드피스와 일렉트로포레이션 핸드피스(대/소)로 구성돼 냉각·온열과 유효성분 도입을 함께 합니다. 국내 에이치알메디텍 제품이지만 도달 온도와 A/S 기간이 판매 페이지에 적혀 있지 않고, 가정용으로 쓰기엔 280만 원으로 부담이 큽니다.",
    tags: ["wired", "ionto"],
    buyUrl: "https://www.shop-open.co.kr/shop/shopdetail.html?branduid=154058",
    imageUrl: "https://www.shop-open.co.kr/shopimages/shopopen/0460020001562.jpg",
    imageAlt: "크라이오D HR-S720 냉온열기",
    imageCredit: "제조사 제공 · 현대교역",
    buyLabel: "현대교역에서 보기",
    cryo: {
      method: "크라이오 냉온(샵용 거치형)",
      methodTier: 2,
      minTempC: null,
      tempTier: 0,
      tempLabel: null,
      ionto: true,
      iontoLabel: "일렉트로포레이션",
      heat: true,
      wireless: false,
      origin: "대한민국",
      service: null,
      extras: ["냉온열 핸드피스", "일렉트로포레이션 핸드피스(대/소)", "소비자가 3,370,000원"],
      source:
        "현대교역·예스뷰티·아몬드영 상품 페이지(2026-12-21)·HR Meditech — 냉온기 + 일렉트로포레이션 2 in 1, 국내 제조. 도달 온도·A/S 미표기",
    },
  },

  /* ── 헤어 오일
     대표 가격은 배송비를 더한 실결제액. 전성분은 판매 페이지·제조사·글로우픽 전성분에서 확인한 값만 적고,
     성분·스펙 점수(hairOilScore)를 ‘고스펙’과 ‘진짜가성비’ 순위에 쓴다.
     2026-12-19 다나와·에누리·공식몰·오픈마켓·아이허브에서 확인한 값만 적었다. */
  {
    id: "haraz-argan-serum",
    category: "hair-oil",
    name: "아르간 오일 세럼 100ml (퓨어코튼향)",
    maker: "하라즈",
    claims: ["실리콘 베이스", "식물성 오일 8종", "전성분 공개", "향료 있음"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-20 확인 · 다나와(pcode 123538266, 가격갱신 2026.12.20) — G마켓 6,150원 무료배송·옥션 6,150원 무료배송·현대Hmall 6,280원·11번가 6,370원 · 쿠팡 5,900원(유/무료배송)은 배송비 조건이 분명하지 않아 대표가에서 제외 · 전성분(글로우픽): 사이클로펜타실록세인, 다이메티콘, 다이실록세인, 다이메티콘올, 비타민나무오일, 아르간커넬오일, 동백나무씨오일, 호호바씨오일, 아보카도오일, 포도씨오일, 올리브오일, 해바라기씨오일, 판테놀, 토코페릴아세테이트, 향료, 헥실신남알, 리날룰, 제라니올, 시트로넬올, 알파-아이소메틸아이오논",
    },
    offers: [{ label: "1개 100ml (무료배송 · G마켓·옥션)", price: 5900, size: 100, primary: true }],
    shops: [
      {
        shop: "옥션",
        price: 6060,
        shipping: "무료배송",
        note: "쿠팡 5,900원보다 160원 비쌈 · 2026-12-29",
        url: "https://prod.danawa.com/info/?pcode=123538266",
      },
      {
        shop: "G마켓",
        price: 6080,
        shipping: "무료배송",
        note: "쿠팡 5,900원보다 180원 비쌈 · 2026-12-29",
        url: "https://prod.danawa.com/info/?pcode=123538266",
      },
      {
        shop: "GS SHOP",
        price: 6420,
        shipping: "무료배송",
        note: "520원 비쌈 · 2026-12-29",
        url: "https://prod.danawa.com/info/?pcode=123538266",
      },
      {
        shop: "11번가",
        price: 8210,
        shipping: "무료배송",
        note: "2,310원 비쌈 · 2026-12-29",
        url: "https://prod.danawa.com/info/?pcode=123538266",
      }
    ],
    bundleNote:
      "2026-12-25 다나와 기준 쿠팡이 5,900원으로 배송비 포함 최저가이고(배송 조건 ‘유/무료배송’이라 결제 전 배송비 확인 필요), 옥션 6,060원, G마켓 6,080원, 현대Hmall 6,280원, 11번가 6,370원 순입니다. 2개 구성은 11,800원(590원/10ml)입니다.",
    note:
      "이번 비교에서 100ml당 값이 가장 낮습니다(5,900원 · 쿠팡 무료배송, 2026-12-25 확인). 앞의 네 가지가 사이클로펜타실록세인·다이메티콘·다이실록세인·다이메티콘올인 실리콘 베이스이고, 5번째부터 비타민나무오일·아르간커넬오일·동백나무씨오일·호호바씨오일·아보카도오일·포도씨오일·올리브오일·해바라기씨오일이 이어집니다. 식물성 오일을 8종이나 넣었지만 전성분 1번은 실리콘이고 함량은 밝히지 않았습니다. 향료가 들어 있고 열보호 표기는 없습니다.",
    tags: ["silicone"],
    buyUrl: "https://prod.danawa.com/info/?pcode=123538266",
    imageUrl: "https://img.danuri.io/catalog-image/266/538/123/d4bc1cb657274e7f88b7956e155d6adf.jpeg",
    imageAlt: "하라즈 아르간 오일 세럼 100ml 퓨어코튼향",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.05,
    hair: {
      firstIngredient: "사이클로펜타실록세인",
      plantTier: 3,
      plantPercent: null,
      plantOils: ["비타민나무", "아르간", "동백", "호호바", "아보카도", "포도씨", "올리브", "해바라기"],
      siliconeBase: true,
      siliconeFree: false,
      siliconeNote: "사이클로펜타실록세인·다이메티콘·다이실록세인·다이메티콘올 1~4번",
      disclosure: "full",
      fragranceFree: false,
      heatProtection: false,
      heatLabel: null,
      summary: "실리콘 베이스 + 식물성 오일 8종(비타민나무·아르간·동백·호호바 등)",
      source:
        "글로우픽 전성분(2026-12-19) — 사이클로펜타실록세인, 다이메티콘, 다이실록세인, 다이메티콘올, 비타민나무오일(5번), 아르간커넬오일, 동백나무씨오일, 호호바씨오일, 아보카도오일, 포도씨오일, 올리브오일, 해바라기씨오일, 판테놀, 토코페릴아세테이트, 향료… (20종 전체)",
    },
  },
  {
    id: "kundal-macadamia-serum",
    category: "hair-oil",
    name: "마카다미아 울트라 헤어세럼",
    maker: "쿤달",
    claims: ["실리콘 베이스", "식물성 오일 14종", "전성분 공개", "향료 있음"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-20 확인 · SSF샵 12,500원 무료배송(2026-12-20) · 마켓컬리 9,900원 + 배송비 3,000원(4만 원 이상 무료) = 12,900원(2026-12-17) · 쿤달 공식몰 13,500원 + 배송비 2,500원(4만 원 이상 무료) = 16,000원 · 전성분(글로우픽): 사이클로펜타실록세인, 다이실록세인, 다이메티콘, 아이소프로필미리스테이트, 퀸즈랜드넛오일(마카다미아), 다이메티콘/비닐다이메티콘크로스폴리머, 아이소프로필팔미테이트, 호호바씨오일, 해바라기씨오일, 포트마리골드꽃오일, 포도씨오일, 코코넛야자오일, 유럽개암씨오일, 올리브오일, 아사이팜열매오일, 아보카도오일, 아르간커넬오일, 스위트아몬드오일, 살구씨오일, 마룰라씨오일, 라벤더오일, 향료…",
    },
    offers: [{ label: "1개 100ml (무료배송 · SSF샵)", price: 12500, size: 100, primary: true }],
    shops: [
      {
        shop: "SSF샵",
        price: 12500,
        shipping: "무료배송",
        note: "배송비 포함 최저",
        url: "https://www.ssfshop.com/KUNDAL/GR5V25012461405/good",
      },
      {
        shop: "마켓컬리",
        price: 12900,
        shipping: "배송비 3,000원 포함",
        note: "9,900원 + 배송비 3,000원(4만 원 이상 무료)",
        url: "https://www.kurly.com/goods/5103750",
      },
      {
        shop: "쿤달 공식몰",
        price: 16000,
        shipping: "배송비 2,500원 포함",
        note: "13,500원 + 배송비 2,500원(4만 원 이상 무료) · 쿠폰 적용가 별도",
        url: "https://kundal.co.kr/product/detail.html?cate_no=1560&display_group=2&product_no=1740",
      },
    ],
    bundleNote:
      "SSF샵이 12,500원 무료배송으로 가장 싸고, 마켓컬리는 9,900원이지만 배송비 3,000원이 붙어 12,900원, 공식몰은 13,500원에 배송비 2,500원이 붙어 16,000원입니다. 공식몰 쿠폰(최대 50%)을 쓰면 6,750원 + 배송비 2,500원 = 9,250원까지 내려가니 쿠폰 조건을 확인하세요.",
    note:
      "마카다미아 오일이 전성분 5번째에 오고, 호호바·해바라기·아르간 등 식물성 오일을 14종 넣었습니다. 다만 앞의 세 가지가 사이클로펜타실록세인·다이실록세인·다이메티콘인 실리콘 베이스이고 향료가 들어 있습니다. 향이 강한 편(체리블라썸·화이트머스크·베이비파우더 등)이라 두피가 예민하면 먼저 확인하세요. 열보호 표기는 없습니다.",
    tags: ["silicone"],
    buyUrl: "https://www.ssfshop.com/KUNDAL/GR5V25012461405/good",
    imageUrl: "https://img.ssfshop.com/goods/BETY/25/01/24/GR5V25012461405_1_THNAIL_ORGINL_20261026132756222.jpg",
    imageAlt: "쿤달 마카다미아 울트라 헤어세럼",
    imageCredit: "제조사 제공 · SSF샵",
    hair: {
      firstIngredient: "사이클로펜타실록세인",
      plantTier: 3,
      plantPercent: null,
      plantOils: [
        "마카다미아",
        "호호바",
        "해바라기",
        "포트마리골드",
        "포도씨",
        "코코넛",
        "개암",
        "올리브",
        "아사이팜",
        "아보카도",
        "아르간",
        "스위트아몬드",
        "살구씨",
        "마룰라",
      ],
      siliconeBase: true,
      siliconeFree: false,
      siliconeNote: "사이클로펜타실록세인·다이실록세인·다이메티콘 1~3번",
      disclosure: "full",
      fragranceFree: false,
      heatProtection: false,
      heatLabel: null,
      summary: "실리콘 베이스 + 식물성 오일 14종(마카다미아 5번·호호바·아르간 등)",
      source:
        "글로우픽 전성분(2026-12-19) — 사이클로펜타실록세인, 다이실록세인, 다이메티콘, 아이소프로필미리스테이트, 퀸즈랜드넛오일(마카다미아, 5번), 다이메티콘/비닐다이메티콘크로스폴리머, 아이소프로필팔미테이트, 호호바씨오일… 라벤더오일, 향료 (전체 공개)",
    },
  },
      {
      id: "mise-en-scene-perfect-original",
      category: "hair-oil",
      name: "퍼펙트 오리지널 세럼 80ml",
      maker: "미쟝센 (아모레퍼시픽)",
      claims: [
        "실리콘 베이스",
        "식물성 오일 7종",
        "전성분 공개",
        "80ml"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 0,
        contentUnit: "%",
        activeTotal: 1,
        source: "2026-12-20 확인 · 에누리 카탈로그 84722719 — 맥스베스트 7,350원 + 배송비 2,900원 = 10,250원 · 11번가 7,340원 + 3,000원 = 10,340원, 옥션·G마켓 7,570원 + 3,000원 = 10,570원, 쿠팡 8,300원 + 3,000원 = 11,300원 · 2개 15,030원 + 3,000원 = 18,030원(100ml당 11,269원) · 아모레몰 9,400원 + 2,500원(2만 원 이상 무료) = 11,900원 · 전성분(아리따움·글로우픽): 사이클로펜타실록세인, 다이메티콘올, 다이실록세인, C12-15알킬벤조에이트, 향료, 아르간커넬오일, 호호바씨오일, 코코넛야자오일, 살구씨오일, 올리브오일, 마룰라씨오일, 동백나무씨오일, 토마토지질, 글라이코리피드"
      },
      offers: [
        {
          label: "1개 80ml (배송비 포함 · 맥스베스트)",
          price: 10250,
          size: 80,
          primary: true
        },
        {
          label: "2개 160ml (배송비 포함 · 11번가)",
          price: 18030,
          size: 160
        }
      ],
      shops: [
        {
          shop: "맥스베스트",
          price: 10250,
          shipping: "배송비 2,900원 포함",
          note: "7,350원 + 배송비 2,900원 · 2026-12-20 최저",
          url: "https://price.enuri.com/catalog/84722719"
        },
        {
          shop: "11번가",
          price: 10340,
          shipping: "배송비 3,000원 포함",
          note: "7,340원 + 배송비 3,000원",
          url: "https://price.enuri.com/catalog/84722719"
        },
        {
          shop: "옥션",
          price: 10570,
          shipping: "배송비 3,000원 포함",
          note: "7,570원 + 배송비 3,000원",
          url: "https://price.enuri.com/catalog/84722719"
        },
        {
          shop: "G마켓",
          price: 10570,
          shipping: "배송비 3,000원 포함",
          note: "7,570원 + 배송비 3,000원",
          url: "https://price.enuri.com/catalog/84722719"
        },
        {
          shop: "아모레몰",
          price: 11900,
          shipping: "배송비 2,500원 포함",
          note: "9,400원 + 배송비 2,500원(2만 원 이상 무료)",
          url: "https://www.amoremall.com/kr/ko/product/detail?onlineProdCode=111310000214&onlineProdSn=20510"
        }
      ],
      bundleNote: "1개(80ml)는 맥스베스트 7,350원 + 배송비 2,900원 = 10,250원, 11번가 10,340원 순입니다, 2개 묶음은 15,030원 + 3,000원 = 18,030원으로 100ml당 11,269원까지 내려갑니다. 아모레몰은 9,400원이지만 2만 원 미만이면 배송비 2,500원이 붙어 11,900원입니다.",
      note: "‘11년 연속 1위 헤어 에센스’로 알려진 실리콘 베이스 세럼입니다. 사이클로펜타실록세인·다이메티콘올·다이실록세인 뒤에 향료가 오고, 아르간커넬오일은 6번째에 있습니다. 식물성 오일은 7종(아르간·호호바·코코넛·살구씨·올리브·마룰라·동백)이지만 함량은 밝히지 않았고 열보호 표기도 없습니다. 80ml라 100ml당 12,925원입니다.",
      tags: [
        "silicone"
      ],
      buyUrl: "https://prod.danawa.com/info/?pcode=16802975",
      imageUrl: "https://img.danuri.io/catalog-image/975/802/016/b1bf37acd40246f0ab9e1bd9ca096b78.jpg",
      imageAlt: "미쟝센 퍼펙트 오리지널 세럼 80ml",
      imageCredit: "제조사 제공 · 다나와",
      imageScale: 1.09,
      hair: {
        firstIngredient: "사이클로펜타실록세인",
        plantTier: 2,
        plantPercent: null,
        plantOils: [
          "아르간",
          "호호바",
          "코코넛",
          "살구씨",
          "올리브",
          "마룰라",
          "동백"
        ],
        siliconeBase: true,
        siliconeFree: false,
        siliconeNote: "사이클로펜타실록세인·다이메티콘올·다이실록세인 1~3번",
        disclosure: "full",
        fragranceFree: false,
        heatProtection: false,
        heatLabel: null,
        summary: "실리콘 베이스 + 식물성 오일 7종(아르간 6번·호호바·동백 등)",
        source: "아리따움·글로우픽 전성분(2026-12-19) — 사이클로펜타실록세인, 다이메티콘올, 다이실록세인, C12-15알킬벤조에이트, 향료, 아르간커넬오일(6번), 호호바씨오일, 코코넛야자오일, 살구씨오일, 올리브오일, 마룰라씨오일, 동백나무씨오일, 코코-카프릴레이트/카프레이트, 토마토지질, 글라이코리피드"
      }
    },
      {
      id: "atomy-hair-essential-oil",
      category: "hair-oil",
      name: "헤어 에센셜 오일",
      maker: "애터미 (제조 한국콜마)",
      claims: [
        "식물성 오일 6종",
        "실리콘 베이스",
        "전성분 공개",
        "향료 있음"
      ],
      ingredients: {
        waterFree: true
      },
      active: {
        contentValue: 0,
        contentUnit: "%",
        activeTotal: 1,
        source: "2026-12-20 확인 · 애터미몰 10,800원(배송비 조건 확인 필요 — 30,000원 이상 무료배송) · 전성분(애터미 상품 고시): 사이클로펜타실록산, 디메치콘올, 아르간트리커넬오일, 메도우폼씨오일, 카멜리아키시씨오일, 아보카도오일, 마카다미아씨오일, 호호바씨오일, 카프릴릭/카프릭트리글리세라이드, 향료"
      },
      offers: [
        {
          label: "1개 100ml (배송비 포함 · 애터미몰)",
          price: 10800,
          size: 100,
          primary: true
        }
      ],
      bundleNote: "애터미몰 판매가가 10,800원으로 내려왔습니다(2026-12-20). 30,000원 이상 구매 시 배송비가 무료가 됩니다.",
      note: "전성분이 10개뿐이어서 구조가 가장 단순합니다. 사이클로펜타실록산·디메치콘올 뒤에 아르간트리커넬오일이 3번째, 이어서 메도우폼·동백·아보카도·마카다미아·호호바 오일이 들어갑니다. 식물성 오일 6종을 앞쪽에 배치했지만 베이스는 실리콘이고 향료가 들어 있으며 열보호 표기는 없습니다. 가격이 10,800원으로 내려 저렴한 편입니다.",
      tags: [
        "silicone"
      ],
      buyUrl: "https://kr.atomy.com/product/000681",
      imageUrl: "https://image.atomy.com/KR/goods/000681/156c08a3-9e48-4e30-81fd-fce95e944438.jpg?w=720&h=720",
      imageAlt: "애터미 헤어 에센셜 오일",
      imageCredit: "제조사 제공 · 애터미 공식몰",
      hair: {
        firstIngredient: "사이클로펜타실록산",
        plantTier: 3,
        plantPercent: null,
        plantOils: [
          "아르간",
          "메도우폼",
          "동백",
          "아보카도",
          "마카다미아",
          "호호바"
        ],
        siliconeBase: true,
        siliconeFree: false,
        siliconeNote: "사이클로펜타실록산·다이메티콘올 1~2번",
        disclosure: "full",
        fragranceFree: false,
        heatProtection: false,
        heatLabel: null,
        summary: "실리콘 베이스 + 식물성 오일 6종(아르간 3번·동백·호호바 등)",
        source: "애터미 상품 고시 전성분(2026-12-19) — 사이클로펜타실록산, 디메치콘올, 아르간트리커넬오일, 메도우폼씨오일, 카멜리아키시씨오일, 아보카도오일, 마카다미아씨오일, 호호바씨오일, 카프릴릭/카프릭트리글리세라이드, 향료"
      }
    },
      {
      id: "mataba-jojoba-100",
      category: "hair-oil",
      name: "영국 유기농 100% 비정제 호호바오일 (냉압착)",
      maker: "마타바 (MATABA)",
      claims: [
        "호호바씨오일 100%",
        "비정제·냉압착",
        "무향",
        "유기농"
      ],
      ingredients: {
        waterFree: true,
        fragranceFree: true,
        ethanolFree: true
      },
      active: {
        contentValue: 100,
        contentUnit: "%",
        activeTotal: 100,
        source: "2026-12-20 확인 · 에누리 가격비교 카탈로그 39318626 — 옥션 12,660원 + 배송비 3,000원 = 15,660원 · G마켓 12,670원 + 3,000원 = 15,670원 · 상품명 ‘마타바 영국 유기농 100% 비정제 호호바오일 100ml 냉압착’ · 마타바 공식몰 호호바 오일(정제) 100ml는 9,600원 별도 제품"
      },
      offers: [
        {
          label: "1개 100ml (배송비 포함 · 옥션)",
          price: 15660,
          size: 100,
          primary: true
        }
      ],
      shops: [
        {
          shop: "옥션",
          price: 15660,
          shipping: "배송비 3,000원 포함",
          note: "12,660원 + 배송비 3,000원 · 2026-12-20 최저",
          url: "https://price.enuri.com/catalog/39318626"
        },
        {
          shop: "G마켓",
          price: 15670,
          shipping: "배송비 3,000원 포함",
          note: "12,670원 + 배송비 3,000원(5만 원 이상 무료)",
          url: "https://bitl.bz/uuJQp1"
        }
      ],
      bundleNote: "옥션 12,660원에 배송비 3,000원이 붙어 15,660원입니다. G마켓은 15,670원입니다. 마타바 공식몰의 ‘호호바 오일(정제) 100ml 9,600원’은 정제(필터링) 제품이라 이 비정제 제품과 다릅니다.",
      note: "이번 비교에서 성분·스펙 점수가 가장 높은 100% 단일 오일입니다(9점). 전성분이 호호바씨오일 하나뿐이라 실리콘·향료·보존제가 없고, 비정제·냉압착 방식입니다. 호호바는 액상 왁스라 머리끝에 1~2방울만 발라도 무겁지 않고, 두피에도 바를 수 있습니다. 100ml당 15,660원입니다.",
      tags: [
        "pure",
        "nofragrance"
      ],
      buyUrl: "https://bitl.bz/uuJQp1",
      imageUrl: "https://gdimg.gmarket.co.kr/943759046/still/1000?ver=1725511226",
      imageAlt: "마타바 영국 유기농 100% 비정제 호호바오일 100ml",
      imageCredit: "제조사 제공 · G마켓",
      imageScale: 1.09,
      hair: {
        firstIngredient: "호호바씨오일",
        plantTier: 4,
        plantPercent: 100,
        plantOils: [
          "호호바"
        ],
        siliconeBase: false,
        siliconeFree: true,
        siliconeNote: null,
        disclosure: "full",
        fragranceFree: true,
        heatProtection: false,
        heatLabel: null,
        summary: "호호바씨오일 100% · 무향",
        source: "에누리 가격비교·판매 페이지(2026-12-19) — 상품명 ‘영국 유기농 100% 비정제 호호바오일 100ml 냉압착’, 전성분 호호바씨오일 100%"
      }
    },
  {
    id: "loreal-extraordinary-oil",
    category: "hair-oil",
    name: "엑스트라오디네리 오일 100ml (7종 택1)",
    maker: "로레알파리",
    claims: ["실리콘·변성알코올 베이스", "해바라기·코코넛 등 오일", "전성분 공개", "향료 있음"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 다나와(pcode 48924914, 가격갱신 2026.12.13) — 롯데ON·롯데홈쇼핑 16,030원 무료배송, 현대Hmall 16,220원, 옥션 16,380원, G마켓 16,400원, 11번가 16,750원 · 전성분(에누리 카탈로그 24904054·글로우픽, 대표 오리지널 기준): 사이클로펜타실록세인, 변성알코올, 페닐트라이메티콘, 다이메티콘올, C12-15알킬벤조에이트, 캐모마일꽃추출물, 코코넛야자오일, 해바라기씨오일, 돌콩오일, 연꽃꽃추출물, 향료… · 7종 택1(리치·에어리실크·로즈 등)은 전성분이 다릅니다",
    },
    offers: [{ label: "1개 100ml (무료배송 · 롯데ON)", price: 16030, size: 100, primary: true }],
    shops: [
      {
        shop: "롯데홈쇼핑",
        price: 16030,
        shipping: "무료배송",
        note: "최저가 · 2026-12-29",
        url: "https://prod.danawa.com/info/?pcode=48924914",
      },
      {
        shop: "옥션",
        price: 16380,
        shipping: "무료배송",
        note: "16,380원 무료배송 · 2026-12-29",
        url: "https://prod.danawa.com/info/?pcode=48924914",
      },
      {
        shop: "G마켓",
        price: 16400,
        shipping: "무료배송",
        note: "16,400원 무료배송 · 2026-12-29",
        url: "https://prod.danawa.com/info/?pcode=48924914",
      },
      {
        shop: "11번가",
        price: 16750,
        shipping: "무료배송",
        note: "720원 비쌈 · 2026-12-29",
        url: "https://prod.danawa.com/info/?pcode=48924914",
      }
    ],
    bundleNote:
      "2026-12-29 다나와 기준 롯데ON·롯데홈쇼핑 16,030원(무료배송)이 가장 싸고, 현대Hmall 16,220원, 옥션 16,380원, G마켓 16,400원, 11번가·CJ온스타일 16,750원 순입니다. ‘7종 택1’ 상품이라 오리지널·리치·에어리실크·로즈 등 구성에 따라 전성분과 가격이 조금씩 다르니 담기 전에 종류를 확인하세요.",
    note:
      "해외에서 ‘엘세브 엑스트라오디네리 오일’로 알려진 제품입니다. 사이클로펜타실록세인·변성알코올·페닐트라이메티콘·다이메티콘올이 앞에 오고, 코코넛야자오일·해바라기씨오일·돌콩오일이 7~9번째에 있습니다. 변성알코올이 2번째라 실리콘 세럼 중에서도 가장 가볍고 빨리 마릅니다. 향료가 들어 있고 열보호 표기는 없습니다.",
    tags: ["silicone"],
    buyUrl: "https://prod.danawa.com/info/?pcode=48924914",
    imageUrl: "https://product-image.wconcept.co.kr/productimg/image/img2/12/308400812_GI17900.jpg",
    imageAlt: "로레알파리 엑스트라오디네리 오일 100ml",
    imageCredit: "제조사 제공 · W컨셉",
    imageScale: 1.32,
    hair: {
      firstIngredient: "사이클로펜타실록세인",
      plantTier: 2,
      plantPercent: null,
      plantOils: ["코코넛", "해바라기", "돌콩"],
      siliconeBase: true,
      siliconeFree: false,
      siliconeNote: "사이클로펜타실록세인·페닐트라이메티콘·다이메티콘올 1~4번",
      disclosure: "full",
      fragranceFree: false,
      heatProtection: false,
      heatLabel: null,
      summary: "실리콘·변성알코올 베이스 + 코코넛·해바라기·돌콩 오일",
      source:
        "에누리 가격비교 카탈로그 24904054·글로우픽 전성분(2026-12-19, 오리지널 기준) — 사이클로펜타실록세인, 변성알코올, 페닐트라이메티콘, 다이메티콘올, C12-15알킬벤조에이트, 캐모마일꽃추출물, 코코넛야자오일, 해바라기씨오일, 돌콩오일, 연꽃꽃추출물, 향료…",
    },
  },
  {
    id: "now-argan-oil-118",
    category: "hair-oil",
    name: "Solutions 유기농 100% 퓨어 아르간 오일 118ml",
    maker: "나우푸드 (NOW Foods)",
    claims: ["아르간커넬오일 100%", "USDA 유기농", "무향", "118ml"],
    ingredients: { waterFree: true, fragranceFree: true, ethanolFree: true },
    active: {
      contentValue: 100,
      contentUnit: "%",
      activeTotal: 118,
      source:
        "2026-12-19 확인 · 아이허브(kr.iherb.com) 28,890원(₩244/ml) · 4만 원 이상 무료배송이라 1통은 배송비 약 6,000원이 붙어 34,890원, 2통 57,780원은 무료배송(28,890원/통) · 전성분: Organic argania spinosa (argan) kernel oil (Moroccan) (100% pure)",
    },
    offers: [
      { label: "1통 118ml (배송비 약 6,000원 포함 · 아이허브)", price: 34890, size: 118, primary: true },
      { label: "2통 236ml (4만 원 이상 무료배송 · 아이허브)", price: 57780, size: 236 },
    ],
    bundleNote:
      "아이허브 1통 28,890원에 배송비 약 6,000원이 붙어 34,890원이고, 2통 57,780원부터 4만 원 이상 무료배송이 적용돼 통당 28,890원(100ml당 24,483원)까지 내려갑니다. 아르간 오일 1통으로 4만 원을 채우기 어려우면 2통을 사거나 다른 제품과 함께 담으세요.",
    note:
      "이번 비교에서 성분·스펙 점수가 가장 높은 100% 단일 오일입니다(9점). 전성분이 아르간커넬오일 하나뿐이라 향료·실리콘·보존제가 없습니다. USDA 유기농 인증을 받은 모로코산 아르간 오일이고, 118ml라 100ml당 29,569원입니다. 무향이라 취향을 타지 않지만, 오일 자체의 고소한 냄새가 약간 납니다.",
    tags: ["pure", "nofragrance"],
    buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/now-foods-solutions-certified-organic-100-pure-argan-oil-4-fl-oz-118-ml/47761"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/now/now07736/l/18.jpg",
    imageAlt: "나우푸드 Solutions 유기농 100% 퓨어 아르간 오일 118ml",
    imageCredit: "제조사 제공 · iHerb",
    hair: {
      firstIngredient: "아르간커넬오일",
      plantTier: 4,
      plantPercent: 100,
      plantOils: ["아르간"],
      siliconeBase: false,
      siliconeFree: true,
      siliconeNote: null,
      disclosure: "full",
      fragranceFree: true,
      heatProtection: false,
      heatLabel: null,
      summary: "아르간커넬오일 100% · 무향",
      source:
        "아이허브 상품 페이지(2026-12-19) — Organic argania spinosa (argan) kernel oil (Moroccan) (100% pure), USDA Organic, Non GMO, Expeller-Pressed, Hexane-Free",
    },
  },
  {
    id: "tsubaki-oil-force-m",
    category: "hair-oil",
    name: "오일 포스 엠 60ml",
    maker: "츠바키 (시세이도)",
    claims: ["동백나무씨오일 3번째", "미네랄오일·에스터 베이스", "무실리콘", "향료 있음"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-20 확인 · 올리브영 19,500원(정가 30,000원 35% 할인, 무료배송) · 에누리 최저 21,870원 무료배송 · 마켓컬리 24,000원 + 배송비 3,000원 = 27,000원 · 전성분(모아영·글로셸 19종, 국내 판매 제품): 펜타에리스리틸테트라에틸헥사노에이트, 미네랄오일, 동백나무씨오일, 에틸헥실팔미테이트, C13-14아이소알케인, 향료, 에칠헥실메톡시신나메이트, 토코페롤, 스쿠알란, 비스-에칠헥실옥시페놀메톡시페닐트리아진, 피토스테릴/옥틸도데실라우로일글루타메이트, 피토스테릴마카다미에이트, BHT, 리모넨, 리날룰, 제라니올, 벤질벤조에이트, 시트로넬올, 시트랄",
    },
    offers: [{ label: "1개 60ml (무료배송 · 올리브영)", price: 19500, size: 60, primary: true }],
    shops: [
      {
        shop: "올리브영",
        price: 19500,
        shipping: "무료배송",
        note: "정가 30,000원에서 35% 할인 · 배송비 포함 최저",
        url: "https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000234122",
      },
      {
        shop: "에누리 최저가",
        price: 21870,
        shipping: "무료배송",
        note: "현대Hmall 21,870원",
        url: "https://price.enuri.com/catalog/138339142",
      },
      {
        shop: "마켓컬리",
        price: 27000,
        shipping: "배송비 3,000원 포함",
        note: "24,000원 + 배송비 3,000원(4만 원 이상 무료)",
        url: "https://www.kurly.com/goods/1001633248",
      },
    ],
    bundleNote:
      "올리브영이 19,500원 무료배송으로 가장 싸고, 에누리 최저 21,870원, 마켓컬리는 24,000원에 배송비 3,000원이 붙어 27,000원입니다. 60ml라 100ml당으로 환산하면 32,500원입니다.",
    note:
      "실리콘이 아닌 에스터(펜타에리스리틸테트라에틸헥사노에이트)·미네랄오일 베이스에 동백나무씨오일을 3번째로 넣은 제품입니다. 글로셸의 전성분 순서 추정으로는 동백오일이 10% 안팎이지만 판매처에 함량 표기는 없습니다. 향료·BHT가 들어 있고 열보호 표기도 없습니다. 60ml라 100ml당 32,500원으로 100% 단일 오일보다 비쌉니다.",
    tags: [],
    buyUrl: "https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000234122",
    imageUrl: "https://image.oliveyoung.co.kr/cfimages/cf-goods/uploads/images/thumbnails/10/0000/0023/A00000023412201ko.jpg?l=ko",
    imageAlt: "츠바키 오일 포스 엠 60ml",
    imageCredit: "제조사 제공 · 올리브영",
    imageScale: 1.17,
    hair: {
      firstIngredient: "펜타에리스리틸테트라에틸헥사노에이트",
      plantTier: 3,
      plantPercent: null,
      plantOils: ["동백"],
      siliconeBase: false,
      siliconeFree: true,
      siliconeNote: null,
      disclosure: "full",
      fragranceFree: false,
      heatProtection: false,
      heatLabel: null,
      summary: "에스터·미네랄오일 베이스 + 동백나무씨오일 3번째",
      source:
        "모아영·글로셸 전성분(2026-09-25 확인, 19종) — 펜타에리스리틸테트라에틸헥사노에이트, 미네랄오일, 동백나무씨오일(3번), 에틸헥실팔미테이트, C13-14아이소알케인, 향료… 실리콘 성분 없음",
    },
  },
      {
      id: "amos-repair-cica-bonding-oil",
      category: "hair-oil",
      name: "리페어 시카 본딩 오일 100ml",
      maker: "아모스 프로페셔널",
      claims: [
        "실리콘 베이스",
        "아르간·마카다미아·호호바",
        "전성분 34종 공개",
        "향료 있음"
      ],
      ingredients: {
        waterFree: false
      },
      active: {
        contentValue: 0,
        contentUnit: "%",
        activeTotal: 1,
        source: "2026-12-19 확인 · 아모레몰 34,000원(30,000원 이상 무료배송) · 글로우픽 표기 100ml 32,000원 · 전성분(아모스프로 공식): 사이클로펜타실록세인, 다이메티콘올, C12-15알킬벤조에이트, 카프릴릭/카프릭트라이글리세라이드, 다이카프릴릴카보네이트, 향료, 벤질살리실레이트, 리날룰, 하이드록시시트로넬알, 헥실신남알, 아르간커넬오일, 마카다미아씨오일…호호바씨오일… (34종)"
      },
      offers: [
        {
          label: "1개 100ml (배송비 포함 · 11번가)",
          price: 32900,
          size: 100,
          primary: true
        }
      ],
      bundleNote: "아모레몰이 34,000원으로 30,000원 이상 무료배송입니다. 글로우픽에는 32,000원으로 적혀 있고, G마켓·11번가 등 오픈마켓에서는 27,000~30,000원대 판매처도 확인되지만 재고·정품 여부를 확인하지 못해 대표가로 쓰지 않았습니다.",
      note: "‘시카 본딩’을 내세운 손상모용 오일로, 앞의 두 가지가 사이클로펜타실록세인·다이메티콘올인 실리콘 베이스입니다. 아르간커넬오일이 11번째, 마카다미아·호호바가 뒤에 이어지고 전성분이 34종으로 많습니다. 향료와 알레르기 향료 성분이 여러 개 들어 있고, 열보호 표기는 없습니다. 100ml당 32,900원(배송비 포함, 11번가)입니다.",
      tags: [
        "silicone"
      ],
      buyUrl: "https://price.enuri.com/catalog/129861655",
      imageUrl: "https://images-kr.amoremall.com/products/004051000016/004051000016_01.jpg",
      imageAlt: "아모스 프로페셔널 리페어 시카 본딩 오일 100ml",
      imageCredit: "제조사 제공 · 아모레몰",
      hair: {
        firstIngredient: "사이클로펜타실록세인",
        plantTier: 2,
        plantPercent: null,
        plantOils: [
          "아르간",
          "마카다미아",
          "호호바"
        ],
        siliconeBase: true,
        siliconeFree: false,
        siliconeNote: "사이클로펜타실록세인·다이메티콘올 1~2번",
        disclosure: "full",
        fragranceFree: false,
        heatProtection: false,
        heatLabel: null,
        summary: "실리콘 베이스 + 아르간(11번째)·마카다미아·호호바",
        source: "아모스프로 공식·글로우픽 전성분(2026-12-19, 34종) — 사이클로펜타실록세인, 다이메티콘올, C12-15알킬벤조에이트, 카프릴릭/카프릭트라이글리세라이드, 다이카프릴릴카보네이트, 향료… 아르간커넬오일(11번), 마카다미아씨오일, 호호바씨오일…"
      },
      shops: [
        {
          shop: "11번가",
          price: 32900,
          shipping: "배송비 3,000원 포함",
          note: "29,900원 + 배송비 3,000원 · 2026-12-20 최저",
          url: "https://price.enuri.com/catalog/129861655"
        },
        {
          shop: "G마켓",
          price: 33410,
          shipping: "배송비 3,000원 포함",
          note: "30,410원 + 배송비 3,000원",
          url: "https://price.enuri.com/catalog/129861655"
        },
        {
          shop: "아모레몰",
          price: 34000,
          shipping: "무료배송",
          note: "아모레몰 34,000원 무료배송",
          url: "https://www.amoremall.com/kr/ko/product/detail?onlineProdCode=004051000016&onlineProdSn=64148"
        }
      ]
    },
  {
    id: "moroccanoil-treatment-original",
    category: "hair-oil",
    name: "트리트먼트 오리지널 100ml",
    maker: "모로칸오일",
    claims: ["아르간커넬오일 3번째", "실리콘 베이스", "전성분 7종 공개", "향료·색소"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 다나와(pcode 1665571) — 롯데ON 36,990원 무료배송, 11번가 41,900원, 옥션 42,400원 + 5,000원 = 47,400원, G마켓 42,420원 + 5,000원 = 47,420원, SSG·이마트몰 48,400원 · 2개 70,990원(개당 35,495원) · 전성분(모로칸오일 공식): 사이클로메티콘, 다이메티콘, 아르간커넬오일, 향료, 아마씨추출물, 적색225호, 황색204호",
    },
    offers: [
      { label: "1개 100ml (무료배송 · 롯데ON)", price: 36990, size: 100, primary: true },
      { label: "2개 200ml (개당 35,495원 · 다나와)", price: 70990, size: 200 },
    ],
    shops: [
      {
          shop: "롯데ON",
          price: 36990,
          shipping: "무료배송",
          note: "36,990원 무료배송 · 2026-12-29 최저",
          url: "https://prod.danawa.com/info/?pcode=1665571"
        },
      {
        shop: "11번가",
        price: 41900,
        shipping: "무료배송",
        note: "2026-12-29 기준 2위",
        url: "https://prod.danawa.com/info/?pcode=1665571",
      },
      {
        shop: "옥션",
        price: 47400,
        shipping: "배송비 5,000원 포함",
        note: "42,400원 + 배송비 5,000원",
        url: "https://prod.danawa.com/info/?pcode=1665571",
      },
      {
        shop: "G마켓",
        price: 47420,
        shipping: "배송비 5,000원 포함",
        note: "42,420원 + 배송비 5,000원",
        url: "https://prod.danawa.com/info/?pcode=1665571",
      },
      {
        shop: "SSG·이마트몰",
        price: 48400,
        shipping: "무료배송",
        note: "8,900원 비쌈",
        url: "https://prod.danawa.com/info/?pcode=1665571",
      }
    ],
    bundleNote:
      "2026-12-29 다나와 기준 롯데ON 36,990원(무료배송)이 가장 싸고, 11번가 41,900원, 옥션 42,400원 + 배송비 5,000원 = 47,400원, G마켓 42,420원 + 배송비 5,000원 = 47,420원, SSG·이마트몰 48,400원 순입니다. 2개 구성은 70,990원(개당 35,495원)입니다.",
    note:
      "아르간 오일 열풍을 일으킨 제품이지만, 전성분은 사이클로메티콘·다이메티콘(실리콘)이 1~2번이고 아르간커넬오일은 3번째입니다. 전성분이 7개뿐으로 향료와 아마씨추출물, 적색225호·황색204호(색소)까지 공개되어 있습니다. 향이 강한 편이고 열보호 표기는 없습니다. 100ml당 36,990원입니다.",
    tags: ["silicone"],
    buyUrl: "https://prod.danawa.com/info/?pcode=1665571",
    imageUrl: "https://img.danuri.io/catalog-image/571/665/001/050d2a74c76c48ac8ac9a22f9a3369b2.jpg",
    imageAlt: "모로칸오일 트리트먼트 오리지널 100ml",
    imageCredit: "제조사 제공 · 다나와",
    hair: {
      firstIngredient: "사이클로메티콘",
      plantTier: 3,
      plantPercent: null,
      plantOils: ["아르간"],
      siliconeBase: true,
      siliconeFree: false,
      siliconeNote: "사이클로메티콘·다이메티콘 1~2번",
      disclosure: "full",
      fragranceFree: false,
      heatProtection: false,
      heatLabel: null,
      summary: "실리콘 베이스 + 아르간커넬오일 3번째",
      source:
        "모로칸오일 공식·판매처 전성분(2026-12-19): 사이클로메티콘, 다이메티콘, 아르간커넬오일(3번), 향료, 아마씨추출물, 적색225호, 황색204호 (7종 전체)",
    },
  },
  {
    id: "hennaking-pure-argan",
    category: "hair-oil",
    name: "퓨어 아르간 오일 100ml",
    maker: "헤나킹",
    claims: ["아르간커넬오일 5.6%", "실리콘·에스터 베이스", "전성분 19종 공개", "향료 있음"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 5.6,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-19 확인 · 에누리 가격비교 카탈로그 136019914 — 테이크 스토어 45,000원 + 배송비 2,500원 = 47,500원, 48,950원 + 2,500원 = 51,450원, 66,760원 무료배송 · 전성분(에누리): 다이메티콘올, 호호바씨오일, 포도씨오일, 아보카도오일, 아메리카헤이즐넛씨오일, 판테놀… 사이클로펜타실록세인, 향료, 다이실록세인, C12-15알킬벤조에이트, 아르간커넬오일(56000ppm), 다이메타콘, 올리브오일, 해바라기씨오일, 베타-카로틴, 리날룰, 리모넨, 시트로넬올, 제라니올, 쿠마린",
    },
    offers: [{ label: "1개 100ml (배송비 포함 · 테이크 스토어)", price: 47500, size: 100, primary: true }],
    shops: [
      {
        shop: "테이크 스토어",
        price: 47500,
        shipping: "배송비 2,500원 포함",
        note: "45,000원 + 배송비 2,500원 · 배송비 포함 최저",
        url: "https://price.enuri.com/catalog/136019914",
      },
      {
        shop: "오늘출발 판매처",
        price: 51450,
        shipping: "배송비 2,500원 포함",
        note: "48,950원 + 배송비 2,500원",
        url: "https://price.enuri.com/catalog/136019914",
      },
      {
        shop: "무료배송 판매처",
        price: 66760,
        shipping: "무료배송",
        note: "19,260원 비쌈",
        url: "https://price.enuri.com/catalog/136019914",
      },
    ],
    bundleNote:
      "테이크 스토어 45,000원 + 배송비 2,500원 = 47,500원이 가장 싸고, 같은 상품을 무료배송으로 파는 곳은 66,760원까지 비쌉니다. 이름이 같은 ‘아르간 오일’이라도 판매처마다 값이 크게 달라 결제 전 판매처와 함량 표기를 확인하세요.",
    note:
      "이름은 ‘퓨어 아르간 오일’이지만 전성분에 아르간커넬오일이 56,000ppm(5.6%)으로 적혀 있습니다. 다이메티콘올·사이클로펜타실록세인·다이실록세인·C12-15알킬벤조에이트가 앞에 오는 실리콘·에스터 베이스이고, 호호바·포도씨·아보카도·헤이즐넛·올리브·해바라기 오일이 함께 들어 있습니다. 향료가 있고 열보호 표기는 없습니다.",
    tags: ["silicone"],
    buyUrl: "https://price.enuri.com/catalog/136019914",
    imageUrl: "https://img.danuri.io/catalog-image/511/418/093/de66d52fbe914e14a159be5a5df0c69b.jpg",
    imageAlt: "헤나킹 퓨어 아르간 오일 100ml",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.13,
    hair: {
      firstIngredient: "다이메티콘올",
      plantTier: 1,
      plantPercent: 5.6,
      plantOils: ["호호바", "포도씨", "아보카도", "헤이즐넛", "아르간", "올리브", "해바라기"],
      siliconeBase: true,
      siliconeFree: false,
      siliconeNote: "다이메티콘올·사이클로펜타실록세인·다이실록세인·다이메티콘",
      disclosure: "full",
      fragranceFree: false,
      heatProtection: false,
      heatLabel: null,
      summary: "실리콘·에스터 베이스 + 아르간커넬오일 5.6%(56,000ppm)·식물성 오일 다수",
      source:
        "에누리 가격비교 전성분(2026-12-19, 19종) — 다이메티콘올, 호호바씨오일… 아르간커넬오일(56000ppm)… 향료 포함",
    },
  },
  {
    id: "kerastase-elixir-ultime-original-75",
    category: "hair-oil",
    name: "엘릭서 얼팀 오리지널 헤어 오일 75ml",
    maker: "케라스타즈 (로레알)",
    claims: ["최대 230℃ 열 보호", "동백·아르간·마룰라 등 오일", "아이소도데케인·실리콘 베이스", "향료 있음"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-20 확인 · 올리브영 73,080원(정가 93,000원 21% 할인, 무료배송) · W컨셉 93,000원 + 배송비 2,500원(3만 원 미만) · SSG 본사직영 64,035원(쿠폰 적용가) · 구 100ml는 해외 판매처 78,480원 무료배송(에누리 카탈로그 14100899) · 전성분(케라스타즈 공식·W컨셉): 아이소도데케인, 카프릴릭/카프릭트라이글리세라이드, 다이메티콘, 다이카프릴릴에터, 다이메티콘올, 트라이메틸실록시실리케이트, 향료, 유차나무씨오일, 아르간커넬오일, 마룰라씨오일, 옥수수배아유, 프라칵시씨오일, 양구슬냉이씨오일, 리날룰, 알파-아이소메틸아이오논, 리모넨, 토코페롤, 쿠마린, 벤질알코올, 동백나무꽃추출물, 인디안구스베리열매추출물 · ‘최대 230℃ 열 보호’ 표기",
    },
    offers: [{ label: "1개 75ml (무료배송 · 올리브영)", price: 73080, size: 75, primary: true }],
    shops: [
      {
        shop: "올리브영",
        price: 73080,
        shipping: "무료배송",
        note: "정가 93,000원에서 21% 할인 · 배송비 포함 최저",
        url: "https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000212049",
      },
      {
        shop: "해외 판매처(구 100ml)",
        price: 78480,
        shipping: "무료배송",
        note: "구 100ml 용량 · 에누리 최저 78,480원(해외)",
        url: "https://price.enuri.com/catalog/14100899",
      },
      {
        shop: "W컨셉",
        price: 93000,
        shipping: "무료배송",
        note: "정가 · 3만 원 이상 무료배송",
        url: "https://www.wconcept.co.kr/Product/306223782",
      }
    ],
    bundleNote:
      "국내 공식 용량은 75ml로 바뀌어 올리브영 73,080원(100ml당 97,440원)이 가장 싸고, W컨셉은 정가 93,000원입니다. 해외 판매처에는 구 100ml가 78,480원(100ml당 78,480원)까지 보이지만 해외 배송·정품 여부를 확인해야 합니다.",
    note:
      "이번 비교에서 유일하게 열보호를 숫자로 밝힌 제품입니다(‘최대 230℃ 열 보호’). 아이소도데케인·카프릴릭/카프릭트라이글리세라이드·다이메티콘 베이스에 동백나무씨오일(유차나무씨오일)이 8번째, 아르간커넬오일·마룰라씨오일이 뒤를 잇습니다. 향료가 들어 있고, 75ml라 100ml당 97,440원으로 이번 비교에서 가장 비쌉니다.",
    tags: ["silicone", "heat"],
    buyUrl: "https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000212049",
    imageUrl: "https://image.oliveyoung.co.kr/cfimages/cf-goods/uploads/images/thumbnails/10/0000/0021/A00000021204904ko.jpg?l=ko",
    imageAlt: "케라스타즈 엘릭서 얼팀 오리지널 헤어 오일 75ml",
    imageCredit: "제조사 제공 · 올리브영",
    imageScale: 1.18,
    hair: {
      firstIngredient: "아이소도데케인",
      plantTier: 2,
      plantPercent: null,
      plantOils: ["동백(유차나무씨)", "아르간", "마룰라", "옥수수배아", "프라칵시", "양구슬냉이"],
      siliconeBase: true,
      siliconeFree: false,
      siliconeNote: "다이메티콘·다이메티콘올·트라이메틸실록시실리케이트 3~6번",
      disclosure: "full",
      fragranceFree: false,
      heatProtection: true,
      heatLabel: "최대 230℃ 열 보호",
      summary: "아이소도데케인·실리콘 베이스 + 동백·아르간·마룰라 오일 · 230℃ 열 보호",
      source:
        "케라스타즈 공식·W컨셉 전성분(2026-12-19) — 아이소도데케인, 카프릴릭/카프릭트라이글리세라이드, 다이메티콘, 다이카프릴릴에터, 다이메티콘올, 트라이메틸실록시실리케이트, 향료, 유차나무씨오일(8번), 아르간커넬오일, 마룰라씨오일… · 케라스타즈 공식 ‘최대 230도 열 보호’",
    },
  },

  /* ── 헤어 오일 · 확인 필요(전성분 미공개·품절) — 모든 순위에서 빼고 번호 없이 따로 모은다 */
  {
    id: "amos-repair-cmc-oil",
    category: "hair-oil",
    name: "리페어 CMC 오일 100ml",
    maker: "아모스 프로페셔널",
    claims: ["열보호 기술 표기", "전성분 미공개", "27,710원 무료배송"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      priceNote: "전성분 미공개 — 성분·스펙 점수 산출 불가 · 순위 제외",
      source:
        "2026-12-29 확인 · 에누리 가격비교 카탈로그 128339787 — 11번가 27,710원 무료배송(최저) · 제조사(아모스프로페셔널) 소개: SeraCMC Complex·연꽃씨추출물·로즈마리잎 추출물·씨드오일 콤플렉스, 열보호 기술 · 아모레몰·에누리·글로우픽에서 전성분 전체 확인 불가",
    },
    offers: [{ label: "1개 100ml (무료배송 · 11번가)", price: 27710, size: 100, primary: true }],
    bundleNote:
      "2026-12-29 에누리 기준 11번가 27,710원 무료배송이 가장 싸고, 아모레몰 29,000원 + 배송비 2,500원(3만 원 이상 무료) = 31,500원입니다.",
    note:
      "아모스의 대표 헤어오일로 열보호 기술과 ‘SeraCMC Complex·연꽃씨추출물·로즈마리잎·씨드오일 콤플렉스’를 소개하지만, 아모레몰·에누리 어디에도 전성분 전체가 공개돼 있지 않습니다. 식물성 오일을 몇 번째에 얼마나 넣었는지, 실리콘 비중이 어떠한지 확인할 수 없어 성분·스펙 점수를 매기지 않고 순위에서 뺐습니다. 수치 대신 전성분을 공개하면 바로 순위에 올리겠습니다.",
    caution:
      "전성분 목록이 공개돼 있지 않습니다. 사기 전에 아모스 고객센터나 판매처에 전체 성분을 먼저 물어보세요.",
    cautionLabel: "전성분 미확인",
    holdReason: "확인 필요 — 전성분 미공개(식물성 오일 함량·실리콘 비중 확인 불가)",
    tags: ["check"],
    buyUrl: "https://price.enuri.com/catalog/128339787",
    imageUrl: "https://images-kr.amoremall.com/products/004051000022/004051000022_01.jpg",
    imageAlt: "아모스 프로페셔널 리페어 CMC 오일 100ml",
    imageCredit: "제조사 제공 · 아모레몰",
  },
  {
    id: "headspa7-nourishing-dual-ampoule-oil",
    category: "hair-oil",
    name: "시그니처 H7 너리싱 듀얼 앰플 오일 100ml",
    maker: "헤드스파7",
    claims: ["정가 79,000원 · 판매가 63,000원", "공식몰 품절", "전성분 미확인"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      priceNote: "공식몰 품절 — 현재 실결제가·성분 미확인 · 순위 제외",
      source:
        "2026-12-19 확인 · 헤드스파7 공식몰(headspa7.com) — 소비자가 79,000원, 판매가 63,000원, 20,000원 이상 무료배송, SOLD OUT(품절) · h7official.com도 79,000원 품절 · 다른 판매처의 현재 실결제가와 전성분은 확인되지 않음",
    },
    offers: [{ label: "1개 100ml (공식몰 판매가 · 품절)", price: 63000, size: 100, primary: true }],
    bundleNote:
      "공식몰 판매가 63,000원(79,000원에서 할인)이라지만 2026-12-19 현재 품절(SOLD OUT)이고, 판매 중인 다른 판매처를 찾지 못했습니다. 재입고되면 가격이 달라질 수 있습니다.",
    note:
      "헤드스파7의 듀얼 앰플 오일이지만 공식몰에서 품절이고 다른 판매처의 실결제가와 전성분도 확인되지 않았습니다. 지금은 살 수 없는 상품이라 모든 순위에서 빼고 ‘제외(확인 필요)’에 적었습니다. 재고와 성분이 확인되면 순위에 올리겠습니다.",
    caution:
      "공식몰 품절 상품입니다. 재입고 알림을 받거나 다른 판매처의 재고를 확인한 뒤 구매하세요.",
    cautionLabel: "품절",
    holdReason: "확인 필요 — 공식몰 품절(현재 실결제가·성분 미확인)",
    tags: ["check"],
    buyUrl: "https://headspa7.com/product/7-%EC%B6%94%EA%B0%80%EC%A0%81%EB%A6%BD-%EC%8B%9C%EA%B7%B8%EB%8B%88%EC%B2%98-h7-%EB%84%88%EB%A6%AC%EC%8B%B1-%EB%93%80%EC%96%BC-%EC%95%B0%ED%94%8C-%EC%98%A4%EC%9D%BC-100ml/579/category/1/display/38/",
    imageUrl: "https://headspa7.com/web/product/big/202606/421d3e758a1d18911d59f54c0e02167b.jpg",
    imageAlt: "헤드스파7 시그니처 H7 너리싱 듀얼 앰플 오일 100ml",
    imageCredit: "제조사 제공 · 헤드스파7 공식몰",
    imageScale: 1.69,
  },
  {
    id: "makdam-camellia-oil-100",
    category: "hair-oil",
    name: "프리미엄 동백오일 동백기름 100ml",
    maker: "맑을담",
    claims: ["동백오일(제품명)", "전성분 미공개", "배송비 2,800원"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      priceNote: "전성분 미공개 — 100% 동백오일인지 확인 불가 · 순위 제외",
      source:
        "2026-12-19 확인 · 에누리 가격비교 카탈로그 104528753 — G마켓 6,510원 + 배송비 2,800원 = 9,310원(최저), 6,650원 + 2,800원, 6,950원 + 2,800원, 11번가 6,950원 + 2,800원 · 맑을담 공식몰 7,000원 + 배송비 2,800원 · 판매 페이지·공식몰에 전성분 표기 없음",
    },
    offers: [{ label: "1개 100ml (배송비 포함 · G마켓)", price: 9310, size: 100, primary: true }],
    bundleNote:
      "G마켓 6,510원에 배송비 2,800원이 붙어 9,310원이고, 11번가 6,950원 + 2,800원 = 9,750원, 맑을담 공식몰 7,000원 + 2,800원 = 9,800원입니다. 500ml는 27,000원(100ml당 5,400원)으로 더 쌉니다.",
    note:
      "제품명이 ‘동백오일’이고 값도 100ml당 9,310원으로 싸지만, 판매 페이지와 공식몰 어디에도 전성분이 적혀 있지 않아 100% 동백나무씨오일인지 다른 오일과 섞였는지 확인할 수 없습니다. 성분을 확인할 수 없는 제품은 순위에서 빼는 원칙에 따라 번호 없이 ‘제외(확인 필요)’에 두었습니다. 판매자에게 전성분을 확인하면 순위에 올리겠습니다.",
    caution:
      "전성분 표기가 없습니다. 사기 전에 판매자에게 ‘동백나무씨오일 100%인지’ 먼저 물어보세요.",
    cautionLabel: "전성분 미확인",
    holdReason: "확인 필요 — 전성분 미공개(100% 동백오일인지 확인 불가)",
    tags: ["check"],
    buyUrl: "https://bitl.bz/Xqd5w5",
    imageUrl: "https://gdimg.gmarket.co.kr/1827663115/still/1000?ver=1775800837",
    imageAlt: "맑을담 프리미엄 동백오일 동백기름 100ml",
    imageCredit: "제조사 제공 · G마켓",
    imageScale: 1.14,
  },
  /* ── 감자칩 (오리지널·솔트만) — 2026-12-22 실측
     맛 시즈닝 제품은 제외하고 오리지널(솔트/씨솔트/클래식)만 담았다.
     대표 가격은 배송비를 더한 실결제액, 단가는 100g당. */
  {
    id: "orion-pocachip-original-66x20",
    category: "potato-chips",
    name: "포카칩 오리지널 66g × 20봉",
    maker: "오리온",
    claims: ["생감자 90%", "팜올레인유+고올레산해바라기유", "합성향료 포함", "오리지널"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-22 확인 · G마켓(오리온 공식 스타배송) 66g×20봉 25,500원 무료배송(10g당 194원) · 에누리 11577599 60g×20봉 27,200원(옥션 무료배송)·11번가 25,650원+3,000원 · 원재료(이마트 에브리데이·식약처): 생감자 90%, 식물성유지[팜올레인유, 고올레산해바라기유], 조미가공염, 합성향료 · 나트륨 250mg/66g(379mg/100g)",
    },
    offers: [{ label: "66g × 20봉 (1,320g · 무료배송)", price: 25500, size: 1320, primary: true }],
    shops: [
      {
        shop: "G마켓",
        price: 25500,
        shipping: "무료배송",
        note: "66g×20봉 · 배송비 포함 최저",
        url: "https://bitl.bz/FurJBX",
      },
      {
        shop: "11번가",
        price: 18000,
        shipping: "무료배송",
        note: "60g×10봉 · 100g당 3,000원",
        size: 600,
        url: "https://prod.danawa.com/info/?pcode=115663813",
      },
      {
        shop: "에누리 최저가",
        price: 27200,
        shipping: "무료배송",
        note: "60g×20봉 · 옥션 무료배송",
        size: 1200,
        url: "https://price.enuri.com/catalog/11577599",
      },
    ],
    bundleNote:
      "66g×20봉(1,320g) G마켓 25,500원 무료배송이 100g당 1,932원으로 가장 낮습니다. 60g×10봉 11번가 18,000원은 100g당 3,000원이라 오히려 비쌉니다. 낱개(66g)는 1,480원 안팎으로 100g당 2,240원을 넘습니다.",
    note:
      "‘생감자 100%’ 문구와 달리 원재료명에는 생감자 90%로 적혀 있고, 팜올레인유에 고올레산해바라기유를 섞은 혼합식용유로 튀깁니다. 조미가공염 뒤에 합성향료가 있어 전성분 단순성 점수는 0점입니다. 그래도 생감자 90%에 해바라기유가 섞인 오리지널 중 가장 흔한 기준점입니다.",
    tags: ["fresh", "thin"],
    buyUrl: "https://bitl.bz/FurJBX",
    imageUrl: "https://img.danuri.io/catalog-image/384/735/004/7b9bc6df7a3c43aba93b3ba222fc98cb.jpg",
    imageAlt: "포카칩 오리지널 66g × 20봉",
    imageCredit: "제조사 제공 · 에누리 가격비교",
    imageScale: 1.26,
    chip: {
      form: "fresh",
      texture: "thin",
      potatoPercent: 90,
      potatoTier: 4,
      oil: "팜올레인유 + 고올레산해바라기유",
      oilTier: 0,
      additiveTier: 0,
      sodiumPer100g: 379,
      sodiumTier: 0.5,
      summary: "생감자 90% · 팜올레인유+고올레산해바라기유 · 조미가공염·합성향료",
      source:
        "이마트 에브리데이 상품고시·식약처 품목제조보고 — 생감자 90%, 식물성유지[팜올레인유, 고올레산해바라기유], 조미가공염, 합성향료 · 에누리 영양정보 나트륨 230~250mg/60~66g",
    },
    rating: { shop: "다나와 종합평점", score: 4.9, reviewsText: "999+", source: "다나와 가격비교 상품평(포카칩 오리지널 66g)", checkedOn: "2026-12-25" },
  },
  {
    id: "nongshim-sumichip-original-85x10",
    category: "potato-chips",
    name: "수미칩 오리지널 85g × 10봉",
    maker: "농심",
    claims: ["생감자 94% (국산 수미)", "미강유+팜유", "무향료", "오리지널"],
    ingredients: { waterFree: true, fragranceFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-22 확인 · 다나와 117379704(가격갱신 2026.12.22) — 쿠팡 23,000원 무료배송, 옥션 23,960원, G마켓 25,960원, 11번가 26,080원 · 에누리 8200146 같음 · 원재료: 생감자 94%(수미, 국산), 미강유(태국산), 팜유(말레이시아산), 조미염분말{볶음천일염} · 나트륨 120mg/30g(400mg/100g)",
    },
    offers: [{ label: "85g × 10봉 (850g · 무료배송)", price: 23000, size: 850, primary: true }],
    shops: [
      {
        shop: "쿠팡",
        price: 23000,
        shipping: "무료배송",
        note: "배송비 포함 최저",
        url: "https://prod.danawa.com/info/?pcode=117379704",
      },
      {
        shop: "옥션",
        price: 23960,
        shipping: "무료배송",
        note: "960원 비쌈",
        url: "https://price.enuri.com/catalog/8200146",
      },
      {
        shop: "G마켓",
        price: 25960,
        shipping: "무료배송",
        note: "2,960원 비쌈",
        url: "https://price.enuri.com/catalog/8200146",
      },
      {
        shop: "11번가",
        price: 26080,
        shipping: "무료배송",
        note: "3,080원 비쌈",
        url: "https://price.enuri.com/catalog/8200146",
      },
    ],
    bundleNote:
      "85g 낱개는 2,360원(100g당 2,776원)이지만, 10봉 묶음은 쿠팡 23,000원 무료배송으로 100g당 2,706원까지 내려갑니다. 1봉당 2,300원입니다.",
    note:
      "이번 비교에서 생감자 함량이 가장 높은(94%, 국산 수미) 국내 오리지널입니다. 다만 미강유(태국산)에 팜유를 섞어 튀겨 오일 점수는 0점이고, 나트륨은 120mg/30g으로 100g당 400mg입니다. 조미료는 볶음천일염을 섞은 조미염분말뿐이라 향료·MSG는 없습니다.",
    tags: ["fresh", "thin"],
    buyUrl: "https://prod.danawa.com/info/?pcode=117379704",
    imageUrl: "https://img.danuri.io/catalog-image/704/379/117/42b6aefda3d14f359ae2b2a229739670.jpg",
    imageAlt: "수미칩 오리지널 85g × 10봉",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.07,
    chip: {
      form: "fresh",
      texture: "thin",
      potatoPercent: 94,
      potatoTier: 4,
      oil: "미강유 + 팜유",
      oilTier: 0,
      additiveTier: 1,
      sodiumPer100g: 400,
      sodiumTier: 0.5,
      summary: "생감자 94%(국산 수미) · 미강유+팜유 · 조미염분말(볶음천일염)",
      source:
        "농심 수미칩 브랜드 페이지·식약처 품목제조보고(알담) — 생감자 94%(수미, 국산), 미강유, 팜유, 조미염분말 · 다나와 영양정보 나트륨 120mg/30g",
    },
  },
  {
    id: "nongshim-potatochip-original-390",
    category: "potato-chips",
    name: "포테토칩 오리지널 390g",
    maker: "농심",
    claims: ["생감자 91%", "미강유+팜유", "390g", "오리지널"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-22 확인 · 코스트코 코리아 504316 — 390g 7,790원 배송비 포함(10g당 200원) · 에누리 11691501 60g×6개 9,900원 무료배송 · 원재료(코스트코·식약처): 생감자(호주산), 미강유(태국산), 팜유(말레이시아산), 조미염분말 · 식약처 총 나트륨 1,689mg/390g(433mg/100g)",
    },
    offers: [{ label: "390g (코스트코 · 배송비 포함)", price: 7790, size: 390, primary: true }],
    shops: [
      {
        shop: "코스트코",
        price: 7790,
        shipping: "배송비 포함",
        note: "390g · 100g당 1,997원",
        size: 390,
        url: "https://www.costco.co.kr/Foods/Snack/CookieCracker/Nongshim-Potato-Chips-390g/p/504316",
      },
      {
        shop: "에누리 최저가",
        price: 9900,
        shipping: "무료배송",
        note: "60g×6개 · 100g당 2,750원",
        size: 360,
        url: "https://price.enuri.com/catalog/11691501",
      },
      {
        shop: "G마켓",
        price: 10690,
        shipping: "무료배송",
        note: "60g×6개 · 100g당 2,969원",
        size: 360,
        url: "https://price.enuri.com/catalog/11691501",
      },
    ],
    bundleNote:
      "60g 낱개는 1,050~1,600원(100g당 1,750~2,667원)이지만, 코스트코 390g은 7,790원 배송비 포함으로 100g당 1,997원입니다. 60g×6개 묶음(9,900원 무료배송)은 100g당 2,750원이라 코스트코가 훨씬 쌉니다.",
    note:
      "1980년 출시된 국내 최초 생감자칩입니다. 생감자(호주산)에 미강유·팜유를 섞어 튀기고 조미염분말만 더해 향료는 없지만, 코스트코 390g은 총 나트륨 1,689mg으로 100g당 433mg입니다. 100g당 1,997원으로 국내 생감자 오리지널 중 단가가 낮은 편입니다.",
    tags: ["fresh", "thin"],
    buyUrl: "https://www.costco.co.kr/Foods/Snack/CookieCracker/Nongshim-Potato-Chips-390g/p/504316",
    imageUrl: "https://www.costco.co.kr/medias/sys_master/images/h3c/hf8/245232836476958.jpg",
    imageAlt: "포테토칩 오리지널 390g",
    imageCredit: "제조사 제공 · 코스트코 공식몰",
    imageScale: 1.2,
    chip: {
      form: "fresh",
      texture: "thin",
      potatoPercent: 91,
      potatoTier: 4,
      oil: "미강유 + 팜유",
      oilTier: 0,
      additiveTier: 1,
      sodiumPer100g: 433,
      sodiumTier: 0.5,
      summary: "생감자 91%(호주산) · 미강유+팜유 · 조미염분말",
      source:
        "코스트코 코리아 상품 스펙·식약처 품목제조보고 — 생감자 91%(미국산/호주산), 미강유, 팜유, 조미염분말 · 식약처 영양성분 390g 총 나트륨 1,689mg",
    },
  },
  {
    id: "nobrand-saengsaeng-guerande-salt-110",
    category: "potato-chips",
    name: "생생감자칩 게랑드 소금맛 110g",
    maker: "노브랜드 × 해태",
    claims: ["생감자 90.7% (국내산)", "팜올레인유+해바라기유", "게랑드 천일염", "오리지널(소금)"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-22 확인 · 다나와 30206027(가격갱신 2026.12.19) — 쿠팡 5,100원 무료배송(배송비 포함 최저) · 이마트 매장 1,980원(2023~2025 후기·공식 판매가) · 원재료: 감자(국내산) 90.7%, 혼합식용유(팜올레인유, 해바라기유, 토코페롤), 짭짤한맛시즈닝(정제소금, 다시마엑기스분말, 천일염) · 나트륨 150mg/30g(500mg/100g)",
    },
    offers: [{ label: "110g 1봉 (무료배송 · 쿠팡)", price: 5100, size: 110, primary: true }],
    shops: [
      {
        shop: "쿠팡",
        price: 5100,
        shipping: "무료배송",
        note: "온라인 배송 최저 · 이마트 매장 판매가는 1,980원",
        url: "https://prod.danawa.com/info/?pcode=30206027",
      },
    ],
    bundleNote:
      "이마트·노브랜드 매장에서는 110g 1,980원(100g당 1,800원)이지만, 온라인 배송으로 확인된 곳은 쿠팡 5,100원 무료배송(100g당 4,636원) 한 곳뿐입니다. 매장에서 직접 사면 이 페이지의 최저가 순위가 뒤집힐 수 있습니다.",
    note:
      "노브랜드와 해태가 함께 만든 국내산 생감자 오리지널입니다. 감자 90%대에 팜올레인유·해바라기유를 섞어 튀기고, 게랑드 천일염과 다시마엑기스분말을 넣었습니다. 합성향료·MSG 없이 조미가 단순하지만, 온라인 가격이 100g당 4,636원이라 매장 구매보다 비쌉니다.",
    tags: ["fresh", "thin"],
    buyUrl: "https://prod.danawa.com/info/?pcode=30206027",
    imageUrl: "https://img.danuri.io/catalog-image/027/206/030/a0fd2270bff041f1a5068d0a20ec88ad.jpg",
    imageAlt: "생생감자칩 게랑드 소금맛 110g",
    imageCredit: "제조사 제공 · 다나와",
    chip: {
      form: "fresh",
      texture: "thin",
      potatoPercent: 90.7,
      potatoTier: 4,
      oil: "팜올레인유 + 해바라기유",
      oilTier: 0,
      additiveTier: 1,
      sodiumPer100g: 500,
      sodiumTier: 0,
      summary: "생감자 90.7%(국내산) · 팜올레인유+해바라기유 · 정제소금·다시마엑기스분말·천일염",
      source:
        "제품 포장 원재료(2023 후기 2건) — 감자(국내산) 90.7%, 혼합식용유(팜올레인유, 해바라기유), 짭짤한맛시즈닝(정제소금, 다시마엑기스분말, 천일염) · 다이어트카메라·글루코핏 영양 DB 나트륨 150mg/30g(500mg/100g)",
    },
  },
  {
    id: "kirkland-pink-salt-kettle-907",
    category: "potato-chips",
    name: "커클랜드 히말라야 핑크솔트 케틀칩 907g",
    maker: "커클랜드 (제조 케틀 푸드)",
    claims: ["감자 67%", "홍화유+해바라기유+카놀라유", "첨가물 없음", "오리지널(씨솔트)"],
    ingredients: { waterFree: true, fragranceFree: true, ethanolFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 다나와 30328889(가격갱신 2026.12.29) — 쿠팡 6,940원+배송비 3,500원=10,440원 · G마켓 12,350원 무료배송, 옥션 12,600원 무료배송, 신세계몰 13,160원 무료배송, 11번가 17,720원 · 원재료(코스트코 코리아): 감자 67%, 홍화유, 해바라기유, 카놀라유, 히말라야소금 1% · 나트륨 390mg/100g",
    },
    offers: [{ label: "907g 1봉 (배송비 포함 · 쿠팡)", price: 10440, size: 907, primary: true }],
    shops: [
      {
        shop: "쿠팡",
        price: 10440,
        shipping: "배송비 3,500원 포함",
        note: "6,940원 + 배송비 3,500원 · 배송비 포함 최저 · 2026-12-29",
        url: "https://prod.danawa.com/info/?pcode=30328889",
      },
      {
        shop: "G마켓",
        price: 12350,
        shipping: "무료배송",
        note: "1,910원 비쌈 · G마켓 베이비또",
        url: "https://bitl.bz/VPgOUw",
      },
      {
        shop: "옥션",
        price: 12600,
        shipping: "무료배송",
        note: "1,620원 비쌈 · 무료배송",
        url: "https://price.enuri.com/catalog/117595929",
      },
      {
        shop: "현대Hmall",
        price: 13160,
        shipping: "무료배송",
        note: "2,720원 비쌈 · 신세계몰 13,160원",
        url: linkprice("hmall", "https://www.hmall.com/md/pda/itemPtc?slitmCd=2258321494"),
      }
    ],
    bundleNote:
      "907g 한 봉(대용량)이라 100g당 1,151원(10,440원 기준)으로 이번 비교에서 가장 쌉니다. 2026-12-29 다나와 기준 쿠팡은 6,940원에 배송비 3,500원이 붙어 10,440원, G마켓 12,350원, 옥션 12,600원 무료배송, 신세계몰 13,160원, 11번가 17,720원입니다. 코스트코 매장(회원제)에서 직접 사면 더 낮을 수 있지만, 온라인 배송 기준으로는 쿠팡이 최저입니다.",
    note:
      "케틀 푸드가 만들어 코스트코에서 파는 907g 대용량 케틀칩입니다. 원재료는 감자 67%, 홍화유·해바라기유·카놀라유, 히말라야소금 1%뿐이라 합성향료·MSG·유화제가 없습니다. 팜유를 쓰지 않아 오일 점수 2점, 첨가물 2점을 받아 성분·스펙 6.5점입니다. 다만 907g 한 봉이라 개봉 후 습기를 피해 밀폐해야 합니다.",
    tags: ["fresh", "simple", "kettle"],
    buyUrl: "https://prod.danawa.com/info/?pcode=30328889",
    imageUrl: "https://img.danuri.io/catalog-image/889/328/030/1ba8cd7e86b840a096ac62e923e267b1.jpg",
    imageAlt: "커클랜드 히말라야 핑크솔트 케틀칩 907g",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.11,
    chip: {
      form: "fresh",
      texture: "kettle",
      potatoPercent: 67,
      potatoTier: 2,
      oil: "홍화유 + 해바라기유 + 카놀라유",
      oilTier: 2,
      additiveTier: 2,
      sodiumPer100g: 390,
      sodiumTier: 0.5,
      summary: "감자 67% · 홍화유·해바라기유·카놀라유 · 히말라야소금 1%",
      source:
        "코스트코 코리아 상품 스펙(674986)·에누리 원료 — 감자 67%, 홍화유, 해바라기유, 카놀라유, 히말라야소금 1% · 나트륨 390mg/100g",
    },
  },
  {
    id: "lays-classic-184",
    category: "potato-chips",
    name: "레이즈 클래식 감자칩 184.2g",
    maker: "레이즈 (프리토레이)",
    claims: ["감자 62.04%", "해바라기유+옥수수유+카놀라유", "첨가물 없음", "오리지널(클래식)"],
    ingredients: { waterFree: true, fragranceFree: true, ethanolFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-22 확인 · 에누리 19370200(2026.12.22) — G마켓 6,000원 무료배송(배송비 포함 최저), CJ온스타일 6,000원 무료배송, 11번가 4,880원+2,500원=7,380원, 옥션 5,100원+3,000원=8,100원 · 원재료(롯데마트 제타 상품고시): 감자 62.04%, 식물성유지(해바라기유, 옥수수유, 카놀라유), 정제소금 · 나트륨 170mg/28g(607mg/100g)",
    },
    offers: [{ label: "184.2g 1봉 (무료배송 · G마켓)", price: 6000, size: 184.2, primary: true }],
    shops: [
      {
        shop: "G마켓",
        price: 6000,
        shipping: "무료배송",
        note: "배송비 포함 최저",
        url: "https://price.enuri.com/catalog/19370200",
      },
      {
        shop: "CJ온스타일",
        price: 6000,
        shipping: "무료배송",
        note: "G마켓과 같은 값",
        url: "https://price.enuri.com/catalog/19370200",
      },
      {
        shop: "11번가",
        price: 7380,
        shipping: "배송비 2,500원 포함",
        note: "4,880원 + 배송비 2,500원",
        url: "https://price.enuri.com/catalog/19370200",
      },
      {
        shop: "옥션",
        price: 8100,
        shipping: "배송비 3,000원 포함",
        note: "5,100원 + 배송비 3,000원",
        url: "https://price.enuri.com/catalog/19370200",
      },
    ],
    bundleNote:
      "1봉 184.2g은 G마켓·CJ온스타일 6,000원 무료배송으로 100g당 3,257원입니다. 11번가 낱개(4,880원)는 배송비 2,500원이 붙어 7,380원, 옥션은 8,100원입니다. 롯데마트·매크로온 매장에서는 5,690원(100g당 3,088원)에 팔고, 3개 담으면 1개 무료 행사가 있습니다.",
    note:
      "미국 프리토레이의 클래식 오리지널입니다. 감자 62.04%, 해바라기유·옥수수유·카놀라유, 정제소금뿐이라 향료·MSG·유화제가 없어 전성분 점수 2점입니다. 다만 나트륨이 170mg/28g으로 100g당 607mg이라 나트륨 점수는 0점입니다.",
    tags: ["fresh", "simple", "thin"],
    buyUrl: "https://price.enuri.com/catalog/19370200",
    imageUrl: "https://img.danuri.io/catalog-image/962/479/028/5d3567cdcf4e4c3389fc3644e122fbe3.jpg",
    imageAlt: "레이즈 클래식 감자칩 184.2g",
    imageCredit: "제조사 제공 · 에누리 가격비교",
    imageScale: 1.06,
    chip: {
      form: "fresh",
      texture: "thin",
      potatoPercent: 62.04,
      potatoTier: 2,
      oil: "해바라기유 + 옥수수유 + 카놀라유",
      oilTier: 2,
      additiveTier: 2,
      sodiumPer100g: 607,
      sodiumTier: 0,
      summary: "감자 62.04% · 해바라기유·옥수수유·카놀라유 · 정제소금",
      source:
        "롯데마트 제타 상품고시 — 감자 62.04%, 식물성유지(해바라기유, 옥수수유, 카놀라유), 정제소금 · 에누리 영양정보 나트륨 170mg/28g",
    },
  },
  {
    id: "torres-selecta-evoo-125",
    category: "potato-chips",
    name: "토레스 셀렉타 엑스트라버진 올리브오일 감자칩 125g",
    maker: "토레스 (Torres Selecta)",
    claims: ["감자 61.9%", "엑스트라버진 올리브유 37%", "첨가물 없음", "오리지널(정제소금)"],
    ingredients: { waterFree: true, fragranceFree: true, ethanolFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-22 확인 · 메가마트몰 14220395 — 125g 6,980원 + 배송비 3,000원(3만원 이상 무료) = 9,980원 · 오가닉스토리 744 — 125g 7,000원 + 배송비 3,000원 = 10,000원 · 쿠팡 125g×2개 14,000원 로켓배송(100g당 5,600원, 12-19 기준) · 원재료(오가닉스토리 상품고시): 감자, 엑스트라버진올리브유 37%, 정제소금 · 나트륨 550mg/125g(440mg/100g)",
    },
    offers: [{ label: "125g 1봉 (배송비 포함 · 메가마트)", price: 9980, size: 125, primary: true }],
    shops: [
      {
        shop: "메가마트",
        price: 9980,
        shipping: "배송비 3,000원 포함",
        note: "6,980원 + 배송비 3,000원(3만원 이상 무료) · 배송비 포함 최저",
        url: "https://www.megamart.com/product/14220395",
      },
      {
        shop: "오가닉스토리",
        price: 10000,
        shipping: "배송비 3,000원 포함",
        note: "7,000원 + 배송비 3,000원(4만원 이상 무료)",
        url: "https://organic-story.com/product/%ED%86%A0%EB%A0%88%EC%8A%A4-%EC%85%80%EB%A0%89%ED%83%80-%EC%97%91%EC%8A%A4%ED%8A%B8%EB%9D%BC%EB%B2%84%EC%A7%84-%EC%98%AC%EB%A6%AC%EB%B8%8C%EC%98%A4%EC%9D%BC-125g/744/",
      },
      {
        shop: "쿠팡",
        price: 14000,
        shipping: "로켓배송",
        note: "125g×2개 묶음 · 100g당 5,600원(12-19 기준)",
        size: 250,
        url: "https://www.lowchart.com/8584783435-24892843026",
      },
    ],
    bundleNote:
      "1봉(125g)은 메가마트 6,980원 + 배송비 3,000원 = 9,980원(100g당 7,984원), 오가닉스토리 7,000원 + 3,000원 = 10,000원입니다. 쿠팡은 125g×2개 묶음이 14,000원 로켓배송이라 100g당 5,600원까지 내려가지만, 12월 19일 가격 추적 기준이라 결제 전 가격을 확인하세요.",
    note:
      "스페인 토레스의 프리미엄 오리지널입니다. 원재료가 감자, 엑스트라버진 올리브유 37%, 정제소금뿐이라 향료·첨가물이 없습니다. 올리브유로 튀긴 제품 중 1봉 값이 1만 원 안팎으로 가장 접근하기 좋지만, 나트륨은 100g당 440mg입니다.",
    tags: ["fresh", "cleanoil", "simple", "thin"],
    buyUrl: "https://www.megamart.com/product/14220395",
    imageUrl: "https://static.megamart.com/product/image/1422/14220395/14220395_1_960.jpg",
    imageAlt: "토레스 셀렉타 엑스트라버진 올리브오일 감자칩 125g",
    imageCredit: "제조사 제공 · 메가마트",
    chip: {
      form: "fresh",
      texture: "thin",
      potatoPercent: 61.9,
      potatoTier: 2,
      oil: "엑스트라버진 올리브유 37%",
      oilTier: 3,
      additiveTier: 2,
      sodiumPer100g: 440,
      sodiumTier: 0.5,
      summary: "감자 61.9% · 엑스트라버진 올리브유 37% · 정제소금",
      source:
        "오가닉스토리 상품고시·제조사(Torres Selecta) — 감자, 엑스트라버진올리브유 37%, 정제소금 · 나트륨 550mg/125g",
    },
  },
  {
    id: "lachinata-olive-oil-100",
    category: "potato-chips",
    name: "라치나타 올리브오일 감자칩 100g",
    maker: "라치나타 (La Chinata)",
    claims: ["감자", "엑스트라버진 올리브유 33.5%", "첨가물 없음", "오리지널(소금)"],
    ingredients: { waterFree: true, fragranceFree: true, ethanolFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-22 확인 · 라치나타코리아 1000000353 — 100g 9,000원 + 배송비 3,000원(7만원 이상 무료) = 12,000원 · 라치나타 스페인 공식몰 — 100g 2.10유로, 원재료 감자·EVOO 33.5%·소금, 소금 0.6g/100g(나트륨 약 240mg) · 국내 판매처는 라치나타코리아 한 곳 확인",
    },
    offers: [{ label: "100g 1봉 (배송비 포함 · 라치나타코리아)", price: 12000, size: 100, primary: true }],
    shops: [
      {
        shop: "라치나타코리아",
        price: 12000,
        shipping: "배송비 3,000원 포함",
        note: "9,000원 + 배송비 3,000원(7만원 이상 무료)",
        url: "https://www.lachinatakorea.com/goods/goods_view.php?goodsNo=1000000353",
      },
    ],
    bundleNote:
      "100g 한 봉 9,000원에 배송비 3,000원이 붙어 12,000원(100g당 12,000원)입니다. 7만 원 이상 사면 배송비가 무료가 되지만, 한 봉만 사기엔 비싼 편입니다.",
    note:
      "스페인 라치나타의 올리브오일 감자칩입니다. 감자, 엑스트라버진 올리브유 33.5%, 소금뿐이고 소금이 0.6g/100g으로 100g당 나트륨 약 240mg이라 이번 비교에서 나트륨이 가장 낮습니다. 다만 국내 판매처가 라치나타코리아 한 곳뿐이고 100g당 12,000원으로 가장 비쌉니다.",
    tags: ["fresh", "cleanoil", "simple", "thin"],
    buyUrl: "https://www.lachinatakorea.com/goods/goods_view.php?goodsNo=1000000353",
    imageUrl: "https://godomall.speedycdn.net/b1a4a6c3bb56dc5f931afffc9cc8dbdb/goods/1000000353/image/magnify/register_magnify_079.jpg",
    imageAlt: "라치나타 올리브오일 감자칩 100g",
    imageCredit: "제조사 제공 · 라치나타코리아",
    imageScale: 1.33,
    chip: {
      form: "fresh",
      texture: "thin",
      potatoPercent: 66.5,
      potatoTier: 2,
      oil: "엑스트라버진 올리브유 33.5%",
      oilTier: 3,
      additiveTier: 2,
      sodiumPer100g: 240,
      sodiumTier: 1,
      summary: "감자 66.5% · 엑스트라버진 올리브유 33.5% · 소금",
      source:
        "라치나타 공식몰(lachinata.es)·라치나타코리아 — 감자, 엑스트라버진 올리브유 33.5%, 소금 · 영양정보 소금 0.6g/100g(나트륨 약 240mg)",
    },
  },
  {
    id: "boulder-canyon-avocado-148",
    category: "potato-chips",
    name: "볼더캐년 아보카도 오일 클래식 씨솔트 감자칩 148.8g",
    maker: "볼더캐년 (Boulder Canyon)",
    claims: ["감자", "아보카도유", "천일염", "첨가물 없음"],
    ingredients: { waterFree: true, fragranceFree: true, ethanolFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-22 확인 · 크로켓(web.croket.co.kr) — 볼더캐년 아보카도 오일 감자칩 클래식 시솔트 케틀칩 148.8g 10,900원 + 해외배송 10,000원 = 20,900원 · iHerb 283.5g(10oz)는 9,123원으로 표시되지만 국내 배송 불가(‘not available in your region’) · 원재료(iHerb): Potatoes, avocado oil, sea salt · 나트륨 120mg/28g(429mg/100g)",
    },
    offers: [{ label: "148.8g 1봉 (해외배송 포함 · 크로켓)", price: 20900, size: 148.8, primary: true }],
    shops: [
      {
        shop: "크로켓",
        price: 20900,
        shipping: "해외배송 10,000원 포함",
        note: "10,900원 + 해외배송 10,000원 · 확인된 국내 구매처",
        url: "https://web.croket.co.kr/seller/product/69eab2b55b18516f6525c11d",
      },
    ],
    bundleNote:
      "148.8g 한 봉 10,900원에 해외배송비 10,000원이 붙어 20,900원(100g당 14,046원)입니다. 같은 셀러 상품과 합배송(1,000원)이 가능하다고 안내돼 있어, 함께 살 때는 배송비 부담이 줄 수 있습니다.",
    note:
      "원재료가 감자, 아보카도유, 천일염 셋뿐인 케틀칩입니다. 아보카도유로 튀겨 오일 점수 3점, 첨가물 2점, 100g당 나트륨 429mg으로 성분·스펙 9.5점(이번 비교 1위)입니다. 다만 국내에서는 해외배송비가 붙어 100g당 14,000원을 넘습니다. iHerb 10oz는 국내 배송이 막혀 있어 판매처로 넣지 않았습니다.",
    tags: ["fresh", "cleanoil", "simple", "kettle"],
    buyUrl: "https://web.croket.co.kr/seller/product/69eab2b55b18516f6525c11d",
    imageUrl: "https://img.croketglobal.net/item/thumbnail/cebe827a-677c-4e78-bcfb-a7b8104675bd.webp",
    imageAlt: "볼더캐년 아보카도 오일 클래식 씨솔트 감자칩 148.8g",
    imageCredit: "제조사 제공 · 크로켓",
    chip: {
      form: "fresh",
      texture: "kettle",
      potatoPercent: null,
      potatoTier: 4,
      oil: "아보카도유",
      oilTier: 3,
      additiveTier: 2,
      sodiumPer100g: 429,
      sodiumTier: 0.5,
      summary: "생감자 슬라이스 · 아보카도유 · 천일염",
      source:
        "iHerb·Whole Foods 원재료 표기 — Potatoes, avocado oil, sea salt · iHerb 영양정보 나트륨 120mg/28g · 크로켓 판매 페이지 가격",
    },
  },
  /* ── 감자칩 · 참고(성형감자: 감자플레이크·전분 베이스) — 순위에서 빼고 하단 참고로만 둔다 */
  {
    id: "pringles-original-110x12",
    category: "potato-chips",
    name: "프링글스 오리지널 110g × 12통",
    maker: "켈로그 (농심켈로그)",
    claims: ["성형감자(감자플레이크)", "식물성유지", "유화제·말토덱스트린", "오리지널"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 에누리 2585574(2026.12.29) — 20,670원 무료배송(배송비 포함 최저), 현대Hmall 21,270원, 11번가 21,890원 · 다나와 3013697(12.20) — 쿠팡 19,560원(유/무료배송) · 원재료(현대Hmall 고시): 말린감자, 식물성유지, 밀전분, 옥수수가루, 쌀가루, 말토덱스트린, 유화제, 정제소금, 포도당 · 나트륨 95mg/25g(380mg/100g)",
    },
    offers: [{ label: "110g × 12통 (1,320g · 무료배송)", price: 20670, size: 1320, primary: true }],
    shops: [
      {
        shop: "현대Hmall",
        price: 21270,
        shipping: "무료배송",
        note: "110g×12통 · 2026-12-29 확인",
        url: "https://price.enuri.com/catalog/2585574",
      },
      {
        shop: "11번가",
        price: 21890,
        shipping: "배송비 3,000원 포함",
        note: "21,890원 무료배송 · 2026-12-29",
        url: "https://price.enuri.com/catalog/2585574",
      },
      {
        shop: "쿠팡",
        price: 19560,
        shipping: "유/무료배송",
        note: "배송비 조건이 불명확해 대표가에서 제외",
        url: "https://prod.danawa.com/info/?pcode=3013697",
      }
    ],
    bundleNote:
      "110g×12통은 2026-12-29 에누리 기준 20,670원 무료배송이 100g당 1,566원입니다. 현대Hmall 21,270원, 11번가 21,890원이고, 쿠팡은 19,560원으로 표기되지만 배송비 조건이 ‘유/무료배송’으로만 적혀 있어 배송비 포함 최저가로 확정하지 않았습니다. 낱개 1통은 1,520원(100g당 1,382원)입니다.",
    note:
      "감자플레이크에 밀전분·옥수수가루·쌀가루·유화제·말토덱스트린을 섞어 성형한 대표적인 성형감자입니다. 오리지널(솔트) 맛이지만 생감자를 얇게 썬 감자칩과 원료가 달라 순위에서 뺐습니다. 100g당 1,566원(20,670원 기준)으로 값만 보면 가장 낮은 편이라 참고로 적었습니다.",
    caution:
      "감자플레이크·밀전분·옥수수가루·쌀가루를 섞어 성형한 제품입니다. 통째로 썬 생감자칩보다 감자 함량이 낮고 유화제·말토덱스트린이 들어 있습니다.",
    cautionLabel: "성형감자",
    tone: "caution",
    tags: ["formed"],
    buyUrl: "https://price.enuri.com/catalog/2585574",
    imageUrl: "https://img.danuri.io/catalog-image/697/013/003/22bc237a99424f6d9cd69c8caa46dde9.jpg",
    imageAlt: "프링글스 오리지널 110g × 12통",
    imageCredit: "제조사 제공 · 에누리 가격비교",
    imageScale: 1.02,
    chip: {
      form: "formed",
      texture: null,
      potatoPercent: null,
      potatoTier: 0,
      oil: "식물성유지(종류 미표기)",
      oilTier: 0,
      additiveTier: 0,
      sodiumPer100g: 380,
      sodiumTier: 0.5,
      summary: "성형감자(감자플레이크+밀전분·옥수수가루·쌀가루) · 식물성유지(종류 미표기) · 유화제·말토덱스트린",
      source:
        "현대Hmall 제품 고시·다나와 영양정보 — 말린감자, 식물성유지, 밀전분, 옥수수가루, 쌀가루, 말토덱스트린, 유화제, 정제소금, 포도당 · 나트륨 95mg/25g",
    },
    rating: { shop: "다나와 종합평점", score: 4.9, reviewsText: "999+", source: "다나와 가격비교 상품평(프링글스 오리지널 110g)", checkedOn: "2026-12-25" },
  },
  {
    id: "nobrand-potatochip-original-110x6",
    category: "potato-chips",
    name: "노브랜드 감자칩 오리지널 110g × 6개",
    maker: "노브랜드 (이마트)",
    claims: ["성형감자(건조감자플레이크 59.8%)", "팜올레인유", "MSG·유화제", "오리지널"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 에누리 116293644(2026.12.29) — 110g×6개 14,400원 무료배송, 1개 1,790원+3,000원=4,790원 · 다나와 3691928 — 1개 1,400원+3,500원 · 원재료(포장 표기): 건조감자플레이크 59.8%, 팜올레인유[부틸히드록시아니솔], 타피오카전분, 포도당, 유화제, 정제소금, 설탕, 흰후추분말, L-글루탐산나트륨 · 나트륨 200mg/28g(714mg/100g)",
    },
    offers: [{ label: "110g × 6개 (660g · 무료배송)", price: 14400, size: 660, primary: true }],
    shops: [
      {
        shop: "옥션",
        price: 14400,
        shipping: "무료배송",
        note: "110g×6개 · 배송비 포함 최저 · 2026-12-29",
        url: "https://price.enuri.com/catalog/116293644",
      },
      {
        shop: "롯데ON",
        price: 14400,
        shipping: "무료배송",
        note: "옥션과 같은 값 · 2026-12-29",
        url: "https://price.enuri.com/catalog/116293644",
      },
      {
        shop: "G마켓",
        price: 4790,
        shipping: "배송비 3,000원 포함",
        note: "1개 1,790원 + 배송비 3,000원 · 100g당 4,355원",
        size: 110,
        url: "https://price.enuri.com/catalog/12950710",
      }
    ],
    bundleNote:
      "110g×6개는 2026-12-29 에누리 기준 14,400원 무료배송으로 100g당 2,182원입니다. 1개만 사면 1,400~1,790원에 배송비 3,000~3,500원이 붙어 4,355원을 넘습니다.",
    note:
      "건조감자플레이크 59.8%에 팜올레인유, 타피오카전분, 포도당, 유화제, L-글루탐산나트륨(MSG)을 더해 성형한 제품입니다. 말레이시아에서 만들어 수입하며 110g 1,400원으로 저렴하지만, 성형감자라 순위에서 뺐습니다. 나트륨도 100g당 714mg으로 높은 편입니다.",
    caution:
      "건조감자플레이크·타피오카전분을 성형하고 MSG·유화제·산화방지제(BHA)를 넣은 제품입니다. 1,400원대 가격이 장점이지만 생감자칩이 아닙니다.",
    cautionLabel: "성형감자",
    tone: "caution",
    tags: ["formed"],
    buyUrl: "https://price.enuri.com/catalog/116293644",
    imageUrl: "https://img.danuri.io/catalog-image/191/033/015/74ede5c5d5f64449a6659c7eb1fcb718.jpg",
    imageAlt: "노브랜드 감자칩 오리지널 110g × 6개",
    imageCredit: "제조사 제공 · 에누리 가격비교",
    imageScale: 1.05,
    chip: {
      form: "formed",
      texture: null,
      potatoPercent: 59.8,
      potatoTier: 0,
      oil: "팜올레인유",
      oilTier: 0,
      additiveTier: 0,
      sodiumPer100g: 714,
      sodiumTier: 0,
      summary: "성형감자(건조감자플레이크 59.8%) · 팜올레인유 · 타피오카전분·포도당·유화제·MSG",
      source:
        "제품 포장 원재료(후기 사진 2건) — 건조감자플레이크 59.8%, 팜올레인유, 타피오카전분, 포도당, 유화제, 정제소금, 설탕, 흰후추분말, L-글루탐산나트륨 · 나트륨 200mg/28g",
    },
  },
  {
    id: "good-crisp-classic-original-160",
    category: "potato-chips",
    name: "굿크리스프 클래식 오리지널 포테이토 크리스프 160g",
    maker: "더 굿 크리스프 컴퍼니",
    claims: ["성형감자(건조감자플레이크)", "팜유", "첨가물 적음", "오리지널"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-22 확인 · iHerb(Good Crisp 110156) — 160g ₩6,549 + 배송비 ₩6,000(₩40,000 이상 무료배송) = ₩12,549 · 원재료: Dried potato flakes, palm oil (vitamin E), tapioca starch, salt, sugar, white pepper · 나트륨 170mg/28g(607mg/100g)",
    },
    offers: [{ label: "160g 1통 (배송비 포함 · 아이허브)", price: 12549, size: 160, primary: true }],
    shops: [
      {
        shop: "아이허브",
        price: 12549,
        shipping: "배송비 6,000원 포함",
        note: "6,549원 + 배송비 6,000원(4만원 이상 무료배송)",
        url: linkprice("iherb", "https://kr.iherb.com/pr/the-good-crisp-company-potato-crisps-classic-original-5-6-oz-160-g/110156"),
      },
    ],
    bundleNote:
      "160g 1통 6,549원에 배송비 6,000원이 붙어 12,549원(100g당 7,843원)입니다. 아이허브는 4만 원 이상 주문하면 무료배송이라 여러 통을 함께 사면 배송비가 사라집니다.",
    note:
      "‘첨가물 없는 클린 감자칩’처럼 보이지만 원재료는 건조감자플레이크, 팜유, 타피오카전분, 소금, 설탕, 흰후추입니다. 감자를 갈아 말린 플레이크를 성형한 제품이라 생감자칩과 같은 저울이 아니어서 순위에서 뺐습니다. 팜유를 쓰고 나트륨도 100g당 607mg입니다.",
    caution:
      "건조감자플레이크와 타피오카전분으로 성형하고 팜유로 튀긴 제품입니다. 전성분이 짧다는 점만으로 생감자칩과 같다고 보면 안 됩니다.",
    cautionLabel: "성형감자",
    tone: "caution",
    tags: ["formed"],
    buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/the-good-crisp-company-potato-crisps-classic-original-5-6-oz-160-g/110156"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/gcc/gcc00704/l/24.jpg",
    imageAlt: "굿크리스프 클래식 오리지널 포테이토 크리스프 160g",
    imageCredit: "제조사 제공 · iHerb",
    chip: {
      form: "formed",
      texture: null,
      potatoPercent: null,
      potatoTier: 0,
      oil: "팜유",
      oilTier: 0,
      additiveTier: 0,
      sodiumPer100g: 607,
      sodiumTier: 0,
      summary: "성형감자(건조감자플레이크) · 팜유 · 타피오카전분·설탕·흰후추",
      source:
        "iHerb 상품 페이지·제조사 영양표 — Dried potato flakes, palm oil (vitamin E), tapioca starch, salt, sugar, white pepper · 나트륨 170mg/28g",
    },
  },
  /* ── 감자칩 · 제외(확인 필요) — 품절이라 실결제가를 확인할 수 없어 모든 순위에서 뺀다 */
  {
    id: "kettle-brand-sea-salt-141",
    category: "potato-chips",
    name: "케틀 브랜드 포테이토칩 씨 솔트 141g",
    maker: "케틀 브랜드 (Kettle Foods)",
    claims: ["감자", "식물성유지(카놀라·해바라기·홍화·대두)", "천일염", "오리지널(씨솔트)"],
    ingredients: { waterFree: true, fragranceFree: true, ethanolFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      priceNote: "아이허브 품절 — 현재 실결제가 확인 불가 · 순위 제외",
      source:
        "2026-12-22 확인 · iHerb 33433 — Kettle Foods Potato Chips Sea Salt 141g 표시가 ₩7,098이지만 Out of stock(재입고일 미정) · 국내 다나와 15534161도 일시 품절 · 원재료: Potatoes, vegetable oils (canola and/or sunflower and/or safflower and/or soybean), sea salt · 나트륨 110mg/28g(393mg/100g)",
    },
    offers: [{ label: "141g 1봉 (아이허브 표시가 · 품절)", price: 7098, size: 141, primary: true }],
    bundleNote:
      "아이허브 표시가는 ₩7,098이지만 2026-12-22 기준 품절로 재입고일이 정해지지 않았습니다. 국내 다나와에 등록된 케틀브랜드 씨 솔트 비니거 142g도 일시 품절입니다.",
    note:
      "케틀 브랜드 오리지널 씨 솔트입니다. 감자와 식물성유지(카놀라·해바라기·홍화·대두 중 혼합), 천일염뿐이라 성분·스펙은 7.5점이지만, 아이허브·국내 모두 품절이라 지금 살 수 없어 순위에서 뺐습니다. 재고가 확인되면 순위에 올리겠습니다.",
    caution:
      "아이허브 품절 상품입니다. 재입고 알림을 받거나 다른 판매처의 재고를 확인한 뒤 구매하세요.",
    cautionLabel: "품절",
    holdReason: "확인 필요 — 아이허브·국내 품절(재입고일 미정 · 실결제가 확인 불가)",
    tags: ["fresh", "simple", "check", "kettle"],
    buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/kettle-foods-potato-chips-sea-salt-5-oz-141-g/33433"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/ktt/ktt00998/l/13.jpg",
    imageAlt: "케틀 브랜드 포테이토칩 씨 솔트 141g",
    imageCredit: "제조사 제공 · iHerb",
    chip: {
      form: "fresh",
      texture: "kettle",
      potatoPercent: null,
      potatoTier: 4,
      oil: "카놀라유·해바라기유·홍화유·대두유 중 혼합",
      oilTier: 1,
      additiveTier: 2,
      sodiumPer100g: 393,
      sodiumTier: 0.5,
      summary: "생감자 슬라이스 · 식물성유지(카놀라·해바라기·홍화·대두) · 천일염",
      source:
        "iHerb 33433 상품 페이지 — Potatoes, vegetable oils (canola and/or sunflower and/or safflower and/or soybean), sea salt · 나트륨 110mg/28g",
    },
  },
  {
    id: "siete-sea-salt-156",
    category: "potato-chips",
    name: "시에테 포테이토칩 씨 솔트 156g",
    maker: "시에테 (Siete)",
    claims: ["감자", "아보카도유", "천일염", "오리지널(씨솔트)"],
    ingredients: { waterFree: true, fragranceFree: true, ethanolFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      priceNote: "아이허브 품절 — 현재 실결제가 확인 불가 · 순위 제외",
      source:
        "2026-12-22 확인 · iHerb 140699 — Siete Potato Chips Sea Salt 156g 표시가 ₩6,146이지만 Out of stock(재입고일 미정) · 원재료: Potatoes, avocado oil, sea salt · 나트륨 140mg/28g(500mg/100g)",
    },
    offers: [{ label: "156g 1봉 (아이허브 표시가 · 품절)", price: 6146, size: 156, primary: true }],
    bundleNote:
      "아이허브 표시가는 ₩6,146이지만 2026-12-22 기준 품절로 재입고일이 정해지지 않았습니다.",
    note:
      "감자, 아보카도유, 천일염 셋뿐인 오리지널로 성분·스펙은 9점이지만, 아이허브에서 품절(재입고일 미정)이라 실결제가를 확인할 수 없어 순위에서 뺐습니다. 재고가 확인되면 순위에 올리겠습니다.",
    caution:
      "아이허브 품절 상품입니다. 재입고 알림을 신청하거나 다른 판매처 재고를 확인하세요.",
    cautionLabel: "품절",
    holdReason: "확인 필요 — 아이허브 품절(재입고일 미정 · 실결제가 확인 불가)",
    tags: ["fresh", "cleanoil", "simple", "check", "kettle"],
    buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/siete-potato-chips-sea-salt-5-5-oz-156-g/140699"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/sef/sef00807/l/6.jpg",
    imageAlt: "시에테 포테이토칩 씨 솔트 156g",
    imageCredit: "제조사 제공 · iHerb",
    chip: {
      form: "fresh",
      texture: "kettle",
      potatoPercent: null,
      potatoTier: 4,
      oil: "아보카도유",
      oilTier: 3,
      additiveTier: 2,
      sodiumPer100g: 500,
      sodiumTier: 0,
      summary: "생감자 슬라이스 · 아보카도유 · 천일염",
      source: "iHerb 140699 상품 페이지 — Potatoes, avocado oil, sea salt · 나트륨 140mg/28g",
    },
  },

  /* ── 올리브유 (생식용·엑스트라버진) — 2026-12-24 실측
     샐러드·드레싱·공복 음용 등 생으로 먹는 엑스트라버진만 담았다.
     퓨어·포마스·혼합유는 뒤의 ‘튀김·고열 조리용’ 품목에 둡니다.
     대표 가격은 배송비를 더한 실결제액, 단가는 100ml당. */
  {
    id: "kirkland-siurana-evoo-1l",
    category: "olive-oil-evoo",
    name: "커클랜드 시그니춰 시유라나 엑스트라버진 올리브유 1L",
    maker: "커클랜드 시그니춰(코스트코)",
    claims: ["스페인산 100%", "아르베키나 중심", "PDO 시우라나", "산도 최대 0.5%", "투명 유리병"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-24 확인 · 코스트코 코리아 온라인몰 16,990원 무료배송(100ml당 1,699원) · 원재료: 엑스트라버진 올리브유 100%(스페인산) · 생산자 UNIO ORIGEN SCCL · 라벨: MAXIMUM ACIDITY 0.5%, 2025 HARVEST, Crafted predominantly from Arbequina olives, PDO · 투명 유리병(상품 사진 확인)",
    },
    offers: [{ label: "1L · 무료배송", price: 16990, size: 1000, primary: true }],
    note:
      "라벨에 ‘MAXIMUM ACIDITY 0.5%’, ‘2025 HARVEST’, ‘Crafted predominantly from Arbequina olives’와 시우라나 PDO 마크가 있습니다. 아르베키나 품종 중심의 스페인산이지만 단일 품종 100% 표기는 아니고, 병이 투명 유리라 빛에 덜 안전합니다. 같은 커클랜드라도 테라 디 바리(이탈리아 PDO)와는 다른 제품입니다.",
    tags: ["certified"],
    buyUrl: "https://www.costco.co.kr/Foods/Processed-Food/Oils/Kirkland-Signature-Siurana-Extra-Virgin-Olive-Oil-1L/p/892188",
    imageUrl: "https://www.costco.co.kr/medias/sys_master/images/hdd/h8b/486927367307294.jpg",
    imageAlt: "커클랜드 시그니춰 시유라나 엑스트라버진 올리브유 1L",
    imageCredit: "제조사 제공 · 코스트코 공식몰",
    imageScale: 1.18,
    evoo: {
      acidity: "최대 0.5%",
      acidityTier: 2,
      coldPressed: false,
      coldLabel: "미표기(압착올리브유 100%)",
      coldTier: 1,
      variety: "아르베키나 중심",
      origin: "스페인 · 시우라나 PDO",
      originTier: 1.5,
      container: "glass",
      containerLabel: "투명 유리병",
      containerTier: 1.5,
      certification: "PDO",
      certTier: 1,
      summary: "산도 최대 0.5% · 아르베키나 중심(PDO) · 투명 유리병 · 냉압착 표기 없음",
      source: "코스트코 상품 페이지·라벨 사진 — MAXIMUM ACIDITY 0.5%, PDO Siurana, Arbequina 중심 · 투명 유리병(상품 사진 확인) · 2026-12-24 16,990원 배송비 포함",
    },
  },
  {
    id: "kirkland-terra-di-bari-evoo-1l",
    category: "olive-oil-evoo",
    name: "커클랜드 시그니춰 테라디바리 엑스트라버진 올리브유 1L",
    maker: "커클랜드 시그니춰(코스트코)",
    claims: ["이탈리아산", "테라 디 바리 PDO", "치마 디 비톤토·코라티나 중심", "산도 최대 0.5%", "차광 유리병"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-24 확인 · 코스트코 코리아 온라인몰 18,990원 무료배송(100ml당 1,899원) · 원재료: 압착올리브유 100% · 생산자 FINOLIVA GLOBAL SERVICE SPA(이탈리아 풀리아) · 라벨: TERRA DI BARI BITONTO P.D.O., MAXIMUM ACIDITY 0.5%, 2024~2025 HARVEST, Crafted predominantly from Cima di Bitonto and Coratina olives · 짙은 녹색 유리병(상품 사진 확인)",
    },
    offers: [{ label: "1L · 무료배송", price: 18990, size: 1000, primary: true }],
    note:
      "이탈리아 풀리아 테라 디 바리 비톤토 PDO 제품입니다. 라벨에 ‘MAXIMUM ACIDITY 0.5%’, ‘Crafted predominantly from Cima di Bitonto and Coratina olives’, ‘2024~2025 HARVEST’가 적혀 있습니다. 짙은 녹색 유리병이라 빛 차단에 유리하고, 시유라나(스페인)보다 산지·용기 점수가 높습니다.",
    tags: ["certified", "darkglass"],
    buyUrl: "https://www.costco.co.kr/Foods/Processed-Food/Oils/KS-Terra-di-Bari-Extra-Virgin-Olive-Oil-1L/p/1236325",
    imageUrl: "https://www.costco.co.kr/medias/sys_master/images/hfc/h6b/437678485700638.jpg",
    imageAlt: "커클랜드 시그니춰 테라디바리 엑스트라버진 올리브유 1L",
    imageCredit: "제조사 제공 · 코스트코 공식몰",
    imageScale: 1.07,
    evoo: {
      acidity: "최대 0.5%",
      acidityTier: 2,
      coldPressed: false,
      coldLabel: "미표기(압착올리브유 100%)",
      coldTier: 1,
      variety: "치마 디 비톤토·코라티나 중심",
      origin: "이탈리아 · 테라 디 바리 비톤토 PDO",
      originTier: 1.5,
      container: "dark-glass",
      containerLabel: "차광 유리병(짙은 녹색)",
      containerTier: 2,
      certification: "PDO",
      certTier: 1,
      summary: "산도 최대 0.5% · 치마 디 비톤토·코라티나 중심(PDO) · 차광 유리병 · 냉압착 표기 없음",
      source: "코스트코 상품 페이지·라벨 사진 — MAXIMUM ACIDITY 0.5%, PDO Terra di Bari Bitonto · 짙은 녹색 유리병(상품 사진 확인) · 2026-12-24 18,990원 배송비 포함",
    },
  },
  {
    id: "dececco-evoo-1l",
    category: "olive-oil-evoo",
    name: "데체코 엑스트라버진 올리브오일 1L (클래식)",
    maker: "데체코(De Cecco)",
    claims: ["이탈리아산 100%", "산도 0.4%", "저온 압착", "차광 유리병"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 다나와 4667502 — 쿠팡 8,990원+배송비 5,000원=13,990원(100ml당 1,399원), G마켓 11,430원+3,000원, 옥션 12,030원+3,000원, 신세계몰·SSG·이마트몰 12,290원+3,000원 · 원재료: 엑스트라버진 올리브유 100%(이탈리아산) · 다나와 상세: 산도 0.4%, 저온에서 압착 · 짙은 유리병(상품 사진 확인)",
    },
    offers: [{ label: "1L (쿠팡 8,990원 + 배송비 5,000원)", price: 13990, size: 1000, primary: true }],
    note:
      "다나와 최저가 쿠팡 8,990원에 배송비 5,000원을 더한 13,990원(100ml당 1,399원)이 2026-12-29 다나와 기준 배송비 포함 최저가입니다. G마켓은 11,430원 + 배송비 3,000원(14,430원), 옥션 12,030원 + 3,000원(15,030원), 신세계몰·SSG·이마트몰 12,290원 + 3,000원(15,290원)입니다. 다나와 상세에 ‘산도 0.4%, 저온에서 압착’으로 적혀 있고 병은 짙은 유리입니다. 배송비가 비싼 판매처가 많아 결제 전 배송비 포함 금액을 다시 확인하세요.",
    tags: ["lowacid", "cold", "darkglass"],
    buyUrl: "https://prod.danawa.com/info/?pcode=4667502",
    imageUrl: "https://img.danuri.io/catalog-image/502/667/004/90303328fc4f4319a6770f69cf61319c.jpeg",
    imageAlt: "데체코 엑스트라버진 올리브오일 1L (클래식)",
    imageCredit: "제조사 제공 · 다나와",
    evoo: {
      acidity: "0.4%",
      acidityTier: 2,
      coldPressed: true,
      coldLabel: "저온 압착",
      coldTier: 2,
      variety: null,
      origin: "이탈리아",
      originTier: 1.5,
      container: "dark-glass",
      containerLabel: "차광 유리병",
      containerTier: 2,
      certification: null,
      certTier: 0,
      summary: "산도 0.4% · 저온 압착 · 이탈리아 · 차광 유리병",
      source: "다나와 4667502 상품 상세(산도 0.4%, 저온 압착) · 원재료 엑스트라버진 올리브유 100%(이탈리아산) · 짙은 유리병(상품 사진 확인) · 2026-12-29 13,990원(배송비 포함)",
    },
    rating: { shop: "다나와 종합평점", score: 4.7, reviews: 6605, source: "다나와 VS검색 상품평", checkedOn: "2026-12-25" },
  },
  {
    id: "olitalia-evoo-1l",
    category: "olive-oil-evoo",
    name: "올리타리아 엑스트라버진 올리브유 1L",
    maker: "올리타리아(OLITALIA)",
    claims: ["이탈리아산 100%", "산도 0.8% 미만", "저온 추출(COLD EXTRACTED)", "차광 유리병"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 다나와 272365 — 쿠팡 18,880원 무료배송(100ml당 1,888원), 옥션 21,200원 무료배송 · 원재료: 압착올리브유 100%(이탈리아산) · 마켓컬리 상품 정보: 산도 0.8% 미만 · 병 라벨 COLD EXTRACTED(상품 사진 확인) · 짙은 갈색 유리병",
    },
    offers: [{ label: "1L · 무료배송", price: 18880, size: 1000, primary: true }],
    note:
      "병 라벨에 ‘COLD EXTRACTED’가 적혀 있고, 마켓컬리 상품 정보에는 산도 ‘0.8% 미만’으로 표기됩니다. 판매처에 따라 ‘0.3 수준’으로 소개되기도 하지만 제품 표기 기준인 0.8% 미만으로 계산했습니다. 짙은 갈색 유리병이고 1L 무료배송입니다. 2026-12-29 다나와 기준 쿠팡 18,880원 무료배송입니다.",
    tags: ["cold", "darkglass"],
    buyUrl: "https://prod.danawa.com/info/?pcode=272365",
    imageUrl: "https://img.danuri.io/catalog-image/365/272/000/9ca768f3f20e4d5cadb8eeea1506495d.jpeg",
    imageAlt: "올리타리아 엑스트라버진 올리브유 1L",
    imageCredit: "제조사 제공 · 다나와",
    evoo: {
      acidity: "0.8% 미만",
      acidityTier: 1.5,
      coldPressed: true,
      coldLabel: "저온 추출(COLD EXTRACTED)",
      coldTier: 2,
      variety: null,
      origin: "이탈리아",
      originTier: 1.5,
      container: "dark-glass",
      containerLabel: "차광 유리병(짙은 갈색)",
      containerTier: 2,
      certification: null,
      certTier: 0,
      summary: "산도 0.8% 미만 · 저온 추출 · 이탈리아 · 차광 유리병",
      source: "마켓컬리 상품 정보(산도 0.8% 미만) · 병 라벨 COLD EXTRACTED(상품 사진 확인) · 다나와 272365 2026-12-29 18,880원 무료배송",
    },
    rating: { shop: "다나와 종합평점", score: 4.7, reviews: 139, source: "다나와 VS검색 상품평", checkedOn: "2026-12-25" },
  },
  {
    id: "fontana-evoo-500ml",
    category: "olive-oil-evoo",
    name: "폰타나 엑스트라버진 올리브유 500ml (마라스카)",
    maker: "샘표식품",
    claims: ["스페인산", "마라스카 품종", "산도 0.22%", "냉압착", "차광 유리병"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 다나와 3855237 — 쿠팡 14,440원(유/무료배송, 100ml당 2,888원), 옥션 15,210원 무료배송 · 원재료: 압착올리브유 100%(스페인산) · 샘표 FAQ: 폰타나 올리브유 마라스카 500ml 산도 0.22%(2025년 5월 생산 제품 제조사 성적서 기준), 올리브유는 냉압착 방식 · 짙은 녹색 유리병(상품 사진 확인)",
    },
    offers: [{ label: "500ml · 무료배송", price: 14440, size: 500, primary: true }],
    note:
      "샘표 FAQ에 마라스카 500ml 산도 0.22%(2025년 5월 생산 제품 기준)로 적혀 있고, 폰타나 올리브유는 냉압착 방식이라고 안내합니다. 품종명 ‘마라스카’가 제품명에 붙어 있고 짙은 녹색 유리병입니다. 500ml라 개봉 후 빨리 쓰기 좋지만 100ml당으로 환산하면 1L 제품보다 비쌉니다. 2026-12-29 다나와 기준 쿠팡 14,440원(유/무료배송)입니다.",
    tags: ["lowacid", "cold", "darkglass"],
    buyUrl: "https://prod.danawa.com/info/?pcode=3855237",
    imageUrl: "https://img.danuri.io/catalog-image/237/855/003/7f6cb0dbe9f24bc7be7ebfaf669accf6.jpeg",
    imageAlt: "폰타나 엑스트라버진 올리브유 500ml (마라스카)",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.04,
    evoo: {
      acidity: "0.22%",
      acidityTier: 2.5,
      coldPressed: true,
      coldLabel: "냉압착",
      coldTier: 2,
      variety: "마라스카",
      origin: "스페인",
      originTier: 2,
      container: "dark-glass",
      containerLabel: "차광 유리병(짙은 녹색)",
      containerTier: 2,
      certification: null,
      certTier: 0,
      summary: "산도 0.22% · 냉압착 · 마라스카 단일 품종 · 스페인 · 차광 유리병",
      source: "샘표식품 FAQ — 폰타나 올리브유 마라스카 500ml 산도 0.22%, 올리브유 냉압착 · 짙은 녹색 유리병(상품 사진 확인) · 다나와 3855237 2026-12-29 14,440원",
    },
  },
  {
    id: "garpea-organic-evoo-500ml",
    category: "olive-oil-evoo",
    name: "가르페아 유기농 엑스트라버진 냉압착 올리브유 500ml",
    maker: "가르페아(KARPEA)",
    claims: ["그리스산 유기농", "냉압착", "차광 유리병", "산도 미표기"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 에누리 80795044 — 19,800원 무료배송(100ml당 3,960원), 최저 상품가 19,530원+2,610원=22,140원 · 원재료: 유기농 엑스트라버진 올리브유 100%(그리스) · 생산자 KARPEA S.A. · 짙은 녹색 유리병(상품 사진 확인) · 산도 수치 미표기",
    },
    offers: [{ label: "500ml · 무료배송(롯데백화점·롯데ON)", price: 19800, size: 500, primary: true }],
    note:
      "그리스 KARPEA가 만든 유기농 엑스트라버진입니다. 제품명에 ‘냉압착’이 있고 짙은 녹색 유리병이지만, 국내 판매 페이지에는 산도 수치가 적혀 있지 않아 산도 점수는 낮게 계산했습니다. 2026-12-29 에누리 기준 배송비 포함 최저는 19,800원 무료배송이고, 최저 상품가는 19,530원 + 배송비 2,610원 = 22,140원입니다. 다나와 최저가 18,600원+배송비 3,000원(21,600원)보다 19,800원 무료배송이 더 쌉니다.",
    tags: ["cold", "darkglass", "certified"],
    buyUrl: "https://price.enuri.com/catalog/80795044",
    imageUrl: "https://img.danuri.io/catalog-image/310/052/057/0971c791bdc14153822faeea270338c7.jpg",
    imageAlt: "가르페아 유기농 엑스트라버진 냉압착 올리브유 500ml",
    imageCredit: "제조사 제공 · 에누리 가격비교",
    imageScale: 1.05,
    evoo: {
      acidity: null,
      acidityTier: 1,
      coldPressed: true,
      coldLabel: "냉압착",
      coldTier: 2,
      variety: null,
      origin: "그리스",
      originTier: 1.5,
      container: "dark-glass",
      containerLabel: "차광 유리병(짙은 녹색)",
      containerTier: 2,
      certification: "유기농",
      certTier: 1,
      summary: "산도 미표기 · 냉압착 · 그리스 유기농 · 차광 유리병",
      source: "에누리 80795044·동원몰 상품 고시(유기농 엑스트라버진 올리브유 100%, 그리스, 냉압착) · 짙은 녹색 유리병(상품 사진 확인) · 산도 수치 미표기 · 2026-12-29 19,800원 무료배송",
    },
  },
  {
    id: "miosol-evoo-500ml",
    category: "olive-oil-evoo",
    name: "미오솔 엑스트라 버진 올리브 오일 500ml",
    maker: "미오솔(Miosol)",
    claims: ["스페인 안달루시아", "산도 0.25% 이하", "수확 후 24시간 내 냉압착", "차광 유리병"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-24 확인 · 다나와 100325069(가격갱신 2026.11.29) — 옥션·G마켓 20,610원 무료배송(100ml당 4,122원) · 원재료: 엑스트라버진 올리브유 100%(스페인) · 마켓컬리 상품 정보: 안달루시아 올리브, 산도 0.25% 이하, 수확 후 24시간 이내 냉압착 · 라벨 COLD EXTRACTED, PRODUCT OF SPAIN(상품 사진 확인) · 짙은 유리병",
    },
    offers: [{ label: "500ml · 무료배송", price: 20610, size: 500, primary: true }],
    note:
      "스페인 안달루시아 올리브를 수확 후 24시간 안에 냉압착했고 산도는 0.25% 이하로 안내됩니다. 병 라벨에 ‘COLD EXTRACTED’, ‘PRODUCT OF SPAIN’이 적혀 있습니다. 마켓컬리는 품절 상태이고, 다나와 최저가는 옥션·G마켓 20,610원 무료배송입니다(12월 기준).",
    tags: ["lowacid", "cold", "darkglass"],
    buyUrl: "https://prod.danawa.com/info/?pcode=100325069",
    imageUrl: "https://img.danuri.io/catalog-image/069/325/100/c90727df4ec34605ae8420a8aa74f443.jpg",
    imageAlt: "미오솔 엑스트라 버진 올리브 오일 500ml",
    imageCredit: "제조사 제공 · 다나와",
    evoo: {
      acidity: "0.25% 이하",
      acidityTier: 2.5,
      coldPressed: true,
      coldLabel: "냉압착(COLD EXTRACTED)",
      coldTier: 2,
      variety: null,
      origin: "스페인(안달루시아)",
      originTier: 1.5,
      container: "dark-glass",
      containerLabel: "차광 유리병",
      containerTier: 2,
      certification: null,
      certTier: 0,
      summary: "산도 0.25% 이하 · 냉압착 · 스페인 안달루시아 · 차광 유리병",
      source: "마켓컬리 상품 정보(산도 0.25% 이하, 수확 후 24시간 내 냉압착) · 병 라벨 COLD EXTRACTED(상품 사진 확인) · 다나와 100325069 2026-12-24 20,610원 무료배송",
    },
  },
  {
    id: "allegro-evoo-500ml",
    category: "olive-oil-evoo",
    name: "알레그로 스페인 냉압착 엑스트라버진 올리브오일 500ml",
    maker: "알레그로(IFFCO Iberia)",
    claims: ["스페인산", "냉압착", "차광 유리병", "산도 미표기"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-24 확인 · 에누리 139365951(가격갱신 2026.12.24) — 옥션 16,900원 무료배송(100ml당 3,380원), 제이와이인터내셔널 17,900원 무료배송 · 원재료: 압착올리브유 100%(스페인산) · 생산자 IFFCO IBERIA S.L.U. · 포장: 본체-유리 · 짙은 유리병(에누리 상품 사진 확인) · 산도 수치 미표기",
    },
    offers: [{ label: "500ml · 무료배송", price: 16900, size: 500, primary: true }],
    note:
      "판매처가 ‘스페인 냉압착 엑스트라버진’으로 소개하고 본체가 유리인 제품입니다. 산도 수치가 공개되어 있지 않아 산도 점수는 낮게 봤습니다. 500ml 중 가격은 싼 편(100ml당 3,380원)이지만 산도·품종 표기가 없어 고스펙과는 거리가 있습니다.",
    tags: ["cold", "darkglass"],
    buyUrl: "https://price.enuri.com/catalog/139365951",
    imageUrl: "https://img.danuri.io/catalog-image/111/001/100/8adadae72f054b6186aad1b5961f1ac2.jpeg",
    imageAlt: "알레그로 스페인 냉압착 엑스트라버진 올리브오일 500ml",
    imageCredit: "제조사 제공 · 에누리 가격비교",
    evoo: {
      acidity: null,
      acidityTier: 1,
      coldPressed: true,
      coldLabel: "냉압착",
      coldTier: 2,
      variety: null,
      origin: "스페인",
      originTier: 1.5,
      container: "dark-glass",
      containerLabel: "차광 유리병",
      containerTier: 2,
      certification: null,
      certTier: 0,
      summary: "산도 미표기 · 냉압착 · 스페인 · 차광 유리병",
      source: "에누리 139365951·신세계쇼핑 상품 고시(압착올리브유 100%, 스페인, 본체 유리) · 판매명 ‘스페인 냉압착’ · 짙은 유리병(상품 사진 확인) · 산도 미표기 · 2026-12-24 16,900원 무료배송",
    },
  },
  {
    id: "ottogi-evoo-500ml",
    category: "olive-oil-evoo",
    name: "오뚜기 엑스트라버진 올리브유 500ml",
    maker: "오뚜기",
    claims: ["스페인산", "압착올리브유 100%", "HACCP", "플라스틱 용기", "산도 미표기"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-24 확인 · 다나와 114360237(가격갱신 2026.12.24) — 쿠팡 10,950원 무료배송(100ml당 2,190원), 11번가 9,500원+3,000원=12,500원, G마켓·옥션 9,900원+3,000원 · 원재료: 압착올리브유 100%(스페인산) · 플라스틱(PET) 용기(상품 사진 확인) · HACCP · 산도·냉압착 표기 없음",
    },
    offers: [{ label: "500ml · 무료배송", price: 10950, size: 500, primary: true }],
    note:
      "스페인산 압착올리브유 100%지만 플라스틱(PET) 용기라 빛에 노출되고, 산도·냉압착 표기도 없어 생식용 스펙 점수는 3.5/10점으로 낮습니다. 최저가 순위에서는 100ml당 2,190원으로 데체코 다음으로 쌉니다. 같은 값이면 유리병 제품을 고르세요.",
    tags: [],
    buyUrl: "https://prod.danawa.com/info/?pcode=114360237",
    imageUrl: "https://img.danuri.io/catalog-image/237/360/114/6f9d8c3ee5d8426ca50636c8327502c3.jpeg",
    imageAlt: "오뚜기 엑스트라버진 올리브유 500ml",
    imageCredit: "제조사 제공 · 다나와",
    evoo: {
      acidity: null,
      acidityTier: 1,
      coldPressed: false,
      coldLabel: "미표기(압착올리브유 100%)",
      coldTier: 1,
      variety: null,
      origin: "스페인",
      originTier: 1.5,
      container: "plastic",
      containerLabel: "플라스틱(PET)",
      containerTier: 0,
      certification: null,
      certTier: 0,
      summary: "산도 미표기 · 냉압착 미표기 · 스페인 · 플라스틱(PET) · HACCP",
      source: "다나와 114360237 상품 정보(압착올리브유 100%, 스페인산, 플라스틱, HACCP) · 상품 사진 확인 · 2026-12-24 10,950원 무료배송",
    },
  },

  /* ── 올리브유 (튀김·고열 조리용) — 2026-12-24 실측
     퓨어(정제+압착)·포마스(올리브박)만 순위에 올리고, 엑스트라버진은 참고로만 뒀다.
     대표 가격은 배송비를 더한 실결제액, 단가는 100ml당. */
  {
    id: "monini-anfora-pure-1l",
    category: "olive-oil-frying",
    name: "모니니 안포라 퓨어 올리브오일 1L",
    maker: "모니니(Monini)",
    claims: ["퓨어(정제 90% + 압착 10%)", "이탈리아산", "녹색 유리병", "볶음·튀김용"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 다나와 3854877(갱신 2026.12.27) — 쿠팡 13,990원+배송비 3,000원=16,990원(100ml당 1,699원), 옥션·G마켓 25,090~25,110원+3,000원, CJ온스타일 29,440원 무료배송 · 재료: 정제올리브유 90%, 압착올리브유 10%(이탈리아산) · 라벨 ‘Anfora — for cooking and deep frying’ · 녹색 유리병(상품 사진 확인)",
    },
    offers: [{ label: "1L (쿠팡 13,990원 + 배송비 3,000원)", price: 16990, size: 1000, primary: true }],
    note:
      "라벨에 ‘Anfora — for cooking and deep frying’으로 적힌 조리용 퓨어 올리브오일입니다. 정제올리브유 90%에 압착올리브유 10%를 섞은 비율까지 표기되어 있습니다. 2026-12-29 다나와 기준 최저가 쿠팡 13,990원에 배송비 3,000원을 더한 16,990원이 배송비 포함 실결제가이고, 다른 판매처는 25,000원 안팎입니다(옥션 25,090원, G마켓 25,110원). 병은 녹색 유리지만 짙은 차광 유리보다는 밝습니다.",
    tags: ["pure"],
    buyUrl: "https://prod.danawa.com/info/?pcode=3854877",
    imageUrl: "https://img.danuri.io/catalog-image/877/854/003/7b6aaeb657d248f48d87a596b2f0b751.jpeg",
    imageAlt: "모니니 안포라 퓨어 올리브오일 1L",
    imageCredit: "제조사 제공 · 다나와",
    fry: {
      grade: "pure",
      gradeLabel: "퓨어(정제 90% + 압착 10%)",
      gradeTier: 3,
      blendLabel: "정제올리브유 90% + 압착올리브유 10%",
      blendTier: 2,
      extraction: "정제(탈검·탈산·탈취) + 압착 혼합",
      container: "glass",
      containerLabel: "녹색 유리병",
      containerTier: 1.5,
      origin: "이탈리아",
      originTier: 2,
      labelCert: null,
      labelTier: 0,
      summary: "퓨어 · 정제 90% + 압착 10% · 이탈리아 · 녹색 유리병",
      source: "다나와 3854877 상품 정보(정제올리브유 90%, 압착올리브유 10%, 이탈리아산) · 라벨 for cooking and deep frying(상품 사진 확인) · 2026-12-29 16,990원(배송비 포함)",
    },
  },
  {
    id: "pepebruno-pure-1l",
    category: "olive-oil-frying",
    name: "페페브루노 퓨어 올리브오일 1L",
    maker: "페페브루노(Pepe Bruno)",
    claims: ["퓨어(정제 90% + 압착 10%)", "스페인산", "유리병", "튀김·부침용"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 에누리 148891597(가격갱신 2026.12.29) — 17,380원 무료배송(100ml당 1,738원) · 원재료: 정제올리브유 90%, 압착올리브유 10% · 제조국 스페인 · 포장형태 유리 · 밝은 녹색 유리병(상품 사진 확인)",
    },
    offers: [{ label: "1L · 무료배송", price: 17380, size: 1000, primary: true }],
    note:
      "스페인산 정제올리브유 90%에 압착올리브유 10%를 섞은 퓨어 올리브오일입니다. 제품명에 ‘튀김·부침·고온 요리용’이 적혀 있고 유리병 제품입니다. 병이 짙은 차광 유리보다는 밝은 녹색이라 용기 점수는 1.5점만 반영했습니다.",
    tags: ["pure"],
    buyUrl: "https://price.enuri.com/catalog/148891597",
    imageUrl: "https://img.danuri.io/catalog-image/594/697/124/10a07ea629c04783b3bd4e26dda4f2c3.jpeg",
    imageAlt: "페페브루노 퓨어 올리브오일 1L",
    imageCredit: "제조사 제공 · 에누리 가격비교",
    fry: {
      grade: "pure",
      gradeLabel: "퓨어(정제 90% + 압착 10%)",
      gradeTier: 3,
      blendLabel: "정제올리브유 90% + 압착올리브유 10%",
      blendTier: 2,
      extraction: "정제(탈검·탈산·탈취) + 압착 혼합",
      container: "glass",
      containerLabel: "녹색 유리병",
      containerTier: 1.5,
      origin: "스페인",
      originTier: 2,
      labelCert: null,
      labelTier: 0,
      summary: "퓨어 · 정제 90% + 압착 10% · 스페인 · 녹색 유리병",
      source: "에누리 148891597·G마켓 상품 고시(정제올리브유 90%, 압착올리브유 10%, 제조국 스페인, 유리) · 상품 사진 확인 · 2026-12-29 17,380원 무료배송",
    },
  },
  {
    id: "olitalia-pure-1l",
    category: "olive-oil-frying",
    name: "올리타리아 퓨어 올리브오일 1L",
    maker: "올리타리아(OLITALIA)",
    claims: ["퓨어(정제 80% + 압착 20%)", "이탈리아산", "차광 유리병", "볶음·튀김용"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-24 확인 · 다나와 32713991(가격갱신 2026.12.23) — 쿠팡 21,900원 무료배송(100ml당 2,190원), G마켓·롯데ON·옥션 25,920원 무료배송 · 원재료: 정제올리브유 80%, 압착올리브유 20%(이탈리아산) · 짙은 녹색 유리병(상품 사진 확인) · 마켓컬리 22,900원(무료배송 아님)",
    },
    offers: [{ label: "1L · 무료배송", price: 21900, size: 1000, primary: true }],
    note:
      "정제올리브유 80%에 압착올리브유 20%를 섞은 이탈리아산 퓨어 올리브오일입니다. 짙은 녹색 유리병이고, 마켓컬리 후기에도 볶음·전 부침·튀김용으로 쓰는 제품이라고 적혀 있습니다. 5L 캔 제품과 같은 배합이라 1L가 필요할 때 고르면 됩니다.",
    tags: ["pure", "darkglass"],
    buyUrl: "https://prod.danawa.com/info/?pcode=32713991",
    imageUrl: "https://img.danuri.io/catalog-image/991/713/032/f9b5ecfb9326400c99034485a0d8498f.jpg",
    imageAlt: "올리타리아 퓨어 올리브오일 1L",
    imageCredit: "제조사 제공 · 다나와",
    fry: {
      grade: "pure",
      gradeLabel: "퓨어(정제 80% + 압착 20%)",
      gradeTier: 3,
      blendLabel: "정제올리브유 80% + 압착올리브유 20%",
      blendTier: 2,
      extraction: "정제(탈검·탈산·탈취) + 압착 혼합",
      container: "dark-glass",
      containerLabel: "차광 유리병(짙은 녹색)",
      containerTier: 2,
      origin: "이탈리아",
      originTier: 2,
      labelCert: null,
      labelTier: 0,
      summary: "퓨어 · 정제 80% + 압착 20% · 이탈리아 · 차광 유리병",
      source: "다나와 32713991 상품 정보(정제올리브유 80%, 압착올리브유 20%, 이탈리아산) · 짙은 녹색 유리병(상품 사진 확인) · 2026-12-24 21,900원 무료배송",
    },
  },
  {
    id: "lari-pure-1l",
    category: "olive-oil-frying",
    name: "라리 퓨어 올리브 오일 1L",
    maker: "라리(Lali)",
    claims: ["퓨어(정제 80% + 압착 20%)", "스페인산", "차광 유리병", "튀김·부침용"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 에누리 38156180(가격갱신 2026.12.29) — 11번가 18,770원+배송비 3,000원=21,770원(100ml당 2,174원) · 원재료: 정제올리브유 80%, 압착올리브유 20%(스페인산) · 짙은 녹색 유리병(상품 사진 확인)",
    },
    offers: [{ label: "1L (11번가 18,770원 + 배송비 3,000원)", price: 21770, size: 1000, primary: true }],
    note:
      "스페인산 정제올리브유 80% + 압착올리브유 20% 비율이 표기된 퓨어 올리브오일입니다. 짙은 녹색 유리병이고 후기에도 부침·튀김용으로 쓴다는 내용이 있습니다. 2026-12-29 에누리 기준 11번가 18,770원 + 배송비 3,000원 = 21,770원으로 계산했습니다.",
    tags: ["pure", "darkglass"],
    buyUrl: "https://price.enuri.com/catalog/38156180",
    imageUrl: "https://img.danuri.io/catalog-image/808/713/032/b8631a9a3a5d4a68930928bb917ce7eb.jpeg",
    imageAlt: "라리 퓨어 올리브 오일 1L",
    imageCredit: "제조사 제공 · 에누리 가격비교",
    fry: {
      grade: "pure",
      gradeLabel: "퓨어(정제 80% + 압착 20%)",
      gradeTier: 3,
      blendLabel: "정제올리브유 80% + 압착올리브유 20%",
      blendTier: 2,
      extraction: "정제(탈검·탈산·탈취) + 압착 혼합",
      container: "dark-glass",
      containerLabel: "차광 유리병(짙은 녹색)",
      containerTier: 2,
      origin: "스페인",
      originTier: 2,
      labelCert: null,
      labelTier: 0,
      summary: "퓨어 · 정제 80% + 압착 20% · 스페인 · 차광 유리병",
      source: "에누리 38156180 상품 정보(정제올리브유 80%, 압착올리브유 20%, 스페인산) · 짙은 녹색 유리병(상품 사진 확인) · 2026-12-29 21,770원(배송비 포함)",
    },
  },
  {
    id: "dececco-pure-1l",
    category: "olive-oil-frying",
    name: "데체코 퓨어 올리브오일 1L",
    maker: "데체코(De Cecco)",
    claims: ["퓨어(정제 95% + 압착 5%)", "이탈리아산", "투명 유리병", "가열 조리용"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-24 확인 · 다나와 11138598(가격갱신 2026.12.23) — 쿠팡 22,800원+배송비 3,000원=25,800원(100ml당 2,580원), 11번가 23,930원+3,500원, G마켓·옥션 23,940원+3,000원 · 원재료: 정제올리브유 95%, 압착올리브유 5%(이탈리아산) · 투명 유리병(상품 사진 확인)",
    },
    offers: [{ label: "1L (쿠팡 22,800원 + 배송비 3,000원)", price: 25800, size: 1000, primary: true }],
    note:
      "이탈리아산 정제올리브유 95% + 압착올리브유 5%로, 퓨어 제품 중 정제 비율이 높은 편입니다. 병은 투명 유리라 빛 차단에는 불리합니다. 쿠팡 22,800원에 배송비 3,000원을 더한 25,800원이 배송비 포함 최저가입니다.",
    tags: ["pure"],
    buyUrl: "https://prod.danawa.com/info/?pcode=11138598",
    imageUrl: "https://img.danuri.io/catalog-image/598/138/011/6e01a059154a49a7bf49ab8b1d9a4032.jpeg",
    imageAlt: "데체코 퓨어 올리브오일 1L",
    imageCredit: "제조사 제공 · 다나와",
    fry: {
      grade: "pure",
      gradeLabel: "퓨어(정제 95% + 압착 5%)",
      gradeTier: 3,
      blendLabel: "정제올리브유 95% + 압착올리브유 5%",
      blendTier: 2,
      extraction: "정제(탈검·탈산·탈취) + 압착 혼합",
      container: "glass",
      containerLabel: "투명 유리병",
      containerTier: 1.5,
      origin: "이탈리아",
      originTier: 2,
      labelCert: null,
      labelTier: 0,
      summary: "퓨어 · 정제 95% + 압착 5% · 이탈리아 · 투명 유리병",
      source: "다나와 11138598 상품 정보(정제올리브유 95%, 압착올리브유 5%, 이탈리아산) · 투명 유리병(상품 사진 확인) · 2026-12-24 25,800원(배송비 포함)",
    },
  },
  {
    id: "olitalia-pure-5l-can",
    category: "olive-oil-frying",
    name: "올리타리아 퓨어 올리브오일 5L (업소용 캔)",
    maker: "올리타리아(OLITALIA)",
    claims: ["퓨어(정제 80% + 압착 20%)", "이탈리아산", "차광 캔", "대용량 5L"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-24 확인 · 이태리맘 63,300원+배송비 3,500원=66,800원(100ml당 1,336원), 에누리 128192382 롯데ON 66,450원+3,500원=69,950원(100ml당 1,399원) · 원재료: 정제올리브유 80%, 압착올리브유 20%(이탈리아산, 에누리 상품 정보) · 포장형태 캔 · 형태 대용량·업소용 · 식품유형 혼합올리브유",
    },
    offers: [{ label: "5L 캔 (이태리맘 63,300원 + 배송비 3,500원)", price: 66800, size: 5000, primary: true }],
    note:
      "1L 병 제품과 같은 정제 80% + 압착 20% 이탈리아산 퓨어 오일을 5L 캔에 담은 업소용 대용량입니다. 이태리맘 63,300원에 배송비 3,500원을 더한 66,800원(100ml당 1,336원)이 배송비 포함 최저가이고, 에누리 기준 롯데ON은 66,450원+3,500원(69,950원)입니다. 100ml당으로 이 품목에서 가장 싸지만, 5L는 개봉 후 산패를 막기 어려워 한두 달 안에 다 쓰지 않으면 1L 제품이 낫습니다. 캔이라 빛 차단은 유리보다 낫습니다.",
    tags: ["pure", "darkglass", "big"],
    buyUrl: "https://www.italymam.com/goods/goods_view.php?goodsNo=1000002060",
    imageUrl: "https://img.danuri.io/catalog-image/006/134/066/e8b1c42d27b648bfb18881304fd93eef.jpeg",
    imageAlt: "올리타리아 퓨어 올리브오일 5L (업소용 캔)",
    imageCredit: "제조사 제공 · 에누리 가격비교",
    buyLabel: "이태리맘에서 보기",
    fry: {
      grade: "pure",
      gradeLabel: "퓨어(정제 80% + 압착 20%)",
      gradeTier: 3,
      blendLabel: "정제올리브유 80% + 압착올리브유 20%",
      blendTier: 2,
      extraction: "정제(탈검·탈산·탈취) + 압착 혼합",
      container: "can",
      containerLabel: "캔(5L)",
      containerTier: 2,
      origin: "이탈리아",
      originTier: 2,
      labelCert: null,
      labelTier: 0,
      summary: "퓨어 · 정제 80% + 압착 20% · 이탈리아 · 5L 캔",
      source: "이태리맘 상품 정보·에누리 128192382 상품 정보(정제올리브유 80%, 압착올리브유 20%, 이탈리아산, 캔 5L) · 2026-12-24 66,800원(배송비 포함)",
    },
  },
  {
    id: "amoliva-pomace-1l",
    category: "olive-oil-frying",
    name: "아몰리바 포마스 올리브오일 1L",
    maker: "아몰리바(Amoliva)",
    claims: ["포마스(올리브박)", "정제올리브박유 95% + 압착 5%", "스페인산", "플라스틱(PET)"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-24 확인 · 다나와 17296910(가격갱신 2026.12.16) — 쿠팡 11,120원 무료배송(100ml당 1,112원), 11번가 12,600원+3,500원 · 한글 표시(식품안전나라): 정제올리브박유 95%, 압착올리브유 5%, 스페인, 몸체 PET · 제조 ACEITES DE LAS HERAS, S.L.U.",
    },
    offers: [{ label: "1L · 무료배송", price: 11120, size: 1000, primary: true }],
    note:
      "포마스 오일은 올리브를 압착한 뒤 남은 과육(올리브박)에서 기름을 뽑아 정제한 등급입니다. 국내 한글 표기에는 ‘정제올리브박유 95%, 압착올리브유 5%’로 적혀 있지만, 잔여 과육을 용매로 추출하는 공정 자체는 라벨에 별도로 적혀 있지 않습니다. 발연점이 높아 튀김·볶음용으로 쓰이지만 생식용 엑스트라버진과 같은 저울로 보면 안 됩니다. PET 용기입니다.",
    tags: ["pomace"],
    buyUrl: "https://prod.danawa.com/info/?pcode=17296910",
    imageUrl: "https://img.danuri.io/catalog-image/910/296/017/be9808e0723148ec9508a14687cbc96a.jpeg",
    imageAlt: "아몰리바 포마스 올리브오일 1L",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.05,
    fry: {
      grade: "pomace",
      gradeLabel: "포마스(올리브박 정제)",
      gradeTier: 2,
      blendLabel: "정제올리브박유 95% + 압착올리브유 5%",
      blendTier: 1,
      extraction: "올리브박(포마스) 추출 후 정제 — 용매 추출 여부는 라벨에 별도 표기 없음",
      container: "plastic",
      containerLabel: "플라스틱(PET)",
      containerTier: 0.5,
      origin: "스페인",
      originTier: 2,
      labelCert: null,
      labelTier: 0,
      summary: "포마스 · 정제올리브박유 95% + 압착 5% · 스페인 · PET",
      source: "식품안전나라 한글 표시사항(정제올리브박유 95%, 압착올리브유 5%, 스페인, PET) · 다나와 17296910 2026-12-24 11,120원 무료배송",
    },
  },
  {
    id: "pepebruno-pomace-1l",
    category: "olive-oil-frying",
    name: "페페브루노 포마스 올리브오일 1L",
    maker: "페페브루노(Pepe Bruno)",
    claims: ["포마스(올리브박)", "정제 85% + 압착 15%", "스페인 제조", "플라스틱 용기"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 에누리 148891547(가격갱신 2026.12.29) — 13,520원 무료배송(100ml당 1,352원) · G마켓 상품 고시: 정제올리브유 85%, 올리브유(압착) 15%, 제조국 스페인 · 에누리: 포장형태 플라스틱 · 등급 포마스",
    },
    offers: [{ label: "1L · 무료배송", price: 13520, size: 1000, primary: true }],
    note:
      "G마켓 상품고시에는 ‘정제올리브유 85% + 올리브유(압착) 15%’, 제조국 스페인으로 적혀 있고 등급은 포마스입니다. 에누리에는 플라스틱 용기로 표기됩니다. 포마스 특성상 용매 추출 여부는 라벨에 별도로 적혀 있지 않습니다. 2026-12-29 에누리 기준 13,520원 무료배송입니다.",
    tags: ["pomace"],
    buyUrl: "https://price.enuri.com/catalog/148891547",
    imageUrl: "https://img.danuri.io/catalog-image/546/697/124/7fd2b09af1b64b0ea87367dc617e0777.jpeg",
    imageAlt: "페페브루노 포마스 올리브오일 1L",
    imageCredit: "제조사 제공 · 에누리 가격비교",
    fry: {
      grade: "pomace",
      gradeLabel: "포마스(올리브박 정제)",
      gradeTier: 2,
      blendLabel: "정제올리브유 85% + 압착올리브유 15%",
      blendTier: 1,
      extraction: "올리브박(포마스) 추출 후 정제 — 용매 추출 여부는 라벨에 별도 표기 없음",
      container: "plastic",
      containerLabel: "플라스틱",
      containerTier: 0.5,
      origin: "스페인",
      originTier: 2,
      labelCert: null,
      labelTier: 0,
      summary: "포마스 · 정제 85% + 압착 15% · 스페인 · 플라스틱",
      source: "G마켓 상품 고시(정제올리브유 85%, 압착 15%, 제조국 스페인) · 에누리 148891547(등급 포마스, 플라스틱) · 2026-12-29 13,520원 무료배송",
    },
  },
  {
    id: "ruggiero-pomace-1l",
    category: "olive-oil-frying",
    name: "루글리오 포마스 올리브오일 1L",
    maker: "루글리오(Ruggero)",
    claims: ["포마스(올리브박)", "정제 80% + 압착 20%", "이탈리아산", "플라스틱(PET)"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-24 확인 · 다나와 32719646(가격갱신 2026.12.20) — 11번가 7,290원+배송비 3,000원=10,290원(100ml당 1,029원), 옥션 7,300원+3,000원, 쿠팡 8,300원+3,000원 · 원재료: 정제포마스올리브유 80%, 압착올리브유 20%(이탈리아) · 라벨 ‘Olio di Sansa di Oliva’ · 포장형태 플라스틱(PET, 다나와·에누리 표기)",
    },
    offers: [{ label: "1L (11번가 7,290원 + 배송비 3,000원)", price: 10290, size: 1000, primary: true }],
    note:
      "이탈리아산 포마스 오일로 ‘정제포마스올리브유 80% + 압착올리브유 20%’로 표기됩니다. 라벨에 ‘Olio di Sansa di Oliva(올리브박 오일)’가 적혀 있습니다. 11번가 7,290원 + 배송비 3,000원 = 10,290원으로 배송비 포함 최저가이며, 다나와에는 무료배송 9,210원 판매처도 보이지만 재고·구성이 바뀔 수 있어 배송비 포함 10,290원으로 계산했습니다. 용기는 PET(다나와·에누리 표기)입니다.",
    tags: ["pomace"],
    buyUrl: "https://prod.danawa.com/info/?pcode=32719646",
    imageUrl: "https://img.danuri.io/catalog-image/646/719/032/3ca333c9746a46a7bfc86bd1179258c8.jpg",
    imageAlt: "루글리오 포마스 올리브오일 1L",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.04,
    fry: {
      grade: "pomace",
      gradeLabel: "포마스(올리브박 정제)",
      gradeTier: 2,
      blendLabel: "정제포마스올리브유 80% + 압착올리브유 20%",
      blendTier: 1,
      extraction: "올리브박(포마스) 추출 후 정제 — 용매 추출 여부는 라벨에 별도 표기 없음",
      container: "plastic",
      containerLabel: "플라스틱(PET)",
      containerTier: 0.5,
      origin: "이탈리아",
      originTier: 2,
      labelCert: null,
      labelTier: 0,
      summary: "포마스 · 정제포마스올리브유 80% + 압착 20% · 이탈리아 · PET",
      source: "다나와 32719646(포장형태 플라스틱) · 쿠팡 상품 정보(정제포마스올리브유 80%, 압착올리브유 20%) · 라벨 Olio di Sansa di Oliva(상품 사진 확인) · 2026-12-24 10,290원(배송비 포함)",
    },
  },
  {
    id: "haeppo-evoo-900ml",
    category: "olive-oil-frying",
    name: "해표 압착 올리브유 900ml",
    maker: "사조대림",
    claims: ["스페인산", "압착올리브유 100%", "HACCP", "플라스틱 용기", "엑스트라버진(생식용)"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 다나와 1006597 — 11번가 6,890원+배송비 3,500원=10,390원(100ml당 1,154원), 롯데ON 6,900원+3,500원, 쿠팡 10,000원(유/무료배송) · 원재료: 압착올리브유 100%(스페인산) · 등급 엑스트라버진 · 플라스틱 · HACCP",
    },
    offers: [{ label: "900ml (11번가 6,890원 + 배송비 3,500원)", price: 10390, size: 900, primary: true }],
    note:
      "해표 압착 올리브유는 엑스트라버진(압착올리브유 100%)입니다. 2026-12-29 다나와 기준 11번가 6,890원 + 배송비 3,500원 = 10,390원(100ml당 1,154원)으로 이 품목에서 가장 싸지만 엑스트라버진은 발연점이 퓨어·라이트보다 낮아 반복 튀김·고온 조리에는 맞지 않고, 플라스틱 용기입니다. 가격만 보고 고를 때 참고로만 두었습니다.",
    caution:
      "엑스트라버진(압착올리브유 100%)은 생식·드레싱·저온 조리용입니다. 고온 튀김이 목적이면 위 순위의 퓨어·라이트 제품을 고르세요. 생식용 비교는 ‘올리브유(생식용·엑스트라버진)’ 품목에 있습니다.",
    cautionLabel: "엑스트라버진 · 참고",
    tone: "caution",
    tags: ["evoo-ref"],
    buyUrl: "https://prod.danawa.com/info/?pcode=1006597",
    imageUrl: "https://img.danuri.io/catalog-image/597/006/001/84fa560b192945aba466683f3a8e610f.jpeg",
    imageAlt: "해표 압착 올리브유 900ml",
    imageCredit: "제조사 제공 · 다나와",
    fry: {
      grade: "evoo",
      gradeLabel: "엑스트라버진(압착올리브유 100%)",
      gradeTier: 1,
      blendLabel: "압착올리브유 100%",
      blendTier: 2,
      extraction: "압착(정제 없음) — 발연점이 낮아 고온 튀김용 등급 아님",
      container: "plastic",
      containerLabel: "플라스틱",
      containerTier: 0.5,
      origin: "스페인",
      originTier: 2,
      labelCert: "HACCP",
      labelTier: 1,
      summary: "엑스트라버진(생식용) · 압착 100% · 스페인 · HACCP · 플라스틱 — 튀김 순위 제외",
      source: "다나와 1006597 상품 정보(등급 엑스트라버진, 압착올리브유 100%, 스페인산, 플라스틱, HACCP) · 2026-12-29 10,390원(배송비 포함)",
    },
  },

  /* ── 피세틴 (Fisetin) — 2026-12-26 실측
     라벨의 순수 피세틴 mg으로 병당 총 피세틴을 계산했다.
     대표 가격은 배송비를 더한 실결제액, 단가는 총 피세틴 100mg당.
     아이허브 ‘장바구니 X% 할인’은 조건부라 순위에 넣지 않고 정가 기준으로 계산했다. */
  {
    id: "neurogan-fisetin-500",
    category: "fisetin",
    supplement: {
      serving: "1캡슐",
      pureMg: 500,
      origin: "미국",
      additiveFree: true,
      certs: ["3자 검사", "cGMP", "COA"],
      source:
        "공식몰 라벨 Other ingredient ‘hypromellose (plant-based) capsule’만 · Made in the USA · cGMP · 배치 COA(ISO/IEC 17025 Qalitex) · https://neuroganhealth.com/products/fisetin-capsules · https://neuroganhealth.com/pages/lab-test-results",
    },
    name: "피세틴 500mg 30캡슐",
    maker: "뉴로간 헬스",
    claims: ["캡슐", "1캡슐 500mg", "총 피세틴 15,000mg", "비건"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 500,
      contentUnit: "mg",
      activeTotal: 15000,
      source: "라벨 — Fisetin(Rhus succedanea) 500mg/1캡슐 · 30캡슐 총 15,000mg · 3자 검사·GMP",
    },
    offers: [{ label: "500mg × 30캡슐 (총 피세틴 15,000mg)", price: 30460, size: 15000, primary: true }],
    shops: [
      {
        shop: "11번가",
        price: 30460,
        shipping: "배송비 4,500원 포함",
        note: "25,960원 + 배송비 4,500원 · 아이허브 공식스토어 (30,900원에서 15% 할인)",
        url: "https://bitl.bz/Usg9dx",
      },
      {
        shop: "아이허브",
        price: 35159,
        shipping: "4만원 미만 배송비 6,000원 포함",
        note: "29,159원 + 배송비 6,000원 · 2통(58,318원)이면 무료배송으로 통당 29,159원",
        url: linkprice("iherb", "https://kr.iherb.com/pr/neurogan-health-fisetin-500-mg-30-capsules/150781"),
      },
      {
        shop: "G마켓",
        price: 52900,
        shipping: "배송비 9,900원 포함",
        note: "43,000원 + 배송비 9,900원 · 유로드상점 · 쿠폰가(37,840원) 제외",
        url: "https://bitl.bz/yGBWsm",
      },
    ],
    note: "1캡슐에 피세틴 500mg으로 이 품목에서 1회 함량이 가장 높습니다. 30캡슐이면 총 피세틴 15,000mg이고, 아이허브 페이지에도 ‘병당 15,000mg’으로 적혀 있습니다. 2026-12-26 기준 11번가 아이허브 공식스토어가 30,460원(25,960원 + 배송비 4,500원)으로 가장 싸고, 아이허브 35,159원(29,159원 + 배송비 6,000원), G마켓 유로드상점 52,900원(43,000원 + 배송비 9,900원, 쿠폰가 제외)입니다. 미국 cGMP 시설 제조이고 식물성 캡슐만 쓴 무첨가 제품이며, 배치별 COA(성적서)를 공개합니다.",
    tags: ["capsule", "single"],
    buyUrl: "https://bitl.bz/Usg9dx",
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/neg/neg55144/l/24.jpg",
    imageAlt: "뉴로간 헬스 피세틴 500mg 30캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.7, reviews: 436, source: "아이허브 상품평", checkedOn: "2026-12-26" },
  },
  {
    id: "toniiq-fisetin-500",
    category: "fisetin",
    supplement: {
      serving: "1캡슐",
      pureMg: 245,
      purityPct: 98,
      origin: "미국",
      additives: [
        "식물성 캡슐(HPMC)",
        "이산화규소",
        "미결정셀룰로스",
        "식물성 스테아린산마그네슘",
        "MCT 오일 파우더 100mg/2캡슐",
      ],
      certs: ["3자 검사", "GMP", "중금속 검사"],
      source:
        "iHerb 155894 라벨 Other ingredients ‘Vegetable capsule (HPMC), silicon dioxide, microcrystalline cellulose & vegetable magnesium stearate’·MCT 100mg/2캡슐 · 3자·중금속 5-point testing·GMP 미국 시설 · https://kr.iherb.com/pr/toniiq-fisetin-500-60-capsules/155894",
    },
    name: "피세틴 500 60캡슐 (MCT 함유)",
    maker: "토니크 (Toniiq)",
    claims: ["캡슐", "98% 추출물", "2캡슐 피세틴 490mg", "MCT 오일"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 490,
      contentUnit: "mg",
      activeTotal: 14700,
      claimNote: "Fisetin 98% 추출물 500mg(2캡슐) = 피세틴 490mg",
      caveatShort: "2캡슐 합계 · 98% 추출물 500mg",
      source: "라벨 — Fisetin 98% Cotinus coggygria 껍질 추출물 500mg + MCT 100mg/2캡슐 · 30회분 · 98% 기준 순수 피세틴 490mg/2캡슐",
    },
    offers: [{ label: "2캡슐 × 30회분 (총 피세틴 14,700mg)", price: 55469, size: 14700, primary: true }],
    shops: [
      {
        shop: "아이허브",
        price: 55469,
        shipping: "무료배송",
        note: "4만원 이상 무료배송 · 2026-12-26 재고 3개",
        url: linkprice("iherb", "https://kr.iherb.com/pr/toniiq-fisetin-500-60-capsules/155894"),
      },
    ],
    note: "라벨의 500mg은 2캡슐에 든 ‘피세틴 98% 추출물’의 양이라 순수 피세틴으로는 490mg입니다. 60캡슐 30회분이면 총 피세틴 14,700mg입니다. 흡수를 돕기 위한 MCT 오일 파우더 100mg이 함께 들어 있습니다. ‘장바구니 10% 할인’은 조건부라 순위에는 정가 기준으로 넣었습니다. 캡슐은 HPMC이고 이산화규소·미결정셀룰로스·식물성 스테아린산마그네슘도 들어 있습니다. 미국 GMP 시설 제조이고 3자 검사·중금속 검사를 거칩니다.",
    tags: ["capsule", "single"],
    buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/toniiq-fisetin-500-60-capsules/155894"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/tnq/tnq99949/l/16.jpg",
    imageAlt: "토니크 피세틴 500 60캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.6, reviews: 48, source: "아이허브 상품평", checkedOn: "2026-12-26" },
  },
  {
    id: "prohealth-pure-fisetin-250",
    category: "fisetin",
    supplement: {
      serving: "1캡슐",
      pureMg: 250,
      origin: "미국",
      additives: ["히프로멜로스(캡슐)", "미결정셀룰로스"],
      certs: ["3자 검사", "GMP"],
      source:
        "공식몰 Other Ingredients ‘Hypromellose (capsule), microcrystalline cellulose’·3 rounds 독립 3자 검사·COA 공개·미국 FDA 규제 GMP 시설 · https://www.prohealth.com/products/prohealth-pure-fisetin-250-mg-60-capsules-ph709",
    },
    name: "퓨어 피세틴 250mg 60캡슐",
    maker: "프로헬스 롱제비티",
    claims: ["캡슐", "1캡슐 250mg", "총 피세틴 15,000mg", "3자 검사"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 250,
      contentUnit: "mg",
      activeTotal: 15000,
      source: "라벨 — Fisetin(Rhus succedanea 줄기 추출물) 250mg/1캡슐 · 60캡슐 총 15,000mg · 3자 검사",
    },
    offers: [{ label: "250mg × 60캡슐 (총 피세틴 15,000mg)", price: 68130, size: 15000, primary: true }],
    shops: [
      {
        shop: "11번가",
        price: 68130,
        shipping: "무료배송",
        note: "81,100원에서 15% 할인 · 아이허브 공식스토어 (4만원 이상 무료배송)",
        url: "https://bitl.bz/eBhyeE",
      },
      {
        shop: "아이허브",
        price: 76519,
        shipping: "무료배송",
        note: "4만원 이상 무료배송",
        url: linkprice("iherb", "https://kr.iherb.com/pr/prohealth-longevity-pure-fisetin-60-capsules-250-mg-per-capsule/150419"),
      },
    ],
    note: "1캡슐 250mg · 60캡슐로 총 피세틴 15,000mg입니다. 라벨 권장량은 ‘한 달에 5일, 하루 6캡슐(1,500mg)’이라 매일 먹는 제품이 아니라 간헐 복용을 전제로 한 고용량 제품입니다. 2026-12-26 기준 11번가 아이허브 공식스토어 68,130원(무료배송)이 아이허브 76,519원보다 쌉니다. 캡슐은 히프로멜로스이고 미결정셀룰로스가 들어 있으며, 미국 GMP 시설 제조에 3자 검사·COA 공개 제품입니다.",
    tags: ["capsule", "single"],
    buyUrl: "https://bitl.bz/eBhyeE",
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/phv/phv16105/l/24.jpg",
    imageAlt: "프로헬스 롱제비티 퓨어 피세틴 250mg 60캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.8, reviews: 147, source: "아이허브 상품평", checkedOn: "2026-12-26" },
  },
  {
    id: "cgn-fisetin-100",
    category: "fisetin",
    supplement: {
      serving: "1캡슐",
      pureMg: 100,
      brand: "BeFisetin",
      additives: ["유기농 완두전분", "변성셀룰로스(HPMC 캡슐)", "이산화규소"],
      certs: ["3자 검사", "cGMP"],
      source:
        "Vitacost 라벨 Other Ingredients ‘Organic Pea Starch, Modified Cellulose (HPMC capsule), Silicon Dioxide’·3rd Party Audited cGMP Registered Facility·GMO/Soy/Gluten free · https://www.vitacost.com/products/california-gold-nutrition-fisetin-100-mg-90-veggie-capsules-142030",
    },
    name: "피세틴 100mg 90 베지캡슐 (BeFisetin)",
    maker: "캘리포니아골드뉴트리션",
    claims: ["베지캡슐", "베피세틴 원료", "총 피세틴 9,000mg"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 100,
      contentUnit: "mg",
      activeTotal: 9000,
      source: "라벨 — Fisetin(베피세틴, Cotinus coggygria/스모크트리 추출) 100mg/1캡슐 · 90캡슐 총 9,000mg",
    },
    offers: [{ label: "100mg × 90캡슐 (총 피세틴 9,000mg)", price: 42474, size: 9000, primary: true }],
    shops: [
      {
        shop: "아이허브",
        price: 42474,
        shipping: "무료배송",
        note: "42,474원으로 4만원 이상 → 무료배송",
        url: linkprice("iherb", "https://kr.iherb.com/pr/california-gold-nutrition-fisetin-100-mg-90-veggie-capsules/142030"),
      },
    ],
    note: "스모크트리(Cotinus coggygria) 추출 베피세틴(BeFisetin) 원료 100mg/캡슐 · 90캡슐로 총 9,000mg입니다. 42,474원이라 4만원 이상 무료배송 조건을 채워 배송비가 붙지 않습니다. 2026-12-26 기준 1통으로 확인된 판매처는 아이허브뿐입니다. 3자 감사 cGMP 시설 제조이고 유기농 완두전분·HPMC 캡슐·이산화규소가 들어 있습니다.",
    tags: ["capsule", "single"],
    buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/california-gold-nutrition-fisetin-100-mg-90-veggie-capsules/142030"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/lkn/lkn02514/l/122.jpg",
    imageAlt: "캘리포니아골드뉴트리션 피세틴 100mg 90 베지캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.7, reviews: 607, source: "아이허브 상품평", checkedOn: "2026-12-26" },
  },
  {
    id: "nutricost-fisetin-100",
    category: "fisetin",
    supplement: {
      serving: "1캡슐",
      pureMg: 100,
      origin: "미국",
      additives: ["쌀가루", "히프로멜로스 캡슐"],
      certs: ["GMP", "3자 검사", "Non-GMO"],
      source:
        "iHerb 136817 라벨 Other ingredients ‘Rice flour, hypromellose capsule’·GMP Compliant Facility·Non-GMO·Third Party Tested·made in USA · https://kr.iherb.com/pr/nutricost-fisetin-100-mg-60-capsules/136817",
    },
    name: "피세틴 100mg 60캡슐",
    maker: "뉴트리코스트",
    claims: ["캡슐", "총 피세틴 6,000mg", "GMP"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 100,
      contentUnit: "mg",
      activeTotal: 6000,
      source: "라벨 — Fisetin(Cotinus coggygria 가지) 100mg/1캡슐 · 60캡슐 총 6,000mg · GMP",
    },
    offers: [{ label: "100mg × 60캡슐 (총 피세틴 6,000mg)", price: 29620, size: 6000, primary: true }],
    shops: [
      {
        shop: "11번가",
        price: 29620,
        shipping: "배송비 4,500원 포함",
        note: "25,120원 + 배송비 4,500원 · 아이허브 공식스토어 (29,900원에서 15% 할인)",
        url: "https://bitl.bz/GHcywF",
      },
      {
        shop: "G마켓",
        price: 33490,
        shipping: "배송비 5,500원 포함",
        note: "27,990원 + 배송비 5,500원 · 해외 셀러",
        url: "https://bitl.bz/xuHf33",
      },
      {
        shop: "아이허브",
        price: 34262,
        shipping: "4만원 미만 배송비 6,000원 포함",
        note: "28,262원 + 배송비 6,000원",
        url: linkprice("iherb", "https://kr.iherb.com/pr/nutricost-fisetin-100-mg-60-capsules/136817"),
      },
      {
        shop: "옥션",
        price: 34500,
        shipping: "배송비 4,500원 포함",
        note: "30,000원 + 배송비 4,500원 · 아이허브 판매 · 쿠폰가(26,100원) 제외",
        url: linkprice("auction", "https://itempage3.auction.co.kr/DetailView.aspx?itemno=F612253988"),
      },
    ],
    note: "1캡슐 100mg · 60캡슐로 총 피세틴 6,000mg입니다. 2026-12-26 기준 11번가 아이허브 공식스토어가 29,620원(25,120원 + 배송비 4,500원)으로 가장 싸고, G마켓 33,490원(27,990원 + 배송비 5,500원), 아이허브 34,262원(28,262원 + 배송비 6,000원), 옥션 34,500원(30,000원 + 배송비 4,500원)입니다. 미국 제조(글로벌 원료)이고 쌀가루·히프로멜로스 캡슐이 들어 있으며 GMP·3자 검사·Non-GMO 제품입니다. NSF는 시설 인증이라 제품 인증 점수에는 넣지 않았습니다.",
    tags: ["capsule", "single"],
    buyUrl: "https://bitl.bz/GHcywF",
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/ncs/ncs67856/l/24.jpg",
    imageAlt: "뉴트리코스트 피세틴 100mg 60캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.7, reviews: 460, source: "아이허브 상품평", checkedOn: "2026-12-26" },
  },
  {
    id: "probase-fisetin-100",
    category: "fisetin",
    supplement: {
      serving: "1캡슐",
      pureMg: 100,
      certs: [],
      source: "active.source ‘Fisetin(Cotinus coggygria 줄기) 100mg/1캡슐’",
    },
    name: "피세틴 100mg 60캡슐",
    maker: "프로베이스 뉴트리션",
    claims: ["캡슐", "총 피세틴 6,000mg", "2026년 출시"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 100,
      contentUnit: "mg",
      activeTotal: 6000,
      source: "라벨 — Fisetin(Cotinus coggygria 줄기) 100mg/1캡슐 · 60캡슐 총 6,000mg",
    },
    offers: [{ label: "100mg × 60캡슐 (총 피세틴 6,000mg)", price: 31233, size: 6000, primary: true }],
    shops: [
      {
        shop: "아이허브",
        price: 31233,
        shipping: "4만원 미만 배송비 6,000원 포함",
        note: "25,233원 + 배송비 6,000원 · 2통(50,466원)이면 무료배송으로 통당 25,233원",
        url: linkprice("iherb", "https://kr.iherb.com/pr/probase-nutrition-fisetin-100-mg-60-capsules/161382"),
      },
    ],
    note: "2026년 7월 처음 나온 신제품입니다. 1캡슐 100mg · 60캡슐 총 6,000mg이고, 2통(50,466원)을 담으면 4만원을 넘어 무료배송이라 통당 25,233원이 됩니다. 후기가 7개뿐이라 아직 검증이 적습니다.",
    tags: ["capsule", "single"],
    buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/probase-nutrition-fisetin-100-mg-60-capsules/161382"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/pba/pba69064/l/8.jpg",
    imageAlt: "프로베이스 뉴트리션 피세틴 100mg 60캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.7, reviews: 7, source: "아이허브 상품평", checkedOn: "2026-12-26" },
  },
  {
    id: "doublewood-fisetin-100",
    category: "fisetin",
    supplement: {
      serving: "1캡슐",
      pureMg: 100,
      certs: [],
      source: "active.source ‘Fisetin(Cotinus coggygria 줄기) 100mg/1캡슐’",
    },
    name: "피세틴 100mg 60캡슐",
    maker: "더블우드 (Double Wood)",
    claims: ["캡슐", "총 피세틴 6,000mg", "스모크트리 추출"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 100,
      contentUnit: "mg",
      activeTotal: 6000,
      source: "라벨 — Fisetin(Cotinus coggygria 줄기) 100mg/1캡슐 · 60캡슐 총 6,000mg",
    },
    offers: [{ label: "100mg × 60캡슐 (총 피세틴 6,000mg)", price: 33890, size: 6000, primary: true }],
    shops: [
      {
        shop: "11번가",
        price: 33890,
        shipping: "배송비 7,900원 포함",
        note: "25,990원 + 배송비 7,900원 · 해외 셀러",
        url: "https://bitl.bz/1Ib90Z",
      },
      {
        shop: "아이허브",
        price: 36146,
        shipping: "4만원 미만 배송비 6,000원 포함",
        note: "30,146원 + 배송비 6,000원",
        url: linkprice("iherb", "https://kr.iherb.com/pr/double-wood-supplements-fisetin-100-mg-60-capsules/157557"),
      },
      {
        shop: "롯데ON",
        price: 48520,
        shipping: "배송비 5,000원 포함",
        note: "43,520원 + 배송비 5,000원 · 롯데카드 할인가(42,220원) 제외",
        url: linkprice("lotteon", "https://www.lotteon.com/p/product/LO2190142512?sitmNo=LO2190142512_2190142513&ch_no=100077&ch_dtl_no=1000235&entryPoint=pcs&dp_infw_cd=CHT"),
      },
    ],
    note: "1캡슐 100mg · 60캡슐로 총 피세틴 6,000mg입니다. 11번가가 25,990원으로 가장 싸지만 배송비가 7,900원이라 33,890원이고, 아이허브 36,146원, 롯데ON 48,520원입니다. 옥션에서 2통 묶음(45,360원 + 배송비 7,900원 = 53,260원, 통당 26,630원)을 팔아 통당 7,260원씩 싸니 두 통을 살 거면 묶음을 보세요.",
    tags: ["capsule", "single"],
    buyUrl: "https://bitl.bz/1Ib90Z",
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/dws/dws00748/l/10.jpg",
    imageAlt: "더블우드 피세틴 100mg 60캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "에누리 상품평", score: 4.2, reviews: 4, source: "에누리 가격비교 상품평", checkedOn: "2026-12-26" },
  },
  {
    id: "cgn-fisetin-novusetin-100",
    category: "fisetin",
    supplement: {
      serving: "1캡슐",
      pureMg: 100,
      brand: "Novusetin™",
      additives: ["유기농 완두전분", "HPMC 캡슐", "이산화규소"],
      certs: ["3자 검사", "GMP"],
      source:
        "iHerb 135972 ‘3rd party tested(View certificate)’·‘GMP’·Other Ingredients ‘Organic Pea Starch, HPMC capsule, Silicon Dioxide’·Novusetin®(Bioriginal) · https://www.iherb.com/pr/california-gold-nutrition-fisetin-with-novusetin-100-mg-90-veggie-capsules/135972",
    },
    name: "피세틴 with 노부세틴 100mg 90 베지캡슐",
    maker: "캘리포니아골드뉴트리션",
    claims: ["베지캡슐", "노부세틴(Novusetin)", "총 피세틴 9,000mg"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 100,
      contentUnit: "mg",
      activeTotal: 9000,
      source: "라벨 — Fisetin(노부세틴, Rhus succedanea 줄기 추출) 100mg/1캡슐 · 90캡슐 총 9,000mg",
    },
    offers: [{ label: "100mg × 90캡슐 (총 피세틴 9,000mg)", price: 71687, size: 9000, primary: true }],
    shops: [
      {
        shop: "아이허브",
        price: 71687,
        shipping: "무료배송",
        note: "정가 71,687원 · 장바구니 25% 할인 시 53,766원(무료배송) · 4만원 이상 무료배송",
        url: linkprice("iherb", "https://kr.iherb.com/pr/california-gold-nutrition-fisetin-with-novusetin-100-mg-90-veggie-capsules/135972"),
      },
    ],
    note: "같은 CGN 피세틴이라도 베피세틴 대신 노부세틴(Novusetin, 살크연구소 라이선스 원료)을 쓴 제품입니다. 100mg × 90캡슐 = 총 9,000mg이고, 정가 71,687원입니다. 아이허브 ‘장바구니 25% 할인’이 붙으면 53,766원(100mg당 597원)이 되지만 조건부 할인이라 순위는 정가 기준입니다. 3자 검사 성적서를 공개한 GMP 제품이고 HPMC 캡슐·유기농 완두전분·이산화규소가 들어 있습니다.",
    dealTip: "아이허브 장바구니에서 25%가 자동 적용되면 53,766원(무료배송 · 100mg당 597원)입니다. 장바구니 할인 조건이라 순위에는 정가 71,687원으로 넣었습니다.",
    tags: ["capsule", "single", "novusetin"],
    buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/california-gold-nutrition-fisetin-with-novusetin-100-mg-90-veggie-capsules/135972"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/cgn/cgn02418/l/12.jpg",
    imageAlt: "캘리포니아골드뉴트리션 피세틴 with 노부세틴 100mg 90 베지캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.6, reviews: 2196, source: "아이허브 상품평", checkedOn: "2026-12-26" },
  },
  {
    id: "vitacost-fisetin-100",
    category: "fisetin",
    supplement: {
      serving: "1캡슐",
      pureMg: 100,
      certs: [],
      source: "active.source ‘Fisetin(Wax tree 줄기 추출물) 100mg/1캡슐’",
    },
    name: "피세틴 플라보노이드 100mg 30캡슐",
    maker: "비타코스트 (Vitacost)",
    claims: ["캡슐", "총 피세틴 3,000mg"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 100,
      contentUnit: "mg",
      activeTotal: 3000,
      source: "라벨 — Fisetin(Wax tree 줄기 추출물) 100mg/1캡슐 · 30캡슐 총 3,000mg",
    },
    offers: [{ label: "100mg × 30캡슐 (총 피세틴 3,000mg)", price: 25137, size: 3000, primary: true }],
    shops: [
      {
        shop: "아이허브",
        price: 25137,
        shipping: "4만원 미만 배송비 6,000원 포함",
        note: "19,137원 + 배송비 6,000원 · 장바구니 50% 할인 시 9,569원(100mg당 519원)",
        url: linkprice("iherb", "https://kr.iherb.com/pr/vitacost-fisetin-flavonoid-100-mg-30-capsules/158839"),
      },
    ],
    note: "1캡슐 100mg · 30캡슐로 총 피세틴 3,000mg입니다. 아이허브에서 ‘장바구니 50% 할인’ 프로모션을 하지만 조건부 할인이라 순위에는 정가 기준(19,137원 + 배송비 6,000원 = 25,137원)으로 넣었습니다.",
    dealTip: "아이허브 장바구니에서 50%가 자동 적용되면 9,569원 + 배송비 6,000원 = 15,569원(100mg당 519원)입니다. 장바구니 할인 조건이라 순위에는 정가 19,137원 기준으로 넣었습니다.",
    tags: ["capsule", "single"],
    buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/vitacost-fisetin-flavonoid-100-mg-30-capsules/158839"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/vcb/vcb01693/l/10.jpg",
    imageAlt: "비타코스트 피세틴 플라보노이드 100mg 30캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.8, reviews: 17, source: "아이허브 상품평", checkedOn: "2026-12-26" },
  },
  {
    id: "doctors-best-fisetin-100",
    category: "fisetin",
    supplement: {
      serving: "1캡슐",
      pureMg: 100,
      brand: "Novusetin™",
      additives: ["미결정셀룰로스", "히프로멜로스", "스테아린산마그네슘"],
      certs: ["Non-GMO", "cGMP"],
      source:
        "공식몰 Other Ingredients ‘Microcrystalline cellulose, hypromellose, magnesium stearate’·Non-GMO·cGMP · https://doctorsbest.com/products/doctor-s-best-fisetin-100-mg-30-veggie-caps-43592",
    },
    name: "피세틴 100mg 30 베지캡슐 (Novusetin)",
    maker: "닥터스베스트",
    claims: ["베지캡슐", "노부세틴(Novusetin)", "총 피세틴 3,000mg", "비건"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 100,
      contentUnit: "mg",
      activeTotal: 3000,
      source: "라벨 — Fisetin as Novusetin(Rhus succedanea 줄기) 100mg/1캡슐 · 30캡슐 총 3,000mg",
    },
    offers: [{ label: "100mg × 30캡슐 (총 피세틴 3,000mg)", price: 29290, size: 3000, primary: true }],
    shops: [
      {
        shop: "옥션",
        price: 29290,
        shipping: "배송비 4,500원 포함",
        note: "24,790원 + 배송비 4,500원 · 아이허브 판매 · NH카드 할인가(23,050원) 제외",
        url: linkprice("auction", "https://itempage3.auction.co.kr/DetailView.aspx?itemno=D411847468"),
      },
      {
        shop: "G마켓",
        price: 31770,
        shipping: "무료배송",
        note: "31,770원 무료배송 · 2개 49,590원(통당 24,795원) 별도",
        url: "https://bitl.bz/3IOquq",
      },
      {
        shop: "아이허브",
        price: 32894,
        shipping: "4만원 미만 배송비 6,000원 포함",
        note: "26,894원 + 배송비 6,000원",
        url: linkprice("iherb", "https://kr.iherb.com/pr/doctor-s-best-fisetin-100-mg-30-veggie-caps/43592"),
      },
      {
        shop: "11번가",
        price: 33000,
        shipping: "배송비 4,500원 포함",
        note: "28,500원 + 배송비 4,500원 · 아이허브 공식스토어",
        url: "https://bitl.bz/NeMame",
      },
      {
        shop: "롯데ON",
        price: 42490,
        shipping: "배송비 5,000원 포함",
        note: "37,490원 + 배송비 5,000원 · 롯데카드 할인가(36,370원) 제외",
        url: linkprice("lotteon", "https://www.lotteon.com/p/product/LO2411642468?sitmNo=LO2411642468_2411642469&ch_no=100077&ch_dtl_no=1000235&entryPoint=pcs&dp_infw_cd=CHT"),
      },
    ],
    note: "1캡슐 100mg(노부세틴) · 30캡슐로 총 피세틴 3,000mg입니다. 아이허브 후기가 3,076개로 가장 많습니다. 2026-12-26 기준 옥션 아이허브 판매가 24,790원 + 배송비 4,500원 = 29,290원으로 가장 싸고, G마켓 31,770원(무료배송, 2개 49,590원이면 통당 24,795원), 아이허브 32,894원, 11번가 33,000원, 롯데ON 42,490원입니다. Non-GMO 제품이고 미결정셀룰로스·히프로멜로스·스테아린산마그네슘이 들어 있습니다.",
    tags: ["capsule", "single", "novusetin"],
    buyUrl: linkprice("auction", "https://itempage3.auction.co.kr/DetailView.aspx?itemno=D411847468"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/drb/drb00227/l/75.jpg",
    imageAlt: "닥터스베스트 피세틴 100mg 30 베지캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.7, reviews: 3076, source: "아이허브 상품평", checkedOn: "2026-12-26" },
  },
  {
    id: "swanson-fisetin-100",
    category: "fisetin",
    supplement: {
      serving: "1캡슐",
      pureMg: 100,
      brand: "Novusetin™",
      additives: ["미결정셀룰로스", "히프로멜로스", "스테아린산마그네슘"],
      certs: ["Non-GMO"],
      source:
        "공식몰 Other Ingredients ‘Microcrystalline cellulose, hypromellose, magnesium stearate’·vegan·non-GMO ingredients·Novusetin® · https://www.swansonvitamins.com/p/swanson-ultra-fisetin-100-mg-30-veg-caps",
    },
    name: "피세틴 노부세틴 100mg 30 비건캡슐",
    maker: "스완슨 (Swanson)",
    claims: ["비건캡슐", "노부세틴(Novusetin)", "총 피세틴 3,000mg"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 100,
      contentUnit: "mg",
      activeTotal: 3000,
      source: "라벨 — Fisetin(노부세틴, Rhus succedanea 줄기) 100mg/1캡슐 · 30캡슐 총 3,000mg",
    },
    offers: [{ label: "100mg × 30캡슐 (총 피세틴 3,000mg)", price: 31150, size: 3000, primary: true }],
    shops: [
      {
        shop: "아이허브",
        price: 31150,
        shipping: "4만원 미만 배송비 6,000원 포함",
        note: "25,150원 + 배송비 6,000원",
        url: linkprice("iherb", "https://kr.iherb.com/pr/swanson-vitamins-fisetin-novusetin-100-mg-30-vegan-caps/118161"),
      },
    ],
    note: "노부세틴(Novusetin) 100mg × 30캡슐로 총 피세틴 3,000mg입니다. 2026-12-26 기준 1통으로 확인된 구매처는 아이허브(25,150원 + 배송비 6,000원 = 31,150원)입니다.",
    tags: ["capsule", "single", "novusetin"],
    buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/swanson-vitamins-fisetin-novusetin-100-mg-30-vegan-caps/118161"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/swv/swv02707/l/24.jpg",
    imageAlt: "스완슨 피세틴 노부세틴 100mg 30 비건캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.6, reviews: 506, source: "아이허브 상품평", checkedOn: "2026-12-26" },
  },
  {
    id: "rokit-america-fisetin",
    category: "fisetin",
    supplement: {
      serving: "1정",
      pureMg: 50,
      certs: ["GMP"],
      coIngredients: ["비타민C 1,500mg/통", "바이오페린 150mg/통"],
      source: "active.source ‘피세틴 3,000mg·비타민C 1,500mg·바이오페린 150mg/통(60정) · 1일 2정 · GMP’ → 1정 50mg",
    },
    name: "피세틴 60정",
    maker: "로킷아메리카",
    claims: ["정제", "총 피세틴 3,000mg", "비타민C·바이오페린 배합", "GMP"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 100,
      contentUnit: "mg",
      activeTotal: 3000,
      claimNote: "2정 = 피세틴 100mg · 비타민C 50mg·바이오페린 5mg 함께",
      caveatShort: "2정에 피세틴 100mg · 복합 제제",
      source: "제품 고시 — 피세틴 3,000mg · 비타민C 1,500mg · 바이오페린 150mg/통(60정) · 1일 2정 · GMP",
    },
    offers: [{ label: "60정 (총 피세틴 3,000mg)", price: 69340, size: 3000, primary: true }],
    shops: [
      {
        shop: "옥션",
        price: 69340,
        shipping: "무료배송",
        note: "69,340원 무료배송",
        url: linkprice("auction", "https://itempage3.auction.co.kr/DetailView.aspx?itemno=F202647635"),
      },
      {
        shop: "G마켓",
        price: 69350,
        shipping: "무료배송",
        note: "69,350원 무료배송",
        url: "https://bitl.bz/TWkEdE",
      },
    ],
    note: "한 통 60정에 피세틴 3,000mg(1정 50mg), 비타민C 1,500mg, 바이오페린 150mg이 들어 있습니다. 1일 2정이면 피세틴 100mg이라 30일분입니다. 피세틴 외 성분이 섞인 복합 제제이고, 100mg당 2,311원으로 해외 단일 성분 제품보다 10배 안팎 비쌉니다.",
    tags: ["pill"],
    buyUrl: linkprice("auction", "https://itempage3.auction.co.kr/DetailView.aspx?itemno=F202647635"),
    imageUrl: "https://image.auction.co.kr/itemimage/4f/22/15/4f22156f96.jpg",
    imageAlt: "로킷아메리카 피세틴 60정",
    imageCredit: "제조사 제공 · 옥션",
    imageScale: 1.17,
    rating: { shop: "에누리 상품평", score: 4.8, reviews: 6, source: "에누리 가격비교 상품평", checkedOn: "2026-12-26" },
  },
  {
    id: "life-extension-bio-fisetin",
    category: "fisetin",
    supplement: {
      serving: "1캡슐",
      pureMg: 8,
      purityPct: 18,
      coIngredients: ["호로파 갈락토만난 등 고유혼합물"],
      certs: [],
      source: "active.claimNote ‘44.5mg은 복합물 총량 · 피세틴 18% = 8mg’",
    },
    name: "바이오 피세틴 30 베지캡슐",
    maker: "라이프익스텐션",
    claims: ["베지캡슐", "고유혼합물 44.5mg", "피세틴 8mg/캡슐", "총 피세틴 240mg"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 8,
      contentUnit: "mg",
      activeTotal: 240,
      claimNote: "44.5mg은 복합물 총량 · 피세틴 18% = 8mg",
      caveatShort: "44.5mg은 복합물 총량, 피세틴은 8mg",
      source: "라벨 — Bio-Fisetin 고유혼합물 44.5mg(피세틴 18% = 8mg + 갈락토만난 35% = 15mg)/1캡슐 · 30캡슐 총 피세틴 240mg",
    },
    offers: [{ label: "8mg × 30캡슐 (총 피세틴 240mg)", price: 14330, size: 240, primary: true }],
    shops: [
      {
        shop: "11번가",
        price: 14330,
        shipping: "배송비 4,500원 포함",
        note: "9,830원 + 배송비 4,500원 · 아이허브 공식스토어 (11,700원에서 15% 할인)",
        url: "https://bitl.bz/xyfJyI",
      },
      {
        shop: "옥션",
        price: 15370,
        shipping: "배송비 4,500원 포함",
        note: "10,870원 + 배송비 4,500원 · 아이허브 판매 · NH카드 할인가(10,110원) 제외",
        url: linkprice("auction", "https://itempage3.auction.co.kr/DetailView.aspx?itemno=D303755537"),
      },
      {
        shop: "G마켓",
        price: 15380,
        shipping: "배송비 4,500원 포함",
        note: "10,880원 + 배송비 4,500원 · 아이허브 판매 · G마켓삼성카드 할인가(10,120원) 제외",
        url: "https://bitl.bz/F23jNB",
      },
      {
        shop: "아이허브",
        price: 17776,
        shipping: "4만원 미만 배송비 6,000원 포함",
        note: "11,776원 + 배송비 6,000원",
        url: linkprice("iherb", "https://kr.iherb.com/pr/life-extension-bio-fisetin-30-vegetarian-capsules/113500"),
      },
      {
        shop: "롯데ON",
        price: 22430,
        shipping: "배송비 5,000원 포함",
        note: "17,430원 + 배송비 5,000원",
        url: linkprice("lotteon", "https://www.lotteon.com/p/product/LO2190145187?sitmNo=LO2190145187_2190145188&ch_no=100077&ch_dtl_no=1000235&entryPoint=pcs&dp_infw_cd=CHT"),
      },
    ],
    note: "이름은 ‘바이오 피세틴’이지만 라벨의 44.5mg은 피세틴 고유혼합물 총량이고, 실제 피세틴은 그중 18%인 8mg입니다(나머지는 호로파 갈락토만난 15mg 등). 30캡슐이면 총 피세틴 240mg뿐이라 100mg당 5,971원으로 이 품목에서 가장 비쌉니다. 1통 가격은 14,330원으로 가장 싸 보이지만 실제 피세틴 양으로 나누면 반대입니다.",
    tags: ["capsule"],
    buyUrl: "https://bitl.bz/xyfJyI",
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/lex/lex24143/l/40.jpg",
    imageAlt: "라이프익스텐션 바이오 피세틴 30 베지캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.7, reviews: 2269, source: "아이허브 상품평", checkedOn: "2026-12-26" },
  },

  /* ── 레스베라트롤 (Resveratrol) — 2026-12-26 실측
     라벨의 순수 트랜스-레스베라트롤 mg으로 병당 총량을 계산했다.
     대표 가격은 배송비를 더한 실결제액, 단가는 총 트랜스-레스베라트롤 100mg당.
     아이허브 ‘장바구니 X% 할인’·G마켓 쿠폰가는 조건부라 순위에 넣지 않고 정가·판매가 기준으로 계산했다.
     효능 주장은 품목 상단 팩트 체크(RESVERATROL_FACT_CHECK) 참고 — 순위는 효능 순위가 아니다. */
  {
    id: "neurogan-resveratrol-700",
    category: "resveratrol",
    supplement: {
      serving: "1캡슐",
      pureMg: 700,
      origin: "미국",
      certs: ["3자 검사", "cGMP"],
      additiveFree: true,
      source:
        "공식몰 Other ingredient ‘hypromellose (plant-based) capsule’만·micronized trans-resveratrol from Japanese knotweed root·Made in the USA·미국 cGMP·배치 lab report 공개 · https://neuroganhealth.com/products/resveratrol-capsules",
    },
    name: "트랜스-레스베라트롤 700mg 90 베지캡슐",
    maker: "뉴로간 헬스 (Neurogan)",
    claims: ["베지캡슐", "1캡슐 700mg", "총 63,000mg", "제3자 검사"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 1400,
      contentUnit: "mg",
      activeTotal: 63000,
      claimNote: "2캡슐 = 마이크로나이즈드 트랜스-레스베라트롤 1,400mg (1캡슐 700mg)",
      caveatShort: "2캡슐 합계 · 1캡슐 700mg",
      source: "라벨 — Micronized Trans-Resveratrol 1,400mg/2캡슐 · 90캡슐 총 63,000mg · 제3자 검사·비건",
    },
    offers: [{ label: "700mg × 90캡슐 (총 63,000mg)", price: 55392, size: 63000, primary: true }],
    shops: [
      {
        shop: "아이허브",
        price: 55392,
        shipping: "무료배송",
        note: "4만원 이상 무료배송 · 장바구니 10% 할인 시 49,853원(100mg당 79원)",
        url: linkprice("iherb", "https://kr.iherb.com/pr/neurogan-health-trans-resveratrol-90-vegan-capsules-700-mg-per-capsule/150790"),
      },
    ],
    note: "2캡슐에 마이크로나이즈드 트랜스-레스베라트롤 1,400mg(1캡슐 700mg)이 들어 90캡슐 총 63,000mg입니다. 부형제 없이 베지캡슐만 쓴 단일 성분 제품으로, 2026-12-26 기준 이 품목에서 트랜스-레스베라트롤 100mg당 가격이 가장 낮습니다. 미국 cGMP 시설 제조이고 배치별 시험 성적서(lab report)를 공개합니다.",
    tags: ["capsule", "single"],
    buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/neurogan-health-trans-resveratrol-90-vegan-capsules-700-mg-per-capsule/150790"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/neg/neg53555/l/8.jpg",
    imageAlt: "뉴로간 헬스 트랜스-레스베라트롤 700mg 90 베지캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.8, reviews: 70, source: "아이허브 상품평", checkedOn: "2026-12-26" },
    dealTip: "아이허브 장바구니에서 10% 할인이 적용되면 49,853원(100mg당 79원)입니다. 장바구니 할인 조건이라 순위에는 정가 55,392원을 넣었습니다.",
  },
  {
    id: "now-resveratrol-600",
    category: "resveratrol",
    supplement: {
      serving: "1캡슐",
      pureMg: 600,
      origin: "미국",
      additives: ["히프로멜로스(캡슐)", "스테아린산", "이산화규소"],
      certs: ["GMP", "Non-GMO"],
      source:
        "NOW 공식몰 Other Ingredients ‘Hypromellose, Stearic Acid, Silicon Dioxide’·Intertek GMP Supplement Certification·Non-GMO·Made and quality tested in the USA · https://www.nowfoods.com/products/supplements/resveratrol-maximum-strength-600-mg-veg-capsules",
    },
    name: "레스베라트롤 600mg 60 베지캡슐",
    maker: "나우푸드 (NOW Foods)",
    claims: ["베지캡슐", "1캡슐 600mg", "총 36,000mg", "비건"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 600,
      contentUnit: "mg",
      activeTotal: 36000,
      source: "라벨 — trans-Resveratrol 600mg/1캡슐 · 60캡슐 총 36,000mg",
    },
    offers: [{ label: "600mg × 60캡슐 (총 36,000mg)", price: 45231, size: 36000, primary: true }],
    shops: [
      {
        shop: "아이허브",
        price: 45231,
        shipping: "4만원 미만 배송비 6,000원 포함",
        note: "39,231원 + 배송비 6,000원 · 2통(78,462원)이면 무료배송으로 통당 39,231원(100mg당 109원)",
        url: linkprice("iherb", "https://kr.iherb.com/pr/now-foods-resveratrol-600-mg-60-veg-capsule/156735"),
      },
    ],
    note: "1캡슐 트랜스-레스베라트롤 600mg · 60캡슐로 총 36,000mg입니다. NOW의 200mg 제품과 달리 포도씨 추출물은 넣지 않았지만, 히프로멜로스 캡슐·스테아린산·이산화규소가 들어 있어 첨가물 없는 단일 성분 제품은 아닙니다. 2026-12-26 기준 39,231원 + 배송비 6,000원 = 45,231원이고, 두 통을 담으면 4만원을 넘어 무료배송으로 통당 39,231원(100mg당 109원)이 됩니다. 2026년 1월 출시된 제품으로 후기는 22개입니다.",
    tags: ["capsule", "single"],
    buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/now-foods-resveratrol-600-mg-60-veg-capsule/156735"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/now/now03387/l/8.jpg",
    imageAlt: "나우푸드 레스베라트롤 600mg 60 베지캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.9, reviews: 22, source: "아이허브 상품평", checkedOn: "2026-12-26" },
  },
  {
    id: "now-resveratrol-350",
    category: "resveratrol",
    supplement: {
      serving: "1캡슐",
      pureMg: 350,
      purityPct: 50,
      origin: "미국",
      additives: ["히프로멜로스(캡슐)", "말토덱스트린", "스테아린산마그네슘(식물성)", "이산화규소"],
      certs: ["GMP", "Non-GMO"],
      source:
        "NOW 공식몰 Resveratrol Extra Strength 350mg Other Ingredients ‘Hypromellose (cellulose capsule), Maltodextrin (non-GMO), Magnesium Stearate (vegetable source) and Silicon Dioxide’·Non-GMO·GMP 시설·Made and quality tested in the USA · https://www.nowfoods.com/products/supplements/resveratrol-extra-strength-350-mg-veg-capsules",
    },
    name: "레스베라트롤 350mg 60 베지캡슐 (엑스트라 스트렝스)",
    maker: "나우푸드 (NOW Foods)",
    claims: ["베지캡슐", "1캡슐 350mg", "총 21,000mg", "비건"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 350,
      contentUnit: "mg",
      activeTotal: 21000,
      claimNote: "호장근 추출물 700mg 중 트랜스-레스베라트롤 350mg",
      caveatShort: "호장근 추출물 700mg 중 트랜스 350mg",
      source: "라벨 — Polygonum cuspidatum Extract(호장근) 700mg(trans-Resveratrol 350mg)/1캡슐 · 60캡슐 총 21,000mg",
    },
    offers: [{ label: "350mg × 60캡슐 (총 21,000mg)", price: 29620, size: 21000, primary: true }],
    shops: [
      {
        shop: "11번가",
        price: 29620,
        shipping: "배송비 4,500원 포함",
        note: "25,120원(29,900원에서 15% 할인) + 배송비 4,500원 · 아이허브 공식스토어 · 40,000원 이상 무료배송",
        url: "https://bitl.bz/FLHJy3",
      },
      {
        shop: "아이허브",
        price: 34241,
        shipping: "4만원 미만 배송비 6,000원 포함",
        note: "28,241원 + 배송비 6,000원 · 장바구니 5% 할인 시 26,829원 + 6,000원 = 32,829원(100mg당 156원)",
        url: linkprice("iherb", "https://kr.iherb.com/pr/now-foods-resveratrol-350-mg-60-veg-capsules/104159"),
      },
    ],
    note: "1캡슐에 호장근 추출물 700mg 중 트랜스-레스베라트롤 350mg · 60캡슐로 총 21,000mg입니다. 호장근 추출물 외에 히프로멜로스 캡슐·말토덱스트린·스테아린산마그네슘(식물성)·이산화규소가 들어 있습니다. 2026-12-26 기준 11번가 아이허브 공식스토어가 25,120원 + 배송비 4,500원 = 29,620원으로 아이허브 34,241원보다 4,621원 싸고, 에누리 최저는 포포몬스클럽 46,780원(무료배송)입니다.",
    tags: ["capsule", "single"],
    buyUrl: "https://bitl.bz/FLHJy3",
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/now/now03386/l/34.jpg",
    imageAlt: "나우푸드 레스베라트롤 350mg 60 베지캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.8, reviews: 2017, source: "아이허브 상품평", checkedOn: "2026-12-26" },
  },
  {
    id: "prohealth-trans-resveratrol-plus",
    category: "resveratrol",
    supplement: {
      serving: "1캡슐",
      pureMg: 500,
      brand: "Veri-te™",
      origin: "미국",
      coIngredients: ["퀘르세틴·레드와인·녹차·비오페린 혼합물 420mg/2캡슐"],
      additives: ["히프로멜로스(캡슐)", "쌀가루"],
      certs: ["3자 검사", "GMP"],
      source:
        "공식몰·Vitacost Other Ingredients ‘Hypromellose (capsule), rice flour’·Triple Lab Tested·GMP Certified·USA manufactured · https://www.prohealth.com/products/prohealth-trans-resveratrol-1000-mg-60-capsules-ph528",
    },
    name: "트랜스-레스베라트롤 플러스 60캡슐",
    maker: "프로헬스 롱제비티 (ProHealth)",
    claims: ["캡슐", "2캡슐 1,000mg", "Veri-te 원료", "총 30,000mg", "퀘르세틴·녹차 배합"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 1000,
      contentUnit: "mg",
      activeTotal: 30000,
      claimNote: "2캡슐 = Veri-te 트랜스-레스베라트롤 1,000mg + 퀘르세틴·레드와인·녹차·비오페린 혼합물 420mg",
      caveatShort: "2캡슐 합계 · 퀘르세틴 등 배합",
      source: "라벨 — Veri-te Trans-Resveratrol 1,000mg/2캡슐 + Proprietary Blend(퀘르세틴 다이하이드레이트·레드와인 열매·녹차잎·비오페린) 420mg · 60캡슐(30회분) 총 30,000mg",
    },
    offers: [{ label: "2캡슐 × 30회분 (총 트랜스-레스베라트롤 30,000mg)", price: 42506, size: 30000, primary: true }],
    shops: [
      {
        shop: "아이허브",
        price: 42506,
        shipping: "무료배송",
        note: "4만원 이상 무료배송 · 장바구니 10% 할인 시 38,256원(100mg당 128원)",
        url: linkprice("iherb", "https://kr.iherb.com/pr/prohealth-longevity-trans-resveratrol-plus-60-capsules/114180"),
      },
    ],
    note: "2캡슐에 Veri-te 트랜스-레스베라트롤 1,000mg이 들어 있고, 퀘르세틴·레드와인·녹차 추출물·비오페린 혼합물 420mg이 함께 듭니다. 60캡슐 30회분으로 총 트랜스-레스베라트롤 30,000mg입니다. 2026-12-26 기준 42,506원(무료배송)으로, 단일 성분 제품과 같은 잣대로 비교하면 100mg당 142원입니다. 캡슐은 히프로멜로스이고 쌀가루가 들어 있으며, 미국 GMP 시설 제조에 3중 3자 검사(Triple Lab Tested) 제품입니다.",
    tags: ["capsule", "complex", "verite"],
    buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/prohealth-longevity-trans-resveratrol-plus-60-capsules/114180"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/phv/phv41003/l/80.jpg",
    imageAlt: "프로헬스 롱제비티 트랜스-레스베라트롤 플러스 60캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.7, reviews: 2694, source: "아이허브 상품평", checkedOn: "2026-12-26" },
    dealTip: "아이허브 장바구니에서 10% 할인이 적용되면 38,256원(100mg당 128원)입니다. 장바구니 할인 조건이라 순위에는 정가 42,506원을 넣었습니다.",
  },
  {
    id: "vitacost-trans-resveratrol-490",
    category: "resveratrol",
    supplement: {
      serving: "1캡슐",
      pureMg: 490,
      purityPct: 98,
      certs: [],
      source: "active.source ‘Japanese knotweed Extract 500mg(standardized to 98% trans-resveratrol = 490mg)/1캡슐’",
    },
    name: "트랜스-레스베라트롤 490mg 60캡슐",
    maker: "비타코스트 (Vitacost)",
    claims: ["캡슐", "1캡슐 490mg", "98% 호장근 추출", "총 29,400mg"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 490,
      contentUnit: "mg",
      activeTotal: 29400,
      claimNote: "호장근 추출물 500mg의 98% = 트랜스-레스베라트롤 490mg",
      caveatShort: "98% 환산 · 490mg",
      source: "라벨 — Japanese knotweed Extract 500mg(standardized to 98% trans-resveratrol = 490mg)/1캡슐 · 60캡슐 총 29,400mg",
    },
    offers: [{ label: "490mg × 60캡슐 (총 29,400mg)", price: 42408, size: 29400, primary: true }],
    shops: [
      {
        shop: "아이허브",
        price: 42408,
        shipping: "4만원 미만 배송비 6,000원 포함",
        note: "정가 36,408원 + 배송비 6,000원 · 장바구니 40% 할인 시 21,845원 + 6,000원 = 27,845원(100mg당 95원)",
        url: linkprice("iherb", "https://kr.iherb.com/pr/vitacost-trans-resveratrol-490-mg-60-capsules/158722"),
      },
    ],
    note: "호장근 추출물 500mg(트랜스-레스베라트롤 98% = 490mg) · 60캡슐로 총 29,400mg입니다. 2026-12-26 기준 정가 36,408원 + 배송비 6,000원 = 42,408원이고, 아이허브 ‘장바구니 40% 할인’이 적용되면 21,845원 + 배송비 6,000원 = 27,845원(100mg당 95원)으로 이 품목에서 가장 싸집니다. 조건부 할인이라 순위는 정가 기준입니다.",
    tags: ["capsule", "single"],
    buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/vitacost-trans-resveratrol-490-mg-60-capsules/158722"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/vcb/vcb01267/l/11.jpg",
    imageAlt: "비타코스트 트랜스-레스베라트롤 490mg 60캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.8, reviews: 38, source: "아이허브 상품평", checkedOn: "2026-12-26" },
    dealTip: "아이허브 장바구니에서 40%가 자동 적용되면 21,845원 + 배송비 6,000원 = 27,845원(100mg당 95원)입니다. 장바구니 할인 조건이라 순위에는 정가 36,408원 기준으로 넣었습니다.",
  },
  {
    id: "doctors-best-trans-resveratrol-600",
    category: "resveratrol",
    supplement: {
      serving: "1캡슐",
      pureMg: 600,
      purityPct: 98,
      additives: ["히프로멜로스(캡슐)", "이산화규소", "스테아린산마그네슘"],
      certs: ["Non-GMO", "cGMP"],
      source:
        "공식몰 Other Ingredients ‘Hypromellose, silicon dioxide, magnesium stearate’·98% trans-resveratrol(호장근 뿌리)·ProfileProven® QA·Non-GMO · https://doctorsbest.com/products/doctor-s-best-trans-resveratrol-600-600-mg-60-veggie-caps-69211",
    },
    name: "트랜스-레스베라트롤 600 60 베지캡슐",
    maker: "닥터스베스트 (Doctor's Best)",
    claims: ["베지캡슐", "1캡슐 600mg", "98% 순도", "총 36,000mg", "비건"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 600,
      contentUnit: "mg",
      activeTotal: 36000,
      source: "라벨 — Trans-Resveratrol (98% Pure)(호장근 뿌리) 600mg/1캡슐 · 60캡슐 총 36,000mg",
    },
    offers: [{ label: "600mg × 60캡슐 (총 36,000mg)", price: 52374, size: 36000, primary: true }],
    shops: [
      {
        shop: "아이허브",
        price: 52374,
        shipping: "무료배송",
        note: "4만원 이상 무료배송 · 장바구니 10% 할인 시 47,137원(100mg당 131원)",
        url: linkprice("iherb", "https://kr.iherb.com/pr/doctor-s-best-trans-resveratrol-600-600-mg-60-veggie-caps/69211"),
      },
    ],
    note: "98% 순도 트랜스-레스베라트롤 600mg/캡슐 · 60캡슐로 총 36,000mg입니다. 2026-12-26 기준 아이허브 52,374원(무료배송)이 가장 싸고, 에누리 최저는 45,300원 + 배송비 9,900원 = 55,200원(럭키비타몰)입니다. 아이허브 장바구니 10% 할인 시 47,137원(100mg당 131원)입니다. 히프로멜로스 캡슐·이산화규소·스테아린산마그네슘이 들어 있는 Non-GMO 제품입니다.",
    tags: ["capsule", "single"],
    buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/doctor-s-best-trans-resveratrol-600-600-mg-60-veggie-caps/69211"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/drb/drb00416/l/81.jpg",
    imageAlt: "닥터스베스트 트랜스-레스베라트롤 600 60 베지캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.7, reviews: 5746, source: "아이허브 상품평", checkedOn: "2026-12-26" },
    dealTip: "아이허브 장바구니에서 10% 할인이 적용되면 47,137원(100mg당 131원)입니다. 장바구니 할인 조건이라 순위에는 정가 52,374원을 넣었습니다.",
  },
  {
    id: "toniiq-resveratrol-1000",
    category: "resveratrol",
    supplement: {
      serving: "1캡슐",
      pureMg: 500,
      purityPct: 98,
      origin: "미국",
      additives: ["HPMC 캡슐", "미결정셀룰로스", "스테아린산마그네슘", "이산화규소"],
      certs: ["NSF", "3자 검사", "GMP", "중금속 검사"],
      source:
        "iHerb Toniiq 브랜드 페이지 NSF/ANSI 173 Contents Certified(Resveratrol) · TQ Five Point Testing(3자·중금속) · GMP 미국 시설 · ‘USA Manufactured’ · Other Ingredients ‘HPMC capsule, microcrystalline cellulose, magnesium stearate, silicon dioxide’ · https://kr.iherb.com/c/toniiq",
    },
    name: "레스베라트롤 1000 60캡슐",
    maker: "토니크 (Toniiq)",
    claims: ["캡슐", "2캡슐 1,000mg", "98% 추출물", "총 30,000mg"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 1000,
      contentUnit: "mg",
      activeTotal: 30000,
      claimNote: "98% 순도 트랜스-레스베라트롤 추출물 1,000mg (2캡슐)",
      caveatShort: "2캡슐 합계 · 98% 추출물 1,000mg",
      source: "라벨 — Resveratrol 98% pure Trans-Resveratrol(호장근 뿌리 추출물) 1,000mg/2캡슐 · 60캡슐(30회분) 총 30,000mg",
    },
    offers: [{ label: "2캡슐 × 30회분 (총 트랜스-레스베라트롤 30,000mg)", price: 46662, size: 30000, primary: true }],
    shops: [
      {
        shop: "아이허브",
        price: 46662,
        shipping: "무료배송",
        note: "4만원 이상 무료배송 · 장바구니 할인 없음",
        url: linkprice("iherb", "https://kr.iherb.com/pr/toniiq-resveratrol-1000-60-capsules-500-mg-per-capsule/144835"),
      },
    ],
    note: "2캡슐에 98% 순도 트랜스-레스베라트롤 추출물 1,000mg(1캡슐 500mg)이 들어 60캡슐 30회분, 총 30,000mg입니다. 2026-12-26 기준 46,662원(무료배송)이고 후기는 75개입니다. NSF/ANSI 173 제품 인증과 3자·중금속 검사(5-point testing)를 거쳤고, 미국에서 제조합니다. HPMC 캡슐·미결정셀룰로스·스테아린산마그네슘·이산화규소가 들어 있습니다.",
    tags: ["capsule", "single"],
    buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/toniiq-resveratrol-1000-60-capsules-500-mg-per-capsule/144835"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/tnq/tnq99981/l/8.jpg",
    imageAlt: "토니크 레스베라트롤 1000 60캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.7, reviews: 75, source: "아이허브 상품평", checkedOn: "2026-12-26" },
  },
  {
    id: "now-resveratrol-200-120",
    category: "resveratrol",
    supplement: {
      serving: "1캡슐",
      pureMg: 200,
      purityPct: 50,
      coIngredients: ["포도씨 추출물 10mg"],
      certs: [],
      source: "active.claimNote ‘호장근 추출물 400mg 중 트랜스-레스베라트롤 200mg + 포도씨 추출물 10mg’",
    },
    name: "레스베라트롤 200mg 120 베지캡슐",
    maker: "나우푸드 (NOW Foods)",
    claims: ["베지캡슐", "1캡슐 200mg", "총 24,000mg", "포도씨 추출물 10mg"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 200,
      contentUnit: "mg",
      activeTotal: 24000,
      claimNote: "호장근 추출물 400mg 중 트랜스-레스베라트롤 200mg + 포도씨 추출물 10mg",
      caveatShort: "호장근 추출물 400mg 중 트랜스 200mg · 포도씨 10mg",
      source: "라벨 — Polygonum cuspidatum Extract Complex(trans-Resveratrol 200mg) 400mg + 포도씨 추출물 10mg/1캡슐 · 120캡슐 총 24,000mg",
    },
    offers: [{ label: "200mg × 120캡슐 (총 24,000mg)", price: 39624, size: 24000, primary: true }],
    shops: [
      {
        shop: "아이허브",
        price: 39624,
        shipping: "4만원 미만 배송비 6,000원 포함",
        note: "33,624원 + 배송비 6,000원 · 2통(67,248원)이면 무료배송으로 통당 33,624원(100mg당 140원)",
        url: linkprice("iherb", "https://kr.iherb.com/pr/now-foods-resveratrol-120-veg-capsules/16093"),
      },
      {
        shop: "G마켓",
        price: 46500,
        shipping: "무료배송",
        note: "46,500원 무료배송(판매가 기준) · 쿠폰가 40,920원 · 뉴트리픽",
        url: "https://bitl.bz/mTrazP",
      },
      {
        shop: "롯데ON",
        price: 48960,
        shipping: "무료배송",
        note: "48,960원 무료배송",
        url: linkprice("lotteon", "https://www.lotteon.com/p/product/LO2570489461?sitmNo=LO2570489461_2570489462&ch_no=100077&ch_dtl_no=1000235&entryPoint=pcs&dp_infw_cd=CHT"),
      },
    ],
    note: "1캡슐에 호장근 추출물 400mg(트랜스-레스베라트롤 200mg)과 포도씨 추출물 10mg · 120캡슐로 총 24,000mg입니다. 2026-12-26 기준 아이허브 33,624원 + 배송비 6,000원 = 39,624원이고, 에누리 최저는 아비스 몰 37,500원(무료배송)입니다. 두 통(67,248원)을 담으면 무료배송으로 통당 33,624원(100mg당 140원)이 됩니다. G마켓은 판매가 46,500원(쿠폰가 40,920원), 롯데ON은 48,960원입니다.",
    tags: ["capsule", "complex"],
    buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/now-foods-resveratrol-120-veg-capsules/16093"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/now/now03354/l/76.jpg",
    imageAlt: "나우푸드 레스베라트롤 200mg 120 베지캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.7, reviews: 12289, source: "아이허브 상품평", checkedOn: "2026-12-26" },
  },
  {
    id: "doctors-best-trans-resveratrol-200",
    category: "resveratrol",
    supplement: {
      serving: "1캡슐",
      pureMg: 200,
      purityPct: 36.4,
      coIngredients: ["ResVinol 혼합물 550mg(레드와인 매트릭스·포도·호장근)"],
      certs: [],
      source: "active.source ‘Resveratrol Proprietary Blend (ResVinol) 550mg, 제공: Trans-Resveratrol 200mg, Polyphenols 80mg/1캡슐’",
    },
    name: "트랜스-레스베라트롤 200 60 베지캡슐",
    maker: "닥터스베스트 (Doctor's Best)",
    claims: ["베지캡슐", "1캡슐 200mg", "ResVinol 블렌드", "총 12,000mg", "비건"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 200,
      contentUnit: "mg",
      activeTotal: 12000,
      claimNote: "ResVinol 혼합물 550mg 중 트랜스-레스베라트롤 200mg + 폴리페놀 80mg",
      caveatShort: "ResVinol 블렌드 · 트랜스 200mg",
      source: "라벨 — Resveratrol Proprietary Blend (ResVinol, 레드와인 매트릭스·포도·호장근) 550mg, 제공: Trans-Resveratrol 200mg, Polyphenols 80mg/1캡슐 · 60캡슐 총 12,000mg",
    },
    offers: [{ label: "200mg × 60캡슐 (총 12,000mg)", price: 35249, size: 12000, primary: true }],
    shops: [
      {
        shop: "아이허브",
        price: 35249,
        shipping: "4만원 미만 배송비 6,000원 포함",
        note: "29,249원 + 배송비 6,000원 · 장바구니 10% 할인 시 26,325원 + 6,000원 = 32,325원(100mg당 269원)",
        url: linkprice("iherb", "https://kr.iherb.com/pr/doctor-s-best-trans-resveratrol-200-200-mg-60-veggie-caps/21366"),
      },
      {
        shop: "G마켓",
        price: 44300,
        shipping: "배송비 5,800원 포함",
        note: "38,500원(판매가 기준) + 배송비 5,800원 · 쿠폰가 33,880원 + 5,800원 = 39,680원 · 비타상점",
        url: "https://bitl.bz/pNlMXv",
      },
    ],
    note: "ResVinol 고유혼합물 550mg(레드와인 매트릭스·포도·호장근)에서 트랜스-레스베라트롤 200mg과 폴리페놀 80mg을 제공합니다. 60캡슐 총 12,000mg으로, 2026-12-26 기준 아이허브 29,249원 + 배송비 6,000원 = 35,249원이 가장 싸고, G마켓은 38,500원 + 배송비 5,800원 = 44,300원(쿠폰가 적용 시 39,680원)입니다.",
    tags: ["capsule", "complex"],
    buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/doctor-s-best-trans-resveratrol-200-200-mg-60-veggie-caps/21366"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/drb/drb00211/l/87.jpg",
    imageAlt: "닥터스베스트 트랜스-레스베라트롤 200 60 베지캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.7, reviews: 2170, source: "아이허브 상품평", checkedOn: "2026-12-26" },
    dealTip: "아이허브 장바구니에서 10% 할인이 적용되면 26,325원 + 배송비 6,000원 = 32,325원(100mg당 269원)입니다. 장바구니 할인 조건이라 순위에는 정가 29,249원 기준으로 넣었습니다.",
  },
  {
    id: "solgar-resveratrol-500",
    category: "resveratrol",
    supplement: {
      serving: "1캡슐",
      pureMg: 500,
      certs: [],
      source: "active.source ‘trans-Resveratrol (호장근 뿌리 추출물) 500mg/1캡슐’",
    },
    name: "레스베라트롤 500mg 30 베지캡슐",
    maker: "솔가 (Solgar)",
    claims: ["베지캡슐", "1캡슐 500mg", "총 15,000mg", "비건"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 500,
      contentUnit: "mg",
      activeTotal: 15000,
      source: "라벨 — trans-Resveratrol (호장근 Polygonum cuspidatum 뿌리 추출물) 500mg/1캡슐 · 30캡슐 총 15,000mg",
    },
    offers: [{ label: "500mg × 30캡슐 (총 15,000mg)", price: 44817, size: 15000, primary: true }],
    shops: [
      {
        shop: "아이허브",
        price: 44817,
        shipping: "무료배송",
        note: "4만원 이상 무료배송",
        url: linkprice("iherb", "https://kr.iherb.com/pr/solgar-resveratrol-500-mg-30-vegetable-capsules/23567"),
      },
    ],
    note: "1캡슐 트랜스-레스베라트롤 500mg · 30캡슐로 총 15,000mg입니다. 2026-12-26 기준 아이허브 44,817원(무료배송)이고, 에누리 기준 최저는 G마켓 39,380원(무료배송 · 쿠폰가, 기존가 48,610원)입니다. 쿠폰 조건이라 대표 가격은 아이허브 기준으로 계산했습니다.",
    tags: ["capsule", "single"],
    buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/solgar-resveratrol-500-mg-30-vegetable-capsules/23567"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/sol/sol31045/l/62.jpg",
    imageAlt: "솔가 레스베라트롤 500mg 30 베지캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.8, reviews: 544, source: "아이허브 상품평", checkedOn: "2026-12-26" },
    dealTip: "에누리 기준 G마켓에서 39,380원 무료배송(쿠폰가 · 기존가 48,610원)에 팝니다. 쿠폰 조건이라 순위에는 아이허브 44,817원 기준으로 넣었습니다.",
  },
  {
    id: "cgn-trans-resveratrol-200",
    category: "resveratrol",
    supplement: {
      serving: "1캡슐",
      pureMg: 200,
      purityPct: 98,
      brand: "Veri-te™",
      origin: "이탈리아산",
      additives: ["변성셀룰로스(HPMC 베지캡슐)", "미결정셀룰로스", "쌀추출물", "쌀겨"],
      certs: ["3자 검사", "cGMP"],
      source:
        "iHerb 77938 ‘Italian-sourced Veri-te™ 98% pure’·Other Ingredients ‘Modified Cellulose (Hypromellose Veggie Capsule), Microcrystalline Cellulose, Rice Extract, Rice Hulls’·FDA-registered, third-party audited, cGMP-compliant facility · https://kr.iherb.com/pr/california-gold-nutrition-trans-resveratrol-200-mg-60-veggie-capsules/77938",
    },
    name: "트랜스-레스베라트롤 200mg 60 베지캡슐 (Veri-te)",
    maker: "캘리포니아골드뉴트리션 (CGN)",
    claims: ["베지캡슐", "1캡슐 200mg", "Veri-te 원료", "98% 순도", "총 12,000mg", "비건"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 200,
      contentUnit: "mg",
      activeTotal: 12000,
      source: "라벨 — trans-Resveratrol 200mg(Veri-te, 98% pure)/1캡슐 · 60캡슐 총 12,000mg · 3자 검사",
    },
    offers: [{ label: "200mg × 60캡슐 (총 12,000mg)", price: 37113, size: 12000, primary: true }],
    shops: [
      {
        shop: "아이허브",
        price: 37113,
        shipping: "4만원 미만 배송비 6,000원 포함",
        note: "정가 31,113원 + 배송비 6,000원 · 장바구니 25% 할인 시 23,335원 + 6,000원 = 29,335원(100mg당 244원) · 2통(62,226원)이면 무료배송으로 통당 31,113원(100mg당 259원)",
        url: linkprice("iherb", "https://kr.iherb.com/pr/california-gold-nutrition-trans-resveratrol-200-mg-60-veggie-capsules/77938"),
      },
    ],
    note: "이탈리아산 Veri-te 98% 트랜스-레스베라트롤 200mg/캡슐 · 60캡슐로 총 12,000mg입니다. 2026-12-26 기준 정가 31,113원 + 배송비 6,000원 = 37,113원이고, 아이허브 ‘장바구니 25% 할인’이 적용되면 23,335원 + 배송비 6,000원 = 29,335원(100mg당 244원)입니다. 조건부 할인이라 순위는 정가 기준이고, 2통을 담으면 무료배송으로 통당 31,113원(100mg당 259원)입니다. 미결정셀룰로스·쌀추출물·쌀겨가 들어 있고, FDA 등록·3자 감사 cGMP 시설 제조입니다.",
    tags: ["capsule", "single", "verite"],
    buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/california-gold-nutrition-trans-resveratrol-200-mg-60-veggie-capsules/77938"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/cgn/cgn01174/l/200.jpg",
    imageAlt: "캘리포니아골드뉴트리션 트랜스-레스베라트롤 200mg 60 베지캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.7, reviews: 5290, source: "아이허브 상품평", checkedOn: "2026-12-26" },
    dealTip: "아이허브 장바구니에서 25%가 적용되면 23,335원 + 배송비 6,000원 = 29,335원(100mg당 244원)입니다. 장바구니 할인 조건이라 순위에는 정가 31,113원 기준으로 넣었습니다.",
  },
  {
    id: "life-extension-optimized-resveratrol-elite",
    category: "resveratrol",
    supplement: {
      serving: "1캡슐",
      pureMg: 40,
      purityPct: 18,
      coIngredients: ["호로파 갈락토만난 등 고유혼합물", "Bio-Quercetin 9mg"],
      certs: [],
      source: "active.claimNote ‘Resveratrol Elite 복합물 222mg 중 트랜스-레스베라트롤 18% = 40mg’ · source ‘+ Bio-Quercetin 9mg/1캡슐’",
    },
    name: "옵티마이즈드 레스베라트롤 엘리트 60 베지캡슐",
    maker: "라이프익스텐션 (Life Extension)",
    claims: ["베지캡슐", "복합물 222mg", "트랜스-레스베라트롤 40mg", "총 2,400mg", "퀘르세틴 배합"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 40,
      contentUnit: "mg",
      activeTotal: 2400,
      claimNote: "Resveratrol Elite 복합물 222mg 중 트랜스-레스베라트롤 18% = 40mg",
      caveatShort: "복합물 222mg 중 트랜스 40mg뿐",
      source: "라벨 — Resveratrol Elite 혼합물 222mg(트랜스-레스베라트롤 18% = 40mg + 호로파 갈락토만난 35% = 77mg) + Bio-Quercetin 9mg/1캡슐 · 60캡슐 총 2,400mg",
    },
    offers: [{ label: "40mg × 60캡슐 (총 트랜스-레스베라트롤 2,400mg)", price: 42926, size: 2400, primary: true }],
    shops: [
      {
        shop: "아이허브",
        price: 42926,
        shipping: "4만원 미만 배송비 6,000원 포함",
        note: "36,926원 + 배송비 6,000원 · 장바구니 10% 할인 시 33,234원 + 6,000원 = 39,234원(100mg당 1,635원)",
        url: linkprice("iherb", "https://kr.iherb.com/pr/life-extension-optimized-resveratrol-elite-60-vegetarian-capsules/82613"),
      },
      {
        shop: "11번가",
        price: 54200,
        shipping: "무료배송",
        note: "54,200원 무료배송(55,800원에서 2% 할인) · 웰스히어로",
        url: "https://bitl.bz/HUGeWR",
      },
    ],
    note: "이름에 ‘레스베라트롤’이 있어도 라벨의 222mg은 복합물 총량이고 실제 트랜스-레스베라트롤은 18%인 40mg뿐입니다(나머지는 호로파 갈락토만난 77mg 등). 60캡슐 총 2,400mg으로, 100mg당 1,789원이라 단일 성분 제품보다 10배 넘게 비쌉니다. 1통 42,926원(36,926원 + 배송비 6,000원)으로 가장 싸 보이지만 실제 트랜스-레스베라트롤 양으로 나누면 반대입니다.",
    tags: ["capsule", "complex"],
    buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/life-extension-optimized-resveratrol-elite-60-vegetarian-capsules/82613"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/lex/lex22306/l/106.jpg",
    imageAlt: "라이프익스텐션 옵티마이즈드 레스베라트롤 엘리트 60 베지캡슐",
    imageCredit: "제조사 제공 · iHerb",
    rating: { shop: "아이허브", score: 4.7, reviews: 4497, source: "아이허브 상품평", checkedOn: "2026-12-26" },
  },

  /* ── 아보카도유 — 2026-12-29 실측
     엑스트라버진(비정제·냉압착)과 정제(퓨어)를 같은 저울에 올리고, 혼합유는 참고 카드로만 둔다.
     대표 가격은 배송비를 더한 실결제액, 단가는 100ml당. */
  {
    id: "sanlucas-ev-1l",
    category: "avocado-oil",
    name: "산루카스 엑스트라버진 아보카도 오일 1L",
    maker: "산루카스(SAN-LUCAS)",
    claims: ["멕시코산", "HASS 품종", "냉압착·비정제", "산도 0.04%", "차광 유리병"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 다나와 7405159 — 쿠팡 21,380원 무료배송(100ml당 2,138원), G마켓·옥션 23,850원 무료배송, 11번가 27,550원 무료배송 · 원재료: 아보카도유 100%(멕시코산) · 판매명 ‘HASS 품종 냉압착&비정제’·산도 0.04%·No핵산·No국내소분 · 짙은 녹색 유리병(다나와 상품 사진 확인)",
    },
    offers: [{ label: "1L · 무료배송(쿠팡)", price: 21380, size: 1000, primary: true }],
    note:
      "판매 페이지에 멕시코 HASS 품종, 냉압착·비정제, 산도 0.04%, 무핵산·국내 소분 없는 수입 완제품으로 적혀 있습니다. 쿠팡 21,380원 무료배송(100ml당 2,138원)이 배송비 포함 최저가이고 G마켓·옥션 23,850원, 11번가 27,550원이며, 2개 구성은 39,680원(100ml당 1,984원)입니다. 다나와 원재료명은 ‘아보카도 100%’이지만 판매처 고시에는 산화방지제 TBHQ가 0.000019% 미량 표기되어 있습니다.",
    tags: ["evoo", "cold", "darkglass"],
    buyUrl: "https://prod.danawa.com/info/?pcode=7405159",
    imageUrl: "https://img.danuri.io/catalog-image/159/405/007/fbf0ee51bac24c17ac5dfed26e59ca45.jpg",
    imageAlt: "산루카스 엑스트라버진 아보카도 오일 1L",
    imageCredit: "제조사 제공 · 다나와",
    avocado: {
      type: "extra-virgin",
      typeLabel: "엑스트라버진(비정제·냉압착)",
      typeTier: 3,
      processing: "아보카도유 100% · 냉압착·비정제",
      processingTier: 2,
      fullAvocado: true,
      variety: "HASS",
      origin: "멕시코",
      originTier: 2,
      container: "dark-glass",
      containerLabel: "차광 유리병(짙은 녹색)",
      containerTier: 2,
      certification: "무핵산 표기",
      certTier: 1,
      summary: "엑스트라버진 · HASS 멕시코 · 냉압착·비정제 · 차광 유리병 · 무핵산 표기",
      source: "다나와 7405159 상품 정보(아보카도유 100%, 멕시코산) · 판매명 HASS·냉압착&비정제·산도 0.04%·No핵산 · 짙은 녹색 유리병(다나와 상품 사진 확인) · 2026-12-29 21,380원 무료배송",
    },
    rating: { shop: "다나와 종합평점", score: 4.6, reviews: 94, source: "다나와 상품평", checkedOn: "2026-12-29" },
  },
  {
    id: "chosen-foods-pure-1l",
    category: "avocado-oil",
    name: "초슨푸드 퓨어 아보카도오일 1L",
    maker: "초슨푸드(Chosen Foods)",
    claims: ["아보카도유 100%", "압착 후 정제", "멕시코·케냐산", "발연점 500°F", "녹색 유리병"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 코스트코 온라인몰 23,990원 배송비 포함(100ml당 2,399원) · 다나와 122713325 — 옥션 24,750원 무료배송, 쿠팡 26,860원, G마켓 27,500원 · 원재료: 아보카도유 100%(멕시코·케냐) · 코스트코 상품 설명 ‘100% 아보카도만을 압착 후 정제한 오일’ · 아이허브 표기 Naturally Refined·500°F · 녹색 유리병(다나와 상품 사진 확인)",
    },
    offers: [{ label: "1L · 배송비 포함(코스트코 온라인 23,990원)", price: 23990, size: 1000, primary: true }],
    note:
      "이름의 ‘퓨어(Pure)’는 엑스트라버진이 아니라 압착 후 정제한 오일입니다. 코스트코 온라인몰 23,990원 배송비 포함(100ml당 2,399원)이 확인된 최저가이고, 다나와 기준 옥션 24,750원 무료배송(2,475원/100ml), 쿠팡 26,860원, G마켓 27,500원입니다. 2개 구성은 46,800원(100ml당 2,340원)입니다. 원산지는 멕시코·케냐로 표기되어 혼합 원산지입니다.",
    tags: ["pure"],
    buyUrl: "https://www.costco.co.kr/Foods/SaucesCondiments/SaucesDressings/Chosen-Foods-Avocado-Oil-1L/p/1270222",
    imageUrl: "https://www.costco.co.kr/medias/sys_master/images/h42/h9b/379763284574238.jpg",
    imageAlt: "초슨푸드 퓨어 아보카도오일 1L",
    imageCredit: "제조사 제공 · 코스트코 공식몰",
    imageScale: 1.11,
    avocado: {
      type: "pure",
      typeLabel: "퓨어(압착 후 정제)",
      typeTier: 2,
      processing: "아보카도유 100% · 압착 후 정제(Naturally Refined)",
      processingTier: 2,
      fullAvocado: true,
      variety: null,
      origin: "멕시코·케냐(혼합)",
      originTier: 1,
      container: "glass",
      containerLabel: "녹색 유리병",
      containerTier: 1.5,
      certification: "Non-GMO Project·Kosher(아이허브 표기)",
      certTier: 1,
      summary: "퓨어(정제) · 멕시코·케냐 · 압착 후 정제 · 녹색 유리병 · Non-GMO·Kosher",
      source: "코스트코 상품 페이지(100% 아보카도 압착 후 정제, SESAJAL SA DE CV 멕시코·케냐, 23,990원 배송비 포함) · 아이허브 Naturally Refined·500°F·Non-GMO Project·Kosher · 녹색 유리병(다나와 상품 사진 확인)",
    },
    rating: { shop: "다나와 종합평점", score: 4.8, reviews: 41, source: "다나와 상품평", checkedOn: "2026-12-29" },
  },
  {
    id: "sabordelsur-1l",
    category: "avocado-oil",
    name: "사보르델수르 아보카도오일 1L",
    maker: "사보르델수르(ACEITES MALAGA)",
    claims: ["스페인산", "정제 아보카도오일 100%", "산도 0.1", "어두운 유리병"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 다나와 123846593 — 쿠팡 17,220원 로켓배송(100ml당 1,722원), 옥션·G마켓 17,490원 무료배송, 11번가 20,300원, 롯데ON 21,410원 · 원재료: 정제 아보카도오일 100%(스페인산) · 병이 어두운 색 유리(에누리 리뷰 2026.11.19)",
    },
    offers: [{ label: "1L · 무료배송(쿠팡 로켓배송)", price: 17220, size: 1000, primary: true }],
    note:
      "원재료명이 ‘정제 아보카도오일 100%’인 스페인산 제품이고 산도는 0.1로 표기됩니다. 쿠팡 로켓배송 17,220원(100ml당 1,722원)이 배송비 포함 최저가이고 옥션·G마켓 17,490원 무료배송, 11번가 20,300원, 롯데ON 21,410원입니다. 에누리 리뷰에 병이 어두운 색 유리라 빛을 막아 준다고 적혀 있습니다.",
    tags: ["pure", "darkglass"],
    buyUrl: "https://prod.danawa.com/info/?pcode=123846593",
    imageUrl: "https://img.danuri.io/catalog-image/593/846/123/530404e43bfe41d09e9ced94c5489e6f.webp",
    imageAlt: "사보르델수르 아보카도오일 1L",
    imageCredit: "제조사 제공 · 다나와",
    avocado: {
      type: "pure",
      typeLabel: "정제 아보카도오일(퓨어)",
      typeTier: 2,
      processing: "정제 아보카도오일 100% · 산도 0.1",
      processingTier: 2,
      fullAvocado: true,
      variety: null,
      origin: "스페인",
      originTier: 1.5,
      container: "dark-glass",
      containerLabel: "차광 유리병(어두운 색)",
      containerTier: 2,
      certification: null,
      certTier: 0,
      summary: "정제 아보카도오일 100% · 스페인 · 산도 0.1 · 차광 유리병",
      source: "다나와 123846593·에누리 148209068 상품 정보(정제 아보카도오일 100%, 스페인산) · 병 어두운 색 유리(에누리 리뷰) · 2026-12-29 17,220원 로켓배송",
    },
    rating: { shop: "에누리 상품평", score: 4.7, reviews: 627, source: "에누리 상품리뷰", checkedOn: "2026-12-29" },
  },
  {
    id: "baekseol-european-500",
    category: "avocado-oil",
    name: "백설 유러피안 아보카도유 500ml",
    maker: "CJ제일제당",
    claims: ["스페인산 아보카도 100%", "정제(향·색 제어)", "산도 0.1 이하", "투명 유리병"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 다나와 106775207 — 쿠팡 11,450원 로켓배송(100ml당 2,290원), 2개 22,900원 · 에누리 142950962 최저 15,460원 무료배송 · CJ더마켓 1개 12,595원 · 스페인산 아보카도 100% 착유 · 산도 0.1 이하 · 올레인산 70% 이상 · 향취·짙은 녹색 제어(정제) · 투명 유리병(다나와 상품 사진 확인)",
    },
    offers: [{ label: "500ml · 무료배송(쿠팡 로켓배송)", price: 11450, size: 500, primary: true }],
    note:
      "스페인산 아보카도 100%를 착유한 뒤 향취와 짙은 녹색을 제어한 정제형 제품입니다. 산도 0.1 이하, 올레인산 70% 이상이고 발연점이 높아 튀김에 쓸 수 있다고 안내합니다. 쿠팡 로켓배송 11,450원(100ml당 2,290원)이 배송비 포함 최저가이고 2개 구성은 22,900원입니다. 병이 투명 유리라 차광 점수는 낮게 봤습니다.",
    tags: ["pure"],
    buyUrl: "https://prod.danawa.com/info/?pcode=106775207",
    imageUrl: "https://img.danuri.io/catalog-image/207/775/106/257a95d423554662b9d000eac48f26e6.jpg",
    imageAlt: "백설 유러피안 아보카도유 500ml",
    imageCredit: "제조사 제공 · 다나와",
    avocado: {
      type: "pure",
      typeLabel: "정제(향·색 제어)",
      typeTier: 2,
      processing: "아보카도 100% 착유 · 정제(산도 0.1 이하)",
      processingTier: 2,
      fullAvocado: true,
      variety: null,
      origin: "스페인",
      originTier: 1.5,
      container: "glass",
      containerLabel: "투명 유리병",
      containerTier: 1.5,
      certification: null,
      certTier: 0,
      summary: "정제 · 스페인 · 산도 0.1 이하 · 투명 유리병",
      source: "다나와 106775207·에누리 142950962 상품 정보(스페인산, 산도 0.1 이하, 향취·녹색 제어) · 투명 유리병(다나와 상품 사진 확인) · 2026-12-29 11,450원 로켓배송",
    },
    rating: { shop: "다나와 종합평점", score: 5.0, reviews: 410, source: "다나와 상품평", checkedOn: "2026-12-29" },
  },
  {
    id: "nobrand-pure-1l",
    category: "avocado-oil",
    name: "노브랜드 퓨어 아보카도오일 1L",
    maker: "이마트(노브랜드)",
    claims: ["멕시코산", "퓨어(정제)", "짙은 갈색 유리병", "원재료명 미표기"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 다나와 90579959 — 옥션 18,980원 + 배송비 3,000원 = 21,980원(100ml당 2,198원), G마켓 18,990원 + 3,000원, 11번가 19,590원 + 3,000원, SSG·이마트몰 19,980원 + 3,000원, 쿠팡 25,240원 무료배송 · 원산지: 멕시코산 · 퓨어(정제) · 원재료명 표기 없음 · 짙은 갈색 유리병(다나와 상품 사진 확인)",
    },
    offers: [{ label: "1L · 옥션 18,980원 + 배송비 3,000원", price: 21980, size: 1000, primary: true }],
    note:
      "이마트 노브랜드의 퓨어(정제) 아보카도오일로 멕시코산입니다. 옥션 18,980원 + 배송비 3,000원 = 21,980원(100ml당 2,198원)이 배송비 포함 최저가이고, 쿠팡 25,240원 무료배송, SSG·이마트몰 19,980원 + 3,000원입니다. 공개된 상품 정보에 원재료명 표기가 없어 ‘아보카도 100%’ 문구는 확인하지 못했습니다. 리뷰에 퓨어 등급은 엑스트라버진보다 맑지 않고 결정체(찌꺼기)가 보인다는 언급이 있습니다.",
    tags: ["pure", "darkglass"],
    buyUrl: "https://prod.danawa.com/info/?pcode=90579959",
    imageUrl: "https://img.danuri.io/catalog-image/959/579/090/33b2c15c24664149bb716ae00fe69ee9.jpeg",
    imageAlt: "노브랜드 퓨어 아보카도오일 1L",
    imageCredit: "제조사 제공 · 다나와",
    avocado: {
      type: "pure",
      typeLabel: "퓨어(정제)",
      typeTier: 2,
      processing: "퓨어(정제) · 원재료명 표기 없음",
      processingTier: 1.5,
      fullAvocado: false,
      variety: null,
      origin: "멕시코",
      originTier: 1.5,
      container: "dark-glass",
      containerLabel: "차광 유리병(짙은 갈색)",
      containerTier: 2,
      certification: null,
      certTier: 0,
      summary: "퓨어(정제) · 멕시코 · 원재료명 표기 없음 · 차광 유리병",
      source: "다나와 90579959·에누리 134783779 상품 정보(멕시코산, 유리, 퓨어) · 원재료명 미표기 · 짙은 갈색 유리병(다나와 상품 사진 확인) · 2026-12-29 21,980원(배송비 포함)",
    },
    rating: { shop: "다나와 종합평점", score: 4.9, reviews: 3909, source: "다나와 상품평", checkedOn: "2026-12-29" },
  },
  {
    id: "grove-ev-500",
    category: "avocado-oil",
    name: "그로브 엑스트라버진 아보카도오일 500ml",
    maker: "그로브(Grove)·동남상사",
    claims: ["뉴질랜드산", "100% 비정제", "냉압착", "어두운 유리병"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 다나와 12889835 — 쿠팡 27,050원 무료배송(100ml당 5,410원), 2개 35,900원(100ml당 3,590원), 250ml 14,520원 · 원재료: 압착아보카도유 100%(뉴질랜드) · 공식 수입사 동남상사: 100% 비정제, 냉압착, 어두운 유리병, 발연점 270℃ 이상",
    },
    offers: [{ label: "500ml · 무료배송(쿠팡)", price: 27050, size: 500, primary: true }],
    note:
      "공식 수입사(동남상사)가 ‘100% 비정제, 열·화학 공정 없는 냉압착, 어두운 유리병(직사광선 차단), 발연점 270℃ 이상, 뉴질랜드’로 안내합니다. 다나와 기준 쿠팡 27,050원 무료배송(100ml당 5,410원)이지만 2개 구성 35,900원(100ml당 3,590원)이 100ml당 더 싸고, 250ml는 14,520원(100ml당 5,808원)입니다.",
    tags: ["evoo", "cold", "darkglass"],
    buyUrl: "https://prod.danawa.com/info/?pcode=12889835",
    imageUrl: "https://img.danuri.io/catalog-image/835/889/012/03e320941d80455c9b0ba696d08fc973.jpg",
    imageAlt: "그로브 엑스트라버진 아보카도오일 500ml",
    imageCredit: "제조사 제공 · 다나와",
    avocado: {
      type: "extra-virgin",
      typeLabel: "엑스트라버진(비정제·냉압착)",
      typeTier: 3,
      processing: "압착아보카도유 100% · 냉압착·비정제",
      processingTier: 2,
      fullAvocado: true,
      variety: null,
      origin: "뉴질랜드",
      originTier: 1.5,
      container: "dark-glass",
      containerLabel: "차광 유리병(어두운 색)",
      containerTier: 2,
      certification: null,
      certTier: 0,
      summary: "엑스트라버진 · 뉴질랜드 · 냉압착·비정제 · 차광 유리병",
      source: "다나와 12889835 상품 정보(압착아보카도유 100%, 뉴질랜드) · 동남상사 공식 설명(비정제·냉압착·어두운 유리병) · 2026-12-29 27,050원 무료배송",
    },
    rating: { shop: "다나와 종합평점", score: 4.8, reviews: 279, source: "다나와 상품평", checkedOn: "2026-12-29" },
  },
  {
    id: "kirkland-avopacific-ev-1l",
    category: "avocado-oil",
    name: "커클랜드 아보퍼시픽 엑스트라버진 아보카도 오일 1L",
    maker: "아보퍼시픽(AVOPACIFIC)·코스트코",
    claims: ["페루산", "압착아보카도유 100%", "엑스트라버진·냉압착", "짙은 녹색 유리병"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 에누리 103398773 — 잡화T마켓 25,490원 + 배송비 3,000원 = 28,490원(100ml당 2,849원) · 다나와 32721959 — 쿠팡 24,080원 + 배송비 5,000원 = 29,080원, 11번가 31,450원 무료배송 · 원재료: 압착아보카도유 100%(페루) · 짙은 녹색 유리병(다나와 상품 사진 확인) · 코스트코 정상가 29,990원",
    },
    offers: [{ label: "1L · 잡화T마켓 25,490원 + 배송비 3,000원", price: 28490, size: 1000, primary: true }],
    note:
      "페루산 압착아보카도유 100% 엑스트라버진입니다. 2026-12-29 기준 에누리 최저가는 잡화T마켓 25,490원 + 배송비 3,000원 = 28,490원(100ml당 2,849원)이고, 다나와에서는 쿠팡 24,080원 + 배송비 5,000원 = 29,080원, 11번가 31,450원 무료배송입니다. 코스트코 정상가는 29,990원이며 12월 15일~27일 할인가 22,990원은 종료됐습니다.",
    tags: ["evoo", "cold", "darkglass"],
    buyUrl: "https://price.enuri.com/catalog/103398773",
    imageUrl: "https://img.danuri.io/catalog-image/465/492/120/ff6ea35481c645d185b3b85d78082bcb.jpg",
    imageAlt: "커클랜드 아보퍼시픽 엑스트라버진 아보카도 오일 1L",
    imageCredit: "제조사 제공 · 에누리 가격비교",
    imageScale: 1.16,
    avocado: {
      type: "extra-virgin",
      typeLabel: "엑스트라버진(냉압착)",
      typeTier: 3,
      processing: "압착아보카도유 100% · 냉압착",
      processingTier: 2,
      fullAvocado: true,
      variety: null,
      origin: "페루",
      originTier: 1.5,
      container: "dark-glass",
      containerLabel: "차광 유리병(짙은 녹색)",
      containerTier: 2,
      certification: null,
      certTier: 0,
      summary: "엑스트라버진 · 페루 · 냉압착 · 차광 유리병",
      source: "다나와 32721959·에누리 103398773 상품 정보(압착아보카도유 100%, 페루, 냉압착) · 짙은 녹색 유리병(다나와 상품 사진 확인) · 2026-12-29 28,490원(배송비 포함)",
    },
    rating: { shop: "다나와 종합평점", score: 4.2, reviews: 23, source: "다나와 상품평", checkedOn: "2026-12-29" },
  },
  {
    id: "boto-ahuacatl-ev-250",
    category: "avocado-oil",
    name: "보뚜슈퍼푸드 아후카틀 엑스트라버진 아보카도 오일 250ml",
    maker: "보뚜",
    claims: ["멕시코산", "HASS 품종", "저온압착·비정제", "아보카도유 100%", "차광 유리병"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 다나와 4703931 — 쿠팡 12,220원 무료배송(100ml당 4,888원), G마켓 12,740원, 3개 25,810원, 6개 47,260원(100ml당 3,151원) · 원재료: 압착 아보카도유 100%(멕시코산) · 제조원 NB FOODS(멕시코)·소분원 내츄럴푸드(김포) · 오아시스 상품 정보: 저온압축·원심분리, HASS, 발연점 270℃ · 짙은 녹색 유리병(다나와 상품 사진 확인)",
    },
    offers: [{ label: "250ml · 무료배송(쿠팡)", price: 12220, size: 250, primary: true }],
    note:
      "오아시스 상품 정보에 원재료 압착 아보카도유 100%, 저온압축·원심분리 물리적 추출, HASS 품종, 발연점 270℃, 1병에 아보카도 약 20개로 안내됩니다. 제조원은 멕시코 NB FOODS, 소분원은 내츄럴푸드(김포)로 표시됩니다. 쿠팡 12,220원 무료배송(100ml당 4,888원)이 최저가이고 6개 구성은 47,260원(100ml당 3,151원)입니다.",
    tags: ["evoo", "cold", "darkglass"],
    buyUrl: "https://prod.danawa.com/info/?pcode=4703931",
    imageUrl: "https://img.danuri.io/catalog-image/931/703/004/8aa97b7a5028450a9c9364a9951ca95a.jpg",
    imageAlt: "보뚜슈퍼푸드 아후카틀 엑스트라버진 아보카도 오일 250ml",
    imageCredit: "제조사 제공 · 다나와",
    avocado: {
      type: "extra-virgin",
      typeLabel: "엑스트라버진(비정제·냉압착)",
      typeTier: 3,
      processing: "압착 아보카도유 100% · 저온압착·비정제",
      processingTier: 2,
      fullAvocado: true,
      variety: "HASS",
      origin: "멕시코",
      originTier: 2,
      container: "dark-glass",
      containerLabel: "차광 유리병(짙은 녹색)",
      containerTier: 2,
      certification: null,
      certTier: 0,
      summary: "엑스트라버진 · HASS 멕시코 · 저온압착·비정제 · 차광 유리병",
      source: "다나와 4703931·오아시스마켓 상품 정보(압착 아보카도유 100%, 멕시코, HASS, 저온압축·원심분리) · 짙은 녹색 유리병(다나와 상품 사진 확인) · 2026-12-29 12,220원 무료배송",
    },
    rating: { shop: "다나와 종합평점", score: 4.7, reviewsText: "999+", source: "다나와 상품평", checkedOn: "2026-12-29" },
  },
  {
    id: "gnm-ev-250",
    category: "avocado-oil",
    name: "GNM자연의품격 아보카도오일 엑스트라버진 250ml",
    maker: "GNM자연의품격",
    claims: ["멕시코산", "엑스트라버진", "저온압착", "아보카도유 100%", "차광 유리병"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 다나와 6213698 — 옥션 11,610원 무료배송(100ml당 4,644원), 현대Hmall 11,770원 무료, 3개 24,870원, 10개 75,840원(100ml당 3,034원) · 원재료: 압착 아보카도유 100%(멕시코산) · 판매명 ‘저온압착 아보카도 오일 엑스트라 버진’ · 짙은 갈색·녹색 유리병(다나와 상품 사진 확인)",
    },
    offers: [{ label: "250ml · 무료배송(옥션)", price: 11610, size: 250, primary: true }],
    note:
      "판매명이 ‘저온압착 아보카도 오일 엑스트라 버진’이고 원재료는 압착 아보카도유 100%(멕시코산)입니다. 옥션 11,610원 무료배송(100ml당 4,644원)이 최저가이고 현대Hmall 11,770원, 3개 24,870원, 10개 75,840원(100ml당 3,034원)입니다. 품종 표기는 확인되지 않아 단일 원산지로만 점수를 줬습니다.",
    tags: ["evoo", "cold", "darkglass"],
    buyUrl: "https://prod.danawa.com/info/?pcode=6213698",
    imageUrl: "https://img.danuri.io/catalog-image/698/213/006/f8e2fbd20a4f44abaea123980fefd85e.jpeg",
    imageAlt: "GNM자연의품격 아보카도오일 엑스트라버진 250ml",
    imageCredit: "제조사 제공 · 다나와",
    avocado: {
      type: "extra-virgin",
      typeLabel: "엑스트라버진(저온압착)",
      typeTier: 3,
      processing: "압착 아보카도유 100% · 저온압착",
      processingTier: 2,
      fullAvocado: true,
      variety: null,
      origin: "멕시코",
      originTier: 1.5,
      container: "dark-glass",
      containerLabel: "차광 유리병(짙은 갈색·녹색)",
      containerTier: 2,
      certification: null,
      certTier: 0,
      summary: "엑스트라버진 · 멕시코 · 저온압착 · 차광 유리병",
      source: "다나와 6213698 상품 정보(압착 아보카도유 100%, 멕시코산) · 판매명 저온압착·엑스트라버진 · 짙은 갈색·녹색 유리병(다나와 상품 사진 확인) · 2026-12-29 11,610원 무료배송",
    },
    rating: { shop: "다나와 종합평점", score: 4.7, reviewsText: "999+", source: "다나와 상품평", checkedOn: "2026-12-29" },
  },
  {
    id: "rizzleon-deepgreen-ev-250",
    category: "avocado-oil",
    name: "리즐온 엑스트라버진 딥그린 아보카도오일 250ml",
    maker: "리즐온·아보에프엔씨",
    claims: ["멕시코산", "HASS 품종", "냉압착·비정제", "산도 0.8% 이하", "녹색 유리병"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 다나와 105097187 — 1개 9,900원(100ml당 3,960원), 2개 15,730원, 6개 41,960원(100ml당 2,797원) · 원재료: 압착 아보카도유 100%(멕시코산) · 생산자 (주)아보에프엔씨(경기 안성) · 판매명 HASS품종 냉압착&비정제 딥그린·산도 0.8% 이하·발연점 271℃ · 녹색 유리병(다나와 상품 사진 확인)",
    },
    offers: [{ label: "250ml · 1개", price: 9900, size: 250, primary: true }],
    note:
      "판매명에 ‘HASS품종 냉압착&비정제 추출 딥그린’, 산도 0.8% 이하, 발연점 271℃, 정제유·보존료 미혼합으로 적혀 있습니다. 생산자는 (주)아보에프엔씨(경기 안성)로 국내 제조·병입 제품입니다. 1개 9,900원(100ml당 3,960원)이 최저가이고 2개 15,730원, 6개 41,960원(100ml당 2,797원)입니다. 병이 밝은 녹색 유리라 짙은 차광 유리보다 한 단계 낮게 봤습니다.",
    tags: ["evoo", "cold"],
    buyUrl: "https://prod.danawa.com/info/?pcode=105097187",
    imageUrl: "https://img.danuri.io/catalog-image/187/097/105/fde26515cc48437aa787358df686e531.webp",
    imageAlt: "리즐온 엑스트라버진 딥그린 아보카도오일 250ml",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.05,
    avocado: {
      type: "extra-virgin",
      typeLabel: "엑스트라버진(비정제·냉압착)",
      typeTier: 3,
      processing: "압착 아보카도유 100% · 냉압착·비정제(산도 0.8% 이하)",
      processingTier: 2,
      fullAvocado: true,
      variety: "HASS",
      origin: "멕시코",
      originTier: 2,
      container: "glass",
      containerLabel: "녹색 유리병",
      containerTier: 1.5,
      certification: null,
      certTier: 0,
      summary: "엑스트라버진 · HASS 멕시코 · 냉압착·비정제 · 녹색 유리병",
      source: "다나와 105097187 상품 정보(압착 아보카도유 100%, 멕시코산) · 판매명 HASS·냉압착&비정제·산도 0.8% 이하 · 녹색 유리병(다나와 상품 사진 확인) · 2026-12-29 9,900원",
    },
    rating: { shop: "다나와 종합평점", score: 4.9, reviewsText: "999+", source: "다나와 상품평", checkedOn: "2026-12-29" },
  },
  {
    id: "ckd-earth-us-ev-250",
    category: "avocado-oil",
    name: "종근당건강 어스투어스 100% 엑스트라버진 아보카도 오일 250ml",
    maker: "종근당건강",
    claims: ["멕시코산", "HASS 품종", "냉압착", "압착 아보카도유 100%", "차광 유리병"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 다나와 112730153 — G마켓 9,590원 + 배송비 3,000원 = 12,590원(100ml당 5,036원), 쿠팡 12,400원 + 3,300원 = 15,700원, 9개 77,630원 무료(100ml당 3,450원) · 원재료: 압착 아보카도유 100%(멕시코산) · 판매 페이지 FAQ: 원과 1회 압착 엑스트라버진·냉/저온·HASS·발연점 271℃ · 제조원 NB FOODS(멕시코)·소분원 내츄럴푸드(김포) · 짙은 녹색 유리병(다나와 상품 사진 확인)",
    },
    offers: [{ label: "250ml · G마켓 9,590원 + 배송비 3,000원", price: 12590, size: 250, primary: true }],
    note:
      "판매 페이지 FAQ에 원과를 한 번만 압착한 엑스트라버진, 냉·저온 방식, 멕시코 HASS 품종, 발연점 271℃로 안내됩니다. 제조원은 멕시코 NB FOODS, 소분원은 내츄럴푸드(김포)입니다. G마켓 9,590원 + 배송비 3,000원 = 12,590원(100ml당 5,036원)이 배송비 포함 최저가이고, 쿠팡 12,400원 + 3,300원 = 15,700원, 9개 77,630원 무료(100ml당 3,450원)입니다.",
    tags: ["evoo", "cold", "darkglass"],
    buyUrl: "https://prod.danawa.com/info/?pcode=112730153",
    imageUrl: "https://img.danuri.io/catalog-image/153/730/112/351ea57ddbd14eff8fd3539b8f24ffde.jpeg",
    imageAlt: "종근당건강 어스투어스 100% 엑스트라버진 아보카도 오일 250ml",
    imageCredit: "제조사 제공 · 다나와",
    avocado: {
      type: "extra-virgin",
      typeLabel: "엑스트라버진(냉압착)",
      typeTier: 3,
      processing: "압착 아보카도유 100% · 냉압착(원과 1회 압착)",
      processingTier: 2,
      fullAvocado: true,
      variety: "HASS",
      origin: "멕시코",
      originTier: 2,
      container: "dark-glass",
      containerLabel: "차광 유리병(짙은 녹색)",
      containerTier: 2,
      certification: null,
      certTier: 0,
      summary: "엑스트라버진 · HASS 멕시코 · 냉압착 · 차광 유리병",
      source: "다나와 112730153 상품 정보(압착 아보카도유 100%, 멕시코산) · 판매 FAQ(HASS, 냉·저온, 발연점 271℃) · 짙은 녹색 유리병(다나와 상품 사진 확인) · 2026-12-29 12,590원(배송비 포함)",
    },
    rating: { shop: "다나와 종합평점", score: 4.8, reviews: 980, source: "다나와 상품평", checkedOn: "2026-12-29" },
  },
  {
    id: "chosen-foods-pure-500-herb",
    category: "avocado-oil",
    name: "초슨푸드 100% 퓨어 아보카도 오일 500ml",
    maker: "초슨푸드(Chosen Foods)",
    claims: ["아보카도유 100%", "정제(Naturally Refined)", "발연점 500°F", "유색 유리병", "Non-GMO·Kosher"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 아이허브 110116 — 22,432원 + 배송비 6,000원 = 28,432원(100ml당 5,686원) · 800ml 40,171원 무료배송(100ml당 5,021원) · Naturally Refined, 500°F smoke point, Non-GMO Project Verified, Glyphosate Residue Free, Kosher · 원산지 페이지 미표기 · 유색 유리병(iHerb Q&A)",
    },
    offers: [{ label: "500ml · 아이허브 22,432원 + 배송비 6,000원", price: 28432, size: 500, primary: true }],
    shops: [
      {
        shop: "아이허브",
        price: 28432,
        shipping: "4만원 미만 배송비 6,000원 포함",
        note: "22,432원 + 배송비 6,000원 · 800ml는 40,171원 무료배송(100ml당 5,021원)",
        url: linkprice("iherb", "https://kr.iherb.com/pr/chosen-foods-100-pure-avocado-oil-16-9-fl-oz-500-ml/110116"),
      },
    ],
    note:
      "아이허브 판매 페이지에 ‘Naturally Refined’, ‘500°F smoke point’, ‘Non-GMO Project Verified’, ‘Glyphosate Residue Free’, ‘Kosher’로 적혀 있는 정제 아보카도유입니다. 22,432원에 배송비 6,000원(4만원 미만)을 더한 28,432원이 100ml당 5,686원으로, 같은 브랜드 1L를 국내 코스트코에서 23,990원(100ml당 2,399원)에 사는 것보다 비쌉니다. 원산지는 페이지에 표기되어 있지 않습니다.",
    tags: ["pure"],
    buyUrl: linkprice("iherb", "https://kr.iherb.com/pr/chosen-foods-100-pure-avocado-oil-16-9-fl-oz-500-ml/110116"),
    imageUrl: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/csf/csf70108/l/28.jpg",
    imageAlt: "초슨푸드 100% 퓨어 아보카도 오일 500ml",
    imageCredit: "제조사 제공 · iHerb",
    avocado: {
      type: "pure",
      typeLabel: "퓨어(정제·Naturally Refined)",
      typeTier: 2,
      processing: "아보카도유 100% · 정제(Naturally Refined)",
      processingTier: 2,
      fullAvocado: true,
      variety: null,
      origin: "미표기",
      originTier: 1,
      container: "glass",
      containerLabel: "유색 유리병",
      containerTier: 1.5,
      certification: "Non-GMO Project·Kosher",
      certTier: 1,
      summary: "퓨어(정제) · 원산지 미표기 · Naturally Refined · 유색 유리병 · Non-GMO·Kosher",
      source: "아이허브 110116 상품 페이지(Naturally Refined, 500°F, Non-GMO Project, Kosher) · 유색 유리병(iHerb Q&A) · 2026-12-29 28,432원(배송비 포함)",
    },
    rating: { shop: "아이허브", score: 4.8, reviews: 2645, source: "아이허브 상품평", checkedOn: "2026-12-29" },
  },
  {
    id: "abocare-blend-1l",
    category: "avocado-oil",
    name: "아보케어 블렌드 프리미엄 아보카도 오일 1L",
    maker: "아보케어(GRUPO OLEO-LAB)",
    claims: ["혼합식용유", "아보카도오일 51%", "올리브유 25%", "고올레산 해바라기유 24%", "멕시코산"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-29 확인 · 오아시스마켓 34484 — 1L 16,800원 + 배송비 3,000원(30,000원 이상 무료) = 19,800원(100ml당 1,980원) · 식품 유형: 혼합식용유 · 원재료: 아보카도오일 51%, 올리브유 25%, 고올레산 해바라기유 24% · 제조사 GRUPO OLEO-LAB SA DE CV(멕시코) · G마켓 2L 29,900원 무료배송(100ml당 1,495원)",
    },
    offers: [{ label: "1L · 오아시스 16,800원 + 배송비 3,000원", price: 19800, size: 1000, primary: true }],
    note:
      "제품 이름은 ‘아보케어 블렌드 프리미엄 아보카도 오일’이지만 식품 유형이 혼합식용유이고, 원재료는 아보카도오일 51% + 올리브유 25% + 고올레산 해바라기유 24%입니다. 오아시스 1L 16,800원 + 배송비 3,000원 = 19,800원(100ml당 1,980원), G마켓 2L 29,900원 무료배송(100ml당 1,495원)입니다. 아보카도 순도가 100%가 아니어서 아보카도유 순위에서 빼고 참고로만 두었습니다.",
    tags: ["blend"],
    tone: "caution",
    buyUrl: "https://www.oasis.co.kr/product/detail/34484",
    imageUrl: "https://oasisprodproduct.edge.naverncp.com/34484/thumb/300",
    imageAlt: "아보케어 블렌드 프리미엄 아보카도 오일 1L",
    imageCredit: "제조사 제공 · 오아시스",
    avocado: {
      type: "blend",
      typeLabel: "혼합식용유(아보카도 51%)",
      typeTier: 0,
      processing: "아보카도오일 51% + 올리브유 25% + 고올레산 해바라기유 24%",
      processingTier: 0,
      fullAvocado: false,
      variety: null,
      origin: "멕시코",
      originTier: 1,
      container: "unknown",
      containerLabel: "용기 미확인",
      containerTier: 0,
      certification: null,
      certTier: 0,
      summary: "혼합식용유 · 아보카도 51%·올리브 25%·해바라기 24% · 멕시코",
      source: "오아시스마켓 34484 상품 고시(혼합식용유, 아보카도오일 51%·올리브유 25%·고올레산 해바라기유 24%, GRUPO OLEO-LAB 멕시코) · 2026-12-29 1L 16,800원 + 배송비 3,000원",
    },
    rating: { shop: "오아시스 상품평", score: 4.6, reviews: 22, source: "오아시스마켓 상품평", checkedOn: "2026-12-29" },
  },
  /* ── 25번 품목 가습기 — 2026-12-30 다나와·에누리 실측(배송비 포함 실결제액) ── */
  {
    id: "buon-neo2m-sk001",
    category: "humidifier",
    name: "바이온 NEO2M 대용량 초음파 가습기 4.5L (BUYON-SK001)",
    maker: "바이온",
    claims: ["초음파식", "UV살균", "4.5L", "350cc/h", "30W 저전력", "분리형 물통"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 12917297 — 초음파식·UV살균·분리형물통·상부급수·타이머·무드등·아로마·자동전원차단, 4.5L, 최대분무량 350cc, 소비전력 30W, 연속사용·최저소음 표기 없음, KC R-R-DKr-BUYON-SK001 · 안전확인 HU071747-20009A · 쿠팡 15,000원 무료배송(오늘의집 16,500원)",
    },
    offers: [{ label: "4.5L · 쿠팡 15,000원 무료배송", price: 15000, size: 4.5, primary: true }],
    shops: [
      { shop: "쿠팡", price: 15000, shipping: "무료배송", note: "최저가", url: danawaShop("12917297", "TP40F", "I29236759873") },
      { shop: "오늘의집", price: 16500, shipping: "무료배송", url: danawaShop("12917297", "TU710C", "1165869-9927651") },
      { shop: "11번가", price: 33960, shipping: "30,960원 + 배송비 3,000원", url: danawaShop("12917297", "TH201", "9819364718") },
      { shop: "G마켓", price: 36920, shipping: "33,920원 + 배송비 3,000원", url: danawaShop("12917297", "EE128", "4570269742") },
      { shop: "롯데ON", price: 37620, shipping: "무료배송", url: danawaShop("12917297", "EE309", "LO2790916654") },
    ],
    note:
      "쿠팡 15,000원 단품(SK001)이 다른 판매처(33,000~38,000원)보다 크게 싸 재고 정리·단품 구성일 수 있습니다. 결제 전 옵션·구성과 판매자 상태를 확인하세요. 초음파식이라 수돗물 미네랄 백분·세균 분사는 UV살균과 매일 물 갈이·통세척으로 관리해야 합니다. 연속 사용시간·최저소음은 스펙에 표기되어 있지 않습니다.",
    tags: ["ultrasonic", "uv"],
    buyUrl: "https://prod.danawa.com/info/?pcode=12917297",
    imageUrl: "https://img.danuri.io/catalog-image/297/917/012/344c1c2d10ac44a8becf269ab0fd157b.jpeg",
    imageAlt: "바이온 NEO2M 초음파 가습기",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.03,
    humidifier: {
      method: "ultrasonic",
      methodLabel: "초음파식(UV살균)",
      methodTier: 2,
      tankL: 4.5,
      continuousHours: null,
      maxMistMl: 350,
      steelLabel: "수조 재질 미표기(분리형 물통)",
      steelTier: 0.5,
      cleanLabel: "세척 표기 없음(분리형 물통)",
      cleanTier: 0.5,
      sterilizeLabel: "UV살균",
      filterLabel: "필터 없음(교체비 0원)",
      filterTier: 1,
      powerW: 30,
      noiseDb: null,
      safety: ["자동전원차단"],
      safetyTier: 0.25,
      certLabel: "KC R-R-DKr-BUYON-SK001 · 안전확인 HU071747-20009A",
      summary: "초음파식(UV살균) · 4.5L · 350cc · 분리형 물통 · 30W",
      source: "다나와 12917297 스펙(2026-12-30)",
    },
  },
  {
    id: "duplex-dp-g50uh",
    category: "humidifier",
    name: "듀플렉스 무드등 초음파 가습기 3.5L (DP-G50UH)",
    maker: "듀플렉스",
    claims: ["초음파식", "3.5L", "13시간", "300cc/h", "25W 저전력", "무드등"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 15553814 — 초음파식·간편세척·일체형수조·상부급수·수위표시·무드등, 3.5L, 연속사용 13시간, 최대분무량 300cc, 소비전력 25W, KC R-R-YII-GOAL-2021 · 안전확인 HU071757-21007 · 쿠팡 23,800원 무료배송",
    },
    offers: [{ label: "3.5L · 쿠팡 23,800원 무료배송", price: 23800, size: 3.5, primary: true }],
    shops: [
      { shop: "쿠팡", price: 23800, shipping: "무료배송", note: "최저가", url: danawaShop("15553814", "TP40F", "I11647078999") },
      { shop: "롯데ON", price: 28660, shipping: "무료배송", url: danawaShop("15553814", "EE309", "LO2808743627") },
      { shop: "G마켓", price: 28670, shipping: "무료배송", url: danawaShop("15553814", "EE128", "4896779158") },
      { shop: "옥션", price: 28860, shipping: "무료배송", url: danawaShop("15553814", "EE715", "F749282457") },
      { shop: "하이마트", price: 28900, shipping: "무료배송", url: danawaShop("15553814", "TJ418", "0074898739") },
    ],
    note:
      "수조 일체형·간편세척 초음파식이라 분리 통세척·자동전원차단 표기는 없습니다. 3.5L에 300cc/h로 연속 13시간이고, 최대분무량·전력(25W)이 작아 작은 방·침실용입니다. 11번가는 28,650원+배송비 3,000원입니다.",
    tags: ["ultrasonic"],
    buyUrl: "https://prod.danawa.com/info/?pcode=15553814",
    imageUrl: "https://img.danuri.io/catalog-image/814/553/015/255167d6bf1440ceae9892f1e26ffdc9.jpg",
    imageAlt: "듀플렉스 DP-G50UH 무드등 초음파 가습기",
    imageCredit: "제조사 제공 · 다나와",
    humidifier: {
      method: "ultrasonic",
      methodLabel: "초음파식",
      methodTier: 1.5,
      tankL: 3.5,
      continuousHours: 13,
      maxMistMl: 300,
      steelLabel: "수조 재질 미표기(일체형 플라스틱)",
      steelTier: 0.5,
      cleanLabel: "간편세척(일체형 수조)",
      cleanTier: 1,
      sterilizeLabel: "표기 없음",
      filterLabel: "필터 없음(교체비 0원)",
      filterTier: 1,
      powerW: 25,
      noiseDb: null,
      safety: [],
      safetyTier: 0,
      certLabel: "KC R-R-YII-GOAL-2021 · 안전확인 HU071757-21007",
      summary: "초음파식 · 3.5L · 13시간 · 300cc · 25W · 무드등",
      source: "다나와 15553814 스펙(2026-12-30)",
    },
    rating: { shop: "다나와 상품평", score: 5.0, reviews: 3, source: "다나와 상품평", checkedOn: "2026-12-30" },
  },
  {
    id: "duplex-dp-9090uh",
    category: "humidifier",
    name: "듀플렉스 스테인리스 진동자 초음파 가습기 4.0L (DP-9090UH)",
    maker: "듀플렉스",
    claims: ["초음파식", "4.0L", "24시간", "400cc/h", "완벽세척", "스테인리스 진동자"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 4520970 — 초음파식·완벽세척·분리형수조·상부급수·수위표시·물부족알림·스테인리스 진동자·분무구회전, 4.0L, 연속사용 24시간, 최대분무량 400cc, 소비전력 35W, 고시 출시 2016년 10월·등록 2026.10, KC R-R-YII-DP-9500UH · 안전확인 HU071784-16003B · 쿠팡 35,800원 무료배송",
    },
    offers: [{ label: "4.0L · 쿠팡 35,800원 무료배송", price: 35800, size: 4, primary: true }],
    shops: [
      { shop: "쿠팡", price: 35800, shipping: "무료배송", note: "최저가", url: danawaShop("4520970", "TP40F", "I417276028") },
      { shop: "11번가", price: 41090, shipping: "무료배송", url: danawaShop("4520970", "TH201", "9761543820") },
      { shop: "롯데ON", price: 41100, shipping: "무료배송", url: danawaShop("4520970", "EE309", "LO2817872399") },
      { shop: "옥션", price: 42490, shipping: "무료배송", url: danawaShop("4520970", "EE715", "F715604615") },
      { shop: "G마켓", price: 42490, shipping: "무료배송", url: danawaShop("4520970", "EE128", "4907484584") },
    ],
    note:
      "2016년 출시 모델로 다나와에 2026년 10월 재등록된 장수 초음파식입니다. 진동자만 스테인리스이고 수조 본체는 플라스틱이며, 완벽세척·분리형 수조·물부족알림은 있지만 UV살균·자동전원차단 표기는 없습니다. 1년 무상 A/S(듀플렉스 031-487-5595), 제조국 중국.",
    tags: ["ultrasonic"],
    buyUrl: "https://prod.danawa.com/info/?pcode=4520970",
    imageUrl: "https://img.danuri.io/catalog-image/970/520/004/43bd010e7c18450b89f591f62b9f141d.jpeg",
    imageAlt: "듀플렉스 DP-9090UH 스테인리스 초음파 가습기",
    imageCredit: "제조사 제공 · 다나와",
    humidifier: {
      method: "ultrasonic",
      methodLabel: "초음파식",
      methodTier: 1.5,
      tankL: 4,
      continuousHours: 24,
      maxMistMl: 400,
      steelLabel: "스테인리스 진동자(수조 본체는 플라스틱)",
      steelTier: 1,
      cleanLabel: "완벽세척 · 분리형 수조",
      cleanTier: 1.5,
      sterilizeLabel: "표기 없음",
      filterLabel: "필터 없음(교체비 0원)",
      filterTier: 1,
      powerW: 35,
      noiseDb: null,
      safety: ["물부족알림"],
      safetyTier: 0.25,
      certLabel: "KC R-R-YII-DP-9500UH · 안전확인 HU071784-16003B",
      summary: "초음파식 · 4.0L · 24시간 · 400cc · 완벽세척 · 스테인리스 진동자",
      source: "다나와 4520970 스펙(2026-12-30)",
    },
    rating: { shop: "다나와 상품평", score: 4.4, reviews: 5, source: "다나와 상품평", checkedOn: "2026-12-30" },
  },
  {
    id: "muas-msh-l1",
    category: "humidifier",
    name: "무아스 퓨어 스팀 에어 가열식 가습기 4.0L (MSH-L1)",
    maker: "무아스",
    claims: ["가열식", "4.0L", "16시간", "450cc/h", "스테인리스 수조", "간편·자동세척"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 71499950 — 가열식·간편세척·자동세척·분리형수조·스테인리스 수조·상부급수·타이머·버튼잠금·안심스팀, 4.0L, 16시간, 450cc, 600W, 최저소음 30dB, KC R-R-M09-MSH-L1 · 안전확인 HU072739-24012 · G마켓·옥션 89,770원 무료배송",
    },
    offers: [{ label: "4.0L · G마켓·옥션 89,770원 무료배송", price: 89770, size: 4, primary: true }],
    shops: [
      { shop: "G마켓", price: 89770, shipping: "무료배송", note: "최저가", url: danawaShop("71499950", "EE128", "4867224473") },
      { shop: "옥션", price: 89770, shipping: "무료배송", note: "최저가", url: danawaShop("71499950", "EE715", "F674879219") },
      { shop: "11번가", price: 89970, shipping: "무료배송", url: danawaShop("71499950", "TH201", "9650094398") },
      { shop: "쿠팡", price: 93000, shipping: "무료배송", url: danawaShop("71499950", "TP40F", "V96525858998") },
      { shop: "롯데ON", price: 93940, shipping: "무료배송", url: danawaShop("71499950", "EE309", "LO2818457920") },
    ],
    note:
      "가열식 가운데 값이 가장 낮은 라인(89,770원)입니다. 스테인리스 수조·자동세척·버튼잠금·안심스팀·최저소음 30dB까지 갖췄지만, 완벽세척(통세척)·자동건조·UV 표기는 없습니다. 코와샵은 89,990원+배송비 5,000원(코스트코)이고, N+멤버십 적립 조건가(85,492원)는 순위·단가에서 제외했습니다.",
    tags: ["heating", "stainless"],
    buyUrl: "https://prod.danawa.com/info/?pcode=71499950",
    imageUrl: "https://img.danuri.io/catalog-image/950/499/071/66bcec50d1794cb7a709dfc8d31c6606.jpg",
    imageAlt: "무아스 MSH-L1 가열식 스팀 가습기",
    imageCredit: "제조사 제공 · 다나와",
    humidifier: {
      method: "heating",
      methodLabel: "가열식(스팀)",
      methodTier: 3,
      tankL: 4,
      continuousHours: 16,
      maxMistMl: 450,
      steelLabel: "스테인리스 수조",
      steelTier: 1.5,
      cleanLabel: "간편세척+자동세척(분리형 수조)",
      cleanTier: 1.5,
      sterilizeLabel: "가열 스팀(안심스팀)",
      filterLabel: "필터 없음(교체비 0원)",
      filterTier: 1,
      powerW: 600,
      noiseDb: 30,
      safety: ["버튼잠금"],
      safetyTier: 0.25,
      certLabel: "KC R-R-M09-MSH-L1 · 안전확인 HU072739-24012",
      summary: "가열식 · 4.0L · 16시간 · 450cc · 스테인리스 수조 · 600W · 30dB",
      source: "다나와 71499950 스펙(2026-12-30)",
    },
  },
  {
    id: "cuchen-csh-ps030e",
    category: "humidifier",
    name: "쿠첸 CSH-PS030E 가열식 스팀 가습기 3.0L",
    maker: "쿠첸",
    claims: ["가열식", "3.0L", "22시간", "560cc/h", "스테인리스 수조", "700W"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 124087350 — 가열식·간편세척·일체형수조·스테인리스 수조·습도조절·표시·분무량조절·타이머·버튼잠금, 3.0L, 22시간, 560cc, 700W, KC R-R-CUC-SR-2B30K · 쿠팡 132,050원 무료배송 · 가격갱신 2026.12.29",
    },
    offers: [{ label: "3.0L · 쿠팡 132,050원 무료배송", price: 132050, size: 3, primary: true }],
    shops: [
      { shop: "쿠팡", price: 132050, shipping: "무료배송", note: "최저가", url: danawaShop("124087350", "TP40F", "I29042028985") },
      { shop: "오늘의집", price: 158910, shipping: "무료배송", url: danawaShop("124087350", "TU710C", "4202935-31582978") },
      { shop: "SSG.COM", price: 159000, shipping: "무료배송", url: danawaShop("124087350", "TN118", "1000874900059") },
      { shop: "G마켓", price: 159000, shipping: "무료배송", url: danawaShop("124087350", "EE128", "4840272905") },
      { shop: "롯데ON", price: 159000, shipping: "무료배송", url: danawaShop("124087350", "EE309", "LO2756970043") },
    ],
    note:
      "쿠팡 132,050원이 다른 판매처(158,910~159,000원)보다 2.7만원 가까이 쌉니다. 물통이 3.0L로 작지만 최대분무량 560cc/h는 이 품목에서 가장 높고, 수조가 일체형(간편세척)이라 통세척·자동세척 표기는 없습니다. 소음 표기도 없습니다.",
    tags: ["heating", "stainless"],
    buyUrl: "https://prod.danawa.com/info/?pcode=124087350",
    imageUrl: "https://img.danuri.io/catalog-image/350/087/124/1b1d7677e08f45e79b4f4334844d970f.jpeg",
    imageAlt: "쿠첸 CSH-PS030E 가열식 스팀 가습기",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.07,
    humidifier: {
      method: "heating",
      methodLabel: "가열식(스팀)",
      methodTier: 3,
      tankL: 3,
      continuousHours: 22,
      maxMistMl: 560,
      steelLabel: "스테인리스 수조",
      steelTier: 1.5,
      cleanLabel: "간편세척(일체형 수조)",
      cleanTier: 1,
      sterilizeLabel: "가열 스팀",
      filterLabel: "필터 없음(교체비 0원)",
      filterTier: 1,
      powerW: 700,
      noiseDb: null,
      safety: ["버튼잠금"],
      safetyTier: 0.25,
      certLabel: "KC R-R-CUC-SR-2B30K",
      summary: "가열식 · 3.0L · 22시간 · 560cc · 스테인리스 수조 · 700W",
      source: "다나와 124087350 스펙(2026-12-30)",
    },
  },
  {
    id: "cuckoo-ch-ms301fw",
    category: "humidifier",
    name: "쿠쿠 스팀 100 초고속 가열식 가습기 3.8L (CH-MS301FW)",
    maker: "쿠쿠전자",
    claims: ["가열식", "3.8L", "25시간", "500cc/h", "스테인리스 304 수조", "완벽세척·자동세척", "18.3dB"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 98919764·에누리 138850432 — 가열식·완벽세척·자동세척·분리형수조·스테인리스 304 수조·자동전원차단·상부급수·타이머·무드등·버튼잠금, 3.8L, 25시간, 500cc, 600W, 최저소음 18.3dB, KC R-R-gMA-CH-FS301W · 안전확인 HU072431-24005 · 쿠팡 180,000원 무료배송(쿠쿠몰 190,000원) · 출시가 279,000원",
    },
    offers: [{ label: "3.8L · 쿠팡 180,000원 무료배송", price: 180000, size: 3.8, primary: true }],
    shops: [
      { shop: "쿠팡", price: 180000, shipping: "무료배송", note: "최저가", url: danawaShop("98919764", "TP40F", "I27540058511") },
      { shop: "쿠쿠몰", price: 190000, shipping: "무료배송", note: "공식몰 · 에누리 최저가", url: danawaShop("98919764", "TU774", "M8830") },
      { shop: "하이마트", price: 199360, shipping: "무료배송", url: danawaShop("98919764", "TJ418", "0056305808") },
      { shop: "현대Hmall", price: 207770, shipping: "무료배송", url: danawaShop("98919764", "ED907", "2242009042") },
      { shop: "GS SHOP", price: 207790, shipping: "무료배송", url: danawaShop("98919764", "ED908", "1096995830") },
    ],
    note:
      "최저소음 18.3dB로 이 품목에서 가장 조용하고, 스테인리스 304 수조·완벽세척·자동세척을 갖췄습니다. 쿠쿠 공식몰은 판매가 190,000원(출시가 279,000원)이고, '특가쿠폰+앱 다운로드 P' 조건가 170,000원은 조건부라 순위·단가에서 제외했습니다.",
    tags: ["heating", "stainless"],
    buyUrl: "https://prod.danawa.com/info/?pcode=98919764",
    imageUrl: "https://img.danuri.io/catalog-image/764/919/098/9d1a87a67f1f4e239a7bba5d672b8f2f.jpg",
    imageAlt: "쿠쿠 CH-MS301FW 스팀 100 가열식 가습기",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.04,
    humidifier: {
      method: "heating",
      methodLabel: "가열식(스팀)",
      methodTier: 3,
      tankL: 3.8,
      continuousHours: 25,
      maxMistMl: 500,
      steelLabel: "스테인리스 304 수조",
      steelTier: 1.5,
      cleanLabel: "완벽세척+자동세척(분리형 수조)",
      cleanTier: 2,
      sterilizeLabel: "가열 스팀",
      filterLabel: "필터 없음(교체비 0원)",
      filterTier: 1,
      powerW: 600,
      noiseDb: 18.3,
      safety: ["자동전원차단", "버튼잠금"],
      safetyTier: 0.4,
      certLabel: "KC R-R-gMA-CH-FS301W · 안전확인 HU072431-24005",
      summary: "가열식 · 3.8L · 25시간 · 500cc · 스테인리스 304 · 완벽세척+자동세척 · 18.3dB",
      source: "다나와 98919764·에누리 138850432 스펙(2026-12-30)",
    },
    rating: { shop: "다나와 상품평", score: 4.2, reviews: 17, source: "다나와 상품평", checkedOn: "2026-12-30" },
  },
  {
    id: "lezen-lzhd-h05",
    category: "humidifier",
    name: "르젠 퓨어미스트 2세대 올스텐 가열식 가습기 4.0L (LZHD-H05)",
    maker: "르젠",
    claims: ["가열식", "316 스테인리스 내솥", "4.0L", "24시간", "510cc/h", "완벽세척·자동세척", "리모컨"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 28579265·에누리 112714292 — 밥통형 가열식·완벽세척·자동세척·분리형수조·316 스테인리스 내솥(연마제 없음)·자동전원차단·상부급수·리모컨·타이머·버튼잠금, 4.0L, 24시간, 510cc, 800W, KC R-R-EIn-LZHD-S48 · 안전확인 HU071830-22016 · 오늘의집·CJ온스타일 198,000원 무료배송",
    },
    offers: [{ label: "4.0L · 오늘의집 198,000원 무료배송", price: 198000, size: 4, primary: true }],
    shops: [
      { shop: "오늘의집", price: 198000, shipping: "무료배송", note: "최저가", url: danawaShop("28579265", "TU710C", "3828669-28597550") },
      { shop: "CJ온스타일", price: 198000, shipping: "무료배송", note: "현대카드 결제 시 188,100원(카드 조건가 제외)", url: danawaShop("28579265", "ED909", "2021479010") },
      { shop: "GS SHOP", price: 209000, shipping: "무료배송", url: danawaShop("28579265", "ED908", "1040887638") },
      { shop: "롯데ON", price: 214200, shipping: "무료배송", url: danawaShop("28579265", "EE309", "LO2828329038") },
      { shop: "11번가", price: 235780, shipping: "무료배송", url: danawaShop("28579265", "TH201", "9239098981") },
    ],
    note:
      "316 스테인리스 내솥(연마제 없음)·완벽세척+자동세척·리모컨을 갖춘 밥통형 가열식입니다. 소비전력 800W로 이 품목에서 가장 높고, 연속 사용 24시간입니다. CJ온스타일은 현대카드 결제 시 188,100원이지만 카드 조건가라 제외했습니다. 하이마트·HI마트·GS샵 등에서 후속·형제 모델(LZHD-HV5, LZHD-H05)을 섞어 팔고 있으니 모델명을 확인하세요.",
    tags: ["heating", "stainless"],
    buyUrl: "https://prod.danawa.com/info/?pcode=28579265",
    imageUrl: "https://img.danuri.io/catalog-image/265/579/028/c79f28c4e5b045ae893d938ca152b649.jpg",
    imageAlt: "르젠 퓨어미스트 2세대 LZHD-H05 가열식 가습기",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.06,
    humidifier: {
      method: "heating",
      methodLabel: "가열식(밥통형 스팀)",
      methodTier: 3,
      tankL: 4,
      continuousHours: 24,
      maxMistMl: 510,
      steelLabel: "316 스테인리스 내솥(연마제 없음)",
      steelTier: 2,
      cleanLabel: "완벽세척+자동세척(분리형 수조)",
      cleanTier: 2,
      sterilizeLabel: "가열 스팀",
      filterLabel: "필터 없음(교체비 0원)",
      filterTier: 1,
      powerW: 800,
      noiseDb: null,
      safety: ["자동전원차단", "버튼잠금"],
      safetyTier: 0.4,
      certLabel: "KC R-R-EIn-LZHD-S48 · 안전확인 HU071830-22016",
      summary: "가열식 · 316 스테인리스 내솥 · 4.0L · 24시간 · 510cc · 완벽세척+자동세척 · 800W",
      source: "다나와 28579265·에누리 112714292 스펙(2026-12-30)",
    },
    rating: { shop: "다나와 상품평", score: 4.4, reviews: 115, source: "다나와 상품평", checkedOn: "2026-12-30" },
  },
  {
    id: "zojirushi-ee-dvh35k",
    category: "humidifier",
    name: "조지루시 가열식 가습기 4.0L (EE-DVH35K)",
    maker: "조지루시",
    claims: ["가열식", "4.0L", "30시간", "370cc/h", "스테인리스+불소수지 수조", "상부급수", "타이머"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 28461182 — 가열식·간편세척·일체형수조·상부급수·타이머·버튼잠금·물부족알림·전도누수방지, 4.0L, 30시간, 370cc, 680W(저소음 가열 모드 328W), 수조 재질 스테인리스+불소수지(국내 비교 기사), KC 인증번호 판매처 문의 표기, 쿠팡 286,180원 무료배송 · 공식 판매가 329,000원",
    },
    offers: [{ label: "4.0L · 쿠팡 286,180원 무료배송", price: 286180, size: 4, primary: true }],
    shops: [
      { shop: "쿠팡", price: 286180, shipping: "무료배송", note: "최저가", url: danawaShop("28461182", "TP40F", "I26510614833") },
      { shop: "G마켓", price: 288920, shipping: "무료배송", url: danawaShop("28461182", "EE128", "4072768908") },
      { shop: "옥션", price: 288990, shipping: "무료배송", url: danawaShop("28461182", "EE715", "D754906271") },
      { shop: "이마트몰", price: 289000, shipping: "무료배송", url: danawaShop("28461182", "EE311", "1000719884981") },
      { shop: "오늘의집", price: 289000, shipping: "무료배송", url: danawaShop("28461182", "TU710C", "4225917-31833123") },
    ],
    note:
      "조지루시 국내 정식(220V) 가열식 4L로, 수조 재질은 스테인리스+불소수지(가전 비교 기사), 전도누수방지·어린이 잠금·뚜껑 잠금·구연산 세척이 공통 사양입니다. 다만 다나와 스펙에는 스테인리스 수조·자동세척 항목이 표시되지 않아 '간편세척'·'수조 소재 스테인리스+불소수지'로 점수에 반영했습니다. 30시간은 저분무 기준이라 실사용 시간은 분무량에 따라 달라집니다. 공식 A/S는 동우기술(02-715-6363).",
    tags: ["heating", "stainless"],
    buyUrl: "https://prod.danawa.com/info/?pcode=28461182",
    imageUrl: "https://img.danuri.io/catalog-image/182/461/028/e24ab495fde6416dbddc8b1b9c2b1c4f.jpeg",
    imageAlt: "조지루시 EE-DVH35K 가열식 가습기",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.1,
    humidifier: {
      method: "heating",
      methodLabel: "가열식(스팀)",
      methodTier: 3,
      tankL: 4,
      continuousHours: 30,
      maxMistMl: 370,
      steelLabel: "스테인리스+불소수지 수조",
      steelTier: 1.5,
      cleanLabel: "간편세척(일체형 수조·구연산 세척)",
      cleanTier: 1,
      sterilizeLabel: "가열 스팀(안심스팀)",
      filterLabel: "필터 없음(교체비 0원)",
      filterTier: 1,
      powerW: 680,
      noiseDb: null,
      safety: ["버튼잠금", "물부족알림", "전도누수방지"],
      safetyTier: 0.5,
      certLabel: null,
      summary: "가열식 · 4.0L · 30시간 · 370cc · 스테인리스+불소수지 수조 · 680W",
      source: "다나와 28461182·조지루시 공식·가전 비교 기사(2026-12-30)",
    },
    rating: { shop: "다나와 상품평", score: 4.9, reviews: 611, source: "다나와 상품평", checkedOn: "2026-12-30" },
  },
  {
    id: "zojirushi-stan-ee-fah50k",
    category: "humidifier",
    name: "조지루시 STAN 가열식 가습기 4.0L (EE-FAH50K)",
    maker: "조지루시",
    claims: ["가열식", "100℃ 가열 살균", "4.0L", "480cc/h", "25dB 저소음", "무필터", "전도누수방지"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 124298665·에누리 148604392 — 가열식·자동세척·일체형수조·자동전원차단·타이머·버튼잠금·물부족알림·전도누수방지, 4.0L, 8시간, 480cc, 680W, 최저소음 25dB(가열 소음 32dB), 100℃ 가열로 유해균 99.9999% 제거(KOTITI 시험)·약 65℃로 식혀 배출·NO 필터, KC R-R-ZJR-EE-FAH50K · 안전확인 SU073318-26001 · G마켓 365,610원 무료배송 · 공식 419,000원",
    },
    offers: [{ label: "4.0L · G마켓 365,610원 무료배송", price: 365610, size: 4, primary: true }],
    shops: [
      { shop: "G마켓", price: 365610, shipping: "무료배송", note: "최저가", url: danawaShop("124298665", "EE128", "4867817849") },
      { shop: "11번가", price: 365620, shipping: "무료배송", url: danawaShop("124298665", "TH201", "9651900429") },
      { shop: "이루", price: 369590, shipping: "무료배송", url: danawaShop("124298665", "TW6E6", "13783445166") },
      { shop: "옥션", price: 377880, shipping: "무료배송", url: danawaShop("124298665", "EE715", "F675633404") },
      { shop: "쿠팡", price: 405380, shipping: "무료배송", url: danawaShop("124298665", "TP40F", "I29318456061") },
    ],
    note:
      "100℃ 가열 살균(유해균 99.9999%, KOTITI 시험)을 거쳐 약 65℃로 식춰 내보내고, 가습 소음 25dB·가열 소음 32dB로 조용합니다. 필터가 없고 수조 일체형이라 구연산 세척으로 관리합니다. 물통 4L에 최대분무량 480cc면 연속 사용은 표기대로 8시간 남짓이라 분무량을 낼수록 물을 자주 채워야 합니다. 수조 재질·스테인리스 여부는 다나와 스펙에 표기되지 않았습니다.",
    tags: ["heating"],
    buyUrl: "https://prod.danawa.com/info/?pcode=124298665",
    imageUrl: "https://img.danuri.io/catalog-image/665/298/124/3748ed28dda743a691b1dae1bb1e05d9.jpeg",
    imageAlt: "조지루시 STAN EE-FAH50K 가열식 가습기",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.05,
    humidifier: {
      method: "heating",
      methodLabel: "가열식(스팀)",
      methodTier: 3,
      tankL: 4,
      continuousHours: 8,
      maxMistMl: 480,
      steelLabel: "수조 재질 미표기(일체형)",
      steelTier: 0.5,
      cleanLabel: "자동세척(일체형 수조·구연산 세척)",
      cleanTier: 1.5,
      sterilizeLabel: "100℃ 가열 살균(유해균 99.9999% 제거 시험)·65℃ 토출",
      filterLabel: "필터 없음(교체비 0원)",
      filterTier: 1,
      powerW: 680,
      noiseDb: 25,
      safety: ["자동전원차단", "버튼잠금", "물부족알림", "전도누수방지"],
      safetyTier: 0.5,
      certLabel: "KC R-R-ZJR-EE-FAH50K · 안전확인 SU073318-26001",
      summary: "가열식 · 4.0L · 8시간 · 480cc · 25dB · 100℃ 살균 · 무필터",
      source: "다나와 124298665·에누리 148604392·조지루시 공식(2026-12-30)",
    },
    rating: { shop: "다나와 상품평", score: 5.0, reviews: 161, source: "다나와 상품평", checkedOn: "2026-12-30" },
  },
  {
    id: "stenpot-st-600rh",
    category: "humidifier",
    name: "스텐팟 3세대 올스텐 가열식 가습기 6.0L (ST-600RH)",
    maker: "스텐팟",
    claims: ["가열식", "6.0L", "600cc/h", "스테인리스 수조", "완벽세척·자동세척", "리모컨"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 97308203 — 밥통형 가열식·완벽세척·자동세척·분리형수조·스테인리스 수조·자동전원차단·상부급수·리모컨·타이머·버튼잠금, 6.0L, 최대분무량 600cc, 390W, 최저소음 35dB, KC R-R-IWA-ST-600RH · 안전확인 HU072287-25009 · 11번가 305,490원 무료배송",
    },
    offers: [{ label: "6.0L · 11번가 305,490원 무료배송", price: 305490, size: 6, primary: true }],
    shops: [
      { shop: "11번가", price: 305490, shipping: "무료배송", note: "최저가", url: danawaShop("97308203", "TH201", "9241951458") },
      { shop: "G마켓", price: 305500, shipping: "무료배송", url: danawaShop("97308203", "EE128", "4939622869") },
      { shop: "옥션", price: 305500, shipping: "무료배송", url: danawaShop("97308203", "EE715", "F747216792") },
      { shop: "이루", price: 310000, shipping: "무료배송", url: danawaShop("97308203", "TW6E6", "13942460449") },
      { shop: "쿠팡", price: 319000, shipping: "무료배송", url: danawaShop("97308203", "TP40F", "I24125271348") },
    ],
    note:
      "물통 6L·최대 600cc/h에 스테인리스 수조·완벽세척·자동세척·리모컨까지 갖춘 밥통형 가열식입니다. 전력은 390W로 가열식 가운데 낮은 편이고 최저소음은 35dB입니다. 다나와 스펙에 연속 사용시간·습도 조절 표기가 없습니다.",
    tags: ["heating", "stainless"],
    buyUrl: "https://prod.danawa.com/info/?pcode=97308203",
    imageUrl: "https://img.danuri.io/catalog-image/203/308/097/c6dead2a54b14be4a8f421a301fda41b.jpg",
    imageAlt: "스텐팟 ST-600RH 3세대 올스텐 가열식 가습기",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.07,
    humidifier: {
      method: "heating",
      methodLabel: "가열식(밥통형 스팀)",
      methodTier: 3,
      tankL: 6,
      continuousHours: null,
      maxMistMl: 600,
      steelLabel: "스테인리스 수조",
      steelTier: 1.5,
      cleanLabel: "완벽세척+자동세척(분리형 수조)",
      cleanTier: 2,
      sterilizeLabel: "가열 스팀",
      filterLabel: "필터 없음(교체비 0원)",
      filterTier: 1,
      powerW: 390,
      noiseDb: 35,
      safety: ["자동전원차단", "버튼잠금"],
      safetyTier: 0.4,
      certLabel: "KC R-R-IWA-ST-600RH · 안전확인 HU072287-25009",
      summary: "가열식 · 6.0L · 600cc · 스테인리스 수조 · 완벽세척+자동세척 · 390W",
      source: "다나와 97308203 스펙(2026-12-30)",
    },
    rating: { shop: "다나와 상품평", score: 5.0, reviews: 1, source: "다나와 상품평", checkedOn: "2026-12-30" },
  },
  {
    id: "xiaomi-mijia3-cjsjsq06zmz",
    category: "humidifier",
    name: "샤오미 미지아 스마트 무연 가습기 3세대 5.0L (CJSJSQ06ZMZ, 해외구매)",
    maker: "샤오미(미지아)",
    claims: ["자연기화식", "5.0L", "20시간", "600cc/h", "13W 저전력", "항균필터(세척용)", "스마트폰제어", "해외구매"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 103482137·에누리 141408858 — 자연기화식·간편세척·항균필터(세척용필터)·분리형수조·상부급수·수위표시·스마트폰제어·자동전원차단, 5.0L, 20시간, 600cc, 13W, 최저소음 30.7dB, 해외구매 · 쿠팡 80,380원 무료배송(에누리 최저 84,230원·11번가)",
    },
    offers: [{ label: "5.0L · 쿠팡 80,380원 무료배송", price: 80380, size: 5, primary: true }],
    shops: [
      { shop: "쿠팡", price: 80380, shipping: "무료배송", note: "최저가(해외구매)", url: danawaShop("103482137", "TP40F", "I29607125181") },
      { shop: "11번가", price: 83290, shipping: "무료배송", note: "해외구매", url: danawaShop("103482137", "TH201", "8549537425") },
      { shop: "Mi FAMiLY", price: 83300, shipping: "무료배송", url: danawaShop("103482137", "TX1236", "12219308727") },
      { shop: "롯데ON", price: 84240, shipping: "무료배송", note: "롯데카드 결제 시 78,350원(카드 조건가 제외)", url: danawaShop("103482137", "EE309", "LO2529035992") },
      { shop: "G마켓", price: 85660, shipping: "무료배송", url: danawaShop("103482137", "EE128", "4540715974") },
    ],
    note:
      "해외구매(직구) 제품으로 국내 A/S·플러그·설명서가 국내 정품과 다를 수 있습니다. 자연기화식·13W·600cc·5L 물통에 항균 필터(세척용)와 미홈 앱 제어를 갖췄습니다. 다나와는 쿠팡 80,380원, 에누리는 84,230원(11번가)을 최저가로 보여 판매처마다 차이가 있습니다.",
    tags: ["evaporative"],
    buyUrl: "https://prod.danawa.com/info/?pcode=103482137",
    imageUrl: "https://img.danuri.io/catalog-image/137/482/103/66e3741268bf403294a4cd2586b19364.jpeg",
    imageAlt: "샤오미 미지아 스마트 무연 가습기 3세대",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.04,
    humidifier: {
      method: "evaporative",
      methodLabel: "자연기화식(무연)",
      methodTier: 2,
      tankL: 5,
      continuousHours: 20,
      maxMistMl: 600,
      steelLabel: "수조 재질 미표기(세척용 항균필터)",
      steelTier: 0.5,
      cleanLabel: "간편세척(세척용 항균필터)",
      cleanTier: 1,
      sterilizeLabel: "항균필터(세척용)",
      filterLabel: "세척용 항균필터(교체 불필요·필터값 없음)",
      filterTier: 0.75,
      powerW: 13,
      noiseDb: 30.7,
      safety: ["자동전원차단"],
      safetyTier: 0.25,
      certLabel: null,
      summary: "자연기화식 · 5.0L · 20시간 · 600cc · 13W · 항균필터(세척용) · 해외구매",
      source: "다나와 103482137·에누리 141408858 스펙(2026-12-30)",
    },
    rating: { shop: "다나와 상품평", score: 4.2, reviews: 8, source: "다나와 상품평", checkedOn: "2026-12-30" },
  },
  {
    id: "cuckoo-ch-q401ew",
    category: "humidifier",
    name: "쿠쿠 CH-Q401EW 무연 자연기화식 가습기 4.0L",
    maker: "쿠쿠전자",
    claims: ["자연기화식", "4.0L", "32시간", "450cc/h", "10W 저전력", "21dB 저소음", "자동건조", "세척용 필터"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 124413063 — 자연기화식·자동건조·세척용필터(안전 섬유필터)·분리형수조·습도조절·표시·분무량조절·수위표시·타이머·버튼잠금·물부족알림·필터세척알림·취침모드, 4.0L, 32시간, 450cc, 10W, 최저소음 21dB, KC R-R-cke-CH-Q401 · 안전확인 HU10999-20008 · 옥션 86,180원 무료배송",
    },
    offers: [{ label: "4.0L · 옥션 86,180원 무료배송", price: 86180, size: 4, primary: true }],
    shops: [
      { shop: "옥션", price: 86180, shipping: "무료배송", note: "최저가 · 롯데카드 결제 시 80,140원(카드 조건가 제외)", url: danawaShop("124413063", "EE715", "F679829728") },
      { shop: "G마켓", price: 86190, shipping: "무료배송", note: "KB국민카드 결제 시 80,160원(카드 조건가 제외)", url: danawaShop("124413063", "EE128", "4871881979") },
      { shop: "쿠쿠몰", price: 100000, shipping: "무료배송", note: "공식몰", url: danawaShop("124413063", "TU774", "M11431") },
      { shop: "롯데ON", price: 104690, shipping: "무료배송", url: danawaShop("124413063", "EE309", "LO2816025248") },
      { shop: "하이마트", price: 106200, shipping: "무료배송", url: danawaShop("124413063", "TJ418", "0072944662") },
    ],
    note:
      "자연기화식(무연) 가운데 최저소음 21dB·전력 10W·자동건조·세척용 필터를 갖춰 32시간 연속 사용이 가능합니다. 옥션은 롯데카드 결제 시 80,140원, G마켓은 KB국민카드 시 80,160원이지만 카드 조건가라 제외했습니다.",
    tags: ["evaporative"],
    buyUrl: "https://prod.danawa.com/info/?pcode=124413063",
    imageUrl: "https://img.danuri.io/catalog-image/063/413/124/5e561b55058e479b9567a515004a1fc8.jpeg",
    imageAlt: "쿠쿠 CH-Q401EW 무연 자연기화식 가습기",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.04,
    humidifier: {
      method: "evaporative",
      methodLabel: "자연기화식(무연)",
      methodTier: 2,
      tankL: 4,
      continuousHours: 32,
      maxMistMl: 450,
      steelLabel: "수조 재질 미표기(세척용 섬유필터)",
      steelTier: 0.5,
      cleanLabel: "자동건조(세척용 필터)",
      cleanTier: 1.5,
      sterilizeLabel: "세척용 안전 섬유필터",
      filterLabel: "세척용 필터(교체 불필요·필터값 없음)",
      filterTier: 0.75,
      powerW: 10,
      noiseDb: 21,
      safety: ["버튼잠금", "물부족알림"],
      safetyTier: 0.4,
      certLabel: "KC R-R-cke-CH-Q401 · 안전확인 HU10999-20008",
      summary: "자연기화식 · 4.0L · 32시간 · 450cc · 10W · 21dB · 자동건조",
      source: "다나와 124413063 스펙(2026-12-30)",
    },
  },
  {
    id: "lg-hw500das",
    category: "humidifier",
    name: "LG전자 퓨리케어 자연기화식 가습기 5.0L (HW500DAS)",
    maker: "LG전자",
    claims: ["자연기화식", "5.0L", "505cc/h", "14W 저전력", "자동세척", "제균기능", "35㎡"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 3521947 — 자연기화식·자동세척·세척용필터·제균기능·습도조절·표시·분무량조절·자동전원차단·타이머·무드등·버튼잠금, 5.0L, 최대분무량 505cc, 14W, 사용면적 35㎡, 옥션 226,020원 무료배송 · 소모품: 큰먼지필터 공식 6,900원·스케일필터 5개 25,000원·수분디스크 필터 별도",
    },
    offers: [{ label: "5.0L · 옥션 226,020원 무료배송", price: 226020, size: 5, primary: true }],
    shops: [
      { shop: "옥션", price: 226020, shipping: "무료배송", note: "최저가", url: danawaShop("3521947", "EE715", "F744450552") },
      { shop: "CJ온스타일", price: 235880, shipping: "무료배송", note: "현대카드 결제 시 219,370원(카드 조건가 제외)", url: danawaShop("3521947", "ED909", "2073941355") },
      { shop: "G마켓", price: 237910, shipping: "무료배송", url: danawaShop("3521947", "EE128", "4936374620") },
      { shop: "신세계몰", price: 251144, shipping: "무료배송", url: danawaShop("3521947", "ED901", "1000812909379") },
      { shop: "11번가", price: 251750, shipping: "무료배송", url: danawaShop("3521947", "TH201", "9355915426") },
    ],
    note:
      "2015년 출시 모델이지만 4.9점(리뷰 999+)으로 오래 팔린 자연기화식입니다. 자동세척·제균기능·5L 대용량이고 전력은 14W입니다. 다만 큰먼지필터(공식 6,900원)와 스케일필터(5개 25,000원) 등 소모품이 계속 들고, 수분디스크 필터 부품은 10만원대에 팔립니다. 연속 사용시간·최저소음은 다나와 스펙에 표기되지 않았습니다.",
    tags: ["evaporative"],
    buyUrl: "https://prod.danawa.com/info/?pcode=3521947",
    imageUrl: "https://img.danuri.io/catalog-image/947/521/003/90654d92cd7d4db8a5d7778cdfa2ddda.jpg",
    imageAlt: "LG전자 퓨리케어 HW500DAS 자연기화식 가습기",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.1,
    humidifier: {
      method: "evaporative",
      methodLabel: "자연기화식",
      methodTier: 2,
      tankL: 5,
      continuousHours: null,
      maxMistMl: 505,
      steelLabel: "수조 재질 미표기(세척용 필터)",
      steelTier: 0.5,
      cleanLabel: "자동세척(세척용 필터)",
      cleanTier: 1.5,
      sterilizeLabel: "제균기능",
      filterLabel: "소모품 있음(큰먼지필터 6,900원·스케일필터 5개 25,000원·수분디스크 별도)",
      filterTier: 0.5,
      powerW: 14,
      noiseDb: null,
      safety: ["자동전원차단", "버튼잠금"],
      safetyTier: 0.4,
      certLabel: null,
      summary: "자연기화식 · 5.0L · 505cc · 14W · 자동세척 · 제균기능",
      source: "다나와 3521947·LG 소모품 가격(2026-12-30)",
    },
    rating: { shop: "다나와 상품평", score: 4.9, reviewsText: "999+", source: "다나와 상품평", checkedOn: "2026-12-30" },
  },
  {
    id: "venta-lw-15w",
    category: "humidifier",
    name: "벤타 LW-15W 컴포트 플러스 자연기화식 가습기 5.0L",
    maker: "벤타",
    claims: ["자연기화식", "5.0L", "8W 저전력", "완벽세척", "미세먼지 제거·탈취", "세척용 필터"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 11896255 — 자연기화식·완벽세척·세척용필터·미세먼지제거·탈취기능·습도조절·표시·분무량조절·자동전원차단, 5.0L, 8W, 최저소음 44dB, 사용면적 35㎡, KC R-R-vlk-LW25CP · 안전확인 SU10407-10001 · 잡화T마켓 259,990원 무료배송",
    },
    offers: [{ label: "5.0L · 잡화T마켓 259,990원 무료배송", price: 259990, size: 5, primary: true }],
    shops: [
      { shop: "잡화T마켓", price: 259990, shipping: "무료배송", note: "최저가", url: danawaShop("11896255", "TY91F9", "11569432679") },
      { shop: "옥션", price: 268540, shipping: "무료배송", url: danawaShop("11896255", "EE715", "F674899752") },
      { shop: "G마켓", price: 268540, shipping: "무료배송", url: danawaShop("11896255", "EE128", "4867244363") },
      { shop: "쿠팡", price: 273000, shipping: "무료배송", url: danawaShop("11896255", "TP40F", "I28953178195") },
      { shop: "11번가", price: 282320, shipping: "무료배송", url: danawaShop("11896255", "TH201", "9646882917") },
    ],
    note:
      "물을 적셔 말리는 물세척(에어워셔) 자연기화식으로 전력 8W·미세먼지 제거·탈취 기능을 표기합니다. 다만 최저소음 44dB로 이 품목에서 가장 시끄럽고, 최대 분무량·연속 사용시간·자동건조는 스펙에 표기되어 있지 않아 점수가 낮습니다. 스테인리스 수조 제품이 아닙니다.",
    tags: ["evaporative"],
    buyUrl: "https://prod.danawa.com/info/?pcode=11896255",
    imageUrl: "https://img.danuri.io/catalog-image/255/896/011/24bca65826344e8ca667e7ba554f0fa1.jpg",
    imageAlt: "벤타 LW-15W 컴포트 플러스 자연기화식 가습기",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.08,
    humidifier: {
      method: "evaporative",
      methodLabel: "자연기화식(에어워셔)",
      methodTier: 2,
      tankL: 5,
      continuousHours: null,
      maxMistMl: null,
      steelLabel: "수조 재질 미표기(세척용 필터)",
      steelTier: 0.5,
      cleanLabel: "완벽세척(세척용 필터)",
      cleanTier: 1.5,
      sterilizeLabel: "세척용 필터(미세먼지·탈취)",
      filterLabel: "세척용 필터(교체비 미표기)",
      filterTier: 0.75,
      powerW: 8,
      noiseDb: 44,
      safety: ["자동전원차단"],
      safetyTier: 0.25,
      certLabel: "KC R-R-vlk-LW25CP · 안전확인 SU10407-10001",
      summary: "자연기화식(에어워셔) · 5.0L · 8W · 완벽세척 · 44dB",
      source: "다나와 11896255 스펙(2026-12-30)",
    },
    rating: { shop: "다나와 상품평", score: 5.0, reviews: 69, source: "다나와 상품평", checkedOn: "2026-12-30" },
  },
  {
    id: "lumena-mist-tower-pro",
    category: "humidifier",
    name: "루메나 MIST TOWER PRO 복합식 가습기 6.0L",
    maker: "루메나",
    claims: ["복합식", "6.0L", "75시간", "400cc/h", "85℃ 가열+UV-C", "완벽세척·자동건조", "무필터", "리모컨"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 124469810·에누리 148743864·루메나 공식 — 복합식(PTC 가열+초음파), 85℃ PTC 가열 살균+UV-C, 물통 6.0L, 연속 75시간(일반), 최대분무량 400cc(가열 모드), 소비전력 110W, 진동자·가열판 SUS316 스테인리스(수조 본체는 투명 폴리카보네이트), 완벽세척·자동건조, 무필터, KC R-R-ONH-HUMIDH8 · 안전확인 JU07138-26002 · 쿠팡 119,000원 무료배송",
    },
    offers: [{ label: "6.0L · 쿠팡 119,000원 무료배송", price: 119000, size: 6, primary: true }],
    shops: [
      { shop: "쿠팡", price: 119000, shipping: "무료배송", note: "최저가", url: danawaShop("124469810", "TP40F", "I29297402558") },
      { shop: "루메나 공식몰", price: 129000, shipping: "무료배송", note: "에누리 최저가(SSG 등 129,000원)", url: danawaShop("124469810", "TY661", "13781597996") },
      { shop: "11번가", price: 140110, shipping: "무료배송", url: danawaShop("124469810", "TH201", "9835172721") },
      { shop: "G마켓", price: 146550, shipping: "무료배송", url: danawaShop("124469810", "EE128", "4938902968") },
      { shop: "옥션", price: 149090, shipping: "무료배송", url: danawaShop("124469810", "EE715", "F746659540") },
    ],
    note:
      "물을 85℃ PTC 가열로 살균하고 UV-C를 더해 이중 살균한 뒤 45℃로 식춰 분무하는 복합식입니다(유해균 5종 99.9% 감소 시험). 분무 터널 자동건조(30분/5분)·완벽세척·무필터·6L 물통·리모컨을 갖췄습니다. 다만 가열판·진동자만 SUS316 스테인리스이고 물이 담기는 수조는 투명 폴리카보네이트입니다. 쿠팡 119,000원이 최저가이고, 에누리 최저가(129,000원·SSG 등)와 차이가 있습니다.",
    tags: ["hybrid"],
    buyUrl: "https://prod.danawa.com/info/?pcode=124469810",
    imageUrl: "https://kream-phinf.pstatic.net/MjAyNjEwMTRfNTYg/MDAxNzkxOTY5MjYxODEw.iqkI3FM_GffbMsXOYRPHU6RhoPjEqsTn2uzm8lZqI-4g.numsKfquYjlSqSmMZm6vbnuf8mn7aT0QcyoNLxJ77Pkg.PNG/a_28a5804797cf4e70af15211c35a09c8d.png",
    imageAlt: "루메나 MIST TOWER PRO 복합식 가습기",
    imageCredit: "제조사 제공 · KREAM",
    imageScale: 1.21,
    humidifier: {
      method: "hybrid",
      methodLabel: "복합식(PTC 가열+초음파)",
      methodTier: 2.5,
      tankL: 6,
      continuousHours: 75,
      maxMistMl: 400,
      steelLabel: "진동자·가열판 SUS316 스테인리스(수조 본체는 투명 폴리카보네이트)",
      steelTier: 1,
      cleanLabel: "완벽세척+자동건조(분무 터널·분리형 수조)",
      cleanTier: 2,
      sterilizeLabel: "85℃ PTC 가열 살균 + UV-C",
      filterLabel: "필터 없음(교체비 0원)",
      filterTier: 1,
      powerW: 110,
      noiseDb: null,
      safety: ["버튼잠금"],
      safetyTier: 0.25,
      certLabel: "KC R-R-ONH-HUMIDH8 · 안전확인 JU07138-26002",
      summary: "복합식 · 6.0L · 75시간 · 400cc · 85℃ 가열+UV-C · 자동건조 · 무필터",
      source: "다나와 124469810·루메나 공식·한국경제 보도(2026-12-30)",
    },
  },
  {
    id: "winix-wl4m400-nwk",
    category: "humidifier",
    name: "위닉스 올케어 올바른 가습기 4.0L (WL4M400-NWK)",
    maker: "위닉스",
    claims: ["복합식", "4.0L", "64시간", "400cc/h", "UV살균", "스테인리스 수조", "완벽세척", "안심스팀"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 68686337 — 복합식·완벽세척·UV살균·분리형수조·스테인리스 수조·자동전원차단·상부급수·안심스팀·분무구회전, 4.0L, 64시간, 400cc, 85W, 안전확인 SH0702-22001 · 쿠팡 117,200원 무료배송",
    },
    offers: [{ label: "4.0L · 쿠팡 117,200원 무료배송", price: 117200, size: 4, primary: true }],
    shops: [
      { shop: "쿠팡", price: 117200, shipping: "무료배송", note: "최저가", url: danawaShop("68686337", "TP40F", "I24452444567") },
      { shop: "G마켓", price: 122190, shipping: "무료배송", url: danawaShop("68686337", "EE128", "3423673630") },
      { shop: "11번가", price: 125910, shipping: "무료배송", url: danawaShop("68686337", "TH201", "6641689578") },
      { shop: "이마트몰", price: 134000, shipping: "무료배송", url: danawaShop("68686337", "EE311", "1000564845599") },
      { shop: "롯데홈쇼핑", price: 134000, shipping: "무료배송", url: danawaShop("68686337", "ED903", "2777353212") },
    ],
    note:
      "UV살균·완벽세척·스테인리스 수조·안심스팀을 갖춘 복합식입니다. 최소 64시간(분무량에 따라 달라짐)이라 물통 4L를 자주 채우지 않아도 되고, 전력은 85W입니다. 판매자 안내에 제주 5,000원·도서산간 10,000원 추가배송비가 있습니다. 소음·습도 표시는 스펙에 표기되지 않았습니다.",
    tags: ["hybrid", "stainless"],
    buyUrl: "https://prod.danawa.com/info/?pcode=68686337",
    imageUrl: "https://img.danuri.io/catalog-image/337/686/068/b2bb75a96fdc4a719e4ae7bca86e7fbf.jpg",
    imageAlt: "위닉스 올케어 WL4M400-NWK 가습기",
    imageCredit: "제조사 제공 · 다나와",
    humidifier: {
      method: "hybrid",
      methodLabel: "복합식(가열·UV+초음파)",
      methodTier: 2.5,
      tankL: 4,
      continuousHours: 64,
      maxMistMl: 400,
      steelLabel: "스테인리스 수조",
      steelTier: 1.5,
      cleanLabel: "완벽세척+UV살균(분리형 수조)",
      cleanTier: 1.5,
      sterilizeLabel: "UV살균·안심스팀",
      filterLabel: "필터 없음(교체비 0원)",
      filterTier: 1,
      powerW: 85,
      noiseDb: null,
      safety: ["자동전원차단"],
      safetyTier: 0.25,
      certLabel: "안전확인 SH0702-22001",
      summary: "복합식 · 4.0L · 64시간 · 400cc · UV살균 · 스테인리스 수조 · 85W",
      source: "다나와 68686337 스펙(2026-12-30)",
    },
    rating: { shop: "다나와 상품평", score: 4.8, reviews: 40, source: "다나와 상품평", checkedOn: "2026-12-30" },
  },
  {
    id: "winix-wlte750-jkk",
    category: "humidifier",
    name: "위닉스 올바른 가습기 7.5L (WLTE750-JKK)",
    maker: "위닉스",
    claims: ["복합식", "7.5L", "120시간", "400cc/h", "UV살균램프", "스테인리스 수조", "간편세척"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 12395729·에누리 54800713 — 복합식(진동자+가열단자)·간편세척·분리형수조·UV살균램프·스테인리스 수조·BPA Free(노써치 스펙)·자동전원차단·상부급수·타이머·무드등·Warm&Cool 모드·청소알람, 7.5L, 120시간, 400cc, 90W, 26.4㎡, KC SH07022-20001 · 옥션·G마켓 46,500원 무료배송",
    },
    offers: [{ label: "7.5L · 옥션·G마켓 46,500원 무료배송", price: 46500, size: 7.5, primary: true }],
    shops: [
      { shop: "옥션", price: 46500, shipping: "무료배송", note: "최저가", url: danawaShop("12395729", "EE715", "C844529178") },
      { shop: "G마켓", price: 46500, shipping: "무료배송", note: "최저가", url: danawaShop("12395729", "EE128", "2686195093") },
      { shop: "11번가", price: 49470, shipping: "무료배송", url: danawaShop("12395729", "TH201", "3717792730") },
      { shop: "롯데ON", price: 49720, shipping: "무료배송", url: danawaShop("12395729", "EE309", "LI5001675356301") },
      { shop: "쿠팡", price: 51000, shipping: "무료배송", url: danawaShop("12395729", "TP40F", "I5453607885") },
    ],
    note:
      "2020년 9월 출시 모델이 46,500원까지 내려간 대용량(7.5L·120시간) 복합식입니다. UV살균램프·스테인리스 수조·BPA Free는 노써치 스펙 기준이고, 다나와 스펙표에는 UV살균·스테인리스 항목이 표시되지 않았습니다. 통세척은 안 되고 분리형 수조를 간편세척하는 구조이며, 출고 후 오래된 재고일 수 있어 배송·보증 조건을 확인하세요.",
    tags: ["hybrid", "stainless"],
    buyUrl: "https://prod.danawa.com/info/?pcode=12395729",
    imageUrl: "https://img.danuri.io/catalog-image/729/395/012/2bc88eef96d34f2a9b15d47e213b442e.jpg",
    imageAlt: "위닉스 올바른 WLTE750-JKK 가습기",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.09,
    humidifier: {
      method: "hybrid",
      methodLabel: "복합식(진동자+가열단자)",
      methodTier: 2.5,
      tankL: 7.5,
      continuousHours: 120,
      maxMistMl: 400,
      steelLabel: "스테인리스 수조(노써치 스펙·다나와 스펙 미표기)",
      steelTier: 1.5,
      cleanLabel: "간편세척(분리형 수조·통세척 아님)",
      cleanTier: 1,
      sterilizeLabel: "UV살균램프(노써치 스펙·다나와 미표기)",
      filterLabel: "필터 없음(교체비 0원)",
      filterTier: 1,
      powerW: 90,
      noiseDb: null,
      safety: ["자동전원차단"],
      safetyTier: 0.25,
      certLabel: "안전확인 SH07022-20001",
      summary: "복합식 · 7.5L · 120시간 · 400cc · UV살균램프 · 스테인리스 수조 · 90W",
      source: "다나와 12395729·에누리 54800713·노써치 스펙(2026-12-30)",
    },
    rating: { shop: "다나와 상품평", score: 4.7, reviews: 323, source: "다나와 상품평", checkedOn: "2026-12-30" },
  },
  {
    id: "lumena-mist-tower-max-eco",
    category: "humidifier",
    name: "루메나 MIST TOWER MAX ECO 대용량 복합식 가습기 11.0L",
    maker: "루메나",
    claims: ["복합식", "11.0L", "110시간", "500cc/h", "UV살균", "자동건조", "완벽세척", "25dB"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 124326554·에누리 148628210 — 복합식·완벽세척·UV살균·자동건조·분리형수조·수조 11.0L·연속 110시간·최대분무량 500cc·자동전원차단·상부급수·리모컨·타이머·안심스팀·가열모드·전도안전, 135W, 최저소음 25dB, KC R-R-ONH-MISTTOWERMAX · 안전확인 JU07138-26001 · 다원스토어 169,000원 무료배송",
    },
    offers: [{ label: "11.0L · 다원스토어 169,000원 무료배송", price: 169000, size: 11, primary: true }],
    shops: [
      { shop: "다원스토어", price: 169000, shipping: "무료배송", note: "최저가", url: danawaShop("124326554", "TTA17A", "13845173001") },
      { shop: "루메나 공식몰", price: 179000, shipping: "무료배송", url: danawaShop("124326554", "TY661", "13780338642") },
      { shop: "현대Hmall", price: 179000, shipping: "무료배송", url: danawaShop("124326554", "ED907", "2258397222") },
      { shop: "롯데ON", price: 179000, shipping: "무료배송", url: danawaShop("124326554", "EE309", "LO2794066857") },
      { shop: "11번가", price: 185860, shipping: "무료배송", url: danawaShop("124326554", "TH201", "9765896339") },
    ],
    note:
      "물통 11L·연속 110시간으로 이 품목에서 가장 큰 대용량 복합식입니다. 완벽세척·UV살균·자동건조·25dB를 갖췄지만 수조 재질(스테인리스 여부)은 스펙에 표기되지 않았고, 11L 물통을 가득 채우면 무거워(본체 2.9kg) 상부급수로 나눠 붓는 것이 편합니다. 다원스토어 169,000원이 최저가, 루메나 공식몰·현대Hmall·롯데ON 등은 179,000원입니다.",
    tags: ["hybrid"],
    buyUrl: "https://prod.danawa.com/info/?pcode=124326554",
    imageUrl: "https://image3.compuzone.co.kr/img/product_img/2026/1103/1395220/1395220_600.jpg",
    imageAlt: "루메나 MIST TOWER MAX ECO 복합식 가습기",
    imageCredit: "제조사 제공 · 컴퓨존",
    imageScale: 1.06,
    humidifier: {
      method: "hybrid",
      methodLabel: "복합식(가열·UV+초음파)",
      methodTier: 2.5,
      tankL: 11,
      continuousHours: 110,
      maxMistMl: 500,
      steelLabel: "수조 재질 미표기(분리형 수조)",
      steelTier: 0.5,
      cleanLabel: "완벽세척+자동건조(분리형 수조)",
      cleanTier: 2,
      sterilizeLabel: "UV살균·안심스팀",
      filterLabel: "필터 없음(교체비 0원)",
      filterTier: 1,
      powerW: 135,
      noiseDb: 25,
      safety: ["자동전원차단", "전도안전"],
      safetyTier: 0.4,
      certLabel: "KC R-R-ONH-MISTTOWERMAX · 안전확인 JU07138-26001",
      summary: "복합식 · 11.0L · 110시간 · 500cc · UV살균 · 자동건조 · 25dB",
      source: "다나와 124326554·에누리 148628210 스펙(2026-12-30)",
    },
    rating: { shop: "다나와 상품평", score: 5.0, reviews: 1, source: "다나와 상품평", checkedOn: "2026-12-30" },
  },
  /* ── 26번 품목 키보드 — 2026-12-30 다나와·에누리·제조사 공식 실측(배송비 포함 실결제액) ── */
  {
    id: "abko-k561",
    category: "keyboard",
    name: "앱코 K561 교체축 유무선 블루투스 기계식 (화이트 갈축)",
    maker: "앱코(ABKO)",
    claims: ["3모드", "풀배열 104키", "핫스왑", "JIXIAN 갈축 45g", "ABS 이중사출", "1500mAh", "1000Hz"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 36708887(갱신 2026-12-16) — 3모드(유선+2.4GHz+BT)·104키·JIXIAN 갈축(넌클릭 45g)·스위치 교체형(핫스왑)·스텝스컬쳐2·스테빌라이저·ABS 이중사출·한/영 정각·내장 1500mAh·1000Hz·1ms·867g·1년 보증 · 쿠팡·11번가 28,600원 무료배송(메이드시스템·리썬즈몰 25,900원 + 배송비 3,000원 = 28,900원, 롯데ON 37,620원)",
    },
    offers: [{ label: "풀배열 104키 · 쿠팡 28,600원 무료배송", price: 28600, size: 1, primary: true }],
    shops: [
      { shop: "쿠팡", price: 28600, shipping: "무료배송", note: "최저가", url: danawaKeyboardShop("36708887", "TP40F", "I21759297290") },
      { shop: "11번가", price: 28600, shipping: "무료배송", url: danawaKeyboardShop("36708887", "TH201", "7751336595") },
      { shop: "메이드시스템", price: 28900, shipping: "25,900원 + 배송비 3,000원", url: danawaKeyboardShop("36708887", "PY405", "118601") },
      { shop: "리썬즈몰", price: 28900, shipping: "25,900원 + 배송비 3,000원", url: danawaKeyboardShop("36708887", "TZB5F", "13862110646") },
      { shop: "롯데ON", price: 37620, shipping: "무료배송", url: danawaKeyboardShop("36708887", "EE309", "LO2830048421") },
    ],
    note:
      "배송비 포함 최저는 쿠팡·11번가 28,600원이고, 메이드시스템·리썬즈몰은 25,900원에 배송비 3,000원이 붙어 28,900원입니다. 3모드·핫스왑·풀배열 104키를 3만 원 아래로 맞춘 입문용 기계식이지만 키캡은 ABS, 배터리 1500mAh, 백라이트·소프트웨어는 표기가 없습니다. 적축(리니어 45g)도 같은 가격입니다.",
    tags: ["typing", "office"],
    buyUrl: "https://prod.danawa.com/info/?pcode=36708887",
    imageUrl: "https://image3.compuzone.co.kr/img/product_img/2024/0226/1120144/1120144_3_600.jpg",
    imageAlt: "앱코 K561 유무선 기계식 키보드 화이트",
    imageCredit: "제조사 제공 · 컴퓨존",
    imageScale: 2.33,
    keyboard: {
      kind: "mechanical",
      kindLabel: "기계식 · JIXIAN 갈축(넌클릭 45g)",
      layoutLabel: "풀배열 104키",
      keys: 104,
      connectLabel: "3모드(유선+2.4GHz+BT)",
      modes: ["wired", "2.4g", "bt"],
      housingLabel: "플라스틱(ABS)",
      housingTier: 0.25,
      structureLabel: "스텝스컬쳐2 · 스테빌라이저 · 핫스왑(흡음재 미표기)",
      structureTier: 1.75,
      keycapLabel: "ABS 이중사출",
      keycapTier: 0.5,
      hotswap: true,
      pollingHz: 1000,
      rapidTrigger: false,
      knob: false,
      backlightLabel: null,
      softwareLabel: "없음(드라이버·SW 미표기)",
      softwareTier: 0,
      batteryLabel: "내장 1500mAh",
      warrantyLabel: "1년 보증",
      warrantyTier: 0.25,
      origin: "domestic",
      originLabel: "국내 정품",
      weightG: 867,
      summary: "기계식 · 풀배열 104키 · 3모드 · 핫스왑 · ABS · 1500mAh",
      source: "다나와 36708887 스펙(2026-12-30)",
    },
  },
  {
    id: "logitech-k380s",
    category: "keyboard",
    name: "로지텍 K380S 무선 키보드 (정품, 도브화이트)",
    maker: "로지텍(Logitech)",
    claims: ["정품", "무선 펜타그래프", "미니 79키", "블루투스+로지볼트", "3대 멀티페어링", "AAA형 2개", "415g"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 32889242(갱신 2026-12-19) — 무선 펜타그래프·79키·블루투스+로지볼트(3대 멀티페어링)·AAA형 2개·한/영 정각·279×124×16mm·415g·1년 보증 · 쿠팡 35,920원 무료배송(컴오아시스 37,460원 + 배송비 4,000원 = 41,460원, SSG·옥션 44,900원 + 3,000원 = 47,900원, 11번가 44,570원 + 3,500원 = 48,070원)",
    },
    offers: [{ label: "미니 79키 · 쿠팡 35,920원 무료배송", price: 35920, size: 1, primary: true }],
    shops: [
      { shop: "쿠팡", price: 35920, shipping: "무료배송", note: "최저가", url: danawaKeyboardShop("32889242", "TP40F", "I20550302052") },
      { shop: "컴오아시스", price: 41460, shipping: "37,460원 + 배송비 4,000원", url: danawaKeyboardShop("32889242", "PV203", "5706164609") },
      { shop: "SSG.COM", price: 47900, shipping: "44,900원 + 배송비 3,000원", url: danawaKeyboardShop("32889242", "TN118", "1000676329138") },
      { shop: "옥션", price: 47900, shipping: "44,900원 + 배송비 3,000원", url: danawaKeyboardShop("32889242", "EE715", "E336359958") },
      { shop: "11번가", price: 48070, shipping: "44,570원 + 배송비 3,500원", url: danawaKeyboardShop("32889242", "TH201", "7670055295") },
    ],
    note:
      "정품 기준 최저는 쿠팡 35,920원입니다. 병행수입은 3만 원대 초반에도 보이지만 국내 정품 A/S가 어려워 정품만 순위에 올렸습니다. 스모키블랙은 40,190원으로 조금 더 비쌉니다. 미니 79키라 숫자키는 없고, 로지볼트 수신기·블루투스 3대 멀티페어링·AAA 건전지 2개로 동작합니다.",
    tags: ["office"],
    buyUrl: "https://prod.danawa.com/info/?pcode=32889242",
    imageUrl: "https://resource.logitech.com/c_fill,w_1200,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/pebble-keys-2-k380s/2026/gallery/tonal-white/pebble-keys-k380s-2-tonal-white-3qtr-angle-gallery-8-kor.png",
    imageAlt: "로지텍 K380S 무선 키보드 도브화이트",
    imageCredit: "제조사 제공 · 로지텍",
    imageScale: 1.68,
    keyboard: {
      kind: "scissor",
      kindLabel: "펜타그래프(미니 로우프로파일)",
      layoutLabel: "미니 79키",
      keys: 79,
      connectLabel: "블루투스 + 로지볼트(전용 동글) · 3대 멀티페어링",
      modes: ["2.4g", "bt"],
      housingLabel: "플라스틱",
      housingTier: 0.25,
      structureLabel: "로우프로파일 펜타그래프 표준",
      structureTier: 1.25,
      keycapLabel: "미표기",
      keycapTier: 0.5,
      hotswap: false,
      pollingHz: null,
      rapidTrigger: false,
      knob: false,
      backlightLabel: null,
      softwareLabel: "로지텍 소프트웨어(Logi Options+)",
      softwareTier: 0.5,
      batteryLabel: "AAA형 2개",
      warrantyLabel: "1년 보증",
      warrantyTier: 0.25,
      origin: "domestic",
      originLabel: "국내 정품",
      weightG: 415,
      summary: "펜타그래프 · 미니 79키 · 블루투스+로지볼트 · AAA · 415g",
      source: "다나와 32889242 스펙(2026-12-30)",
    },
  },
  {
    id: "aula-f99",
    category: "keyboard",
    name: "AULA F99 유무선 기계식 (해외구매, 옵션선택구성)",
    maker: "AULA",
    claims: ["해외구매(국내 정품 A/S 제한)", "3모드", "컴팩트 풀배열 99키", "가스켓", "5층 흡음재", "핫스왑", "8000mAh", "PBT 이중사출", "RGB"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 32064938(갱신 2026-12-16)·제조사 상품 정보 — 3모드(유선+2.4GHz+BT 5.0)·99키·8000mAh·스위치 교체형(3·5핀)·가스켓 구조·5층 흡음재·RGB·PBT 이중사출·영문 정각·1000Hz·1023g · 쿠팡 55,110원 무료배송(옥션 57,240원 + 배송비 5,000원 = 62,240원) · 국내 정품(올리비아 화이트 한글·회목축 V4) 76,000원 1몰",
    },
    offers: [{ label: "컴팩트 풀배열 99키 · 쿠팡 55,110원 무료배송", price: 55110, size: 1, primary: true }],
    shops: [
      { shop: "쿠팡", price: 55110, shipping: "무료배송", note: "최저가", url: danawaKeyboardShop("32064938", "TP40F", "I25017507842") },
      { shop: "옥션", price: 62240, shipping: "57,240원 + 배송비 5,000원", url: danawaKeyboardShop("32064938", "EE715", "D886065730") },
    ],
    note:
      "해외구매(직구) 구성이라 국내 정품 A/S가 제한됩니다. 국내 정품(한글 각인·회목축 V4)은 76,000원에 1곳에서만 팔아, 순위 대표 가격은 해외구매 55,110원으로 두고 국내 정품은 여기에만 적었습니다. 99키 컴팩트 풀배열에 8000mAh·가스켓·핫스왑·PBT 이중사출을 갖췄고 스위치는 옵션(회목축·황축 등)에 따라 달라집니다. 영문 정각이고 관부가세·배송 기간은 결제 전에 확인하세요.",
    tags: ["typing"],
    buyUrl: "https://prod.danawa.com/info/?pcode=32064938",
    imageUrl: "https://img.danuri.io/catalog-image/938/064/032/a3fbd4ea82df4d418770f9f18780cf30.jpg",
    imageAlt: "AULA F99 유무선 기계식 키보드",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 2.13,
    keyboard: {
      kind: "mechanical",
      kindLabel: "기계식 · 옵션에 따라(회목축·황축 등)",
      layoutLabel: "컴팩트 풀배열 99키",
      keys: 99,
      connectLabel: "3모드(유선+2.4GHz+BT 5.0)",
      modes: ["wired", "2.4g", "bt"],
      housingLabel: "플라스틱(ABS)",
      housingTier: 0.25,
      structureLabel: "가스켓 마운트 · 5층 흡음재 · PCB 슬롯",
      structureTier: 3.25,
      keycapLabel: "PBT 이중사출",
      keycapTier: 1,
      hotswap: true,
      pollingHz: 1000,
      rapidTrigger: false,
      knob: false,
      backlightLabel: "RGB 백라이트",
      softwareLabel: "제조사 소프트웨어(AULA 드라이버)",
      softwareTier: 0.5,
      batteryLabel: "내장 8000mAh",
      warrantyLabel: null,
      warrantyTier: 0,
      origin: "overseas",
      originLabel: "해외구매(국내 정품 A/S 제한)",
      weightG: 1023,
      summary: "기계식 · 99키 · 3모드 · 가스켓 · 핫스왑 · 8000mAh",
      source: "다나와 32064938 스펙 · 제조사 가스켓·흡음재 표기(2026-12-30)",
    },
  },
  {
    id: "aula-f87-pro",
    category: "keyboard",
    name: "AULA F87 Pro 유무선 기계식 (인디고 블랙 한글, 황축 V3)",
    maker: "AULA",
    claims: ["3모드", "텐키리스 87키", "REOBOG 황축 V3 34g", "가스켓", "5층 흡음재", "핫스왑", "PBT 이중사출", "4000mAh"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 61437491(갱신 2026-12-03)·EPOMAKER×AULA 제조사 스펙 — 3모드·87키·REOBOG 황축 V3(리니어 34g)·가스켓 마운트·5층 흡음재(IXPE·PORON)·스위치 교체형(3·5핀)·PBT 이중사출·RGB·한/영 정각·4000mAh·1000Hz·916g · 펀키스·쿠팡·SSG.COM·신세계몰·롯데ON·YES24 62,000원 무료배송",
    },
    offers: [{ label: "텐키리스 87키 · 62,000원 무료배송", price: 62000, size: 1, primary: true }],
    shops: [
      { shop: "펀키스", price: 62000, shipping: "무료배송", note: "최저가", url: danawaKeyboardShop("61437491", "TFB03", "129366369") },
      { shop: "SSG.COM", price: 62000, shipping: "무료배송", url: danawaKeyboardShop("61437491", "TN118", "1000609193754") },
      { shop: "신세계몰", price: 62000, shipping: "무료배송", url: danawaKeyboardShop("61437491", "ED901", "1000609193754") },
      { shop: "롯데ON", price: 62000, shipping: "무료배송", url: danawaKeyboardShop("61437491", "EE309", "LO2521533356") },
      { shop: "쿠팡", price: 62000, shipping: "무료배송", url: "https://prod.danawa.com/info/?pcode=61437491" },
    ],
    note:
      "다나와 스펙에는 가스켓 표기가 없었지만 제조사(EPOMAKER×AULA) 상품 설명에서 가스켓 마운트·5층 흡음재(IXPE·PORON)·3·5핀 핫스왑을 확인했습니다. 펀키스·쿠팡·SSG·신세계몰·롯데ON 모두 62,000원이고, 저소음 피치축 V2·솜사탕축은 67,000원입니다. 4000mAh·PBT 이중사출·한글 각인.",
    tags: ["typing"],
    buyUrl: "https://prod.danawa.com/info/?pcode=61437491",
    imageUrl: "https://image3.compuzone.co.kr/img/product_img/2024/0711/1159914/1159914_600.jpg",
    imageAlt: "AULA F87 Pro 인디고 블랙 유무선 기계식 키보드",
    imageCredit: "제조사 제공 · 컴퓨존",
    imageScale: 2.31,
    keyboard: {
      kind: "mechanical",
      kindLabel: "기계식 · REOBOG 황축 V3(리니어 34g)",
      layoutLabel: "텐키리스 87키",
      keys: 87,
      connectLabel: "3모드(유선+2.4GHz+BT 5.0)",
      modes: ["wired", "2.4g", "bt"],
      housingLabel: "플라스틱(ABS)",
      housingTier: 0.25,
      structureLabel: "가스켓 마운트 · 5층 흡음재(IXPE·PORON)",
      structureTier: 3.25,
      keycapLabel: "PBT 이중사출",
      keycapTier: 1,
      hotswap: true,
      pollingHz: 1000,
      rapidTrigger: false,
      knob: false,
      backlightLabel: "RGB 백라이트",
      softwareLabel: "제조사 소프트웨어(AULA 드라이버)",
      softwareTier: 0.5,
      batteryLabel: "내장 4000mAh",
      warrantyLabel: null,
      warrantyTier: 0,
      origin: "domestic",
      originLabel: "국내 정품(한글 각인 · KC R-R-Brt-F87Pro)",
      weightG: 916,
      summary: "기계식 · 87키 · 3모드 · 가스켓 · 5층 흡음재 · 핫스왑 · 4000mAh",
      source: "다나와 61437491 스펙 · EPOMAKER×AULA 제조사 스펙(2026-12-30)",
    },
  },
  {
    id: "logitech-mx-keys-s",
    category: "keyboard",
    name: "로지텍 MX Keys S 무선 키보드 (정품, 그라파이트)",
    maker: "로지텍(Logitech)",
    claims: ["정품", "무선 펜타그래프", "풀배열 108키", "블루투스+로지볼트", "단색 백라이트", "내장 배터리", "사무용"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 20437697(갱신 2026-12-26) — 무선 펜타그래프·108키·블루투스+로지볼트(3대 멀티페어링)·내장 배터리(USB-C 충전)·단색 백라이트·멀티미디어·430×132×21mm·810g·1년 보증 · 쿠팡 141,700원 무료배송(컴오아시스 156,700원 + 배송비 4,000원 = 160,700원, 11번가 162,240원 + 배송비 3,000원 = 165,240원, 롯데ON 165,620원) · 에누리 최저 162,240원(카드가 제외)",
    },
    offers: [{ label: "풀배열 108키 · 쿠팡 141,700원 무료배송", price: 141700, size: 1, primary: true }],
    shops: [
      { shop: "쿠팡", price: 141700, shipping: "무료배송", note: "최저가", url: danawaKeyboardShop("20437697", "TP40F", "I19144593701") },
      { shop: "컴오아시스", price: 160700, shipping: "156,700원 + 배송비 4,000원", url: danawaKeyboardShop("20437697", "PV203", "5676619217") },
      { shop: "11번가", price: 165240, shipping: "162,240원 + 배송비 3,000원", url: danawaKeyboardShop("20437697", "TH201", "9644807944") },
      { shop: "롯데ON", price: 165620, shipping: "무료배송", url: danawaKeyboardShop("20437697", "EE309", "LH0061069567") },
      { shop: "GS SHOP", price: 169000, shipping: "무료배송", url: danawaKeyboardShop("20437697", "ED908", "1080280374") },
    ],
    note:
      "쿠팡 141,700원이 최저이고 에누리 최저(162,240원)·다나와 2위 이하(156,700원~)와 2만 원 가까이 차이 납니다. 바닥가·SEOSA 가격 추적에서도 12-30 쿠팡가 141,700원을 확인했습니다. 로우프로파일 펜타그래프에 손을 가까이 대면 켜지는 단색 백라이트·로지볼트 3대 멀티페어링·스마트 액션을 갖춘 사무용 최상급 라인입니다.",
    tags: ["office"],
    buyUrl: "https://prod.danawa.com/info/?pcode=20437697",
    imageUrl: "https://resource.logitech.com/c_fill,w_1200,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keys-s/product-gallery/graphite/mx-keys-s-keyboard-3qtr-graphite-kor.png",
    imageAlt: "로지텍 MX Keys S 무선 키보드 그라파이트",
    imageCredit: "제조사 제공 · 로지텍",
    imageScale: 1.5,
    keyboard: {
      kind: "scissor",
      kindLabel: "펜타그래프(로우프로파일 사무용)",
      layoutLabel: "풀배열 108키",
      keys: 108,
      connectLabel: "블루투스 + 로지볼트 · 3대 멀티페어링",
      modes: ["2.4g", "bt"],
      housingLabel: "플라스틱(상판 재질 미표기)",
      housingTier: 0.25,
      structureLabel: "로우프로파일 펜타그래프 · 단색 백라이트 · 인체공학 설계",
      structureTier: 2.75,
      keycapLabel: "미표기",
      keycapTier: 0.5,
      hotswap: false,
      pollingHz: null,
      rapidTrigger: false,
      knob: false,
      backlightLabel: "단색 백라이트(근접 센서)",
      softwareLabel: "로지텍 소프트웨어(Logi Options+ · 스마트 액션)",
      softwareTier: 0.5,
      batteryLabel: "내장 배터리(USB-C 충전 · 용량 미표기)",
      warrantyLabel: "1년 보증",
      warrantyTier: 0.25,
      origin: "domestic",
      originLabel: "국내 정품",
      weightG: 810,
      summary: "펜타그래프 · 풀배열 108키 · 블루투스+로지볼트 · 단색 백라이트 · 810g",
      source: "다나와 20437697 스펙(2026-12-30)",
    },
  },
  {
    id: "lofree-flow2-84",
    category: "keyboard",
    name: "로프리 FLOW 2 84 로우프로파일 기계식 (해외구매)",
    maker: "로프리(Lofree)",
    claims: ["해외구매(국내 정품 A/S 제한)", "CNC 풀알루미늄", "가스켓", "3모드", "미니 84키", "핫스왑", "VIA/QMK", "PBT+PC 키캡", "3000mAh"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 98762945(갱신 2026-09-15)·로프리 공식·에누리 138713081 — CNC 알루미늄 유니바디·캔틸레버 가스켓·5층 흡음재·로우프로파일 기계식(Lofree×Kailh Cloud)·핫스왑(전용 핀)·VIA/QMK·3모드(유선+2.4GHz+BT 5.3)·PBT+PC 이중사출·터치바·백라이트·3000mAh·1000Hz·745g · 쿠팡 144,540원 무료배송(이마트몰·SSG·신세계몰 151,230원, 롯데ON 157,590원)",
    },
    offers: [{ label: "미니 84키 · 쿠팡 144,540원 무료배송", price: 144540, size: 1, primary: true }],
    shops: [
      { shop: "쿠팡", price: 144540, shipping: "무료배송", note: "최저가", url: danawaKeyboardShop("98762945", "TP40F", "I28228146508") },
      { shop: "이마트몰", price: 151230, shipping: "무료배송", url: danawaKeyboardShop("98762945", "EE311", "1000734691688") },
      { shop: "SSG.COM", price: 151230, shipping: "무료배송", url: danawaKeyboardShop("98762945", "TN118", "1000734691688") },
      { shop: "신세계몰", price: 151230, shipping: "무료배송", url: danawaKeyboardShop("98762945", "ED901", "1000734691688") },
      { shop: "롯데ON", price: 157590, shipping: "무료배송", url: danawaKeyboardShop("98762945", "EE309", "LO2559071111") },
    ],
    note:
      "해외구매라 국내 정품 A/S가 제한됩니다. 알루미늄 원판을 CNC 가공한 유니바디에 가스켓 마운트·5층 흡음재·VIA/QMK 리맵·측면 터치바를 갖춘 디자인 라인입니다. 핫스왑은 로프리×카일 로우프로파일 전용 핀만 맞고 일반 MX 스위치는 들어가지 않습니다. 다나와 가격 갱신일이 2026-09-15이고 에누리 최저는 151,230원이라, 결제 전 판매처 가격을 확인하세요.",
    tags: ["typing"],
    buyUrl: "https://prod.danawa.com/info/?pcode=98762945",
    imageUrl: "https://img.danuri.io/catalog-image/945/762/098/f97b75ce365343238753e11e7a3ac109.webp",
    imageAlt: "로프리 FLOW 2 84 로우프로파일 기계식 키보드",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.18,
    keyboard: {
      kind: "mechanical",
      kindLabel: "기계식(로우프로파일) · Lofree×Kailh Cloud(Pulse·Surfer·Void)",
      layoutLabel: "미니 75% 84키",
      keys: 84,
      connectLabel: "3모드(유선+2.4GHz+BT 5.3)",
      modes: ["wired", "2.4g", "bt"],
      housingLabel: "CNC 풀알루미늄 유니바디",
      housingTier: 1,
      structureLabel: "가스켓 마운트(캔틸레버) · 5층 흡음재 · PC 플레이트",
      structureTier: 4,
      keycapLabel: "PBT+PC 이중사출(백라이트 투과)",
      keycapTier: 1,
      hotswap: true,
      pollingHz: 1000,
      rapidTrigger: false,
      knob: true,
      backlightLabel: "화이트 백라이트",
      softwareLabel: "VIA/QMK",
      softwareTier: 1,
      batteryLabel: "내장 3000mAh",
      warrantyLabel: null,
      warrantyTier: 0,
      origin: "overseas",
      originLabel: "해외구매(국내 정품 A/S 제한)",
      weightG: 745,
      summary: "CNC 풀알루 · 가스켓 · 5층 흡음재 · VIA/QMK · 3모드 · 3000mAh",
      source: "다나와 98762945 · 로프리 공식 스펙(2026-12-30)",
    },
  },
  {
    id: "leopold-fc750rbt-pd",
    category: "keyboard",
    name: "레오폴드 FC750RBT PD 화이트민트 한글 (갈축)",
    maker: "레오폴드(Leopold)",
    claims: ["텐키리스 87키", "유선+블루투스 5.1", "체리 MX 갈축 45g", "PBT 이중사출", "흡음재", "한/영 정각", "1000g"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 17079821·에누리 — 유선+BT 5.1·87키·체리 MX 갈축(넌클릭 45g)·흡음재·스텝스컬쳐2·스테빌라이저·PBT 이중사출·한/영 정각·AAA형 2개·KC R-R-LEO-FC750RBT·1000g · 리썬즈몰 145,000원 무료배송(메이드시스템 143,950원 + 배송비 2,500원 = 146,450원, 11번가 144,720원 + 배송비 3,000원 = 147,720원, SSG·신세계몰 145,130원 + 배송비 2,500원 = 147,630원)",
    },
    offers: [{ label: "텐키리스 87키 · 리썬즈몰 145,000원 무료배송", price: 145000, size: 1, primary: true }],
    shops: [
      { shop: "리썬즈몰", price: 145000, shipping: "무료배송", note: "최저가(배송비 포함)", url: danawaKeyboardShop("17079821", "TZB5F", "13878208969") },
      { shop: "메이드시스템", price: 146450, shipping: "143,950원 + 배송비 2,500원", url: danawaKeyboardShop("17079821", "PY405", "118115") },
      { shop: "11번가", price: 147720, shipping: "144,720원 + 배송비 3,000원", url: danawaKeyboardShop("17079821", "TH201", "9610381156") },
      { shop: "SSG.COM", price: 147630, shipping: "145,130원 + 배송비 2,500원", url: danawaKeyboardShop("17079821", "TN118", "1000814568276") },
      { shop: "신세계몰", price: 147630, shipping: "145,130원 + 배송비 2,500원", url: danawaKeyboardShop("17079821", "ED901", "1000814568276") },
    ],
    note:
      "다나와 ‘최저가’는 배송비 별도인 메이드시스템 143,950원(+2,500원 = 146,450원)이지만, 배송비 포함으로 보면 리썬즈몰 145,000원 무료배송이 가장 쌉니다. 체리 MX 갈축·흡음재·PBT 이중사출·한글 각인의 국내 정품이고, 핫스왑·백라이트는 없습니다. 적축은 148,320원입니다.",
    tags: ["typing", "office"],
    buyUrl: "https://prod.danawa.com/info/?pcode=17079821",
    imageUrl: "https://img.danuri.io/catalog-image/821/079/017/7101c3044cd04b2faf9ddb8f31a7582c.jpg",
    imageAlt: "레오폴드 FC750RBT PD 화이트민트 기계식 키보드",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 2.42,
    keyboard: {
      kind: "mechanical",
      kindLabel: "기계식 · 체리 MX 갈축(넌클릭 45g)",
      layoutLabel: "텐키리스 87키",
      keys: 87,
      connectLabel: "유선 + 블루투스 5.1",
      modes: ["wired", "bt"],
      housingLabel: "플라스틱",
      housingTier: 0.25,
      structureLabel: "흡음재 · 스텝스컬쳐2 · 스테빌라이저",
      structureTier: 1.75,
      keycapLabel: "PBT 이중사출",
      keycapTier: 1,
      hotswap: false,
      pollingHz: null,
      rapidTrigger: false,
      knob: false,
      backlightLabel: null,
      softwareLabel: "없음(소프트웨어 미표기)",
      softwareTier: 0,
      batteryLabel: "AAA형 2개",
      warrantyLabel: null,
      warrantyTier: 0,
      origin: "domestic",
      originLabel: "국내 정품(한글 각인 · KC R-R-LEO-FC750RBT)",
      weightG: 1000,
      summary: "기계식 체리 MX 갈축 · 87키 · 유선+BT 5.1 · 흡음재 · PBT 이중사출",
      source: "다나와 17079821 스펙(2026-12-30)",
    },
  },
  {
    id: "logitech-mx-mechanical",
    category: "keyboard",
    name: "로지텍 MX Mechanical 무선 기계식 (정품, 적축)",
    maker: "로지텍(Logitech)",
    claims: ["정품", "무선 로우프로파일 기계식", "풀배열 110키", "카일 적축 43g", "블루투스+로지볼트", "단색 백라이트", "내장 배터리"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 77016551(갱신 2026-12-20) — 무선 기계식 로우프로파일(LP)·110키·카일 적축(리니어 43g)·블루투스 3.0+로지볼트·내장 배터리·단색 백라이트·ABS·한/영 정각·434×132×26mm·828g·1년 보증 · 쿠팡 146,890원 무료배송(11번가 159,580원, G마켓 159,590원, 옥션 167,370원, 컴오아시스 178,990원 + 배송비 4,000원 = 182,990원)",
    },
    offers: [{ label: "풀배열 110키 · 쿠팡 146,890원 무료배송", price: 146890, size: 1, primary: true }],
    shops: [
      { shop: "쿠팡", price: 146890, shipping: "무료배송", note: "최저가", url: danawaKeyboardShop("77016551", "TP40F", "I24885756993") },
      { shop: "11번가", price: 159580, shipping: "무료배송", url: danawaKeyboardShop("77016551", "TH201", "9792222601") },
      { shop: "G마켓", price: 159590, shipping: "무료배송", url: danawaKeyboardShop("77016551", "EE128", "4390810472") },
      { shop: "옥션", price: 167370, shipping: "무료배송", url: danawaKeyboardShop("77016551", "EE715", "F727269209") },
      { shop: "컴오아시스", price: 182990, shipping: "178,990원 + 배송비 4,000원", url: danawaKeyboardShop("77016551", "PV203", "5749615442") },
    ],
    note:
      "쿠팡 146,890원이 11번가·G마켓(159,580원)보다 1만 원 넘게 쌉니다. 로우프로파일 카일 적축에 단색 백라이트·로지볼트 멀티페어링을 갖춘 사무·기계식 절충 모델이지만 키캡은 ABS이고, 갈축은 178,650원입니다.",
    tags: ["office", "typing"],
    buyUrl: "https://prod.danawa.com/info/?pcode=77016551",
    imageUrl: "https://resource.logitech.com/c_fill,w_1200,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-mechanical/migration-assets-for-delorean-2025/gallery/mx-mechanical-top-view-graphite-kor.png",
    imageAlt: "로지텍 MX Mechanical 무선 기계식 키보드 그라파이트",
    imageCredit: "제조사 제공 · 로지텍",
    imageScale: 1.44,
    keyboard: {
      kind: "mechanical",
      kindLabel: "기계식(로우프로파일) · 카일 적축(리니어 43g)",
      layoutLabel: "풀배열 110키",
      keys: 110,
      connectLabel: "블루투스 3.0 + 로지볼트 · 3대 멀티페어링",
      modes: ["2.4g", "bt"],
      housingLabel: "플라스틱(비키스타일)",
      housingTier: 0.25,
      structureLabel: "로우프로파일 기계식 · 단색 백라이트",
      structureTier: 2.25,
      keycapLabel: "ABS",
      keycapTier: 0.5,
      hotswap: false,
      pollingHz: null,
      rapidTrigger: false,
      knob: false,
      backlightLabel: "단색 백라이트",
      softwareLabel: "로지텍 소프트웨어(Logi Options+)",
      softwareTier: 0.5,
      batteryLabel: "내장 배터리(USB-C 충전 · 용량 미표기)",
      warrantyLabel: "1년 보증",
      warrantyTier: 0.25,
      origin: "domestic",
      originLabel: "국내 정품",
      weightG: 828,
      summary: "기계식 로우프로파일 · 110키 · 블루투스+로지볼트 · 단색 백라이트 · ABS",
      source: "다나와 77016551 스펙(2026-12-30)",
    },
  },
  {
    id: "keychron-v1-ultra-8k",
    category: "keyboard",
    name: "키크론 V1 Ultra 8K 유무선 기계식 레트로 (저소음 바나나축)",
    maker: "키크론(Keychron)",
    claims: ["3모드", "75% 81키", "8000Hz", "가스켓", "핫스왑", "노브", "PBT 이중사출", "4000mAh", "ZMK/Launcher", "2년 보증"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 106458284(갱신 2026-12-18)·키크론 공식 — 3모드(유선+2.4GHz+BT 5.3)·81키·8000Hz·가스켓 마운트·PC 플레이트·흡음재·스위치 교체형·노브(다이얼)·RGB·PBT 이중사출(OSA)·한/영 정각·내장 4000mAh·770g·2년 보증 · 쿠팡 158,500원 무료배송(키크론 공식 브랜드스토어 159,000원, G마켓·옥션 177,660원, 11번가 180,880원)",
    },
    offers: [{ label: "75% 81키 · 쿠팡 158,500원 무료배송", price: 158500, size: 1, primary: true }],
    shops: [
      { shop: "쿠팡", price: 158500, shipping: "무료배송", note: "최저가", url: danawaKeyboardShop("106458284", "TP40F", "I28489666159") },
      { shop: "키크론 공식 브랜드스토어", price: 159000, shipping: "무료배송", url: danawaKeyboardShop("106458284", "TT5382", "12977616871") },
      { shop: "G마켓", price: 177660, shipping: "무료배송", url: danawaKeyboardShop("106458284", "EE128", "4671048244") },
      { shop: "옥션", price: 177660, shipping: "무료배송", url: danawaKeyboardShop("106458284", "EE715", "F478959427") },
      { shop: "11번가", price: 180880, shipping: "무료배송", url: danawaKeyboardShop("106458284", "TH201", "9093507564") },
    ],
    note:
      "다나와 스펙에 없던 리맵 소프트웨어는 키크론 공식 페이지에서 ZMK 펌웨어·키크론 Launcher 웹앱으로 확인했습니다(공식 기본 스위치는 Keychron Silk POM Banana·Red·Brown이고, 국내 유통 구성은 저소음 바나나축 55g으로 표기됩니다). 가스켓·PC 플레이트·흡음재·8000Hz·노브·2년 보증을 갖춘 75% 커스텀 기계식입니다.",
    tags: ["typing"],
    buyUrl: "https://prod.danawa.com/info/?pcode=106458284",
    imageUrl: "https://img.danuri.io/catalog-image/284/458/106/62e1ea0f22fd42fb80c49dcff5832cd0.jpg",
    imageAlt: "키크론 V1 Ultra 8K 레트로 유무선 기계식 키보드",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 2.26,
    keyboard: {
      kind: "mechanical",
      kindLabel: "기계식 · 저소음 바나나축(넌클릭 55g)",
      layoutLabel: "미니 75% 81키",
      keys: 81,
      connectLabel: "3모드(유선+2.4GHz+BT 5.3)",
      modes: ["wired", "2.4g", "bt"],
      housingLabel: "플라스틱",
      housingTier: 0.25,
      structureLabel: "가스켓 마운트(더블 가스켓) · PC 플레이트 · 흡음재",
      structureTier: 3.25,
      keycapLabel: "PBT 이중사출(OSA)",
      keycapTier: 1,
      hotswap: true,
      pollingHz: 8000,
      rapidTrigger: false,
      knob: true,
      backlightLabel: "RGB 백라이트",
      softwareLabel: "ZMK 펌웨어 · 키크론 Launcher(VIA 계열)",
      softwareTier: 1,
      batteryLabel: "내장 4000mAh",
      warrantyLabel: "2년 보증",
      warrantyTier: 0.5,
      origin: "domestic",
      originLabel: "국내 정품",
      weightG: 770,
      summary: "기계식 · 75% 81키 · 3모드 · 가스켓 · 핫스왑 · 8000Hz · 노브 · 4000mAh · 2년 보증",
      source: "다나와 106458284 스펙 · 키크론 공식 스펙(2026-12-30)",
    },
  },
  {
    id: "nuphy-air75-v2",
    category: "keyboard",
    name: "NuPhy AIR75 V2 유무선 로우프로파일 기계식 (청축)",
    maker: "NuPhy",
    claims: ["3모드", "75% 84키", "알루미늄 프레임", "게이트론 로우프로파일 청축 65g", "QMK/VIA", "핫스왑", "PBT 염료승화", "4000mAh", "598g"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 31367474(갱신 2026-08-24)·NuPhy 공식 — 3모드(유선+2.4GHz+BT 5.1)·84키·게이트론 로우프로파일(KS-33) 청축(클릭 65g)·핫스왑·QMK/VIA·알루미늄 프레임·흡음재·RGB·PBT 염료승화·한/영 정각·내장 4000mAh·1000Hz·1ms·598g · 옥션·G마켓 179,000원 무료배송(이마트몰·SSG·신세계몰 189,000원) · 에누리 최저 179,000원",
    },
    offers: [{ label: "75% 84키 · 옥션·G마켓 179,000원 무료배송", price: 179000, size: 1, primary: true }],
    shops: [
      { shop: "옥션", price: 179000, shipping: "무료배송", note: "최저가", url: danawaKeyboardShop("31367474", "EE715", "E885594278") },
      { shop: "G마켓", price: 179000, shipping: "무료배송", url: danawaKeyboardShop("31367474", "EE128", "4307916932") },
      { shop: "이마트몰", price: 189000, shipping: "무료배송", url: danawaKeyboardShop("31367474", "EE311", "1000572988796") },
      { shop: "SSG.COM", price: 189000, shipping: "무료배송", url: danawaKeyboardShop("31367474", "TN118", "1000572988796") },
      { shop: "신세계몰", price: 189000, shipping: "무료배송", url: danawaKeyboardShop("31367474", "ED901", "1000572988796") },
    ],
    note:
      "QMK/VIA 지원과 핫스왑은 다나와 스펙에는 없고 NuPhy 공식(Air75 V2부터 모든 Air 시리즈 QMK/VIA·핫스왑)에서 확인했습니다. 알루미늄 프레임·598g 로우프로파일 디자인 라인이고, 청축은 클릭 65g으로 소리가 있는 축입니다(갈축은 품절). 다나와 가격 갱신일이 2026-08-24라 결제 전 판매처 재고·가격을 확인하세요.",
    tags: ["typing"],
    buyUrl: "https://prod.danawa.com/info/?pcode=31367474",
    imageUrl: "https://img.danuri.io/catalog-image/474/367/031/40b478fd38b24e65a7c50446ec0ef51e.jpeg",
    imageAlt: "NuPhy AIR75 V2 로우프로파일 기계식 키보드",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.35,
    keyboard: {
      kind: "mechanical",
      kindLabel: "기계식(로우프로파일) · 게이트론 청축(클릭 65g · KS-33)",
      layoutLabel: "미니 75% 84키",
      keys: 84,
      connectLabel: "3모드(유선+2.4GHz+BT 5.1)",
      modes: ["wired", "2.4g", "bt"],
      housingLabel: "알루미늄 프레임(하우징 본체 플라스틱)",
      housingTier: 0.75,
      structureLabel: "로우프로파일 전용 설계 · 흡음재 · 핫스왑",
      structureTier: 2.75,
      keycapLabel: "PBT 염료승화",
      keycapTier: 1,
      hotswap: true,
      pollingHz: 1000,
      rapidTrigger: false,
      knob: false,
      backlightLabel: "RGB 백라이트(측면 라이트바)",
      softwareLabel: "QMK/VIA",
      softwareTier: 1,
      batteryLabel: "내장 4000mAh",
      warrantyLabel: null,
      warrantyTier: 0,
      origin: "domestic",
      originLabel: "국내 유통(KC R-R-N1c-AIRV2)",
      weightG: 598,
      summary: "로우프로파일 기계식 · 75% 84키 · 3모드 · 알루미늄 프레임 · QMK/VIA · 핫스왑",
      source: "다나와 31367474 스펙 · NuPhy 공식 스펙(2026-12-30)",
    },
  },
  {
    id: "razer-huntsman-v3-pro-tkl-8k",
    category: "keyboard",
    name: "레이저 Huntsman V3 Pro TKL 8K KR (정품)",
    maker: "Razer",
    claims: ["정품(KR)", "광축(아날로그 Gen-2)", "텐키리스 84키", "래피드트리거", "8000Hz", "PBT 이중사출", "알루미늄 상판", "2년 보증"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 100699388·Razer — 유선·84키·Razer Analog Optical Switch Gen-2(광축 40g)·래피드트리거·Snap Tap·0.1~4.0mm 감도·8000Hz·0.125ms·RGB(Chroma)·다이얼·5052 알루미늄 상판·케이스 흡음재·PBT 이중사출·한/영 정각·탈착식 손목받침대·932g·2년 보증 · 쿠팡 279,000원 무료배송(레이저코리아 스토어 289,000원, 옥션·롯데ON·11번가·SSG 329,000원)",
    },
    offers: [{ label: "텐키리스 84키 · 쿠팡 279,000원 무료배송", price: 279000, size: 1, primary: true }],
    shops: [
      { shop: "쿠팡", price: 279000, shipping: "무료배송", note: "최저가", url: danawaKeyboardShop("100699388", "TP40F", "I27043382280") },
      { shop: "레이저코리아 스토어", price: 289000, shipping: "무료배송", url: danawaKeyboardShop("100699388", "TZ41C8", "13461865479") },
      { shop: "옥션", price: 329000, shipping: "무료배송", url: danawaKeyboardShop("100699388", "EE715", "F635523061") },
      { shop: "롯데ON", price: 329000, shipping: "무료배송", url: danawaKeyboardShop("100699388", "EE309", "LO2580281456") },
      { shop: "11번가", price: 329000, shipping: "무료배송", url: danawaKeyboardShop("100699388", "TH201", "9390083084") },
    ],
    note:
      "알루미늄 상판·흡음재·아날로그 광축은 Razer 공식·리뷰에서 확인했습니다(다나와 스펙표에는 소재 표기 없음). 유선 전용이지만 8000Hz·래피드트리거·0.1~4.0mm 감도 조절·Snap Tap을 갖춘 게이밍 고성능 라인이고 2년 보증이 붙습니다. 쿠팡 279,000원이 최저, 레이저코리아 스토어는 289,000원입니다.",
    tags: ["typing"],
    buyUrl: "https://prod.danawa.com/info/?pcode=100699388",
    imageUrl: "https://img.danuri.io/catalog-image/388/699/100/444dd1538aa640789efe1f612b65874d.jpg",
    imageAlt: "레이저 Huntsman V3 Pro TKL 8K 게이밍 키보드",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.39,
    keyboard: {
      kind: "optical",
      kindLabel: "광축(아날로그) · Razer Analog Optical Switch Gen-2(40g)",
      layoutLabel: "텐키리스 84키",
      keys: 84,
      connectLabel: "유선(USB-C 탈착식)",
      modes: ["wired"],
      housingLabel: "5052 알루미늄 상판 + 플라스틱 하부",
      housingTier: 0.75,
      structureLabel: "아날로그 광축 · 케이스 흡음재(EPDM·EVA) · 윤활 스테빌라이저",
      structureTier: 2.25,
      keycapLabel: "PBT 이중사출",
      keycapTier: 1,
      hotswap: false,
      pollingHz: 8000,
      rapidTrigger: true,
      knob: true,
      backlightLabel: "RGB(Chroma)",
      softwareLabel: "Razer Synapse 4(감도·래피드트리거 설정)",
      softwareTier: 1,
      batteryLabel: "유선 전용",
      warrantyLabel: "2년 보증",
      warrantyTier: 0.5,
      origin: "domestic",
      originLabel: "국내 정품(KR · KC R-R-RAZ-RZ03-0552)",
      weightG: 932,
      summary: "아날로그 광축 · 84키 · 래피드트리거 · 8000Hz · 알루미늄 상판 · 2년 보증",
      source: "다나와 100699388 스펙 · Razer 공식(2026-12-30)",
    },
  },
  {
    id: "wooting-80he",
    category: "keyboard",
    name: "Wooting 80HE 자석축(Hall) 유선 게이밍 (해외구매, 플라스틱)",
    maker: "Wooting",
    claims: ["해외구매(국내 정품 A/S 제한)", "자석축(Hall)", "래피드트리거", "8000Hz", "가스켓", "핫스왑", "80% 84키", "PBT 이중사출"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 56059988(갱신 2026-11-03)·Wooting 공식 — 유선·84키·Lekker L60 V2 자석축(Hall effect)·래피드트리거·0.1~4.0mm 아날로그 감도·8000Hz·0.125ms·가스켓 마운트·PC 플레이트·흡음재·핫스왑(호환 자석축)·PCR ABS 케이스·PBT 이중사출·RGB·790g · 이투고 365,000원 무료배송(옥션·G마켓 371,600원 + 배송비 3,000원 = 374,600원) · 에누리 최저 365,000원(이투고)",
    },
    offers: [{ label: "80% 84키 · 이투고 365,000원 무료배송", price: 365000, size: 1, primary: true }],
    shops: [
      { shop: "이투고", price: 365000, shipping: "무료배송", note: "최저가", url: danawaKeyboardShop("56059988", "TS72CC", "13805239283") },
      { shop: "옥션", price: 374600, shipping: "371,600원 + 배송비 3,000원", url: danawaKeyboardShop("56059988", "EE715", "F704278755") },
      { shop: "G마켓", price: 374600, shipping: "371,600원 + 배송비 3,000원", url: danawaKeyboardShop("56059988", "EE128", "4896094557") },
    ],
    note:
      "해외구매라 국내 정품 A/S가 제한됩니다. 다나와는 접점 방식을 ‘기계식’으로 분류하지만 실제로는 자석(Hall) 축의 아날로그 무접점 방식이고, 핫스왑·가스켓 마운트는 Wooting 공식·리뷰에서 확인했습니다. 플라스틱(PCR ABS) 케이스 790g 모델이며 징크 알루미늄 케이스는 별도 고가 구성입니다. Wootility에서 키별 감도·래피드트리거를 설정합니다.",
    tags: ["typing"],
    buyUrl: "https://prod.danawa.com/info/?pcode=56059988",
    imageUrl: "https://img.danuri.io/catalog-image/988/059/056/65bf12873d284759a11bd6c5e535f19a.jpg",
    imageAlt: "Wooting 80HE 자석축 게이밍 키보드",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 2.8,
    keyboard: {
      kind: "hall",
      kindLabel: "자석축(Hall effect) · Lekker L60 V2(60g)",
      layoutLabel: "80% 84키",
      keys: 84,
      connectLabel: "유선(USB-C)",
      modes: ["wired"],
      housingLabel: "플라스틱(PCR ABS)",
      housingTier: 0.25,
      structureLabel: "가스켓 마운트 · PC 플레이트 · 흡음재 · 핫스왑(호환 자석축)",
      structureTier: 3.25,
      keycapLabel: "PBT 이중사출",
      keycapTier: 1,
      hotswap: true,
      pollingHz: 8000,
      rapidTrigger: true,
      knob: false,
      backlightLabel: "RGB 백라이트",
      softwareLabel: "Wootility(키별 감도·래피드트리거 설정)",
      softwareTier: 1,
      batteryLabel: "유선 전용",
      warrantyLabel: null,
      warrantyTier: 0,
      origin: "overseas",
      originLabel: "해외구매(국내 정품 A/S 제한)",
      weightG: 790,
      summary: "자석축(Hall) · 80% 84키 · 래피드트리거 · 8000Hz · 가스켓 · 핫스왑 · 유선",
      source: "다나와 56059988 스펙 · Wooting 공식(2026-12-30)",
    },
  },
  {
    id: "realforce-r3-bt",
    category: "keyboard",
    name: "Topre REALFORCE R3 BT 유무선 그레이 블루 한글 (30g)",
    maker: "Topre(REALFORCE)",
    claims: ["국내 정품(한글)", "정전용량 무접점", "풀배열 108키", "30g 균등", "PBT 염료승화", "유선+BT 5.0", "APC·저소음", "1600g"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 28418198(갱신 2026-10-07)·에누리 111638739(갱신 2026-12-30) — 유선+BT 5.0·108키·정전용량 무접점 30g 균등·스텝스컬쳐2·PBT 염료승화·한/영 정각·멀티페어링·S/W 매크로·KC R-R-Tpr-R3H·1600g · 메이플로스 460,000원 무료배송(판매명 [국내정발] 리얼포스 R3BT APC 저소음 그레이 블루) · 해외 R3HB13 403,500원(11번가)",
    },
    offers: [{ label: "풀배열 108키 · 메이플로스 460,000원 무료배송", price: 460000, size: 1, primary: true }],
    shops: [
      { shop: "메이플로스", price: 460000, shipping: "무료배송", note: "최저가(국내 정발 1곳)", url: "https://prod.danawa.com/info/?pcode=28418198" },
    ],
    note:
      "국내 정발(한글 각인·APC·저소음 표기) 국내 정품이 메이플로스 460,000원 1곳에서 팔립니다. 해외구매 R3HB13(영문 각인·30g)은 11번가 403,500원이지만 국내 정품 A/S가 제한됩니다. 30g 균등 정전용량 무접점에 PBT 염료승화 키캡·108키 풀배열·블루투스 5.0을 갖췄고, 백라이트·핫스왑은 없습니다. 배터리 방식은 다나와 스펙에 표기되지 않아 해외 R3HB13의 AAA형 2개 기준으로 적었습니다.",
    tags: ["office"],
    buyUrl: "https://prod.danawa.com/info/?pcode=28418198",
    imageUrl: "https://img.danuri.io/catalog-image/198/418/028/a90546812db944439a71bf68b24c4fbc.jpg",
    imageAlt: "REALFORCE R3 BT 그레이 블루 무접점 키보드",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 2.56,
    keyboard: {
      kind: "capacitive",
      kindLabel: "정전용량 무접점(Topre) · 30g 균등",
      layoutLabel: "풀배열 108키",
      keys: 108,
      connectLabel: "유선 + 블루투스 5.0(멀티페어링)",
      modes: ["wired", "bt"],
      housingLabel: "플라스틱",
      housingTier: 0.25,
      structureLabel: "정전용량 무접점 · 스텝스컬쳐2 · APC(감도 4단계)",
      structureTier: 4,
      keycapLabel: "PBT 염료승화",
      keycapTier: 1,
      hotswap: false,
      pollingHz: null,
      rapidTrigger: false,
      knob: false,
      backlightLabel: null,
      softwareLabel: "전용 소프트웨어(S/W 매크로)",
      softwareTier: 0.5,
      batteryLabel: "건전지형(AAA형 2개 · 해외 R3HB13 표기 기준)",
      warrantyLabel: null,
      warrantyTier: 0,
      origin: "domestic",
      originLabel: "국내 정품(한글 각인 · KC R-R-Tpr-R3H)",
      weightG: 1600,
      summary: "정전용량 무접점 30g · 풀배열 108키 · 유선+BT 5.0 · PBT 염료승화 · APC",
      source: "다나와 28418198 · 에누리 111638739 스펙(2026-12-30)",
    },
  },
  {
    id: "hhkb-hybrid-type-s",
    category: "keyboard",
    name: "PFU HHKB Professional HYBRID Type-S (해외구매, 블랙 무각 PD-KB800BNS)",
    maker: "PFU(HHKB)",
    claims: ["해외구매(국내 정품 A/S 제한)", "정전용량 무접점 Type-S", "60키", "45g", "저소음 Type-S", "유선+BT 4.2", "540g"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-30 확인 · 다나와 13320614(갱신 2026-04-22)·에누리 102086786(갱신 2026-12-30)·PFU 공식 — 유선+BT 4.2·60키·정전용량 무접점 45g·Type-S 저소음 구조·AA형 2개·무각·멀티페어링·540g · G마켓 496,000원 무료배송(에누리 해외구매 496,000원) · PD-KB800BS 영문 각인 에누리 해외구매 469,110원",
    },
    offers: [{ label: "미니 60키 · G마켓 496,000원 무료배송", price: 496000, size: 1, primary: true }],
    shops: [
      { shop: "G마켓", price: 496000, shipping: "무료배송", note: "최저가", url: danawaKeyboardShop("13320614", "EE128", "3569479211") },
    ],
    note:
      "해외구매라 국내 정품 A/S가 제한됩니다. 국내 정식 판매가 거의 없어 해외구매로만 팔리고, PD-KB800BS(영문 각인)는 에누리 해외구매 469,110원, 블랙 무각 PD-KB800BNS는 496,000원(에누리·G마켓)입니다. Type-S는 저소음 구조의 상위 모델이고 60키 컴팩트 배열이라 방향키·숫자키는 FN 레이어로 씁니다. AA 건전지 2개로 약 3개월 동작합니다.",
    tags: ["typing"],
    buyUrl: "https://prod.danawa.com/info/?pcode=13320614",
    imageUrl: "https://img.danuri.io/catalog-image/614/320/013/8b08e0e8e343458a95a9c0cfa3537c16.jpg",
    imageAlt: "HHKB Professional HYBRID Type-S 블랙 무각 키보드",
    imageCredit: "제조사 제공 · 다나와",
    imageScale: 1.92,
    keyboard: {
      kind: "capacitive",
      kindLabel: "정전용량 무접점(Topre) · 45g · Type-S 저소음",
      layoutLabel: "미니 60키",
      keys: 60,
      connectLabel: "유선 + 블루투스 4.2(멀티페어링)",
      modes: ["wired", "bt"],
      housingLabel: "플라스틱",
      housingTier: 0.25,
      structureLabel: "정전용량 무접점 · Type-S 저소음 구조",
      structureTier: 4,
      keycapLabel: "PBT(염료승화)",
      keycapTier: 1,
      hotswap: false,
      pollingHz: null,
      rapidTrigger: false,
      knob: false,
      backlightLabel: null,
      softwareLabel: "없음(DIP 스위치 · 키맵 변경 기능)",
      softwareTier: 0,
      batteryLabel: "AA형 2개(약 3개월)",
      warrantyLabel: null,
      warrantyTier: 0,
      origin: "overseas",
      originLabel: "해외구매(국내 정품 A/S 제한)",
      weightG: 540,
      summary: "정전용량 무접점 45g Type-S · 60키 · 유선+BT 4.2 · 무각 · AA",
      source: "다나와 13320614 · 에누리 102086786 · PFU 공식(2026-12-30)",
    },
  },
  {
    id: "aula-s102-pink",
    category: "keyboard",
    name: "AULA S102 유선 키보드 (핑크, 108키 풀배열 · 저소음 멤브레인)",
    maker: "AULA",
    claims: ["핑크 컬러", "풀배열 108키", "저소음 멤브레인", "RGB 백라이트", "C타입 착탈식", "키스킨 기본 제공", "한/영 정각", "1년 보증"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-31 확인 · 다나와 106222214(가격갱신 2026.12.28)·에누리 142891921(갱신 2026-12-31) — 유선·멤브레인·108키·RGB 백라이트·스텝스컬쳐2·스테빌라이저·C타입 착탈식·ABS 레이저각인·한/영 정각·멀티미디어·키스킨·19키 동시입력·450.15×144.15×35.31mm·810g·1년 보증 · G마켓·펀키스·쿠팡·SSG·롯데ON·옥션·신세계몰·오늘의집·YES24 22,900원 무료배송(그레이·그린 옵션 같은 가격)",
    },
    offers: [{ label: "풀배열 108키 · 22,900원 무료배송", price: 22900, size: 1, primary: true }],
    shops: [
      { shop: "G마켓", price: 22900, shipping: "무료배송", note: "최저가", url: danawaKeyboardShop("106222214", "EE128", "4883628633") },
      { shop: "펀키스", price: 22900, shipping: "무료배송", url: danawaKeyboardShop("106222214", "TX3169", "13093354871") },
      { shop: "쿠팡", price: 22900, shipping: "무료배송", url: danawaKeyboardShop("106222214", "TP40F", "I27823231701") },
      { shop: "SSG.COM", price: 22900, shipping: "무료배송", url: danawaKeyboardShop("106222214", "TN118", "1000791391268") },
      { shop: "롯데ON", price: 22900, shipping: "무료배송", url: danawaKeyboardShop("106222214", "EE309", "LO2620518858") },
    ],
    note:
      "2026년 2월에 나온 핑크 풀배열 멤브레인 입문 모델입니다. 숫자키가 있는 108키에 RGB 백라이트·스텝스컬쳐2·C타입 착탈식 케이블·실리콘 키스킨까지 22,900원 무료배송이지만, 멤브레인이라 타건감·내구성은 기계식과 다르고 스위치 교체(핫스왑)·소프트웨어는 없습니다. 그래서 완성도 점수는 2.5점으로 낮게 나옵니다. 같은 가격에 핑크·그린·그레이 세 가지 색이 있고, 롯데카드 결제 시 21,530원 조건가가 뜨지만 카드 조건가는 순위에서 뺐습니다.",
    tags: ["design"],
    buyUrl: "https://prod.danawa.com/info/?pcode=106222214",
    imageUrl: "https://image3.compuzone.co.kr/img/product_img/2026/0212/1322189/1322189_600.jpg",
    imageAlt: "AULA S102 핑크 108키 풀배열 멤브레인 키보드",
    imageCredit: "제조사 제공 · 컴퓨존",
    imageScale: 2.23,
    keyboard: {
      kind: "membrane",
      color: "핑크",
      colorHex: "#F2A0B5",
      kindLabel: "멤브레인 · 저소음 러버돔",
      layoutLabel: "풀배열 108키",
      keys: 108,
      connectLabel: "유선(USB-C 착탈식)",
      modes: ["wired"],
      housingLabel: "플라스틱(ABS)",
      housingTier: 0.25,
      structureLabel: "멤브레인 · 스텝스컬쳐2 · 스테빌라이저(스페이스바)",
      structureTier: 0.75,
      keycapLabel: "ABS 레이저각인",
      keycapTier: 0.5,
      hotswap: false,
      pollingHz: null,
      rapidTrigger: false,
      knob: false,
      backlightLabel: "RGB 백라이트",
      softwareLabel: "없음(소프트웨어 미표기)",
      softwareTier: 0,
      batteryLabel: "유선 전용",
      warrantyLabel: "1년 보증",
      warrantyTier: 0.25,
      origin: "domestic",
      originLabel: "국내 정품(펀키스 · KC R-R-Brt-S102)",
      weightG: 810,
      summary: "멤브레인 · 풀배열 108키 · 유선 · RGB 백라이트 · 키스킨",
      source: "다나와 106222214 · 에누리 142891921 스펙(2026-12-31)",
    },
  },
  {
    id: "freeflow-ak39-matcha",
    category: "keyboard",
    name: "프리플로우 Archon AK39 유무선 펜타그래프 키보드 (말차라떼, 108키 풀배열)",
    maker: "프리플로우(Freeflow)",
    claims: ["말차라떼 컬러", "풀배열 108키", "저소음 펜타그래프", "3모드(유선+2.4GHz+BT 5.1)", "멀티페어링", "키스킨 기본 제공", "1000mAh", "1년 보증"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-31 확인 · 다나와 101546051(가격갱신 2026.09.16)·에누리 140124652(갱신 2026-12-31) — 유선+2.4GHz+BT 5.1·펜타그래프·108키·내장 1000mAh·동시입력 6키·C타입 착탈식·한/영 정각·멀티페어링·멀티미디어·키스킨·437×133×17mm·710g·1년 보증 · 프리플로우·쿠팡·오늘의집 29,900원 무료배송(마카롱·소다·블루오션·마에스트로·메카닉 옵션 같은 가격)",
    },
    offers: [{ label: "풀배열 108키 · 29,900원 무료배송", price: 29900, size: 1, primary: true }],
    shops: [
      { shop: "프리플로우", price: 29900, shipping: "무료배송", note: "최저가", url: danawaKeyboardShop("101546051", "TX1B7", "12746769414") },
      { shop: "쿠팡", price: 29900, shipping: "무료배송", url: danawaKeyboardShop("101546051", "TP40F", "I27290009000") },
      { shop: "오늘의집", price: 29900, shipping: "무료배송", url: danawaKeyboardShop("101546051", "TU710C", "3866381-28926558") },
    ],
    note:
      "3만 원 아래에 있는 말차라떼 컬러 108키 로우프로파일 펜타그래프입니다. 두께 17mm에 유선+2.4GHz+블루투스 5.1 3모드·멀티페어링·키스킨이 들어가지만, 백라이트·키캡 재질·소프트웨어는 다나와 표기에 없어 미표기로 두었고 핫스왑·기계식 스위치는 없습니다. 타건감은 노트북 키보드에 가깝고 기계식과 다릅니다. 같은 가격에 마카롱·소다·블루오션·마에스트로·메카닉 컬러가 있습니다.",
    tags: ["design"],
    buyUrl: "https://prod.danawa.com/info/?pcode=101546051",
    imageUrl: "https://prs.ohousecdn.com/apne2/any/uploads/productions/v1-445719915044992.jpg",
    imageAlt: "프리플로우 Archon AK39 말차라떼 108키 펜타그래프 키보드",
    imageCredit: "제조사 제공 · 오늘의집",
    imageScale: 2.45,
    keyboard: {
      kind: "scissor",
      color: "말차라떼",
      colorHex: "#B4C58A",
      kindLabel: "펜타그래프(로우프로파일 저소음)",
      layoutLabel: "풀배열 108키",
      keys: 108,
      connectLabel: "3모드(유선+2.4GHz+BT 5.1)",
      modes: ["wired", "2.4g", "bt"],
      housingLabel: "플라스틱",
      housingTier: 0.25,
      structureLabel: "로우프로파일 펜타그래프 · 17mm 슬림",
      structureTier: 1.5,
      keycapLabel: "미표기",
      keycapTier: 0.5,
      hotswap: false,
      pollingHz: null,
      rapidTrigger: false,
      knob: false,
      backlightLabel: null,
      softwareLabel: "없음(소프트웨어 미표기)",
      softwareTier: 0,
      batteryLabel: "내장 1000mAh",
      warrantyLabel: "1년 보증",
      warrantyTier: 0.25,
      origin: "domestic",
      originLabel: "국내 정품(KC R-R-AFg-AK-39)",
      weightG: 710,
      summary: "펜타그래프 · 풀배열 108키 · 3모드 · 1000mAh · 710g",
      source: "다나와 101546051 · 에누리 140124652 스펙(2026-12-31)",
    },
  },
  {
    id: "logitech-pop-icon-keys-lilac",
    category: "keyboard",
    name: "로지텍 POP ICON KEYS 무선 키보드 (정품, 라일락, 미니 85키)",
    maker: "로지텍(Logitech)",
    claims: ["정품(로지텍코리아)", "라일락 컬러", "미니 85키", "펜타그래프", "블루투스+로지볼트", "멀티페어링", "S/W매크로", "AAA형 2개", "530g"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-31 확인 · 다나와 79020668(가격갱신 2026.12.17)·에누리 133413529(갱신 2026-12-31) — 무선 펜타그래프·85키·블루투스+로지볼트·AAA형 2개·S/W매크로·한/영 정각·멀티페어링·멀티미디어·325×137×22mm·530g·1년 보증 · 쿠팡 44,900원 + 배송비 3,000원 = 47,900원(쿠팡 무료배송 상품 53,070원, 11번가 66,900원 무료배송, 신세계몰·옥션·롯데ON·SSG·GS샵 69,900원 + 3,000원)",
    },
    offers: [{ label: "미니 85키 · 쿠팡 44,900원 + 배송비 3,000원 = 47,900원", price: 47900, size: 1, primary: true }],
    shops: [
      { shop: "쿠팡", price: 47900, shipping: "44,900원 + 배송비 3,000원", note: "최저가(배송비 포함)", url: danawaKeyboardShop("79020668", "TP40F", "V96062487207") },
      { shop: "11번가", price: 66900, shipping: "무료배송", url: danawaKeyboardShop("79020668", "TH201", "8105883114") },
      { shop: "신세계몰", price: 72900, shipping: "69,900원 + 배송비 3,000원", url: danawaKeyboardShop("79020668", "ED901", "1000676325837") },
      { shop: "옥션", price: 72900, shipping: "69,900원 + 배송비 3,000원", url: danawaKeyboardShop("79020668", "EE715", "E935318610") },
      { shop: "롯데ON", price: 72900, shipping: "69,900원 + 배송비 3,000원", url: danawaKeyboardShop("79020668", "EE309", "LO2457914584") },
    ],
    note:
      "라일락(연보라) 컬러의 미니 85키 펜타그래프입니다. 숫자키가 없는 미니 배열이라 숫자키가 꼭 필요하면 108키 풀배열 모델을 보세요. 다나와 최저가는 쿠팡 44,900원이지만 배송비 3,000원이 따로 붙어 실결제 47,900원이고, 쿠팡 무료배송 상품은 53,070원, 11번가는 66,900원 무료배송입니다. 백라이트·핫스왑은 없고 로지볼트 리시버와 블루투스 멀티페어링·Logi Options+ 소프트웨어를 씁니다.",
    tags: ["design"],
    buyUrl: "https://prod.danawa.com/info/?pcode=79020668",
    imageUrl: "https://image3.compuzone.co.kr/img/product_img/2024/1112/1189135/1189135_600.jpg",
    imageAlt: "로지텍 POP ICON KEYS 라일락 미니 85키 무선 키보드",
    imageCredit: "제조사 제공 · 컴퓨존",
    imageScale: 2.19,
    keyboard: {
      kind: "scissor",
      color: "라일락",
      colorHex: "#C7B5E8",
      kindLabel: "펜타그래프(미니 저소음)",
      layoutLabel: "미니 85키",
      keys: 85,
      connectLabel: "블루투스 + 로지볼트(전용 동글)",
      modes: ["2.4g", "bt"],
      housingLabel: "플라스틱",
      housingTier: 0.25,
      structureLabel: "로우프로파일 펜타그래프 표준",
      structureTier: 1.25,
      keycapLabel: "미표기",
      keycapTier: 0.5,
      hotswap: false,
      pollingHz: null,
      rapidTrigger: false,
      knob: false,
      backlightLabel: null,
      softwareLabel: "로지텍 소프트웨어(Logi Options+)",
      softwareTier: 0.5,
      batteryLabel: "AAA형 2개",
      warrantyLabel: "1년 보증",
      warrantyTier: 0.25,
      origin: "domestic",
      originLabel: "국내 정품(로지텍코리아)",
      weightG: 530,
      summary: "펜타그래프 · 미니 85키 · 블루투스+로지볼트 · 530g",
      source: "다나와 79020668 · 에누리 133413529 스펙(2026-12-31)",
    },
  },
  {
    id: "qsenn-q108-lavender",
    category: "keyboard",
    name: "QSENN Q108 유무선 기계식 키보드 (라벤더, 108키 풀배열 · 풀윤활 가스켓)",
    maker: "QSENN(큐센)",
    claims: ["라벤더 컬러", "풀배열 108키", "3모드(유선+2.4GHz+BT 5.0)", "가스켓 · 풀윤활", "PBT 이중사출", "핫스왑", "RGB 백라이트", "8000mAh", "1년 보증"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-31 확인 · 다나와 109482527(가격갱신 2026.12.31) — 3모드·108키·기계식(Bsun 딸기라떼축)·8000mAh·1000Hz·RGB 백라이트·스텝스컬쳐2·스위치 교체형·흡음재·PBT 이중사출·한/영 정각·멀티페어링·멀티미디어·착탈식·리무버·445.8×137.2×43.9mm·1180g·S/W매크로·1년 보증 · 정품인증판매점·쿠팡·SSG·옥션·G마켓·신세계몰·YES24 64,800원 무료배송(벚꽃 59,610원·모카무스 54,800원·스모크드 펄 그레이 54,800원)",
    },
    offers: [{ label: "풀배열 108키 · 64,800원 무료배송", price: 64800, size: 1, primary: true }],
    shops: [
      { shop: "정품인증판매점", price: 64800, shipping: "무료배송", note: "최저가", url: danawaKeyboardShop("109482527", "TW32CA", "13331754441") },
      { shop: "쿠팡", price: 64800, shipping: "무료배송", url: danawaKeyboardShop("109482527", "TP40F", "V95148284552") },
      { shop: "SSG.COM", price: 64800, shipping: "무료배송", url: danawaKeyboardShop("109482527", "TN118", "1000812761263") },
      { shop: "옥션", price: 64800, shipping: "무료배송", url: danawaKeyboardShop("109482527", "EE715", "F534642120") },
      { shop: "G마켓", price: 64800, shipping: "무료배송", url: danawaKeyboardShop("109482527", "EE128", "4727282484") },
    ],
    note:
      "라벤더(연보라) 컬러 108키 기계식입니다. 풀윤활 가스켓 구조에 PBT 이중사출·8000mAh·RGB 백라이트·핫스왑·S/W 매크로까지 64,800원 무료배송으로, 컬러 감성 라인 중 완성도 점수가 가장 높습니다. 같은 모델에 벚꽃(59,610원)·모카무스(54,800원)·스모크드 펄 그레이(54,800원) 옵션이 있고, 메이드시스템은 64,800원 + 배송비 2,500원이라 실결제 67,300원입니다.",
    tags: ["design"],
    buyUrl: "https://prod.danawa.com/info/?pcode=109482527",
    imageUrl: "https://comtrix.kr/wp-content/uploads/2026/06/173376_600.jpg",
    imageAlt: "QSENN Q108 라벤더 108키 풀배열 기계식 키보드",
    imageCredit: "제조사 제공 · 컴트릭스",
    imageScale: 2.62,
    keyboard: {
      kind: "mechanical",
      color: "라벤더",
      colorHex: "#B9A7E0",
      kindLabel: "기계식 · Bsun 딸기라떼축(리니어)",
      layoutLabel: "풀배열 108키",
      keys: 108,
      connectLabel: "3모드(유선+2.4GHz+BT 5.0)",
      modes: ["wired", "2.4g", "bt"],
      housingLabel: "플라스틱",
      housingTier: 0.25,
      structureLabel: "가스켓 마운트 · 풀윤활 · 흡음재 · 스위치 교체형",
      structureTier: 3.25,
      keycapLabel: "PBT 이중사출",
      keycapTier: 1,
      hotswap: true,
      pollingHz: 1000,
      rapidTrigger: false,
      knob: false,
      backlightLabel: "RGB 백라이트",
      softwareLabel: "제조사 소프트웨어(S/W 매크로)",
      softwareTier: 0.5,
      batteryLabel: "내장 8000mAh",
      warrantyLabel: "1년 보증",
      warrantyTier: 0.25,
      origin: "domestic",
      originLabel: "국내 정품(KC R-R-QsN-Q104LCD)",
      weightG: 1180,
      summary: "기계식 · 108키 · 3모드 · 가스켓 · 핫스왑 · PBT · 8000mAh",
      source: "다나와 109482527 스펙(2026-12-31)",
    },
  },
  {
    id: "freeflow-ak68-dualdial-strawberry",
    category: "keyboard",
    name: "프리플로우 archon AK68 DualDial 유무선 기계식 (딸기라떼, 108키 풀배열 · 듀얼 다이얼)",
    maker: "프리플로우(Freeflow)",
    claims: ["딸기라떼 컬러", "풀배열 108키", "3모드(유선+2.4GHz+BT 5.0)", "듀얼 다이얼(노브)", "RGB 백라이트", "핫스왑", "PBT 이중사출", "8000mAh", "1년 보증"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-31 확인 · 다나와 103127939(갱신 2026.12.17)·에누리 141170313(갱신 2026-12-31) — 3모드·108키·기계식·8000mAh·1000Hz·1ms·RGB 백라이트·스텝스컬쳐2·스테빌라이저·스위치 교체형·흡음재·다이얼(노브)·C타입·PBT 이중사출·한/영 정각·추가키캡 8개·멀티페어링·멀티미디어·착탈식·루프·리무버·444×141×42mm·1230g·1년 보증 · 프리플로우·쿠팡·오늘의집 69,900원(에그스톤축) 무료배송(저소음 블루축 75,900원·저소음 디딤돌축 77,900원)",
    },
    offers: [{ label: "풀배열 108키 · 69,900원 무료배송", price: 69900, size: 1, primary: true }],
    shops: [
      { shop: "프리플로우", price: 69900, shipping: "무료배송", note: "최저가", url: danawaKeyboardShop("103127939", "TX1B7", "12861774900") },
      { shop: "쿠팡", price: 69900, shipping: "무료배송", url: danawaKeyboardShop("103127939", "TP40F", "I27414213330") },
      { shop: "오늘의집", price: 69900, shipping: "무료배송", url: danawaKeyboardShop("103127939", "TU710C", "3777787-29123607") },
      { shop: "전자랜드", price: 77900, shipping: "무료배송", url: danawaKeyboardShop("103127939", "TJ918", "S6296203") },
      { shop: "G마켓", price: 101200, shipping: "무료배송", url: danawaKeyboardShop("103127939", "EE128", "4918118513") },
    ],
    note:
      "딸기라떼(분홍·크림) 컬러 108키 기계식입니다. 에그스톤축(리니어) 기준 69,900원 무료배송이고, 듀얼 다이얼·RGB 백라이트·핫스왑·PBT 이중사출·8000mAh·추가키캡 8개가 들어갑니다. 가스켓 마운트 표기는 다나와 스펙에 없어 기본 구조(1.75점)로 매겼습니다. 같은 모델에 말차라떼·바나나라떼·소다·핑크블라썸·블루오션·더 블랙이 있고, 저소음 블루축은 75,900원, 저소음 디딤돌축은 77,900원입니다.",
    tags: ["design"],
    buyUrl: "https://prod.danawa.com/info/?pcode=103127939",
    imageUrl: "https://image3.compuzone.co.kr/img/product_img/2025/1226/1308561/1308561_600.jpg",
    imageAlt: "프리플로우 archon AK68 DualDial 딸기라떼 108키 기계식 키보드",
    imageCredit: "제조사 제공 · 컴퓨존",
    imageScale: 2.32,
    keyboard: {
      kind: "mechanical",
      color: "딸기라떼",
      colorHex: "#F2A7B5",
      kindLabel: "기계식 · 에그스톤축(리니어)",
      layoutLabel: "풀배열 108키",
      keys: 108,
      connectLabel: "3모드(유선+2.4GHz+BT 5.0)",
      modes: ["wired", "2.4g", "bt"],
      housingLabel: "플라스틱",
      housingTier: 0.25,
      structureLabel: "스텝스컬쳐2 · 스테빌라이저 · 흡음재 · 스위치 교체형",
      structureTier: 1.75,
      keycapLabel: "PBT 이중사출",
      keycapTier: 1,
      hotswap: true,
      pollingHz: 1000,
      rapidTrigger: false,
      knob: true,
      backlightLabel: "RGB 백라이트",
      softwareLabel: "제조사 소프트웨어(S/W 매크로)",
      softwareTier: 0.5,
      batteryLabel: "내장 8000mAh",
      warrantyLabel: "1년 보증",
      warrantyTier: 0.25,
      origin: "domestic",
      originLabel: "국내 정품(KC R-R-AFg-AK-68-DualDial)",
      weightG: 1230,
      summary: "기계식 · 108키 · 3모드 · 듀얼 다이얼 · PBT · 8000mAh",
      source: "다나와 103127939 · 에누리 141170313 스펙(2026-12-31)",
    },
  },
  {
    id: "spm-pl108w-strawberry-milk",
    category: "keyboard",
    name: "SPM PL108W 아라 유무선 기계식 (딸기우유, 108키 풀배열 · 봉숭아축)",
    maker: "SPM(에스피엠)",
    claims: ["딸기우유 컬러", "풀배열 108키", "3모드(유선+2.4GHz+BT 5.0)", "봉숭아축(리니어 40g)", "RGB 백라이트", "핫스왑", "흡음재", "6000mAh", "1년 보증"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-31 확인 · 다나와 122718432(갱신 2026.12.16)·에누리 147100158(갱신 2026-12-31) — 3모드·108키·기계식·봉숭아축(리니어 40g)·6000mAh·1000Hz·RGB·스텝스컬쳐2·스테빌라이저·스위치 교체형·흡음재·C타입 착탈식·한/영 정각·멀티페어링·멀티미디어·리무버·445×140×30mm·1107g·1년 보증 · 제트포인트·오늘의집·쿠팡 89,000원 + 배송비 3,000원 = 92,000원(전자랜드 94,000원 + 3,000원, 11번가 107,090원 + 3,000원, 옥션 110,720원 + 3,000원, 롯데ON 111,900원 + 3,000원) · 선셋축은 94,000원 + 3,000원 = 97,000원",
    },
    offers: [{ label: "풀배열 108키 · 89,000원 + 배송비 3,000원 = 92,000원", price: 92000, size: 1, primary: true }],
    shops: [
      { shop: "제트포인트", price: 92000, shipping: "89,000원 + 배송비 3,000원", note: "최저가(배송비 포함)", url: danawaKeyboardShop("122718432", "TXC1FC", "13647030565") },
      { shop: "오늘의집", price: 92000, shipping: "89,000원 + 배송비 3,000원", url: danawaKeyboardShop("122718432", "TU710C", "4135887-31064822") },
      { shop: "쿠팡", price: 92000, shipping: "89,000원 + 배송비 3,000원", url: danawaKeyboardShop("122718432", "TP40F", "V95688380049") },
      { shop: "전자랜드", price: 97000, shipping: "94,000원 + 배송비 3,000원", url: danawaKeyboardShop("122718432", "TJ918", "S6296760") },
      { shop: "11번가", price: 110090, shipping: "107,090원 + 배송비 3,000원", url: danawaKeyboardShop("122718432", "TH201", "9463110177") },
    ],
    note:
      "이름 그대로 딸기우유(연분홍·화이트) 컬러 108키 기계식입니다. 봉숭아축(리니어 40g) 기준 89,000원에 배송비 3,000원이 붙어 실결제 92,000원이고, RGB 백라이트·핫스왑·흡음재·6000mAh·3모드가 들어갑니다. 높이 30mm의 슬림한 케이스이고, 키캡 재질·가스켓 여부는 다나와·에누리 표기에 없어 키캡은 미표기(0.5점)·기본 구조(1.75점)로 매겼습니다. 선셋축 옵션은 94,000원 + 3,000원 = 97,000원입니다.",
    tags: ["design"],
    buyUrl: "https://prod.danawa.com/info/?pcode=122718432",
    imageUrl: "https://www.etlandmall.co.kr/nas/cdn/attach/product/2026/11/17/S6300850/SYS_20261117165051_0_600.png",
    imageAlt: "SPM PL108W 아라 딸기우유 108키 기계식 키보드",
    imageCredit: "제조사 제공 · 전자랜드",
    imageScale: 2.25,
    keyboard: {
      kind: "mechanical",
      color: "딸기우유",
      colorHex: "#F6B6C3",
      kindLabel: "기계식 · 봉숭아축(리니어 40g)",
      layoutLabel: "풀배열 108키",
      keys: 108,
      connectLabel: "3모드(유선+2.4GHz+BT 5.0)",
      modes: ["wired", "2.4g", "bt"],
      housingLabel: "플라스틱",
      housingTier: 0.25,
      structureLabel: "스텝스컬쳐2 · 스테빌라이저 · 흡음재 · 스위치 교체형",
      structureTier: 1.75,
      keycapLabel: "미표기",
      keycapTier: 0.5,
      hotswap: true,
      pollingHz: 1000,
      rapidTrigger: false,
      knob: false,
      backlightLabel: "RGB 백라이트",
      softwareLabel: "제조사 소프트웨어(S/W 매크로)",
      softwareTier: 0.5,
      batteryLabel: "내장 6000mAh",
      warrantyLabel: "1년 보증",
      warrantyTier: 0.25,
      origin: "domestic",
      originLabel: "국내 정품(KC R-R-XOX-PL108W)",
      weightG: 1107,
      summary: "기계식 · 108키 · 3모드 · 봉숭아축 · 핫스왑 · 6000mAh",
      source: "다나와 122718432 · 에누리 147100158 스펙(2026-12-31)",
    },
  },
  {
    id: "aula-f108-pro-v2-blush-pink",
    category: "keyboard",
    name: "AULA F108 Pro V2 유무선 기계식 (블러쉬 핑크, 108키 풀배열 · 8K · 저소음 바다축)",
    maker: "AULA",
    claims: ["블러쉬 핑크 컬러", "풀배열 108키", "3모드(유선+2.4GHz+BT 5.0)", "8000Hz", "저소음 바다축 43g", "RGB 백라이트", "핫스왑", "PBT 이중사출", "10000mAh", "LCD"],
    ingredients: { waterFree: true },
    active: {
      contentValue: 0,
      contentUnit: "%",
      activeTotal: 1,
      source:
        "2026-12-31 확인 · 다나와 124719686(가격갱신 2026.12.28)·에누리 148911285(갱신 2026-12-31) — 3모드·108키·기계식·저소음 바다축(43g)·10000mAh·8000Hz·0.125ms·RGB·스텝스컬쳐2·스테빌라이저·스위치 교체형·흡음재·LCD·PBT 이중사출·한/영 정각·멀티페어링·멀티미디어·착탈식·442.9×139.41×43.19mm·1년 보증 · 신세계몰·옥션·롯데ON·쿠팡·YES24·SSG·G마켓 94,000원 무료배송 · 세이야축 89,000원 · 유성축 94,000원",
    },
    offers: [{ label: "풀배열 108키 · 94,000원 무료배송", price: 94000, size: 1, primary: true }],
    shops: [
      { shop: "신세계몰", price: 94000, shipping: "무료배송", note: "최저가", url: danawaKeyboardShop("124719686", "ED901", "1000898283117") },
      { shop: "옥션", price: 94000, shipping: "무료배송", url: danawaKeyboardShop("124719686", "EE715", "F698620502") },
      { shop: "롯데ON", price: 94000, shipping: "무료배송", url: danawaKeyboardShop("124719686", "EE309", "LO2804347099") },
      { shop: "쿠팡", price: 94000, shipping: "무료배송", url: danawaKeyboardShop("124719686", "TP40F", "V96251674304") },
      { shop: "G마켓", price: 94000, shipping: "무료배송", url: danawaKeyboardShop("124719686", "EE128", "4891275187") },
    ],
    note:
      "블러쉬 핑크 컬러 108키 기계식입니다. 2026년 10월 등록 모델로 8000Hz·10000mAh·RGB 백라이트·핫스왑·PBT 이중사출·LCD가 들어가고, 저소음 바다축(43g) 기준 94,000원 무료배송입니다. 같은 모델 세이야축(리니어 40g)은 89,000원, 유성축은 94,000원이고 샌드 베이지·모던 블랙 옵션도 있습니다. 가스켓 여부는 다나와 표기에 없어 기본 구조(1.75점)로 매겼고 무게는 미표기입니다.",
    tags: ["design"],
    buyUrl: "https://prod.danawa.com/info/?pcode=124719686",
    imageUrl: "https://img.danuri.io/catalog-image/686/719/124/2b66faf5dc1b49979bc8ce477a1d3d17.jpeg",
    imageAlt: "AULA F108 Pro V2 블러쉬 핑크 108키 기계식 키보드",
    imageCredit: "제조사 제공 · 에누리",
    imageScale: 2.16,
    keyboard: {
      kind: "mechanical",
      color: "블러쉬 핑크",
      colorHex: "#F08CA4",
      kindLabel: "기계식 · 저소음 바다축(저소음 리니어 43g)",
      layoutLabel: "풀배열 108키",
      keys: 108,
      connectLabel: "3모드(유선+2.4GHz 8K+BT 5.0)",
      modes: ["wired", "2.4g", "bt"],
      housingLabel: "플라스틱",
      housingTier: 0.25,
      structureLabel: "스텝스컬쳐2 · 스테빌라이저 · 흡음재 · 스위치 교체형 · LCD",
      structureTier: 1.75,
      keycapLabel: "PBT 이중사출",
      keycapTier: 1,
      hotswap: true,
      pollingHz: 8000,
      rapidTrigger: false,
      knob: false,
      backlightLabel: "RGB 백라이트",
      softwareLabel: "제조사 소프트웨어(S/W 매크로)",
      softwareTier: 0.5,
      batteryLabel: "내장 10000mAh",
      warrantyLabel: "1년 보증",
      warrantyTier: 0.25,
      origin: "domestic",
      originLabel: "국내 정품(펀키스 · KC R-R-Brt-F108Pro_V2)",
      weightG: null,
      summary: "기계식 · 108키 · 3모드 · 8000Hz · 핫스왑 · PBT · 10000mAh",
      source: "다나와 124719686 · 에누리 148911285 스펙(2026-12-31)",
    },
  },
  ...SKINCARE_PRODUCTS,
  ...BATCH2_PRODUCTS,
  ...BATCH3_PRODUCTS,
  ...BEAUTY4_PRODUCTS,
];

/** 원 단위 금액을 천 단위 쉼표로 표시 (서버·브라우저 결과가 같도록 직접 만든다) */
export function formatWon(value: number): string {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/** 소수 한 자리까지, 천 단위 쉼표 */
export function formatAmount(value: number): string {
  const rounded = Math.round(value * 10) / 10;
  const [whole, decimal] = rounded.toString().split(".");
  const withComma = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return decimal ? `${withComma}.${decimal}` : withComma;
}

/** 10-HDA(%) — 소수 둘째 자리까지 적힌 값(예: 6.26)은 반올림하지 않고 그대로 보여 준다 */
export function formatHdaPct(value: number): string {
  return String(Math.round(value * 100) / 100);
}

/** 단위당 가격 — 100ml 또는 10g 기준으로 환산한 뒤 원 단위로 반올림 */
export function unitPrice(price: number, size: number, basis: number): number {
  if (!size) return 0;
  return Math.round((price / size) * basis);
}

export function primaryOffer(product: Product): Offer {
  return product.offers.find((offer) => offer.primary) ?? product.offers[0];
}

/** 판매 단가 — 용기·묶음 전체 양을 품목의 표준 기준량으로 환산 */
export function sellingUnit(product: Product, category: Category): number {
  const offer = primaryOffer(product);
  return unitPrice(offer.price, offer.size, category.selling.basis);
}

/**
 * 유효성분 기준량(100ml·10g·10m·1점 등) 가격.
 * 예: 알로에 96% 1,850원/100ml → 알로에만 100ml 사는 값은 1,927원.
 * 순수 성분량을 알 수 없는 제품은 0을 돌려주고 화면에서는 `priceNote`를 보여 준다.
 */
export function activeUnitPrice(product: Product, category: Category): number {
  const offer = primaryOffer(product);
  // 감자칩은 묶음 크기가 달라서 ‘100g당 값 ÷ 성분·스펙 점수’로 1점당 값을 낸다
  if (category.id === "potato-chips") {
    const score = potatoChipScore(product).score;
    if (!score || !offer.price) return 0;
    const per100 = sellingUnit(product, category);
    return per100 > 0 ? Math.round((per100 / score) * 10) / 10 : 0;
  }
  // 올리브유 두 품목도 ‘100ml당 값 ÷ 성분·스펙 점수’로 1점당 값을 낸다
  if (category.id === "olive-oil-evoo" || category.id === "olive-oil-frying") {
    const score =
      category.id === "olive-oil-evoo"
        ? oliveOilEvooScore(product).score
        : oliveOilFryScore(product).score;
    if (!score || !offer.price) return 0;
    const per100 = sellingUnit(product, category);
    return per100 > 0 ? Math.round((per100 / score) * 10) / 10 : 0;
  }
  // 아보카도유도 ‘100ml당 값 ÷ 성분·스펙 점수’로 1점당 값을 낸다
  if (category.id === "avocado-oil") {
    const score = avocadoOilScore(product).score;
    if (!score || !offer.price) return 0;
    const per100 = sellingUnit(product, category);
    return per100 > 0 ? Math.round((per100 / score) * 10) / 10 : 0;
  }
  // 가습기는 ‘물통 1L당 값 ÷ 품질 점수’로 1L·1점당 값을 낸다
  if (category.id === "humidifier") {
    const score = humidifierScore(product).score;
    if (!score || !offer.price) return 0;
    const perL = sellingUnit(product, category);
    return perL > 0 ? Math.round((perL / score) * 10) / 10 : 0;
  }
  // 키보드는 ‘1개 실결제액 ÷ 완성도 점수’로 완성도 1점당 값을 낸다
  if (category.id === "keyboard") {
    const score = keyboardScore(product).score;
    if (!score || !offer.price) return 0;
    const perItem = sellingUnit(product, category);
    return perItem > 0 ? Math.round((perItem / score) * 10) / 10 : 0;
  }
  // 뷰티·케어 10품목은 ‘100ml(g)당(기기는 1대) 실결제액 ÷ 성분·스펙 점수’로 스펙 1점당 값을 낸다
  if (isBeautyCategory(category.id)) {
    const score = beautyScore(product, category.id).score;
    if (!score || !offer.price) return 0;
    const unit = sellingUnit(product, category);
    return unit > 0 ? Math.round((unit / score) * 10) / 10 : 0;
  }
  // 스킨케어 4품목은 ‘100ml당 실결제액 ÷ 성분·스펙 점수’로 스펙 1점당 값을 낸다
  if (isSkincareCategory(category.id)) {
    const score = skincareScore(product, category.id).score;
    if (!score || !offer.price) return 0;
    const per100 = sellingUnit(product, category);
    return per100 > 0 ? Math.round((per100 / score) * 10) / 10 : 0;
  }
  // 스파인코렉터·크라이오 쿨러는 성분이 없어 ‘스펙 점수 1점당 결제금액’을 유효성분 단가 자리에 쓴다
  const total =
    category.id === "spine-corrector"
      ? spineScore(product).score
      : category.id === "cryo-cooler"
        ? cryoScore(product).score
        : category.id === "hair-oil"
          ? hairOilScore(product).score
          : product.active.activeTotal;
  // 원료 환산형처럼 나눗셈 자체가 의미 없는 제품(priceNote)은 숫자를 만들지 않는다
  if (!total || !offer.price || product.active.priceNote) return 0;
  return Math.round((offer.price / total) * category.activeBasis.basis);
}

/** 구성 하나의 판매 단가 — 모든 구성을 품목의 표준 기준 단위로 환산 */
export function offerUnit(offer: Offer, product: Product, category: Category): number {
  void product;
  return unitPrice(offer.price, offer.size, category.selling.basis);
}

/**
 * 2차 배치 4품목(오메가3·마그네슘·단백질·유산균)의 진짜가성비 지표 —
 * 유효성분 기준 단가(EPA+DHA 1,000mg·원소 마그네슘 100mg·순수 단백질 10g·보장균수 10억 CFU당)을
 * 100점 만점 영양제 스펙 점수로 나눈 ‘스펙 1점당 결제금액’(원/점).
 */
export function scoreValuePointPrice(product: Product, category: Category): number {
  const unit = activeUnitPrice(product, category);
  const score = supplementScore(product, category).score;
  if (!unit || !score) return 0;
  return Math.round((unit / score) * 10) / 10;
}

export type RankModeId = "price" | "content" | "value";

export interface RankMode {
  id: RankModeId;
  label: string;
  summary: string;
}

/** 순위 기준 3가지 — 같은 제품도 기준에 따라 순서가 달라진다 */
export const rankModes: RankMode[] = [
  { id: "price", label: "최저가", summary: "판매 단가가 낮은 순" },
  { id: "content", label: "고함량", summary: "유효성분 함량이 높은 순" },
  { id: "value", label: "진짜가성비", summary: "유효성분 대비 가격이 합리적인 순" },
];

/** 순위 기준 이름 — 품목이 다른 이름을 쓰면 그 이름(예: 고함량 → 고스펙) */
export function rankModeLabel(category: Category, mode: RankModeId): string {
  return (
    category.rankLabels?.[mode] ?? rankModes.find((item) => item.id === mode)?.label ?? ""
  );
}

/** 1위 카드의 기준 이름 (예: “고스펙 1위”) */
export function winnerLabel(category: Category, mode: RankModeId): string {
  return `${rankModeLabel(category, mode)} 1위`;
}

/** 순위 기준을 훑어볼 때 쓰는 한 줄 설명 — 품목별 설명이 있으면 그쪽 */
export function rankModeSummary(category: Category, mode: RankModeId): string {
  const custom = category.rankNotes?.[mode];
  if (custom) return custom;
  if (mode === "content" && isSupplementCategory(category.id)) return SUPPLEMENT_SCORE_NOTE;
  return rankModes.find((item) => item.id === mode)?.summary ?? "";
}

/** ml / g / 개 표기 */
export function measureUnit(category: Category): string {
  return category.selling.measure;
}

/** MTS 안전 점수의 만점 — 항목별 배점을 더한 값 */
export const MTS_MAX_SCORE = 16;

/** 카드에 보여 줄 6항목 — 확인된 값만 value에 넣고, 나머지는 ‘미확인’으로 표시한다 */
export interface MtsSpecItem {
  label: string;
  value: string | null;
}

export function mtsSpecItems(product: Product): MtsSpecItem[] {
  const spec = product.mts;
  if (!spec) {
    return [
      { label: "바늘 길이", value: null },
      { label: "바늘 수", value: null },
      { label: "소재", value: null },
      { label: "멸균", value: null },
      { label: "제조국", value: null },
      { label: "개별 포장", value: null },
    ];
  }
  return [
    { label: "바늘 길이", value: spec.lengths.length > 0 ? spec.lengthLabel : null },
    { label: "바늘 수", value: spec.needles ? `${formatAmount(spec.needles)}개` : null },
    { label: "소재", value: spec.material },
    { label: "멸균", value: spec.sterilization },
    { label: "제조국", value: spec.origin },
    { label: "개별 포장", value: spec.packaging },
  ];
}

/** 안전 점수 한 항목의 근거 */
export interface MtsPoint {
  label: string;
  point: number;
  detail: string;
}

export interface MtsSafety {
  /** 순위표에 올릴 수 있는지 — 니들 길이와 소재가 모두 확인되어야 한다 */
  rankable: boolean;
  /** 순위에서 뺀 이유 */
  reasons: string[];
  /** 멸균 표기가 없어 주의 배지가 붙는지 */
  sterilizationUnknown: boolean;
  score: number;
  grade: "A" | "B" | "C" | "D";
  points: MtsPoint[];
  /** 확인하지 못한 항목 이름 */
  missing: string[];
}

/**
 * MTS 롤러 안전성 평가 — 가격보다 먼저 본다.
 * - 순위 가능: 니들 길이·소재가 판매 페이지에 적혀 있음
 * - 주의: 멸균 표기가 없음(순위는 하되 ⚠️ 배지)
 * - 순위 제외: 길이·소재를 확인할 수 없거나 규격이 모호함
 * 점수는 멸균 3 · 소재 3(티타늄 4) · 길이 3 · 개별포장 2 · 제조국 1(국내 2) · 바늘 수 1 · 헤드교체 1 로 최대 16점입니다.
 */
export function mtsSafety(product: Product): MtsSafety {
  const spec = product.mts;
  if (!spec) {
    return {
      rankable: false,
      reasons: ["스펙 정보 없음"],
      sterilizationUnknown: true,
      score: 0,
      grade: "D",
      points: [],
      missing: ["바늘 길이", "바늘 수", "소재", "멸균", "제조국", "개별 포장"],
    };
  }

  const points: MtsPoint[] = [];
  let score = 0;

  if (spec.lengths.length > 0) {
    score += 3;
    points.push({ label: "바늘 길이", point: 3, detail: spec.lengthLabel });
  }
  if (spec.material) {
    const titanium = spec.material.includes("티타늄");
    const point = titanium ? 4 : 3;
    score += point;
    points.push({ label: "소재", point, detail: spec.material });
  }
  if (spec.sterilization) {
    score += 3;
    points.push({ label: "멸균", point: 3, detail: spec.sterilization });
  }
  if (spec.needles) {
    score += 1;
    points.push({ label: "바늘 수", point: 1, detail: `${formatAmount(spec.needles)}개` });
  }
  if (spec.origin) {
    const domestic = spec.origin.includes("대한민국");
    const point = domestic ? 2 : 1;
    score += point;
    points.push({ label: "제조국", point, detail: spec.origin });
  }
  if (spec.packaging) {
    score += 2;
    points.push({ label: "개별 포장", point: 2, detail: spec.packaging });
  }
  if (spec.headReplaceable) {
    score += 1;
    points.push({ label: "헤드 교체", point: 1, detail: "교체형" });
  }

  const reasons: string[] = [];
  if (spec.lengths.length === 0) reasons.push("니들 길이 표기 없음");
  if (!spec.material) reasons.push("소재 표기 없음");

  const missing = mtsSpecItems(product)
    .filter((item) => item.value === null)
    .map((item) => item.label);

  const grade: MtsSafety["grade"] =
    score >= 13 ? "A" : score >= 9 ? "B" : score >= 5 ? "C" : "D";

  return {
    rankable: reasons.length === 0,
    reasons,
    sterilizationUnknown: !spec.sterilization,
    score,
    grade,
    points,
    missing,
  };
}

/** 진짜가성비 값 — 안전 점수 1점을 얻는 데 드는 결제금액(원/점) */
export function mtsValueUnit(product: Product, category: Category): number {
  const safety = mtsSafety(product);
  if (!safety.rankable || safety.score <= 0) return 0;
  return Math.round((sellingUnit(product, category) / safety.score) * 10) / 10;
}

/** 지금 고른 규격 탭에 이 제품이 들어가는지 */
export function mtsInScope(product: Product, lengthTab: string): boolean {
  if (!product.mts) return false;
  if (lengthTab === "all") return true;
  return product.mts.lengths.includes(Number(lengthTab));
}

/**
 * 순위에서 빼는 이유 — 고른 기준(진짜가성비·고스펙)에 맞지 않아 번호를 매기지 않는 상품.
 * null이면 그 순위에 올린다. 화면은 이 문장을 행에 그대로 보여 준다.
 *
 * - 화장지 진짜가성비: 무향·무색을 표기로 확인한 제품만 (valueNote와 같은 기준)
 * - 소독용 에탄올 진짜가성비: 83% 원액 중 4L 이하만 (70%·스프레이·18L 말통은 제외)
 * - 스파인코렉터 고스펙·진짜가성비: 재질·규격 표기가 없어 스펙 점수가 0점인 제품은 제외
 */
export function rankExclusionReason(
  product: Product,
  category: Category,
  mode: RankModeId,
): string | null {
  if (category.id === "toilet-paper" && mode === "value") {
    // 6롤 소량·색상 염색 라인은 10m당 값으로 다른 화장지와 견주는 대상이 아니다
    if (product.active.activeTotal > 0 && product.active.activeTotal < 400) {
      return "6롤 소량·색상 염색 — 값 비교 대상 아님";
    }
    if (!product.ingredients.fragranceFree) return "무향·무색 표기 미확인";
    return null;
  }
  if (category.id === "ethanol" && mode === "value") {
    if (product.active.contentValue !== 83) {
      return `${formatAmount(product.active.contentValue)}% — 83% 원액과 농도가 다름`;
    }
    if (product.tags.includes("spray")) return "스프레이형 — 분무기값이 붙어 있음";
    if (!product.tags.includes("home")) return "18L 말통 — 6개월 안에 다 쓰기 어려운 업소용";
    return null;
  }
  if (category.id === "spine-corrector" && mode !== "price") {
    if (spineScore(product).score === 0) return "재질·규격 표기 없음 — 스펙 점수 0점";
    return null;
  }
  if (category.id === "cryo-cooler") {
    // 확인이 필요한 제품은 모든 순위에서 빼고 번호 없이 따로 모은다
    if (product.tags.includes("check")) {
      return product.holdReason ?? "스펙·가격 확인 필요";
    }
    return null;
  }
  if (category.id === "hair-oil") {
    // 전성분 미공개·품절 등 확인이 필요한 제품은 모든 순위에서 빼고 번호 없이 따로 모은다
    if (product.tags.includes("check")) {
      return product.holdReason ?? "성분·실결제가 확인 필요";
    }
    if (mode !== "price" && hairOilScore(product).score === 0) {
      return "전성분 미공개 — 성분·스펙 점수 0점";
    }
    return null;
  }
  if (category.id === "fisetin") {
    // 순수 피세틴 함량·실결제가를 확인할 수 없는 제품은 모든 순위에서 빼고 번호 없이 따로 모은다
    if (product.tags.includes("check")) {
      return product.holdReason ?? "순수 피세틴 함량·실결제가 확인 필요";
    }
    return null;
  }
  if (category.id === "resveratrol") {
    // 트랜스-레스베라트롤 함량·실결제가를 확인할 수 없는 제품은 모든 순위에서 빼고 번호 없이 따로 모은다
    if (product.tags.includes("check")) {
      return product.holdReason ?? "트랜스-레스베라트롤 함량·실결제가 확인 필요";
    }
    return null;
  }
  if (category.id === "potato-chips") {
    // 품절 등으로 실결제가를 확인할 수 없는 제품은 모든 순위에서 빼고 번호 없이 따로 모은다
    if (product.tags.includes("check")) {
      return product.holdReason ?? "품절·실결제가 확인 필요";
    }
    return null;
  }
  if (category.id === "humidifier") {
    // 스펙·실결제가를 확인할 수 없는 제품은 모든 순위에서 빼고 번호 없이 따로 모은다
    if (product.tags.includes("check")) {
      return product.holdReason ?? "스펙·실결제가 확인 필요";
    }
    return null;
  }
  if (category.id === "keyboard") {
    // 스펙·실결제가를 확인할 수 없는 제품은 모든 순위에서 빼고 번호 없이 따로 모은다
    if (product.tags.includes("check")) {
      return product.holdReason ?? "스펙·실결제가 확인 필요";
    }
    return null;
  }
  if (isBeautyCategory(category.id)) {
    // 성분·스펙을 확인할 수 없는 제품은 모든 순위에서 빼고 번호 없이 따로 모은다
    if (product.tags.includes("check")) {
      return product.holdReason ?? "성분·스펙 확인 필요";
    }
    return null;
  }
  if (isSkincareCategory(category.id)) {
    // 전성분·실결제가를 확인할 수 없는 제품은 모든 순위에서 빼고 번호 없이 따로 모은다
    if (product.tags.includes("check")) {
      return product.holdReason ?? "성분·실결제가 확인 필요";
    }
    return null;
  }
  if (isScoreValueCategory(category.id)) {
    // 함량·가격을 확인할 수 없는 제품은 모든 순위에서 빼고 번호 없이 따로 모은다
    if (product.tags.includes("check")) {
      return product.holdReason ?? "함량·실결제가 확인 필요";
    }
    return null;
  }
  return null;
}

/** 순위 기준별 비교값 — 작을수록 위 (가격을 보는 최저가·진짜가성비용) */
export function rankScore(product: Product, mode: RankModeId, category: Category): number {
  if (mode === "value") {
    // MTS 롤러는 안전성 확인을 통과한 제품만, 안전 점수 1점당 결제금액으로 줄을 세운다
    if (category.id === "mts-roller") {
      const value = mtsValueUnit(product, category);
      return value > 0 ? value : 1e9;
    }
    // 기준에 맞지 않는 상품은 목록에서 빼고 별도 묶음으로 내린다(rankProducts)
    if (rankExclusionReason(product, category, mode)) return 1e9;
    // 2차 배치 4품목(오메가3·마그네슘·단백질·유산균)은 유효성분 단가 ÷ 100점 스펙 점수 = 스펙 1점당 결제금액
    if (isScoreValueCategory(category.id)) {
      const perPoint = scoreValuePointPrice(product, category);
      return perPoint > 0 ? perPoint : 1e9;
    }
    const value = activeUnitPrice(product, category);
    // 순수 성분량을 알 수 없는 제품은 순위에서 맨 뒤로 보낸다 (Infinity끼리 빼서 NaN이 되지 않게 유한값)
    return value > 0 ? value : 1e9;
  }
  return sellingUnit(product, category);
}

/** 무첨가 성분 개수 — 무향료 + 무에탄올 (고함량에서 함량이 같을 때만 쓴다) */
export function freeFromCount(product: Product): number {
  const { fragranceFree, ethanolFree } = product.ingredients;
  return (fragranceFree ? 1 : 0) + (ethanolFree ? 1 : 0);
}

/**
 * 고함량 정렬 키 — 작을수록 위. 가격은 보지 않고 성분·함량만 본다.
 * - 알로에: 정제수가 없는 제품 → 알로에 배합 함량 → 무첨가 개수
 *   이름만 99%이고 전성분 1번이 정제수인 제품은, 96%라도 정제수 0% 제품 아래로 내려간다.
 * - 그 밖: 유효성분 함량 → 무첨가 개수
 */
export function contentRankKeys(product: Product, category: Category): number[] {
  const additives = freeFromCount(product);
  if (category.id === "aloe") {
    return [
      product.ingredients.waterFree === true ? 0 : 1,
      -product.active.contentValue,
      -additives,
    ];
  }
  // 소독용 에탄올은 성분이 거의 같아 스펙 등급(83% + 피부·의료용구용 표기) 다음에 농도를 본다
  if (category.id === "ethanol") {
    return [-(product.specTier ?? 0), -product.active.contentValue];
  }
  // MTS 롤러는 성분 함량이 없어 안전·스펙 점수(멸균·소재·길이·포장·제조국)를 먼저 보고, 같으면 바늘 수를 본다
  if (category.id === "mts-roller") {
    return [-mtsSafety(product).score, -(product.mts?.needles ?? 0)];
  }
  // 스파인코렉터는 재질·스펙을 표기한 정도(스펙 점수)를 먼저 보고, 같으면 내하중을 본다
  if (category.id === "spine-corrector") {
    return [-spineScore(product).score, -product.active.contentValue];
  }
  // 크라이오 쿨러는 스펙 점수를 먼저 보고, 같으면 더 낮은 온도를 밝힌 제품을 위로
  if (category.id === "cryo-cooler") {
    return [-cryoScore(product).score, product.cryo?.minTempC ?? 999];
  }
  // 헤어 오일은 성분·스펙 점수를 먼저 보고, 같으면 핵심 오일 함량이 높은 제품을 위로
  if (category.id === "hair-oil") {
    return [-hairOilScore(product).score, -(product.hair?.plantPercent ?? 0)];
  }
  // 감자칩은 성분·스펙 점수를 먼저 보고, 같으면 100g당 나트륨이 낮은 제품, 그것도 같으면 가격을 본다
  if (category.id === "potato-chips") {
    return [-potatoChipScore(product).score, product.chip?.sodiumPer100g ?? 9999];
  }
  // 올리브유(생식용)는 산도·냉압착·품종·용기·인증 점수를 먼저 보고, 같으면 산도 점수가 높은 제품을 위로
  if (category.id === "olive-oil-evoo") {
    return [-oliveOilEvooScore(product).score, -(product.evoo?.acidityTier ?? 0)];
  }
  // 올리브유(튀김용)는 등급·정제 표기·용기·원산지·인증 점수를 먼저 보고, 같으면 퓨어를 포마스보다 위로
  if (category.id === "olive-oil-frying") {
    return [-oliveOilFryScore(product).score, product.fry?.grade === "pomace" ? 1 : 0];
  }
  // 아보카도유는 유형·원물·원산지·용기·인증 점수를 먼저 보고, 같으면 100ml당 값(정렬 마지막 축)을 본다
  if (category.id === "avocado-oil") {
    return [-avocadoOilScore(product).score];
  }
  // 스킨케어 4품목은 성분·스펙 점수(최대 10점)를 먼저 보고, 같으면 판매 단가(정렬 마지막 축)를 본다
  if (isSkincareCategory(category.id)) {
    return [-skincareScore(product, category.id).score];
  }
  // 가습기는 방식·소재·세척·용량·가습량·유지비·안전장치 품질 점수를 먼저 보고, 같으면 1L당 값(정렬 마지막 축)을 본다
  if (category.id === "humidifier") {
    return [-humidifierScore(product).score];
  }
  // 키보드는 타건·구조·하우징·연결·키캡·소프트웨어·기능·보증 완성도 점수를 먼저 보고, 같으면 1개 값(정렬 마지막 축)을 본다
  if (category.id === "keyboard") {
    return [-keyboardScore(product).score];
  }
  // 뷰티·케어 10품목은 성분·스펙 점수(최대 10점)를 먼저 보고, 같으면 판매 단가(정렬 마지막 축)를 본다
  if (isBeautyCategory(category.id)) {
    return [-beautyScore(product, category.id).score];
  }
  // 3차 배치 4품목은 100점 영양제 스펙 점수 → 동점이면 단위당 실결제액(가격) 순으로 본다
  if (isDailySupplementCategory(category.id)) {
    return [-supplementScore(product, category).score];
  }
  // 영양제는 100점 만점 스펙 점수 → 순수 함량(mg) 높은 순 → 인증 개수 많은 순으로 가르고, 가격은 맨 마지막에만 본다
  if (isSupplementCategory(category.id)) {
    return [
      -supplementScore(product, category).score,
      -supplementTiebreakContent(product, category),
      -supplementCertCount(product),
    ];
  }
  // 화장지는 무첨가(천연펄프·무형광·무향·무색) 등급이 먼저, 그 안에서 겹수 → 평량 → 폭 순
  // 4겹은 평량을 공개하지 않는 제품이 많아 겹수로 먼저 가르고, 평량이 있는 3겹은 그 값으로 줄을 세운다
  if (category.id === "toilet-paper") {
    return [
      -(product.specTier ?? 0),
      -(product.ply ?? 3),
      -product.active.contentValue,
      -(product.widthMm ?? 0),
    ];
  }
  return [-product.active.contentValue, -additives];
}

/** 여러 축의 키를 앞에서부터 비교 (같은 축이면 다음 축으로) */
function compareKeys(a: number[], b: number[]): number {
  const length = Math.max(a.length, b.length);
  for (let i = 0; i < length; i += 1) {
    const diff = (a[i] ?? 0) - (b[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

/* ─────────────────────────────────────────────────────────────
   목록·요약 카드가 같이 쓰는 계산 — 숫자가 화면마다 달라지지 않도록 한 곳에 둔다.
   ───────────────────────────────────────────────────────────── */

/** 단가 지표 이름 — 카드·테이블·요약이 같은 이름을 쓴다 */
export function sellingPriceLabel(category: Category): string {
  return `판매 단가 (${category.selling.label})`;
}

export function activePriceLabel(category: Category): string {
  if (category.activeLabel) return category.activeLabel;
  return `유효성분 기준 단가 (${activeShort(category)} ${category.activeBasis.label})`;
}

/** 단가 기준 성분 이름 — 없으면 고함량 기준 이름을 쓴다 */
export function activeShort(category: Category): string {
  return category.activeBasis.short ?? category.content.short;
}

/** 표 안에서 쓰는 짧은 단가 이름 */
export function offerUnitLabel(category: Category): string {
  return category.selling.label;
}

/** 판매 단가 계산식 — 카드에 그대로 적어 계산 방식을 보이게 한다 */
export function sellingPriceFormula(category: Category): string {
  if (category.selling.basis === 1 && category.id !== "multivitamin") return "실결제액 그대로 (배송비 포함 1개 값)";
  if (category.id === "omega3") return `실결제액 ÷ 총 EPA+DHA × ${category.selling.basis}${category.selling.measure}`;
  if (category.id === "magnesium") return `실결제액 ÷ 총 원소 마그네슘 × ${category.selling.basis}${category.selling.measure}`;
  if (category.id === "protein") return `실결제액 ÷ 총 순수 단백질 × ${category.selling.basis}${category.selling.measure}`;
  if (category.id === "probiotic") return `실결제액 ÷ 총 보장균수 × ${category.selling.basis}${category.selling.measure}`;
  if (category.id === "multivitamin") return `실결제액 ÷ 총 일분(총 정·캡슐 ÷ 1일 섭취량) × ${category.selling.basis}${category.selling.measure}`;
  if (category.id === "calcium") return `실결제액 ÷ 총 원소 칼슘 × ${category.selling.basis}${category.selling.measure}`;
  if (category.id === "coq10") return `실결제액 ÷ 총 CoQ10 × ${category.selling.basis}${category.selling.measure}`;
  if (category.id === "biotin") return `실결제액 ÷ 총 비오틴 × ${category.selling.basis}${category.selling.measure}`;
  if (category.id === "nmn-pill" || category.id === "nmn-powder") {
    return `실결제액 ÷ 총 NMN × ${category.selling.basis}${category.selling.measure}`;
  }
  if (category.id === "fisetin") {
    return `실결제액 ÷ 총 피세틴 × ${category.selling.basis}${category.selling.measure}`;
  }
  if (category.id === "resveratrol") {
    return `실결제액 ÷ 총 트랜스-레스베라트롤 × ${category.selling.basis}${category.selling.measure}`;
  }
  if (category.id === "humidifier") {
    return `실결제액 ÷ 물통 용량(L) × ${category.selling.basis}${category.selling.measure}`;
  }
  if (category.selling.measure === "m") {
    return `실결제액 ÷ 총 길이(m) × ${category.selling.basis}m`;
  }
  return `실결제액 ÷ 총 용량 × ${category.selling.basis}${category.selling.measure}`;
}

export function activePriceFormula(category: Category, product: Product): string {
  const active = product.active;
  if (active.priceNote) return active.priceNote;
  if (category.id === "omega3") {
    return `실결제액 ÷ 총 EPA+DHA ${formatAmount(active.activeTotal)}mg × ${category.activeBasis.basis}mg`;
  }
  if (category.id === "magnesium") {
    return `실결제액 ÷ 총 원소 마그네슘 ${formatAmount(active.activeTotal)}mg × ${category.activeBasis.basis}mg`;
  }
  if (category.id === "protein") {
    return `실결제액 ÷ 총 순수 단백질 ${formatAmount(active.activeTotal)}g × ${category.activeBasis.basis}g`;
  }
  if (category.id === "probiotic") {
    return `실결제액 ÷ 총 보장균수 ${formatAmount(active.activeTotal)}억 CFU × ${category.activeBasis.basis}억 CFU`;
  }
  if (category.id === "multivitamin") {
    return `실결제액 ÷ 총 일분 ${formatAmount(active.activeTotal)}일분 × ${category.activeBasis.basis}${category.activeBasis.measure}`;
  }
  if (category.id === "calcium") {
    return `실결제액 ÷ 총 원소 칼슘 ${formatAmount(active.activeTotal)}mg × ${category.activeBasis.basis}mg`;
  }
  if (category.id === "coq10") {
    return `실결제액 ÷ 총 CoQ10 ${formatAmount(active.activeTotal)}mg × ${category.activeBasis.basis}mg`;
  }
  if (category.id === "biotin") {
    return `실결제액 ÷ 총 비오틴 ${formatAmount(active.activeTotal)}mcg × ${category.activeBasis.basis}mcg`;
  }
  if (category.id === "spine-corrector") {
    return `실결제액 ÷ 스펙 점수 ${formatAmount(spineScore(product).score)}점 × ${category.activeBasis.basis}점`;
  }
  if (category.id === "cryo-cooler") {
    return `실결제액 ÷ 스펙 점수 ${formatAmount(cryoScore(product).score)}점 × ${category.activeBasis.basis}점`;
  }
  if (category.id === "hair-oil") {
    return `실결제액 ÷ 성분·스펙 점수 ${formatAmount(hairOilScore(product).score)}점 × ${category.activeBasis.basis}점`;
  }
  if (category.id === "potato-chips") {
    return `100g당 ${formatWon(sellingUnit(product, category))}원 ÷ 성분·스펙 점수 ${formatAmount(potatoChipScore(product).score)}점`;
  }
  if (category.id === "olive-oil-evoo") {
    return `100ml당 ${formatWon(sellingUnit(product, category))}원 ÷ 성분·스펙 점수 ${formatAmount(oliveOilEvooScore(product).score)}점`;
  }
  if (category.id === "olive-oil-frying") {
    return `100ml당 ${formatWon(sellingUnit(product, category))}원 ÷ 성분·스펙 점수 ${formatAmount(oliveOilFryScore(product).score)}점`;
  }
  if (category.id === "avocado-oil") {
    return `100ml당 ${formatWon(sellingUnit(product, category))}원 ÷ 성분·스펙 점수 ${formatAmount(avocadoOilScore(product).score)}점`;
  }
  if (category.id === "humidifier") {
    return `1L당 ${formatWon(sellingUnit(product, category))}원 ÷ 품질 점수 ${formatAmount(humidifierScore(product).score)}점`;
  }
  if (category.id === "keyboard") {
    return `실결제액 ${formatWon(sellingUnit(product, category))}원 ÷ 완성도 점수 ${formatAmount(keyboardScore(product).score)}점`;
  }
  if (isBeautyCategory(category.id)) {
    const score = formatAmount(beautyScore(product, category.id).score);
    if (isBeautyDeviceCategory(category.id)) {
      return `실결제액 ${formatWon(sellingUnit(product, category))}원 ÷ 스펙 점수 ${score}점`;
    }
    return `${category.selling.label} ${formatWon(sellingUnit(product, category))}원 ÷ 성분·스펙 점수 ${score}점`;
  }
  if (isSkincareCategory(category.id)) {
    return `${category.selling.label} ${formatWon(sellingUnit(product, category))}원 ÷ 성분·스펙 점수 ${formatAmount(skincareScore(product, category.id).score)}점`;
  }
  if (category.unit === "length") {
    return `실결제액 ÷ 총 길이 ${formatAmount(active.activeTotal)}m × ${category.activeBasis.basis}m`;
  }
  if (active.contentUnit === "핀") {
    return `실결제액 ÷ 표기 바늘 ${formatAmount(active.contentValue)}핀 × ${category.activeBasis.basis}핀`;
  }
  if (active.contentUnit === "g") {
    return `실결제액 ÷ 구성 총 용량 ${formatAmount(active.activeTotal)}g × ${category.activeBasis.basis}g`;
  }
  if (active.contentUnit === "mg") {
    if (category.id === "fisetin") {
      return `실결제액 ÷ 총 순수 피세틴 ${formatAmount(active.activeTotal)}mg × ${category.activeBasis.basis}${category.activeBasis.measure}`;
    }
    if (category.id === "resveratrol") {
      return `실결제액 ÷ 총 트랜스-레스베라트롤 ${formatAmount(active.activeTotal)}mg × ${category.activeBasis.basis}${category.activeBasis.measure}`;
    }
    return `실결제액 ÷ 총 ${category.content.short} ${formatAmount(active.activeTotal)}g × ${category.activeBasis.basis}${category.activeBasis.measure}`;
  }
  if (category.id.startsWith("creatine")) {
    return `실결제액 ÷ 순수 크레아틴 ${formatAmount(active.activeTotal)}g (모노 무게 × 87.9%)`;
  }
  return `판매 단가 ÷ ${category.content.short} 배합 ${formatAmount(active.contentValue)}%`;
}

/** 필터 통과 여부 — 필터 id는 상품 태그와 같다 */
export function matchesFilter(product: Product, filter: string): boolean {
  if (filter === "all") return true;
  return product.tags.includes(filter);
}

export interface ScoredProduct {
  product: Product;
  /** 판매 단가 — 품목 표준 단위(100ml / 10g / 10m / 1개 등) */
  unit: number;
  /** 유효성분 기준 단가 — 품목 표준 단위(100ml / 10g / 10m / 1점 등) */
  activeUnit: number;
}

export function evaluate(product: Product, category: Category): ScoredProduct {
  return {
    product,
    unit: sellingUnit(product, category),
    activeUnit: activeUnitPrice(product, category),
  };
}

/**
 * 순위 정렬.
 * - 최저가·진짜가성비: 기준값이 같으면 판매 단가가 낮은 쪽이 앞.
 * - 고함량: 성분·함량 순서(정제수·함량·무첨가)로 먼저 가르고, 그것까지 같을 때만 가격을 본다.
 */
export function sortScored(entries: ScoredProduct[], mode: RankModeId, category: Category): ScoredProduct[] {
  return [...entries].sort((a, b) => {
    if (mode === "content") {
      const byContent = compareKeys(
        contentRankKeys(a.product, category),
        contentRankKeys(b.product, category),
      );
      if (byContent !== 0) return byContent;
      // 정제수·함량·무첨가가 모두 같을 때만 마지막으로 판매 단가를 본다
      return a.unit - b.unit;
    }
    const diff = rankScore(a.product, mode, category) - rankScore(b.product, mode, category);
    return diff !== 0 ? diff : a.unit - b.unit;
  });
}

/**
 * 품목·필터별 목록. 순위 대상(일반 상품)·순위 제외(기준에 안 맞는 상품)·참고 상품(주의 상품)을 나눠 돌려준다.
 * 목록과 상단 요약 카드가 이 함수 하나를 같이 써서 1위 상품·숫자가 어긋나지 않는다.
 */
export function rankProducts(category: Category, filter: string, mode: RankModeId) {
  // MTS 롤러: 규격 탭을 먼저 적용하고, 안전성(길이·소재) 확인을 통과한 제품만 순위에 올린다
  if (category.lengthTabs) {
    const all = products.filter((product) => product.category === category.id);
    const inScope = all.filter((product) => mtsInScope(product, filter));
    const scored = inScope.map((product) => evaluate(product, category));
    return {
      ranked: sortScored(
        scored.filter((entry) => mtsSafety(entry.product).rankable),
        mode,
        category,
      ),
      excluded: [] as ScoredProduct[],
      cautions: all
        .filter((product) => !mtsSafety(product).rankable)
        .map((product) => evaluate(product, category))
        .sort((a, b) => a.unit - b.unit),
      hidden: 0,
    };
  }

  const visible = products.filter(
    (product) => product.category === category.id && matchesFilter(product, filter),
  );
  const scored = visible.map((product) => evaluate(product, category));
  // 참고(주의) 상품은 따로 모으고, 나머지 중에서도 지금 기준에 맞지 않는 상품은 번호 없이 내린다
  const regular = scored.filter((entry) => entry.product.tone !== "caution");
  const excluded = regular.filter(
    (entry) => rankExclusionReason(entry.product, category, mode) !== null,
  );
  return {
    ranked: sortScored(
      regular.filter((entry) => rankExclusionReason(entry.product, category, mode) === null),
      mode,
      category,
    ),
    excluded: sortScored(excluded, mode, category),
    cautions: scored.filter((entry) => entry.product.tone === "caution"),
    hidden: products.filter(
      (product) => product.category === category.id && !matchesFilter(product, filter),
    ).length,
  };
}

/** 세 기준 각각의 1위 — 품목을 바꾸면 데이터에서 자동으로 다시 계산된다 */
export type Winners = Record<RankModeId, ScoredProduct>;

export function categoryWinners(category: Category, filter: string): Winners | null {
  const { ranked } = rankProducts(category, filter, "price");
  if (ranked.length === 0) return null;
  const pick = (mode: RankModeId) => sortScored(ranked, mode, category)[0];
  return { price: pick("price"), content: pick("content"), value: pick("value") };
}

/**
 * 고스펙 칸에 보여 줄 값 — 평량이 없으면 롤화장지 겹수로 대신한다.
 * 4겹은 평량을 공개하지 않는 제품이 많아 ‘—’ 대신 ‘4겹’으로 두께를 보여 준다.
 */
export function contentDisplay(
  product: Product,
  category: Category,
): { value: string; unit: string; label: string } {
  // MTS 롤러의 스펙·정보 공개 칸은 등급과 점수를 보여 준다
  if (category.id === "mts-roller" && product.mts) {
    const safety = mtsSafety(product);
    return { value: safety.grade, unit: `· ${safety.score}점`, label: "스펙·정보 공개 등급" };
  }
  // 스파인코렉터의 고스펙 칸은 재질·규격·무게 표기를 점수화한 스펙 점수를 보여 준다
  if (category.id === "spine-corrector") {
    const { score } = spineScore(product);
    return { value: String(score), unit: "/10점", label: "스펙 점수" };
  }
  // 크라이오 쿨러의 고스펙 칸은 냉각 방식·도달 온도·이온토·제조국·A/S 표기를 점수화한 스펙 점수
  if (category.id === "cryo-cooler") {
    const { score } = cryoScore(product);
    return { value: String(score), unit: "/10점", label: "스펙 점수" };
  }
  // 헤어 오일의 고스펙 칸은 식물성 오일 배합 위치·함량·전성분 공개·무향·열보호를 점수화한 성분·스펙 점수
  if (category.id === "hair-oil") {
    const { score } = hairOilScore(product);
    return { value: String(score), unit: "/10점", label: "성분·스펙 점수" };
  }
  // 감자칩의 고스펙 칸은 원감자 형태·함량·오일·전성분 단순성·나트륨을 점수화한 성분·스펙 점수
  if (category.id === "potato-chips") {
    const { score } = potatoChipScore(product);
    return { value: String(score), unit: "/10점", label: "성분·스펙 점수" };
  }
  // 올리브유(생식용)의 고스펙 칸은 산도·냉압착·품종·원산지·용기·인증을 점수화한 성분·스펙 점수
  if (category.id === "olive-oil-evoo") {
    const { score } = oliveOilEvooScore(product);
    return { value: String(score), unit: "/10점", label: "성분·스펙 점수" };
  }
  // 올리브유(튀김용)의 고스펙 칸은 등급·정제 표기·용기·원산지·인증을 점수화한 성분·스펙 점수
  if (category.id === "olive-oil-frying") {
    const { score } = oliveOilFryScore(product);
    return { value: String(score), unit: "/10점", label: "성분·스펙 점수" };
  }
  // 아보카도유의 고스펙 칸은 유형·원물·원산지·용기·인증을 점수화한 성분·스펙 점수
  if (category.id === "avocado-oil") {
    const { score } = avocadoOilScore(product);
    return { value: String(score), unit: "/10점", label: "성분·스펙 점수" };
  }
  // 가습기의 고품질 칸은 방식·소재·세척·용량·가습량·유지비·안전장치를 점수화한 품질 점수
  if (category.id === "humidifier") {
    const { score } = humidifierScore(product);
    return { value: String(score), unit: "/10점", label: "품질 점수" };
  }
  // 키보드의 고스펙 칸은 타건·구조·하우징·연결·키캡·소프트웨어·기능·보증을 점수화한 완성도 점수
  if (category.id === "keyboard") {
    const { score } = keyboardScore(product);
    return { value: String(score), unit: "/10점", label: "완성도 점수" };
  }
  // 뷰티·케어 10품목의 고스펙 칸은 성분·스펙 점수(기기는 스펙 점수)
  if (isBeautyCategory(category.id)) {
    const { score } = beautyScore(product, category.id);
    return { value: String(score), unit: "/10점", label: beautyScoreLabel(category.id) };
  }
  // 스킨케어 4품목의 고스펙 칸은 핵심 성분·클린 처방·기능성 표기를 점수화한 성분·스펙 점수
  if (isSkincareCategory(category.id)) {
    const { score } = skincareScore(product, category.id);
    return { value: String(score), unit: "/10점", label: "성분·스펙 점수" };
  }
  // 영양제의 고스펙 칸은 함량·순도·원료·인증·첨가물을 점수화한 100점 만점 영양제 스펙 점수
  if (isSupplementCategory(category.id)) {
    const { score } = supplementScore(product, category);
    return { value: formatAmount(score), unit: "/100점", label: "영양제 스펙 점수" };
  }
  if (product.active.contentValue > 0) {
    return {
      value: formatAmount(product.active.contentValue),
      unit: product.active.contentUnit,
      label: category.content.label,
    };
  }
  if (category.id === "toilet-paper" && product.ply) {
    return { value: `${product.ply}`, unit: "겹", label: "겹수" };
  }
  return { value: "—", unit: "", label: category.content.label };
}

/** 요약 카드용 값 — 기준마다 숫자와 단위가 다르다 */
export function winnerValue(
  category: Category,
  mode: RankModeId,
  entry: ScoredProduct,
): { value: string; unit: string } {
  if (mode === "content") {
    const display = contentDisplay(entry.product, category);
    return { value: display.value, unit: display.unit };
  }
  if (mode === "value") {
    // MTS 롤러의 진짜가성비는 스펙·정보 공개 점수 1점당 결제금액이다 (100핀당 값은 카드 참고 숫자)
    if (category.id === "mts-roller") {
      const value = mtsValueUnit(entry.product, category);
      if (value <= 0) return { value: "—", unit: "스펙 미확인" };
      return { value: formatWon(value), unit: "원 / 스펙·정보 공개 점수 1점" };
    }
    // 2차 배치 4품목은 유효성분 기준 단가 ÷ 100점 스펙 점수 = 스펙 1점당 결제금액
    if (isScoreValueCategory(category.id)) {
      const perPoint = scoreValuePointPrice(entry.product, category);
      if (perPoint <= 0) return { value: "—", unit: "점수 미산출" };
      return {
        value: formatAmount(perPoint),
        unit: `원 / ${category.selling.label} 스펙 1점`,
      };
    }
    // 크라이오 쿨러는 ‘1점당 금액’ 대신 1개 실결제 가격과 스펙 점수를 나란히 보여 준다
    if (category.id === "cryo-cooler") {
      return {
        value: formatWon(entry.unit),
        unit: `원 · 스펙 ${cryoScore(entry.product).score}/10점`,
      };
    }
    if (category.id === "potato-chips") {
      return {
        value: formatWon(entry.activeUnit),
        unit: "원 / 100g당 스펙 1점",
      };
    }
    if (
      category.id === "olive-oil-evoo" ||
      category.id === "olive-oil-frying" ||
      category.id === "avocado-oil"
    ) {
      return {
        value: formatWon(entry.activeUnit),
        unit: "원 / 100ml당 스펙 1점",
      };
    }
    if (category.id === "humidifier") {
      return {
        value: formatWon(entry.activeUnit),
        unit: "원 / 1L당 품질 1점",
      };
    }
    if (category.id === "keyboard") {
      return {
        value: formatWon(entry.activeUnit),
        unit: "원 / 완성도 1점",
      };
    }
    if (isBeautyCategory(category.id)) {
      return {
        value: formatWon(entry.activeUnit),
        unit:
          category.unit === "count"
            ? "원 / 스펙 1점"
            : `원 / ${category.selling.label} 스펙 1점`,
      };
    }
    if (isSkincareCategory(category.id)) {
      return {
        value: formatWon(entry.activeUnit),
        unit: "원 / 100ml당 스펙 1점",
      };
    }
    if (entry.activeUnit <= 0) return { value: "—", unit: entry.product.active.priceNote ?? "" };
    return {
      value: formatWon(entry.activeUnit),
      unit: `원 / ${activeShort(category)} ${category.activeBasis.label}`,
    };
  }
  return {
    value: formatWon(entry.unit),
    unit: `원 / ${category.selling.label}`,
  };
}

/** 요약 카드 제목 — 기준마다 부르는 이름을 통일한다 */
export const WINNER_LABEL: Record<RankModeId, string> = {
  price: "최저가 1위",
  content: "고함량 1위",
  value: "진짜가성비 1위",
};

/** 품목이 있는 카테고리만 (확장 시 허브에서 바로 이동할 수 있는 품목) */
export function availableCategories(): Category[] {
  return categories.filter((category) =>
    products.some((product) => product.category === category.id),
  );
}
