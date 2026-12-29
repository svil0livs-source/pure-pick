/**
 * 생활비 · 통신비 제휴할인 코너(/telecom) 데이터.
 *
 * - 성분·단가 비교(products.ts), 카드 피킹률(cards.ts)과는 별도로 관리합니다.
 * - 기준 시점: 2026-12-29 (카드사·통신사·알뜰폰 사업자 공식 페이지, 2026-12-29 확인).
 * - 카드: 연회비 ÷ 12를 차감한 '진짜 월 체감 할인액'과 피킹률로 줄 세웁니다.
 * - 알뜰폰: 프로모션 개월 수와 종료 후 정상 요금을 반영한 12·24개월 월평균 실부담으로 줄 세웁니다.
 * - 카드 프로모션·알뜰폰 요금은 매월 바뀌므로, 갱신할 때 이 파일의 숫자만 갈아끼우면 됩니다.
 */

export const TELECOM_AS_OF = "2026-12-29";
export const TELECOM_AS_OF_LABEL = "2026년 12월 29일 기준";
export const TELECOM_PAGE_PATH = "/telecom";
export const TELECOM_UPDATE_NOTICE =
  "2026-12-29 실측 · 카드 프로모션과 알뜰폰 요금은 매월 바뀝니다";
export const TELECOM_DISCLAIMER =
  "이 페이지의 제휴카드·알뜰폰 정보는 카드사·통신사·알뜰폰 사업자의 공개 자료를 2026년 12월 29일 기준으로 정리한 참고 정보입니다. 프로모션 기간·금액·조건은 카드사와 통신사 사정으로 수시로 바뀌니 발급·가입 전 각 공식 페이지의 유의사항을 꼭 확인하세요.";

export const TELECOM_CARD_BASIS =
  "진짜 월 체감 할인액 = 월 할인액(프로모션 포함, 각 실적 구간의 월 한도) − 연회비 ÷ 12. 피킹률(%) = (월 할인 − 연회비 ÷ 12) ÷ 전월 실적 × 100. 정률 카드(10%·25%)는 한도까지 채운 최대 기준이고, 실제 할인은 통신요금 × 할인율 안에서 한도까지만 붙습니다.";

export const TELECOM_MVNO_BASIS =
  "12·24개월 월평균 실부담 = (프로모션 월 요금 × 프로모션 개월 + 정상 월 요금 × 남은 개월) ÷ 기간. 유심비·eSIM 발급비·가입비는 넣지 않았습니다. 알뜰폰 프로모션은 선착순·조기 종료가 잦으니 가입 전 각 사업자 공식 페이지에서 최신 요금을 확인하세요.";

/* ─────────────────────────────────────────────────────────────
   공통 타입·필터
   ───────────────────────────────────────────────────────────── */

export type TelecomCarrierId = "skt" | "kt" | "lgu" | "mvno";

export const TELECOM_CARRIERS: { id: "all" | TelecomCarrierId; label: string }[] = [
  { id: "all", label: "전체" },
  { id: "skt", label: "SKT" },
  { id: "kt", label: "KT" },
  { id: "lgu", label: "LG U+" },
  { id: "mvno", label: "알뜰폰" },
];

export const TELECOM_CARRIER_LABEL: Record<TelecomCarrierId, string> = {
  skt: "SKT",
  kt: "KT",
  lgu: "LG U+",
  mvno: "알뜰폰",
};

/** 전월 실적 선택 옵션 (원) */
export const TELECOM_SPEND_OPTIONS: number[] = [
  300000, 500000, 700000, 1000000, 1200000, 1500000,
];

/* ─────────────────────────────────────────────────────────────
   ① 통신비 제휴카드
   ───────────────────────────────────────────────────────────── */

export interface TelecomCardTier {
  /** 전월 실적 하한 (원) */
  minSpend: number;
  /** 기본(상시) 월 할인 한도 — 정률 카드는 한도(캡) */
  base: number;
  /** 생활요금 정기결제 3건 이상일 때 기본 한도 (삼성카드 계열) */
  baseMax?: number;
  /** 프로모션 추가 월 할인 (원) */
  promo?: number;
  /** 프로모션 포함 월 최대 할인 (원) */
  monthly: number;
  /** 생활요금 정기결제 3건 이상일 때 프로모션 포함 월 최대 할인 */
  monthlyMax?: number;
  /** 프로모션 적용 개월 수 — 없으면 상시 */
  promoMonths?: number;
  /** 프로모션 종료 후 월 할인 (원) */
  postPromo: number;
  /** 정률 카드의 할인율 (%) — 있으면 정률 카드 */
  rate?: number;
  /** 프로모션 종료 후 할인율 (%) */
  postPromoRate?: number;
  /** 프로모션 종료 후 한도 (원) — 없으면 monthly 와 동일 */
  postPromoCap?: number;
  /** 이 구간 메모 */
  note?: string;
}

export interface TelecomCard {
  id: string;
  name: string;
  issuer: string;
  /** 이 카드로 할인받을 수 있는 통신사 */
  carriers: TelecomCarrierId[];
  /** 카드 상단 배지 문구 */
  carrierLabel: string;
  /** 본인 실물카드 기준 연회비 (원) */
  annualFee: number;
  annualFeeLabel: string;
  /** flat = 정액 할인, rate = 통신요금의 일정 비율 할인 */
  mode: "flat" | "rate";
  /** 정률 카드의 기본 할인율 (%) */
  rate?: number;
  /** 한 줄 핵심 */
  headline: string;
  /** 전월 실적 구간별 할인 */
  tiers: TelecomCardTier[];
  /** 조건·유의사항 (펼침) */
  conditions: string[];
  /** 주의 한 줄 */
  caveat?: string;
  /** 알뜰폰 대상 메모 */
  mvnoNote?: string;
  /** 공식 안내 링크 */
  infoLabel: string;
  infoUrl: string;
  infoNote?: string;
  /** 확인일 */
  checkedAt: string;
}

export const TELECOM_CARDS: TelecomCard[] = [
  {
    id: "shinhan-mr-life",
    name: "신한카드 Mr.Life",
    issuer: "신한카드",
    carriers: ["skt", "kt", "lgu"],
    carrierLabel: "전 통신사",
    annualFee: 15000,
    annualFeeLabel: "1만 5,000원(국내전용 S&) / 1만 8,000원(Visa)",
    mode: "rate",
    rate: 10,
    headline: "전기·도시가스·통신요금을 합쳐 10% 할인 — 통신만 보면 월 최대 1만 원",
    tiers: [
      {
        minSpend: 300000,
        base: 3000,
        monthly: 3000,
        postPromo: 3000,
        rate: 10,
        note: "월납(전기·가스·통신) 공통 한도 3,000원",
      },
      {
        minSpend: 500000,
        base: 7000,
        monthly: 7000,
        postPromo: 7000,
        rate: 10,
        note: "월납(전기·가스·통신) 공통 한도 7,000원",
      },
      {
        minSpend: 1000000,
        base: 10000,
        monthly: 10000,
        postPromo: 10000,
        rate: 10,
        note: "월납(전기·가스·통신) 공통 한도 10,000원",
      },
    ],
    conditions: [
      "SKT·KT·LG U+ 통신요금(인터넷·집전화·이동통신·결합상품 포함) 자동납부 시 결제일 10% 할인 (상시)",
      "일 1회, 1회 승인금액 5만 원까지 할인(1회 최대 5,000원) — 전기·가스·통신요금이 월 한도(3,000·7,000·10,000원)를 함께 씁니다",
      "알뜰폰 요금은 할인 대상이 아닙니다",
      "신규 발급 회원은 카드 사용 등록월 다음 달 말까지 실적과 관계없이 30~50만 원 구간 한도(3,000원)가 적용됩니다",
      "편의점·병원·약국·세탁소 10%, 밤 9시~오전 9시 온라인쇼핑·택시·외식 10%, 주말 대형마트 10%·주유 리터당 60원은 별도 한도",
    ],
    caveat:
      "통신비 전용 한도 기준입니다. 전기·가스·통신요금이 같은 날 결제되면 하루 1건만 할인되니, 자동납부일을 서로 다른 날로 두면 한도를 다 쓸 수 있습니다.",
    infoLabel: "신한카드 공식 안내",
    infoUrl: "https://www.shinhancard.com/pconts/html/card/apply/credit/1187937_2207.html",
    infoNote: "신한카드 Mr.Life 상품 페이지",
    checkedAt: "2026-12-29",
  },
  {
    id: "lotte-loca365",
    name: "롯데카드 LOCA 365",
    issuer: "롯데카드",
    carriers: ["skt", "kt", "lgu"],
    carrierLabel: "전 통신사",
    annualFee: 20000,
    annualFeeLabel: "2만 원(국내전용·해외겸용)",
    mode: "rate",
    rate: 10,
    headline: "이동통신 자동납부 10% — 월 5,000원 한도, 관리비·공과금·교통까지 10%",
    tiers: [
      {
        minSpend: 500000,
        base: 5000,
        monthly: 5000,
        postPromo: 5000,
        rate: 10,
        note: "건당 2만 원 이상 결제 · 월 1회 · 월 한도 5,000원",
      },
    ],
    conditions: [
      "SKT·KT·LG U+ 이동통신요금 자동납부 건만 10% 결제일 할인 (건당 2만 원 이상, 월 1회, 월 한도 5,000원)",
      "인터넷·TV 등 결합상품과 알뜰폰 이용금액은 할인 대상이 아닙니다",
      "전월 1일~말일 50만 원 이상 이용 시(본인+가족카드 합산) 혜택이 제공됩니다 — 상시",
      "아파트관리비·전기·가스·대중교통·보험료·학습지·배달앱도 각 10%(각 월 5,000원, 생활업종 통합 월 최대 35,000원) + 스트리밍 월 1,500원",
      "최초 발급 시 카드발급일~다음 달 말일까지 실적과 관계없이 생활업종 할인이 제공됩니다",
    ],
    caveat:
      "통신비 10% 할인은 월 5,000원이 한도라, 통신요금이 5만 원을 넘어도 할인은 5,000원에서 멈춥니다.",
    infoLabel: "네이버 카드검색 · LOCA 365",
    infoUrl: "https://card-search.naver.com/item?cardAdId=10141",
    infoNote: "롯데카드 공시 기준 (2026-12-29 갱신)",
    checkedAt: "2026-12-29",
  },
  {
    id: "samsung-id-on",
    name: "삼성카드 iD ON",
    issuer: "삼성카드",
    carriers: ["skt", "kt", "lgu", "mvno"],
    carrierLabel: "전 통신사 · 알뜰폰 일부",
    annualFee: 20000,
    annualFeeLabel: "2만 원(실물) / 1만 5,000원(모바일단독)",
    mode: "rate",
    rate: 10,
    headline: "교통·이동통신·스트리밍 10% — 통합 한도 월 1만~2만 원",
    tiers: [
      {
        minSpend: 300000,
        base: 10000,
        monthly: 10000,
        postPromo: 10000,
        rate: 10,
        note: "교통·이동통신·스트리밍 통합 한도 10,000원",
      },
      {
        minSpend: 600000,
        base: 20000,
        monthly: 20000,
        postPromo: 20000,
        rate: 10,
        note: "교통·이동통신·스트리밍 통합 한도 20,000원",
      },
    ],
    conditions: [
      "SKT·KT·LG U+와 일부 알뜰폰(SK텔링크·KT스카이라이프·KT M모바일·헬로모바일·미디어로그) 이동통신요금 정기결제 시 10% 결제일 할인 (상시)",
      "교통(버스·지하철·택시)·이동통신·스트리밍 10%가 통합 월 한도(30만 원 구간 1만 원 / 60만 원 구간 2만 원)를 함께 씁니다",
      "결합상품 요금, 휴대전화 단말기 구매금액, 대리점 카드 결제는 제외",
      "할인받은 이동통신·교통·스트리밍 이용금액은 다음 달 전월 실적에서 제외됩니다",
      "커피·배달앱·델리 중 가장 많이 쓴 한 곳 30%(월 1만 원)와 온라인 간편결제·해외 3% 혜택은 별도 한도",
    ],
    caveat:
      "알뜰폰은 위 5개 사업자만 할인 대상입니다. 통신비만 쓰면 실적이 빠지지 않도록 다른 결제로 30만·60만 원 구간을 채워야 합니다.",
    mvnoNote: "SK텔링크 · KT스카이라이프 · KT M모바일 · 헬로모바일 · 미디어로그",
    infoLabel: "삼성카드 공식 안내",
    infoUrl: "https://www.samsungcard.com/personal/card/showroom/UHPPCA0212M0.jsp",
    infoNote: "삼성카드 iD ON 상품 페이지",
    checkedAt: "2026-12-29",
  },
  {
    id: "skt-hyundai-m3-telecom",
    name: "SKT-현대카드M Edition3 (통신할인형2.0)",
    issuer: "현대카드",
    carriers: ["skt"],
    carrierLabel: "SKT",
    annualFee: 20000,
    annualFeeLabel: "2만 원(국내전용·Visa·Amex)",
    mode: "flat",
    headline: "SKT 자동이체 월 최대 3만 1천 원 — 프로모션은 첫 할인월부터 24개월",
    tiers: [
      {
        minSpend: 500000,
        base: 15000,
        promo: 14000,
        monthly: 29000,
        promoMonths: 24,
        postPromo: 0,
        note: "2026년 12월 프로모션 +14,000원",
      },
      {
        minSpend: 1000000,
        base: 25000,
        promo: 6000,
        monthly: 31000,
        promoMonths: 24,
        postPromo: 0,
        note: "2026년 12월 프로모션 +6,000원",
      },
    ],
    conditions: [
      "SKT 통신요금 자동이체 시 전월 이용금액 50만 원 이상 15,000원 · 100만 원 이상 25,000원 청구 할인 — 첫 할인월 포함 24개월",
      "2026년 12월 프로모션: 직전 6개월(2026.6~11) 모든 현대카드 결제 이력이 없는 대상 카드 기소지 회원에게 50만 원 구간 +14,000원 / 100만 원 구간 +6,000원 추가 (프로모션 금액은 매월 변경)",
      "신규 발급 시 발급월 포함 2개월간 전월 이용금액과 관계없이 15,000원(100만 원 이상 25,000원) 할인",
      "전월 이용금액 50만 원 미만이면 청구 할인 제외 — 할인받은 SKT 통신요금은 전월 실적에서 제외",
      "24개월이 지나면 통신요금 청구 할인이 끝나고 업종별 0.5~3%(100만 원 이상 1.5배) M포인트 적립으로 자동 전환됩니다",
    ],
    caveat:
      "할인 기간은 카드 발급일이 아니라 '첫 청구 할인 적용월'부터 24개월입니다. 실적을 못 채운 달도 기간은 그대로 차감됩니다.",
    infoLabel: "현대카드 공식 안내",
    infoUrl: "https://www.hyundaicard.com/HCSP/hdc_SKT_ed3_MSKTE3_2606.html",
    infoNote: "SKT-제휴카드 2026년 12월 프로모션 페이지",
    checkedAt: "2026-12-29",
  },
  {
    id: "kb-t-economy",
    name: "T-economy KB국민카드",
    issuer: "KB국민카드",
    carriers: ["skt"],
    carrierLabel: "SKT",
    annualFee: 15000,
    annualFeeLabel: "1만 5,000원(국내전용·국내외겸용)",
    mode: "flat",
    headline: "SKT 자동이체 30만 원 1만 2천 원 · 70만 원 1만 7천 원 — 프로모션 없는 상시 할인",
    tiers: [
      {
        minSpend: 300000,
        base: 12000,
        monthly: 12000,
        postPromo: 12000,
        note: "상시",
      },
      {
        minSpend: 700000,
        base: 17000,
        monthly: 17000,
        postPromo: 17000,
        note: "상시",
      },
    ],
    conditions: [
      "SKT 통신요금 자동이체 시 전월 이용실적 30만 원 이상 12,000원 · 70만 원 이상 17,000원 청구 할인 (상시)",
      "최초 카드 사용 등록일부터 다음 달 말일까지는 실적이 없어도 1구간(12,000원)이 적용됩니다",
      "SKT 이동통신요금 자동이체만 대상(가입자 명의 무관). 인터넷·IPTV는 SKT 고객센터에서 이동통신요금과 합산 자동이체를 요청해야 할인됩니다",
      "할인받은 통신요금(해당 이용금액 전체), 세금·공과금·아파트관리비는 전월 실적에서 제외",
      "2026년 12월 KB국민카드 이벤트: 직전 6개월 KB국민 개인신용카드 이용 이력이 없고 SKT 자동납부를 처음 거는 회원에게 20만~30만 원 구간 24개월 월 1만 원 프로모션 (기본 할인과 중복 불가)",
    ],
    caveat:
      "할인받은 SKT 통신요금이 통째로 실적에서 빠지므로, 실적 30만·70만 원을 통신요금으로 채우는 계산은 피하세요.",
    infoLabel: "KB국민카드 공식 안내",
    infoUrl: "https://card.kbcard.com/CRD/DVIEW/HCAMCXPRICAC0076?cooperationcode=04288",
    infoNote: "T-economy KB국민카드 상품 페이지",
    checkedAt: "2026-12-29",
  },
  {
    id: "samsung-t-naneun-hyetaek",
    name: "T나는혜택 삼성카드",
    issuer: "삼성카드",
    carriers: ["skt"],
    carrierLabel: "SKT",
    annualFee: 20000,
    annualFeeLabel: "2만 원(국내전용·Mastercard)",
    mode: "flat",
    headline: "SKT 30만 원 구간 기본 7,000원 + 프로모션 13,000원 = 월 2만 원",
    tiers: [
      {
        minSpend: 300000,
        base: 7000,
        baseMax: 10000,
        promo: 13000,
        monthly: 20000,
        monthlyMax: 23000,
        promoMonths: 24,
        postPromo: 7000,
        note: "기본 7,000원(생활요금 3건 이상 10,000원) + 프로모션 13,000원",
      },
      {
        minSpend: 700000,
        base: 10000,
        baseMax: 13000,
        promo: 11000,
        monthly: 21000,
        monthlyMax: 24000,
        promoMonths: 24,
        postPromo: 10000,
        note: "프로모션 11,000원은 2026.10 공시 기준",
      },
      {
        minSpend: 1200000,
        base: 13000,
        baseMax: 16000,
        promo: 9000,
        monthly: 22000,
        monthlyMax: 25000,
        promoMonths: 24,
        postPromo: 13000,
        note: "프로모션 9,000원은 2026.10 공시 기준",
      },
    ],
    conditions: [
      "SKT·SK브로드밴드·SK 세븐모바일 통신요금을 건당 15,000원 이상 정기결제하면 전월 이용금액 구간별 기본 한도(7,000~13,000원) 결제일 할인",
      "전월 생활요금 정기결제(아파트관리비·4대보험·보험·코웨이/SK매직 렌탈·웨이브/FLO, 5,000원 이상) 건수에 따라 기본 한도가 올라갑니다: 30만 원 3건 이상 10,000원 · 70만 원 13,000원 · 120만 원 16,000원",
      "2026년 12월 T world 프로모션: 전월 30만 원 이상 기본 7,000원 + 프로모션 13,000원 = 월 20,000원 (최대 24개월, 48만 원)",
      "프로모션은 직전 6개월 삼성카드 결제 이력이 없는 회원 대상이고 금액은 매월 바뀝니다 — 70만·120만 원 구간 프로모션 11,000·9,000원은 2026년 10월 공시 기준",
      "할인은 통합 월 1회, 통신요금 정기결제가 월 한도보다 적으면 결제금액만큼만 할인",
    ],
    caveat:
      "표의 '진짜 월 체감 할인액'은 생활요금 정기결제 0건(기본 한도 7,000원) 기준으로 계산했습니다. 생활요금 3건을 옮기면 월 3,000원이 더 붙습니다.",
    mvnoNote: "SK 세븐모바일도 할인 대상",
    infoLabel: "삼성카드 공식 안내",
    infoUrl:
      "https://www.samsungcard.com/home/card/cardinfo/PGHPPCCCardCardinfoDetails001?click=hubca_partner_AAP1752&code=AAP1752",
    infoNote: "T나는혜택 삼성카드 상품 페이지 · T world 2026.12 프로모션",
    checkedAt: "2026-12-29",
  },
  {
    id: "shinhan-kt-family-dc",
    name: "KT 가족만족 DC 신한카드",
    issuer: "신한카드",
    carriers: ["kt"],
    carrierLabel: "KT",
    annualFee: 15000,
    annualFeeLabel: "1만 5,000원(국내전용) / 1만 8,000원(Master)",
    mode: "flat",
    headline: "KT 통신요금(인터넷·TV·휴대폰) 자동납부 30만 원 7,000원 · 70만 원 1만 5천 원",
    tiers: [
      { minSpend: 300000, base: 7000, monthly: 7000, postPromo: 7000, note: "상시" },
      { minSpend: 700000, base: 15000, monthly: 15000, postPromo: 15000, note: "상시" },
    ],
    conditions: [
      "KT 통신요금(인터넷·TV·집전화·휴대폰) 자동납부 시 전월 이용금액 30만 원 이상 7,000원 · 70만 원 이상 15,000원 결제일 할인 (상시)",
      "KT 통신요금 가맹점에서 발생하는 알뜰폰 요금(예: kt M mobile)도 할인 대상에 포함됩니다",
      "신규 발급 회원은 카드 사용 등록월 다음 달 말까지 30만 원 구간(7,000원)이 적용됩니다",
      "통신요금 자동납부 필수 · 통신요금이 한도보다 적으면 요금만큼만 할인",
      "전월 실적 제외: 세금·4대보험·도시가스·전기·수도요금, 무이자할부, 상품권 등",
    ],
    caveat:
      "KT 제휴카드 프로모션(아껴드림)은 카드사 기준으로 매월 운영됩니다. 위 금액은 카드 자체의 상시 기본 할인입니다.",
    mvnoNote: "KT 통신요금 가맹점의 일부 KT망 알뜰폰 요금(예: kt M mobile) 포함",
    infoLabel: "신한카드 공식 안내",
    infoUrl: "https://www.shinhancard.com/pconts/html/card/apply/credit/1223352_2207.html",
    infoNote: "KT 가족만족 DC 신한카드 상품 페이지",
    checkedAt: "2026-12-29",
  },
  {
    id: "bc-kt-dc-plus",
    name: "KT DC Plus BC바로카드",
    issuer: "BC바로카드",
    carriers: ["kt"],
    carrierLabel: "KT",
    annualFee: 12000,
    annualFeeLabel: "1만 2,000원(국내전용·Master) / 1만 5,000원(Visa)",
    mode: "flat",
    headline: "연회비 1만 2천 원으로 KT 자동이체 7,000~13,000원 — 상시 할인",
    tiers: [
      { minSpend: 300000, base: 7000, monthly: 7000, postPromo: 7000, note: "상시" },
      { minSpend: 700000, base: 13000, monthly: 13000, postPromo: 13000, note: "상시" },
    ],
    conditions: [
      "KT 유·무선 통신요금(인터넷·IPTV 포함) 자동이체 시 전월 이용금액 30만 원 이상 7,000원 · 70만 원 이상 13,000원 결제일 할인 (상시)",
      "통신요금 자동이체는 BC카드/페이북 또는 KT 고객센터(114)에서 신청",
      "전월 이용금액 30만 원 미만이면 할인 없음 · 월 통신요금이 한도보다 적으면 요금만큼만 할인",
      "SK주유소 1% 할인(월 1,000원 한도)은 별도",
    ],
    caveat:
      "프로모션 기간에는 70만 원 구간 한도가 최대 18,000원까지 확대되기도 합니다(카드사 월별 안내 확인).",
    infoLabel: "BC바로카드 상품 안내",
    infoUrl: "https://card-lounge.toss.im/card/10221",
    infoNote: "BC바로카드 KT DC PLUS 공시 (토스 카드라운지)",
    checkedAt: "2026-12-29",
  },
  {
    id: "lotte-lg-u-x-loca",
    name: "LG U+ X LOCA 롯데카드",
    issuer: "롯데카드",
    carriers: ["lgu"],
    carrierLabel: "LG U+",
    annualFee: 20000,
    annualFeeLabel: "2만 원(국내전용·해외겸용)",
    mode: "flat",
    headline: "LG U+ 자동납부 최대 월 2만 원 — 25개월부터 6,000~10,000원으로 줄어듦",
    tiers: [
      {
        minSpend: 300000,
        base: 10000,
        monthly: 10000,
        promoMonths: 25,
        postPromo: 6000,
        note: "발급월 포함 25개월까지 10,000원 → 이후 6,000원",
      },
      {
        minSpend: 700000,
        base: 15000,
        monthly: 15000,
        promoMonths: 25,
        postPromo: 8000,
        note: "발급월 포함 25개월까지 15,000원 → 이후 8,000원",
      },
      {
        minSpend: 1200000,
        base: 20000,
        monthly: 20000,
        promoMonths: 25,
        postPromo: 10000,
        note: "발급월 포함 25개월까지 20,000원 → 이후 10,000원",
      },
    ],
    conditions: [
      "LG U+ 유·무선 통신요금 자동납부 건만 결제일 할인 (자동납부 필수)",
      "발급월 포함 25개월까지: 30만 원 이상 10,000원 · 70만 원 이상 15,000원 · 120만 원 이상 20,000원",
      "25개월 초과부터: 30만 원 이상 6,000원 · 70만 원 8,000원 · 120만 원 10,000원",
      "LG U+ X LOCA로 할인받은 이용금액, 국세·지방세·공과금·아파트관리비·대중교통 등은 전월 실적에서 제외",
      "최초 발급 후 카드발급일~다음 달 말일까지 실적과 관계없이 30만 원 구간(10,000원) 적용",
    ],
    caveat:
      "할인받은 통신요금이 통째로 전월 실적에서 빠지기 때문에, 실적을 30만 원에 딱 맞춰 쓰면 다음 달 구간이 내려갈 수 있습니다.",
    infoLabel: "롯데카드 상품 안내",
    infoUrl: "https://card-lounge.toss.im/card/6266",
    infoNote: "LG U+ X LOCA 공시 (토스 카드라운지)",
    checkedAt: "2026-12-29",
  },
  {
    id: "hana-lg-u-family",
    name: "LG U+ FAMILY 하나카드",
    issuer: "하나카드",
    carriers: ["lgu"],
    carrierLabel: "LG U+",
    annualFee: 25000,
    annualFeeLabel: "2만 5,000원(Master·UPI) / 3만 원(AMEX)",
    mode: "rate",
    rate: 25,
    headline: "LG U+ 통신요금의 25% 청구 할인 — 1~24개월, 이후 15%로 내려감",
    tiers: [
      {
        minSpend: 300000,
        base: 17000,
        monthly: 17000,
        postPromo: 17000,
        rate: 25,
        promoMonths: 24,
        postPromoRate: 15,
        postPromoCap: 17000,
        note: "1~24개월 25% · 한도 17,000원 → 25개월~ 15% · 한도 17,000원",
      },
      {
        minSpend: 700000,
        base: 25000,
        monthly: 25000,
        postPromo: 25000,
        rate: 25,
        promoMonths: 24,
        postPromoRate: 15,
        postPromoCap: 25000,
        note: "1~24개월 25% · 한도 25,000원 → 25개월~ 15% · 한도 25,000원",
      },
    ],
    conditions: [
      "LG U+ 통신요금 자동이체 금액의 25% 청구 할인(카드 최초 발급 후 1~24개월) — 30만 원 이상 월 한도 17,000원 · 70만 원 이상 25,000원",
      "25개월부터는 할인율이 15%로 내려갑니다 (한도는 17,000원·25,000원 그대로)",
      "인터넷·IPTV 등 LG U+ 유선 요금 자동이체에도 할인 적용",
      "전월 실적 산정에서 LG U+ 통신비 자동이체 금액은 제외",
      "최초 카드 사용 등록 후 다음 달 말까지는 실적 30만 원 미만이어도 30만 원 구간 적용",
    ],
    caveat:
      "25% 한도(17,000원)를 다 받으려면 월 통신요금이 68,000원(70만 원 구간 25,000원은 10만 원) 이상이어야 합니다. 25개월 뒤 15%가 되면 같은 7만 원 요금에 10,500원만 할인됩니다.",
    infoLabel: "하나카드 공식 안내",
    infoUrl: "https://www.hanacard.co.kr/OPI42000000D.web?CD_PD_SEQ=14108",
    infoNote: "U+Family 하나카드 상품 페이지",
    checkedAt: "2026-12-29",
  },
  {
    id: "bc-kt-mvno-card",
    name: "KT 마이알뜰폰 BC 바로카드",
    issuer: "BC바로카드",
    carriers: ["mvno"],
    carrierLabel: "알뜰폰 · KT",
    annualFee: 20000,
    annualFeeLabel: "2만 원(국내전용·Master) / 2만 3,000원(Visa)",
    mode: "flat",
    headline: "KT 알뜰폰 자동납부 30만 원 8,000원 · 70만 원 15,000원 (프로모션 24개월)",
    tiers: [
      {
        minSpend: 300000,
        base: 7000,
        promo: 1000,
        monthly: 8000,
        promoMonths: 24,
        postPromo: 7000,
        note: "기본 7,000원 + 프로모션 1,000원",
      },
      {
        minSpend: 700000,
        base: 13000,
        promo: 2000,
        monthly: 15000,
        promoMonths: 24,
        postPromo: 13000,
        note: "기본 13,000원 + 프로모션 2,000원",
      },
    ],
    conditions: [
      "KT 알뜰폰 통신요금 자동납부 시 30만 원 이상 8,000원(기본 7,000 + 프로모션 1,000) · 70만 원 이상 15,000원(기본 13,000 + 프로모션 2,000) 결제일 할인",
      "프로모션은 최대 24개월 — 최초 카드 사용 등록일 다음 달 이내에 KT 알뜰폰 자동납부가 시작되어야 하고, 회차는 실적 미달·해지와 관계없이 차감됩니다",
      "프로모션은 해외겸용 중 MasterCard에 한해 제공됩니다",
      "추가 할인은 단일 매출 15,000원 이상 KT 알뜰폰 통신요금에 제공",
      "신규 회원은 최초 카드 사용 등록일 다음 달 말까지 최소 실적 구간(8,000원)이 적용됩니다",
    ],
    caveat:
      "KT 알뜰폰(KT망 알뜰폰 사업자) 요금만 할인됩니다. SKT·LG U+망 알뜰폰 요금은 대상이 아닙니다.",
    mvnoNote: "KT 알뜰폰(KT M모바일 등 KT망 알뜰폰 사업자) 요금 자동납부",
    infoLabel: "kt M모바일 공식 이벤트",
    infoUrl:
      "https://www.ktmmobile.com/event/cprtCardPanel.do?cprtCardCtgCd=PCARD00012&cprtCardGdncSeq=15",
    infoNote: "kt M모바일 제휴카드 이벤트 (2026.12.1~12.31)",
    checkedAt: "2026-12-29",
  },
  {
    id: "samsung-uplus-mvno-partners",
    name: "U+알뜰폰 파트너스 삼성카드",
    issuer: "삼성카드",
    carriers: ["mvno"],
    carrierLabel: "알뜰폰 · LG U+",
    annualFee: 20000,
    annualFeeLabel: "2만 원(국내전용·Visa)",
    mode: "flat",
    headline: "U+ 알뜰폰 정기결제 30만 원 구간 최대 2만 원 — 프로모션 24개월",
    tiers: [
      {
        minSpend: 300000,
        base: 7000,
        baseMax: 10000,
        promo: 10000,
        monthly: 17000,
        monthlyMax: 20000,
        promoMonths: 24,
        postPromo: 7000,
        note: "기본 7,000원(생활요금 3건 이상 10,000원) + 프로모션 10,000원",
      },
      {
        minSpend: 700000,
        base: 10000,
        baseMax: 13000,
        promo: 8000,
        monthly: 18000,
        monthlyMax: 21000,
        promoMonths: 24,
        postPromo: 10000,
        note: "기본 10,000원(3건 이상 13,000원) + 프로모션 8,000원",
      },
      {
        minSpend: 1200000,
        base: 13000,
        baseMax: 16000,
        promo: 6000,
        monthly: 19000,
        monthlyMax: 22000,
        promoMonths: 24,
        postPromo: 13000,
        note: "기본 13,000원(3건 이상 16,000원) + 프로모션 6,000원",
      },
    ],
    conditions: [
      "U+ 알뜰폰 파트너사의 LG U+ 통신요금을 정기결제하면 전월 이용금액 구간별 기본 한도(7,000~13,000원) 결제일 할인",
      "전월 생활요금 정기결제(아파트관리비·4대보험·보험·렌탈, 10,000원 이상) 건수에 따라 기본 한도가 올라갑니다: 30만 원 3건 이상 10,000원 · 70만 원 13,000원 · 120만 원 16,000원",
      "2026년 12월 프로모션(2027년 1월 매출부터 24개월): 30만 원 +10,000원(총 17,000~20,000원) · 70만 원 +8,000원(18,000~21,000원) · 120만 원 +6,000원(19,000~22,000원)",
      "프로모션은 직전 6개월 삼성 개인신용카드 결제 이력이 없고 U+알뜰폰 파트너스 카드로 정기결제 이력이 없는 회원 대상",
      "할인은 통합 월 1회, U+알뜰폰 통신요금 정기결제 합산 금액이 한도보다 적으면 요금만큼만 할인",
    ],
    caveat:
      "표의 '진짜 월 체감 할인액'은 생활요금 정기결제 0건(기본 한도 7,000원) 기준으로 계산했습니다.",
    mvnoNote: "U+ 알뜰폰 파트너사의 LG U+ 통신요금 정기결제",
    infoLabel: "U+유모바일 공식 안내",
    infoUrl:
      "https://www.uplusumobile.com/product/guide/benefitCopCardDesc?gubun=sscard",
    infoNote: "U+유모바일 제휴카드 할인 안내 (2026.12 프로모션)",
    checkedAt: "2026-12-29",
  },
];

/** 전월 실적에 해당하는 구간(가장 높은 하한) — 실적이 모자라면 null */
export function tierForSpend(card: TelecomCard, spend: number): TelecomCardTier | null {
  let picked: TelecomCardTier | null = null;
  for (const tier of card.tiers) {
    if (spend >= tier.minSpend && (!picked || tier.minSpend > picked.minSpend)) {
      picked = tier;
    }
  }
  return picked;
}

/** 실제 월 통신요금을 넣었을 때의 월 할인액 (정률 카드는 요금 × 할인율, 한도까지만) */
export function cardMonthlyDiscount(
  card: TelecomCard,
  tier: TelecomCardTier,
  telecomBill: number,
): number {
  if (tier.rate != null) {
    return Math.min(tier.monthly, Math.round((telecomBill * tier.rate) / 100));
  }
  return Math.min(tier.monthly, telecomBill);
}

/** 진짜 월 체감 할인액 = 월 할인액 − 연회비 ÷ 12 */
export function cardNetMonthly(
  card: TelecomCard,
  tier: TelecomCardTier,
  telecomBill = Number.POSITIVE_INFINITY,
): number {
  return cardMonthlyDiscount(card, tier, telecomBill) - card.annualFee / 12;
}

/** 피킹률(%) = (월 할인 − 연회비 ÷ 12) ÷ 전월 실적 × 100 */
export function cardPickingRate(
  card: TelecomCard,
  tier: TelecomCardTier,
  spend: number,
  telecomBill = Number.POSITIVE_INFINITY,
): number {
  if (spend <= 0) return 0;
  return (cardNetMonthly(card, tier, telecomBill) / spend) * 100;
}

/** 정렬: 실적 구간이 있는 카드만 — 실할인 내림차순 */
export interface TelecomCardRanking {
  card: TelecomCard;
  tier: TelecomCardTier | null;
  net: number;
  rate: number;
}

export function rankTelecomCards(
  carrier: "all" | TelecomCarrierId,
  spend: number,
): TelecomCardRanking[] {
  const list = TELECOM_CARDS.filter(
    (card) => carrier === "all" || card.carriers.includes(carrier),
  ).map((card) => {
    const tier = tierForSpend(card, spend);
    return {
      card,
      tier,
      net: tier ? cardNetMonthly(card, tier) : Number.NEGATIVE_INFINITY,
      rate: tier ? cardPickingRate(card, tier, spend) : 0,
    };
  });
  return list.sort((a, b) => {
    if (a.tier && !b.tier) return -1;
    if (!a.tier && b.tier) return 1;
    return b.net - a.net || a.card.name.localeCompare(b.card.name, "ko");
  });
}

/* ─────────────────────────────────────────────────────────────
   ② 알뜰폰 프로모션 요금제
   ───────────────────────────────────────────────────────────── */

export type MvnoSegmentId = "low" | "value" | "large" | "xl";

export const MVNO_SEGMENTS: { id: "all" | MvnoSegmentId; label: string; hint: string }[] = [
  { id: "all", label: "전체", hint: "모든 데이터 구간" },
  { id: "low", label: "저가 3~7GB", hint: "3GB·7GB 등 가벼운 데이터 — 소진 후 1Mbps 또는 과금" },
  { id: "value", label: "가성비 15GB", hint: "15GB + 3Mbps · 통화 100분·문자 100건" },
  { id: "large", label: "대용량 71GB+", hint: "11GB + 매일 2GB + 3Mbps · 통화·문자 무제한" },
  { id: "xl", label: "100GB+", hint: "100GB + 5Mbps · 통화·문자 무제한" },
];

export const MVNO_SEGMENT_LABEL: Record<MvnoSegmentId, string> = {
  low: "저가 3~7GB",
  value: "가성비 15GB",
  large: "대용량 71GB+",
  xl: "100GB+",
};

export type MvnoNetwork = "SKT" | "KT" | "LGU+";

export interface MvnoPlan {
  id: string;
  /** 알뜰폰 사업자 */
  carrier: string;
  /** 빌려 쓰는 통신망 */
  network: MvnoNetwork;
  name: string;
  segment: MvnoSegmentId;
  /** 데이터 표기 (예: "11GB + 매일 2GB + 3Mbps") */
  dataLabel: string;
  /** 통화·문자 조건 */
  callLabel: string;
  /** 프로모션 월 요금 (원) */
  promoPrice: number;
  /** 프로모션 개월 수 — 0이면 평생 할인 */
  promoMonths: number;
  /** 프로모션 종료 후 정상 월 요금 (원) */
  regularPrice: number;
  /** 할인 전 정가 (있으면) */
  listPrice?: number;
  /** 평생 할인 여부 */
  lifetime?: boolean;
  /** 할인 유형 라벨 (예: "7개월 할인") */
  promoTypeLabel: string;
  benefits: string[];
  caveat?: string;
  sourceLabel: string;
  sourceUrl: string;
}

export const MVNO_PLANS: MvnoPlan[] = [
  {
    id: "theone-top7gb-millie",
    carrier: "더원모바일",
    network: "KT",
    name: "TOP 7GB 기본 (밀리의서재)",
    segment: "low",
    dataLabel: "7GB + 1Mbps",
    callLabel: "통화·문자 무제한(부가통화 300분)",
    promoPrice: 110,
    promoMonths: 7,
    regularPrice: 22000,
    listPrice: 35200,
    promoTypeLabel: "7개월 할인",
    benefits: [
      "밀리의서재 전자책 구독권 평생 제공",
      "7GB 소진 후 1Mbps로 계속",
      "약정 없음",
    ],
    caveat:
      "가입 월부터 3개월 내 음성·데이터 사용 이력이 없으면 할인 혜택이 중단될 수 있습니다. 일반유심 6,600원 / NFC 유심 8,800원.",
    sourceLabel: "빠꼼이 · 평생요금제닷컴 (더원모바일 공식 확인 2026-12-29)",
    sourceUrl: "https://ppakkomi.com/phone-plans/the-one-mobile/top-7gb-basic-millie-kt",
  },
  {
    id: "mobing-5g-100min-3gb",
    carrier: "모빙",
    network: "LGU+",
    name: "[L] 5G 100분3GB",
    segment: "low",
    dataLabel: "3GB (소진 후 과금)",
    callLabel: "통화 100분·문자 100건",
    promoPrice: 2800,
    promoMonths: 0,
    regularPrice: 2800,
    listPrice: 17600,
    lifetime: true,
    promoTypeLabel: "평생 할인",
    benefits: ["평생 할인(종료일 없음)", "5G · 약정 없음"],
    caveat:
      "데이터를 다 쓰면 1Mbps 제한이 아니라 추가 요금이 과금됩니다(MB당 22.53원). 유심 4,400원(NFC 6,600원) · eSIM 2,750원.",
    sourceLabel: "평생요금제닷컴 · 빠꼼이 (모빙 공식 확인 2026-12-29)",
    sourceUrl: "https://pyungyo.com/plans/mobing-LPZ1008828-9542/",
  },
  {
    id: "theone-top15gb-100min-millie",
    carrier: "더원모바일",
    network: "KT",
    name: "TOP 15GB 100분 (밀리의서재)",
    segment: "value",
    dataLabel: "15GB + 3Mbps",
    callLabel: "통화 100분·문자 100건",
    promoPrice: 990,
    promoMonths: 7,
    regularPrice: 33000,
    promoTypeLabel: "7개월 할인",
    benefits: ["밀리의서재 전자책 구독권", "15GB 소진 후 3Mbps로 계속"],
    caveat: "통화 100분·문자 100건만 기본 제공됩니다.",
    sourceLabel: "빠꼼이 (더원모바일 공식 2026-12-29 수집)",
    sourceUrl: "https://ppakkomi.com/phone-plans/the-one-mobile/top-15gb-100min-millie",
  },
  {
    id: "tplus-withyou-15gb-100min",
    carrier: "티플러스",
    network: "SKT",
    name: "티플 위드유 15GB+ (100분)(G car)",
    segment: "value",
    dataLabel: "15GB + 3Mbps",
    callLabel: "통화 100분·문자 100건",
    promoPrice: 1900,
    promoMonths: 7,
    regularPrice: 31900,
    promoTypeLabel: "7개월 할인",
    benefits: ["G car 제휴 혜택", "SKT망 LTE", "통화 100분·문자 100건"],
    caveat: "통화 100분·문자 100건만 기본 제공됩니다.",
    sourceLabel: "빠꼼이 (티플러스 공식 2026-12-29 수집)",
    sourceUrl: "https://ppakkomi.com/phone-plans/tplus/tipeul-with-you-15gb-skt-2",
  },
  {
    id: "theone-top11gb-millie",
    carrier: "더원모바일",
    network: "KT",
    name: "TOP 11GB 기본 (밀리의서재)",
    segment: "large",
    dataLabel: "11GB + 매일 2GB + 3Mbps",
    callLabel: "통화·문자 무제한",
    promoPrice: 990,
    promoMonths: 7,
    regularPrice: 40700,
    promoTypeLabel: "7개월 할인",
    benefits: ["밀리의서재 전자책 구독권", "매일 2GB 리필 · 소진 후 3Mbps", "통화·문자 무제한"],
    caveat: "8개월째부터 월 40,700원으로 41배 가까이 오릅니다 — 할인 종료 알림을 걸어두세요.",
    sourceLabel: "빠꼼이 (더원모바일 공식 2026-12-29 수집)",
    sourceUrl: "https://ppakkomi.com/phone-plans/the-one-mobile/top-11gb-basic-millie-kt",
  },
  {
    id: "amobile-next-71gb",
    carrier: "A모바일",
    network: "SKT",
    name: "A 넥스트 71GB+",
    segment: "large",
    dataLabel: "11GB + 매일 2GB + 3Mbps",
    callLabel: "통화·문자 무제한",
    promoPrice: 3000,
    promoMonths: 7,
    regularPrice: 36300,
    promoTypeLabel: "7개월 할인",
    benefits: ["SKT망 LTE", "통화·문자 무제한", "약정 없음"],
    caveat: "7개월 할인형 — 8개월째부터 월 36,300원.",
    sourceLabel: "빠꼼이 (A모바일 공식 2026-12-29 수집)",
    sourceUrl: "https://ppakkomi.com/phone-plans/a-mobile/next-71gb-plus",
  },
  {
    id: "eseuwon-71gb-unlimited",
    carrier: "에스원안심모바일",
    network: "LGU+",
    name: "71GB+/무제한",
    segment: "large",
    dataLabel: "11GB + 매일 2GB + 3Mbps",
    callLabel: "통화·문자 무제한(영상·부가 300분)",
    promoPrice: 3000,
    promoMonths: 7,
    regularPrice: 39600,
    promoTypeLabel: "7개월 할인",
    benefits: [
      "알닷(Alldot) 전용 요금제",
      "eSIM·NFC 유심 지원",
      "LG U+ 인터넷 결합 시 인터넷 요금 할인",
    ],
    caveat: "알닷에서만 가입할 수 있습니다. 8개월째부터 월 39,600원.",
    sourceLabel: "빠꼼이 (알닷 공식 2026-12-29 수집)",
    sourceUrl: "https://ppakkomi.com/phone-plans/eseuwonansim-mobile/71gb-plus-unlimited",
  },
  {
    id: "eg-old-all-unlimited",
    carrier: "이지모바일",
    network: "LGU+",
    name: "오래쓰는 All 무제한",
    segment: "large",
    dataLabel: "11GB + 매일 2GB + 3Mbps",
    callLabel: "통화·문자 무제한(부가통화 300분)",
    promoPrice: 21450,
    promoMonths: 12,
    regularPrice: 39600,
    promoTypeLabel: "12개월 할인",
    benefits: [
      "12개월 할인형 — 1년 내내 같은 요금",
      "일반유심 무료 · eSIM 2,750원",
      "약정 없음 · 테더링 11GB",
    ],
    caveat: "가입 신청 당월에 개통이 완료되어야 혜택이 적용됩니다.",
    sourceLabel: "빠꼼이 · 평생요금제닷컴 (이지모바일 공식 확인 2026-12-29)",
    sourceUrl: "https://ppakkomi.com/phone-plans/eg-mobile/oraesseuneun-all-unlimited",
  },
  {
    id: "chance-24m-11gb",
    carrier: "찬스모바일",
    network: "LGU+",
    name: "음성기본 11GB+일 2GB+_24개월",
    segment: "large",
    dataLabel: "11GB + 매일 2GB + 3Mbps",
    callLabel: "통화·문자 무제한(부가통화 300분)",
    promoPrice: 22500,
    promoMonths: 24,
    regularPrice: 38500,
    promoTypeLabel: "24개월 할인",
    benefits: [
      "24개월 할인형 — 2년 내내 같은 요금",
      "통화·문자 무제한 · 테더링 11GB",
      "약정 없음",
    ],
    caveat:
      "개통일 기준 93일 내 해지·정지가 불가하고, 미 유지 시 할인 반환금이 청구됩니다. 일반유심 6,600원(NFC 8,800원) · eSIM 2,750원.",
    sourceLabel: "평생요금제닷컴 · 알뜰비교 (찬스모바일 공식 확인 2026-12-29)",
    sourceUrl: "https://pyungyo.com/promo/chancemobile-LPZ1004673/",
  },
  {
    id: "shake-lte-11gb-cu20",
    carrier: "쉐이크모바일",
    network: "KT",
    name: "쉐이크 LTE 11GB+일2GB+_CU20% 할인",
    segment: "large",
    dataLabel: "11GB + 매일 2GB + 3Mbps (최대 91GB)",
    callLabel: "통화·문자 무제한(부가통화 300분)",
    promoPrice: 23900,
    promoMonths: 0,
    regularPrice: 23900,
    listPrice: 48400,
    lifetime: true,
    promoTypeLabel: "평생 할인",
    benefits: [
      "평생 할인(정가 48,400원 → 23,900원)",
      "CU 편의점 결제 20% 할인",
      "데이터 쉐어링 1회선 무료 · olleh Wi-Fi",
    ],
    caveat: "테더링은 기본 제공량(11GB) 안에서만 쓸 수 있습니다.",
    sourceLabel: "쉐이크모바일 공식 · 평생요금제닷컴 확인 2026-12-29",
    sourceUrl: "https://shakemobile.co.kr/M2Mobile/feeDetail/PL247T543_13",
  },
  {
    id: "theone-top100gb-millie",
    carrier: "더원모바일",
    network: "KT",
    name: "TOP 100GB 기본 (밀리의서재)",
    segment: "xl",
    dataLabel: "100GB + 5Mbps",
    callLabel: "통화·문자 무제한",
    promoPrice: 3300,
    promoMonths: 7,
    regularPrice: 48400,
    promoTypeLabel: "7개월 할인",
    benefits: ["밀리의서재 전자책 구독권", "100GB 소진 후 5Mbps로 계속", "통화·문자 무제한"],
    caveat: "8개월째부터 월 48,400원.",
    sourceLabel: "빠꼼이 (더원모바일 공식 2026-12-29 수집)",
    sourceUrl: "https://ppakkomi.com/phone-plans/the-one-mobile/top-100gb-basic-millie-kt",
  },
  {
    id: "eyes-100gb-lotsi-millie",
    carrier: "아이즈모바일",
    network: "KT",
    name: "[K]롯시&밀리 100GB+",
    segment: "xl",
    dataLabel: "100GB + 5Mbps",
    callLabel: "통화·문자 무제한",
    promoPrice: 4900,
    promoMonths: 7,
    regularPrice: 55000,
    promoTypeLabel: "7개월 할인",
    benefits: ["밀리의서재 구독", "롯데시네마 제휴 혜택", "100GB 소진 후 5Mbps"],
    caveat: "8개월째부터 월 55,000원.",
    sourceLabel: "빠꼼이 (아이즈모바일 공식 2026-12-29 수집)",
    sourceUrl: "https://ppakkomi.com/phone-plans/eyes-mobile/k-rotsi-milli-100gb-plus",
  },
];

/** 기간(12/24개월) 동안의 월평균 실부담 (원) */
export function mvnoMonthlyAvg(plan: MvnoPlan, months: number): number {
  if (plan.lifetime || plan.promoMonths <= 0) return plan.promoPrice;
  const promoMonths = Math.min(plan.promoMonths, months);
  const rest = months - promoMonths;
  return (plan.promoPrice * promoMonths + plan.regularPrice * rest) / months;
}

/** 기간 총부담 (원) */
export function mvnoTotal(plan: MvnoPlan, months: number): number {
  return Math.round(mvnoMonthlyAvg(plan, months) * months);
}

/** 프로모션 종료 후 월 요금 라벨 */
export function mvnoAfterLabel(plan: MvnoPlan): string {
  if (plan.lifetime) {
    return `평생 ${plan.promoPrice.toLocaleString("ko-KR")}원`;
  }
  const start = plan.promoMonths + 1;
  return `${start}개월째부터 ${plan.regularPrice.toLocaleString("ko-KR")}원`;
}

export function rankMvnoPlans(segment: "all" | MvnoSegmentId, months: number): MvnoPlan[] {
  return MVNO_PLANS.filter((plan) => segment === "all" || plan.segment === segment).sort(
    (a, b) =>
      mvnoMonthlyAvg(a, months) - mvnoMonthlyAvg(b, months) ||
      mvnoMonthlyAvg(a, 24) - mvnoMonthlyAvg(b, 24),
  );
}

/* ─────────────────────────────────────────────────────────────
   안내 문구 · 우선순위 · 공식 확인처
   ───────────────────────────────────────────────────────────── */

export const TELECOM_TIPS: { title: string; body: string }[] = [
  {
    title: "카드 할인은 '자동납부' 등록이 필수",
    body: "통신요금을 카드로 한 번 결제하는 것과 다릅니다. 통신사(또는 알뜰폰 사업자) 앱·고객센터에서 카드 자동이체를 신청해야 다음 달 청구서부터 할인이 붙습니다. 카드만 발급받고 자동이체를 안 바꾸면 할인은 0원입니다.",
  },
  {
    title: "프로모션은 '직전 6개월 무실적' 조건이 붙습니다",
    body: "통신사 제휴카드의 추가 할인은 대개 직전 6개월(2026년 12월 기준 6~11월) 해당 카드사 결제 이력이 없는 회원에게만 붙습니다. 프로모션 금액과 기간은 매월 바뀌므로 발급 전 그 달의 카드사 공지를 확인하세요.",
  },
  {
    title: "실적에서 빠지는 결제가 있습니다",
    body: "세금·공과금·아파트관리비·4대보험·대중교통·상품권·무이자할부는 전월 실적에서 빠집니다. 할인받은 통신요금 자체가 실적에서 빠지는 카드(삼성 iD ON, T-economy, LG U+ X LOCA 등)는 실적을 조금 넉넉히 잡아야 구간이 내려가지 않습니다.",
  },
  {
    title: "알뜰폰 요금은 할인 대상이 아닌 카드가 많습니다",
    body: "Mr.Life·LOCA 365는 알뜰폰 요금을 할인하지 않고, SKT·KT·LG U+ 제휴카드는 각 통신사 요금만 됩니다. 알뜰폰은 KT 마이알뜰폰 BC 바로카드(KT 알뜰폰), U+알뜰폰 파트너스 삼성카드(U+ 알뜰폰), 삼성 iD ON(일부 알뜰폰 5개사)처럼 알뜰폰을 대상에 넣은 카드를 골라야 합니다.",
  },
  {
    title: "알뜰폰 프로모션은 7개월이 평균, 그 뒤 요금이 오릅니다",
    body: "2026-12-29 기준 기간 할인 요금제 2,225개의 할인 기간 중앙값은 7개월, 할인이 끝나면 월 요금이 중앙값 34,900원(월 +18,300원)으로 오릅니다. 8개월째 요금과 해지·변경 시점을 미리 확인하고, 할인 종료 알림을 걸어두세요.",
  },
  {
    title: "유지 조건·유심비도 함께 확인하세요",
    body: "찬스모바일 24개월 요금제는 개통일 기준 93일 내 해지·정지 시 할인 반환금이 청구됩니다. 일반유심 4,400~8,800원, eSIM 2,750원이 따로 붙는 경우가 있어 12·24개월 월평균에는 유심비를 넣지 않았습니다.",
  },
];

export const TELECOM_OFFICIAL_LINKS: { name: string; note: string; url: string }[] = [
  {
    name: "SKT T 다이렉트샵 제휴카드",
    note: "SKT 제휴카드 할인·라이트할부 안내 (2026년 12월 프로모션)",
    url: "https://shop.tworld.co.kr/exhibition/view?exhibitionId=P00000513",
  },
  {
    name: "KT 제휴카드 안내",
    note: "KT 통신비 할인 제휴카드 목록·연회비",
    url: "https://product.kt.com/benefit/membership/web/card.html",
  },
  {
    name: "LG U+ 제휴카드 할인",
    note: "LG U+ 제휴카드별 월 할인액·기간",
    url: "https://www.lguplus.com/benefit-affiliate/card-discount",
  },
  {
    name: "kt M모바일 제휴카드",
    note: "KT 마이알뜰폰 BC 바로카드 프로모션",
    url: "https://www.ktmmobile.com/event/cprtCardPanel.do?cprtCardCtgCd=PCARD00012&cprtCardGdncSeq=15",
  },
  {
    name: "U+유모바일 제휴카드",
    note: "U+알뜰폰 파트너스 삼성카드 할인 안내",
    url: "https://www.uplusumobile.com/product/guide/benefitCopCardDesc?gubun=sscard",
  },
  {
    name: "알뜰폰 요금 비교 (스마트초이스)",
    note: "알뜰폰 허브·스마트초이스에서 실제 가입 가능 요금 확인",
    url: "https://www.smartchoice.or.kr/",
  },
  {
    name: "평생요금제닷컴",
    note: "할인 종료 후 요금과 24개월 합계 (2026-12-29 갱신)",
    url: "https://pyungyo.com/promo/",
  },
  {
    name: "빠꼼이 알뜰폰 요금제",
    note: "데이터 구간별·할인 기간별 요금제 비교 (2026-12-29 수집)",
    url: "https://ppakkomi.com/mvno-plans",
  },
];
