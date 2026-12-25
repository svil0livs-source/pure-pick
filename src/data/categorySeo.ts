import {
  categories,
  categoryWinners,
  rankModeLabel,
  rankProducts,
  winnerValue,
  type Category,
  type CategoryId,
} from "./products";

/**
 * 품목별 개별 페이지의 검색 문구·핵심 질문·관련 품목.
 * 확인된 비교 데이터(categoryWinners)로 비교 요약 문장을 만들고,
 * 여기에는 품목 고유의 안내 문장만 둔다.
 */
export interface CategorySeo {
  /** 페이지 <title> (레이아웃이 “ · 순수픽”을 붙인다) */
  title: string;
  description: string;
  h1: string;
  lead: string;
  question: string;
  /** 비교 요약 뒤에 붙이는 품목별 한 줄 안내 */
  summaryNote: string;
  related: CategoryId[];
}

export const CATEGORY_SEO: Record<CategoryId, CategorySeo> = {
  aloe: {
    title: "무정제수 알로에 수딩젤 추천·100ml당 가격 비교",
    description:
      "정제수 0% 알로에 수딩젤을 전성분과 알로에 배합 함량, 100ml당 가격으로 비교합니다. ‘순도 100%’ 환산 표기의 실제 배합과 최저가·고함량·진짜가성비 1위를 확인하세요.",
    h1: "무정제수 알로에 수딩젤 가격 비교",
    lead:
      "정제수 0% 제품부터 ‘순도 100%’ 환산 표기 제품까지, 전성분과 알로에 배합 함량, 100ml당 가격을 같은 기준으로 다시 계산했습니다.",
    question: "알로에 수딩젤, ‘99%’ 표기와 정제수 0% 제품 중 무엇을 골라야 할까요?",
    summaryNote:
      "‘순도 100%’는 원료 환산 표기인 경우가 많아, 실제 배합 함량과 전성분 1번이 무엇인지 함께 봐야 합니다.",
    related: ["vitamin-c", "blemish-cover", "mts-roller"],
  },
  "vitamin-c": {
    title: "100% 비타민C 분말 최저가·10g당 가격 비교",
    description:
      "첨가물 없는 100% 아스코르빈산 비타민C 분말을 10g당 가격으로 비교합니다. 분말·스틱의 단가와 최저가·고함량·진짜가성비 순위를 한눈에.",
    h1: "비타민C 분말 10g당 가격 비교",
    lead:
      "첨가물 없는 식용 100% 아스코르빈산만 모아 10g당 가격과 포장 형태를 비교했습니다.",
    question: "100% 비타민C 분말, 같은 원료라면 10g당 얼마가 적당할까요?",
    summaryNote: "분말과 스틱은 같은 원료라도 포장 비용만큼 단가가 벌어집니다.",
    related: ["nmn-powder", "creatine-powder", "collagen-powder"],
  },
  "nmn-pill": {
    title: "NMN 캡슐·정 가격 비교 — 1일 NMN mg와 10g당 단가",
    description:
      "NMN 캡슐·정을 1일 NMN mg과 10g당 단가로 비교합니다. 앞면 숫자와 실제 함량이 다른 제품들의 최저가·고함량·진짜가성비 순위.",
    h1: "NMN 캡슐·정 가격 비교",
    lead:
      "캡슐·정만 따로 모아 앞면 숫자가 아니라 1일 NMN mg과 10g당 단가로 다시 줄 세웠습니다.",
    question: "NMN 캡슐, 앞면에 적힌 mg 숫자만 보고 고르면 왜 순위가 바뀔까요?",
    summaryNote:
      "‘500mg’이 2캡슐 합계이거나 정제 총중량인 경우가 많아 1일 NMN mg을 확인해야 합니다.",
    related: ["nmn-powder", "creatine-pill", "collagen-pill"],
  },
  "nmn-powder": {
    title: "NMN 가루·파우더 가격 비교 — 10g당 단가와 1일 함량",
    description:
      "NMN 가루·파우더를 스쿱 크기와 1일 NMN mg, 10g당 단가로 비교합니다. 캡슐보다 2배 안팎 싼 파우더의 최저가·고함량·진짜가성비 순위.",
    h1: "NMN 가루·파우더 가격 비교",
    lead:
      "가루·파우더만 모아 스쿱 1회의 NMN mg과 총 NMN g으로 10g당 단가를 계산했습니다.",
    question: "NMN 파우더, 스쿱 크기가 다르면 10g당 가격은 어떻게 달라질까요?",
    summaryNote: "스쿱이 0.3g인지 1g인지에 따라 병당 회분이 세 배 넘게 달라집니다.",
    related: ["nmn-pill", "creatine-powder", "vitamin-c"],
  },
  "creatine-pill": {
    title: "크레아틴 알약·캡슐 가격 비교 — 순수 크레아틴 10g당",
    description:
      "크레아틴 알약·캡슐을 부형제를 뺀 순수 크레아틴 10g당 단가로 비교합니다. 정제의 실제 모노하이드레이트 비율과 최저가·고함량 순위.",
    h1: "크레아틴 알약·캡슐 가격 비교",
    lead:
      "알약·캡슐만 모아 부형제를 뺀 순수 크레아틴(모노 무게 × 87.9%) 10g당 값으로 비교했습니다.",
    question: "크레아틴 정제의 ‘100%’ 표기, 실제 크레아틴 양은 얼마일까요?",
    summaryNote:
      "‘크레아틴 100%’ 표기는 모노하이드레이트가 유일한 원료라는 뜻이라 정제 중 실제 모노 비율을 봐야 합니다.",
    related: ["creatine-powder", "nmn-pill", "collagen-pill"],
  },
  "creatine-powder": {
    title: "크레아틴 가루 가격 비교 — 10g당 단가와 크레아퓨어 구분",
    description:
      "크레아틴 가루·파우더를 10g당 가격과 크레아퓨어 인증 여부로 비교합니다. 모노하이드레이트 100% 제품의 최저가·고함량·진짜가성비 순위.",
    h1: "크레아틴 가루·파우더 가격 비교",
    lead: "가루·파우더만 모아 10g당 가격과 크레아퓨어 인증 여부로 비교했습니다.",
    question: "크레아틴 가루, ‘99.9% 고순도’와 크레아퓨어는 무엇이 다를까요?",
    summaryNote:
      "‘99.9% 고순도’는 원료 불순물 기준이고 독일 알즈켐의 크레아퓨어 인증과는 다른 말입니다.",
    related: ["creatine-pill", "nmn-powder", "vitamin-c"],
  },
  "collagen-powder": {
    title: "저분자 콜라겐 가루·스틱 가격 비교 — 1일 콜라겐 mg",
    description:
      "저분자 콜라겐 가루·스틱을 실제 콜라겐 양과 1일 콜라겐 mg, 10g당 단가로 비교합니다. ‘3g’ 표기의 함정과 최저가·진짜가성비 순위.",
    h1: "저분자 콜라겐 가루·스틱 가격 비교",
    lead:
      "가루·스틱만 모아 부형제를 뺀 실제 콜라겐 양과 1일 콜라겐 mg, 10g당 단가로 비교했습니다.",
    question: "3g 콜라겐 스틱, 정말 3g이 전부 콜라겐일까요?",
    summaryNote:
      "3g 스틱의 3g은 콜라겐이 아니라 포 전체 무게인 경우가 많아 1일 함량을 따로 봐야 합니다.",
    related: ["collagen-pill", "vitamin-c", "royal-jelly-powder"],
  },
  "collagen-pill": {
    title: "저분자 콜라겐 알약·캡슐 가격 비교 — 1일 콜라겐 기준",
    description:
      "저분자 콜라겐 알약·캡슐을 1일 콜라겐 mg과 순수 콜라겐 10g당 단가로 비교합니다. 제품명 숫자에 가려진 실제 함량과 최저가 순위.",
    h1: "저분자 콜라겐 알약·캡슐 가격 비교",
    lead:
      "알약·캡슐만 모아 1일 콜라겐 mg과 순수 콜라겐 10g당 단가로 다시 계산했습니다.",
    question: "콜라겐 캡슐의 ‘2,000mg’ 표기, 1일 콜라겐 함량으로 환산하면?",
    summaryNote:
      "제품명의 ‘2,000mg’이 캡슐 4정 합계이거나 지표성분 숫자인 경우가 있습니다.",
    related: ["collagen-powder", "vitamin-c", "royal-jelly-pill"],
  },
  "blemish-cover": {
    title: "한스킨 블레미쉬 커버 컨실러 12g 최저가 비교",
    description:
      "한스킨 블레미쉬 커버 컨실러 12g을 1+1·묶음 구성과 배송비 포함 10g당 가격으로 비교합니다. 판매처별 최저가와 구성별 단가.",
    h1: "한스킨 블레미쉬 커버 컨실러 가격 비교",
    lead:
      "한스킨 블레미쉬 커버 컨실러 12g을 판매처·구성별로 모아 배송비 포함 10g당 가격으로 비교했습니다.",
    question: "블레미쉬 커버 12g, ‘1+1’과 낱개 중 10g당 싼 구성은?",
    summaryNote:
      "공식 1+1과 낱개, 다른 몰의 묶음 구성을 총 결제금액 기준으로 환산해 비교했습니다.",
    related: ["aloe", "mts-roller", "vitamin-c"],
  },
  "royal-jelly-fresh": {
    title: "생 로얄젤리 프레시 가격 비교 — 100g당·국산/수입",
    description:
      "생 로얄젤리(프레시)를 원산지와 100g당 가격으로 비교합니다. 국산·수입산 원액의 최저가와 프레시·분말·캡슐 차이 안내.",
    h1: "생 로얄젤리(프레시) 가격 비교",
    lead: "생로얄젤리 원액만 모아 100g당 가격과 원산지, 보관 방식을 비교했습니다.",
    question: "생 로얄젤리, 국산과 수입산 100g당 가격 차이는 얼마나 될까요?",
    summaryNote:
      "생로얄젤리는 수분이 65% 안팎이라 분말·캡슐과 직접 비교하지 않고 프레시끼리만 100g당으로 봤습니다.",
    related: ["royal-jelly-powder", "royal-jelly-pill", "collagen-powder"],
  },
  "royal-jelly-powder": {
    title: "동결건조 로얄젤리 분말 가격 비교 — 10g당·10-HDA",
    description:
      "동결건조 로얄젤리 분말을 10g당 가격과 10-HDA 표기, 원산지로 비교합니다. 부형제 없는 100% 분말의 최저가와 진짜가성비 순위.",
    h1: "동결건조 로얄젤리 분말 가격 비교",
    lead:
      "동결건조 로얄젤리 분말만 모아 10g당 가격과 10-HDA 표기, 원산지로 비교했습니다.",
    question: "동결건조 로얄젤리 분말, 10g당 가격과 10-HDA 표기는 어떻게 볼까요?",
    summaryNote:
      "원재료명이 ‘동결건조 로열젤리 100%’인지, 덱스트린 같은 부형제가 들어간 제품인지 먼저 확인해야 합니다.",
    related: ["royal-jelly-fresh", "royal-jelly-pill", "collagen-powder"],
  },
  "royal-jelly-pill": {
    title: "로얄젤리 캡슐·정 가격 비교 — 10g당·1일 함량",
    description:
      "로얄젤리 캡슐·정을 1일 로열젤리 함량과 10g당 가격으로 비교합니다. 10-HDA 표기와 구성별 단가, 최저가·진짜가성비 순위.",
    h1: "로얄젤리 캡슐·정 가격 비교",
    lead:
      "로얄젤리 캡슐·정만 모아 10g당 단가와 1일 로열젤리 mg, 10-HDA 표기로 비교했습니다.",
    question: "로얄젤리 캡슐, 1일 몇 정인지에 따라 가격 차이가 얼마나 날까요?",
    summaryNote:
      "같은 60정이라도 하루 몇 정인지에 따라 한 통의 기간과 1일 섭취량이 달라집니다.",
    related: ["royal-jelly-fresh", "royal-jelly-powder", "collagen-pill"],
  },
  "mts-roller": {
    title: "MTS 마이크로니들 롤러 비교 — 0.25·0.3mm 스펙 공개 점수",
    description:
      "MTS 마이크로니들 롤러를 0.25mm·0.3mm 규격별로 비교합니다. 바늘 길이·소재·멸균·제조국 등 6항목 스펙·정보 공개 점수와 1개당 가격 기준 순위.",
    h1: "MTS 마이크로니들 롤러 가격·스펙 비교",
    lead:
      "MTS 마이크로니들 롤러를 0.25mm·0.3mm 규격별로 나누고, 판매 페이지에서 확인한 스펙 6항목과 1개(헤드 1개) 가격으로 비교했습니다.",
    question: "MTS 롤러 0.25mm·0.3mm, 가격보다 먼저 확인할 스펙은 무엇일까요?",
    summaryNote:
      "점수는 제품 표기·정보 공개 충실도 기준이며, 의료적·시술 안전성을 보증하지 않습니다. 니들 길이와 소재가 확인된 제품만 순위에 올렸습니다.",
    related: ["aloe", "ethanol", "blemish-cover"],
  },
  "toilet-paper": {
    title: "두루마리 화장지 3겹·4겹 가격 비교 — 10m당 최저가",
    description:
      "두루마리 화장지 3겹·4겹을 총 길이 기준 10m당 가격으로 비교합니다. 롤 수에 가려진 실제 가격과 무향·무형광·천연펄프 고스펙 순위.",
    h1: "두루마리 화장지 3겹·4겹 가격 비교",
    lead:
      "두루마리 화장지 3겹·4겹을 롤 수 × 1롤 길이로 환산한 총 길이와 10m당 가격으로 비교했습니다.",
    question: "30롤 화장지, 같은 롤 수인데 10m당 가격이 왜 1.9배 차이날까요?",
    summaryNote:
      "무향·무형광·천연펄프를 표기로 확인한 제품 중에서 고스펙과 진짜가성비를 따로 줄 세웠습니다.",
    related: ["ethanol", "aloe", "blemish-cover"],
  },
  ethanol: {
    title: "소독용 에탄올 83% 가격 비교 — 100ml당 최저가",
    description:
      "소독용 에탄올 83% 의약외품을 배송비 포함 100ml당 가격으로 비교합니다. 1L·4L·18L 용량별 최저가와 70%·스프레이·99% 구분.",
    h1: "소독용 에탄올 83% 가격 비교",
    lead:
      "소독용 에탄올 83% 의약외품 원액을 배송비 포함 100ml당 가격으로 비교하고, 70%·스프레이·99% 무수는 따로 구분했습니다.",
    question: "소독용 에탄올 83%, 1L와 4L·18L 중 집에서 쓸 건 무엇일까요?",
    summaryNote:
      "18L 말통은 100ml당이 가장 싸지만 개봉 후 6개월 안에 쓰기 어려워 진짜가성비에서는 4L 이하를 봤습니다.",
    related: ["toilet-paper", "mts-roller", "aloe"],
  },
  "spine-corrector": {
    title: "스파인코렉터 추천·가격 비교 — 배송비 포함 1개 값과 재질·스펙",
    description:
      "필라테스 스파인코렉터를 배송비 포함 1개 가격으로 비교합니다. EPP·원목·아크 바렐 차이와 규격·무게·내하중 표기, 최저가·고스펙·진짜가성비 순위를 한눈에.",
    h1: "필라테스 스파인코렉터 가격 비교",
    lead:
      "같은 ‘스파인코렉터’라도 재질(EPP·원목)·규격·무게·내하중 표기에 따라 값과 쓰임이 달라집니다. 배송비 포함 1개 값과 스펙 표기 점수로 다시 줄 세웠습니다.",
    question: "스파인코렉터, 3만 원대 EPP와 17만 원 프리미엄은 무엇이 다를까요?",
    summaryNote:
      "재질·규격·무게 표기가 없어 스펙 점수가 0점인 제품은 고스펙·진짜가성비 순위에서 빼고 최저가 순위에만 두었고, 규격 표기가 판매처마다 어긋나는 제품은 ‘확인 필요’로 빼 두었습니다.",
    related: ["mts-roller", "ethanol", "toilet-paper"],
  },
  "cryo-cooler": {
    title: "크라이오 쿨링 마사지기 추천·가격 비교 — 유선형·무선형 구분",
    description:
      "크라이오 쿨링 마사지기를 배송비 포함 1개 실결제 가격으로 비교합니다. 전원을 꽂아 계속 냉각하는 유선형(거치형)과 충전식 무선형 구분, 냉각 방식·도달 온도·이온토·제조국·A/S 스펙 점수와 최저가·고스펙·진짜가성비 순위.",
    h1: "크라이오 쿨링 마사지기 가격 비교",
    lead:
      "얼려 쓰는 무전원 냉매 스틱은 사용 중 금방 미지근해져 비교 대상에서 뺐습니다. 전기를 쓰는 전동 냉각(펠티어·크라이오셀) 기기를 유선형(어댑터·거치형)과 무선형(충전식)으로 나눠, 배송비 포함 1개 실결제 가격과 스펙 점수로 다시 줄 세웠습니다.",
    question: "크라이오 쿨링 마사지기, 유선형과 무선형은 어떻게 다른가요?",
    summaryNote:
      "냉장고나 냉동실에 얼려 쓰는 무전원 냉매 스틱은 사용 중 금방 미지근해지기 때문에 비교 대상에서 제외했습니다. 전기를 쓰는 전동 냉각(펠티어·크라이오셀) 기기만 비교하며, 유선형은 방열 팬·전원 직결로 냉각이 오래 유지되고 무선형은 휴대가 편한 대신 장시간 사용하면 냉각이 약해질 수 있습니다. 스펙 점수는 냉각 방식·도달 온도 공개·이온토·제조국·A/S 표기를 더한 최대 10점이고, 이온토는 미세전류로 앰플·크림 유효성분 흡수를 돕는 기능으로 순수 쿨링만 원하면 없어도 됩니다.",
    related: ["mts-roller", "spine-corrector", "aloe"],
  },
  "hair-oil": {
    title: "헤어 오일 추천·가격 비교 — 배송비 포함 100ml당·전성분 스펙 점수",
    description:
      "헤어 오일을 배송비 포함 100ml당 가격으로 비교합니다. 100% 식물성 오일과 실리콘 베이스 세럼의 차이, 아르간·동백·호호바 배합과 함량, 전성분 공개·무향·열보호 점수로 최저가·고스펙·진짜가성비 순위를 한눈에.",
    h1: "헤어 오일 가격·성분 비교",
    lead:
      "이름에 ‘아르간 오일’이 들어가도 100% 아르간인 제품은 드뭅니다. 전성분 1번이 무엇인지, 식물성 오일이 몇 번째에 오는지, 실리콘·향료·열보호 표기가 있는지를 100ml당 가격과 함께 다시 줄 세웠습니다.",
    question: "아르간 오일 헤어오일, ‘퓨어’라는 이름과 실제 함량이 왜 다를까요?",
    summaryNote:
      "성분·스펙 점수는 식물성 오일 배합 위치(4점)·함량 표기(2점)·전성분 전체 공개(2점)·무향(1점)·열보호 표기(1점)를 더한 최대 10점이며, 전성분을 공개하지 않았거나 품절로 실결제가를 확인할 수 없는 제품은 번호 없이 ‘제외(확인 필요)’로 빼 두었습니다.",
    related: ["mts-roller", "aloe", "cryo-cooler"],
  },
  "potato-chips": {
    title: "감자칩 오리지널 추천·가격 비교 — 100g당·생감자 vs 성형",
    description:
      "맛 시즈닝을 뺀 오리지널(솔트) 감자칩을 배송비 포함 100g당 가격과 성분·스펙 점수로 비교합니다. 생감자 90% 포카칩·수미칩·포테토칩과 아보카도유·올리브유 수입 오리지널, 성형감자 프링글스의 차이와 최저가·고스펙·진짜가성비 순위를 한눈에.",
    h1: "감자칩 오리지널 가격·성분 비교",
    lead:
      "맛 시즈닝 제품을 제외한 오리지널(솔트) 감자칩만 비교합니다. 생감자를 얇게 썰어 튀긴 제품과 감자플레이크로 성형한 제품, 팜올레인유와 아보카도유·올리브유를 100g당 가격과 성분·스펙 점수로 다시 줄 세웠습니다.",
    question: "감자칩 오리지널, ‘생감자 90%’와 ‘아보카도유·올리브유’ 중 무엇을 골라야 할까요?",
    summaryNote:
      "성분·스펙 점수는 원감자 형태·함량(4점)·오일 종류(3점)·전성분 단순성(2점)·100g당 나트륨(1점)을 더한 최대 10점이며, 감자플레이크·전분으로 성형한 오리지널은 참고로 빼고 품절 제품은 번호 없이 ‘제외(확인 필요)’로 두었습니다. 맛 시즈닝(어니언·치즈·바베큐·허니버터·식초 등) 제품은 비교하지 않습니다.",
    related: ["toilet-paper", "ethanol", "mts-roller"],
  },
  "olive-oil-evoo": {
    title: "생식용 엑스트라버진 올리브유 추천·가격 비교 — 100ml당·산도·냉압착",
    description:
      "샐러드·드레싱·공복 음용용 엑스트라버진 올리브유를 배송비 포함 100ml당 가격과 성분·스펙 점수로 비교합니다. 산도 0.22% 폰타나·0.25% 미오솔·0.4% 데체코·최대 0.5% 커클랜드와 냉압착·차광 유리병·PDO·유기농 차이, 최저가·고스펙·진짜가성비 순위를 한눈에.",
    h1: "생식용 엑스트라버진 올리브유 가격·스펙 비교",
    lead:
      "생으로 먹는 엑스트라버진 올리브유만 모았습니다. 같은 엑스트라버진이라도 산도 0.22%와 0.8% 미만, 냉압착 표기 유무, 차광 유리병과 투명 유리병·플라스틱, 단일 품종·PDO·유기농 인증에 따라 100ml당 가격과 성분·스펙 점수가 갈립니다. 퓨어·포마스·혼합유는 생식용 저울이 아니어서 ‘올리브유(튀김·고열 조리용)’ 품목에 따로 두었습니다.",
    question: "생식용 엑스트라버진 올리브유, ‘산도 0.22%’와 ‘최대 0.5%’ 중 무엇을 골라야 할까요?",
    summaryNote:
      "성분·스펙 점수는 산도(3점)·냉압착·저온 추출 표기(2점)·품종·원산지(2점)·용기(차광 유리 2 · 유리 1.5 · 플라스틱 0점)·유기농·PDO/IGP 인증(1점)을 더한 최대 10점입니다. 산도·품종은 제품 표기만 인정해 표기가 없는 제품은 ‘미표기’로 두었고, ‘압착올리브유 100%’만으로는 냉압착을 인정하지 않았습니다.",
    related: ["olive-oil-frying", "potato-chips", "ethanol"],
  },
  "olive-oil-frying": {
    title: "튀김·고열 조리용 올리브유 추천·가격 비교 — 퓨어·포마스 100ml당",
    description:
      "튀김·부침·볶음용 올리브유를 배송비 포함 100ml당 가격과 성분·스펙 점수로 비교합니다. 정제 80~95% 퓨어(올리타리아·라리·페페브루노·데체코·모니니)와 올리브박 포마스(루글리오·아몰리바)의 정제 방식·발연점·용기 차이, 최저가·고스펙·진짜가성비 순위를 한눈에.",
    h1: "튀김·고열 조리용 올리브유 가격·스펙 비교",
    lead:
      "고온으로 오래 가열하는 튀김·부침에는 정제 과정을 거친 퓨어·라이트·포마스 올리브유가 맞습니다. ‘퓨어’는 최상급이 아니라 정제올리브유 80~95%에 압착올리브유를 섞은 조리용 등급이고, ‘포마스’는 압착 후 남은 올리브박에서 기름을 추출해 정제한 등급입니다. 정제 비율·추출 방식 표기와 용기, 등급을 점수로 바꿔 100ml당 가격과 나란히 뒀습니다.",
    question: "튀김용 올리브유, ‘퓨어’와 ‘포마스’는 무엇이 다르고 어느 것이 가성비일까요?",
    summaryNote:
      "성분·스펙 점수는 등급·발연점(퓨어·라이트 3 · 포마스 2 · 엑스트라버진 1점)·정제·추출 투명 표기(2점)·용기(차광 유리·캔 2 · 유리 1.5 · 플라스틱 0.5점)·원산지(2점)·HACCP 등 표기(1점)를 더한 최대 10점입니다. 포마스는 잔여 과육을 용매로 추출한 뒤 정제하는 공정이 일반적이지만 국내 라벨에 용매 추출 여부가 별도로 적혀 있지 않아 투명 표기 점수를 낮게 주었고, 발연점이 낮은 엑스트라버진은 순위에서 빼 참고로만 두었습니다.",
    related: ["olive-oil-evoo", "potato-chips", "toilet-paper"],
  },
  fisetin: {
    title: "피세틴 (Fisetin) 추천·가격 비교 — 순수 피세틴 100mg당",
    description:
      "피세틴 캡슐을 라벨의 순수 피세틴 mg으로 환산한 100mg당 가격(배송비 포함)으로 비교합니다. 노부세틴·베피세틴·바이오피세틴의 실제 피세틴 함량 차이와 최저가·고함량·진짜가성비 순위를 한눈에.",
    h1: "피세틴 (Fisetin) 캡슐 가격 비교",
    lead:
      "피세틴 캡슐·정 13종을 라벨의 순수 피세틴 mg으로 다시 계산해 배송비 포함 피세틴 100mg당 가격으로 줄 세웠습니다. 앞면 500mg이 2캡슐 합계이거나 98% 추출물 총량인 제품, 복합물 44.5mg 중 피세틴이 8mg뿐인 제품까지 구분했습니다.",
    question: "피세틴 캡슐, ‘500mg’ 표기와 복합물 표기를 어떻게 구분해서 골라야 할까요?",
    summaryNote:
      "노부세틴(Novusetin)·베피세틴(BeFisetin)은 원료 이름이고, ‘바이오 피세틴’은 고유혼합물 44.5mg 중 실제 피세틴이 8mg뿐입니다. 국내 ‘파이토 피세틴’ 제품은 라임추출분말 총량만 적어 순수 피세틴 함량을 확인할 수 없어 순위에서 뺐습니다.",
    related: ["nmn-pill", "vitamin-c", "collagen-pill"],
  },
};

/** 세 기준 1위를 실제 데이터에서 문장으로 정리한다 */
export function categoryAnswer(category: Category): string {
  const { ranked } = rankProducts(category, category.defaultFilter, "price");
  const winners = categoryWinners(category, category.defaultFilter);
  if (!winners) {
    return `${category.title} 비교 데이터를 준비하고 있습니다.`;
  }

  const filterLabel =
    category.defaultFilter === "all"
      ? "전체"
      : (category.filters.find((item) => item.id === category.defaultFilter)?.label ??
        "기본 필터");

  const formatWinner = (mode: "price" | "content" | "value") => {
    const entry = winners[mode];
    const value = winnerValue(category, mode, entry);
    const gap = value.unit.startsWith("·") ? " " : "";
    return `${entry.product.maker} ${entry.product.name}(${value.value}${gap}${value.unit})`;
  };

  return (
    `${category.title} 비교는 ${filterLabel} 기준으로 순위에 오른 ${ranked.length}종을 대상으로 합니다. ` +
    `최저가는 ${formatWinner("price")}, ` +
    `${rankModeLabel(category, "content")} 1위는 ${formatWinner("content")}, ` +
    `${rankModeLabel(category, "value")} 1위는 ${formatWinner("value")}입니다. ` +
    CATEGORY_SEO[category.id].summaryNote
  );
}

/** 관련 품목 내부 링크용 — 없는 id는 걸러 낸다 */
export function relatedCategories(category: Category): Category[] {
  return CATEGORY_SEO[category.id].related
    .map((id) => categories.find((item) => item.id === id))
    .filter((item): item is Category => Boolean(item));
}
