/**
 * 카테고리 탐색 — 상단 검색·그룹 필터·품목 퀵 버튼이 함께 쓰는 목록.
 *
 * 봄 님이 정한 그룹(영양제/건강 · 뷰티/스킨케어 · 생활/뷰티기기 · 식품/간식)으로 48개 품목을 나눕니다.
 * 비교 데이터가 준비된 품목은 `categoryId`로 연결해 바로 이동하고, 준비 중 품목은
 * `status: "soon"`으로 표시만 합니다.
 * 품목을 추가하려면 `src/data/products.ts`에 카테고리·상품을 넣고
 * 여기 항목의 `categoryId`를 채우면 됩니다.
 */

import type { CategoryId } from "./products";

export type CatalogGroupId = "health" | "beauty" | "living" | "food";
export type NavigatorGroupId = "all" | CatalogGroupId;

export interface CatalogItem {
  name: string;
  /** 짧은 품목명 — 퀵 버튼·검색 결과에 쓴다 */
  shortName: string;
  /** 비교 데이터가 있는 품목이면 연결 */
  categoryId?: CategoryId;
  /** 무엇을 비교하는지 한 줄 */
  detail: string;
  status: "ready" | "soon";
  /** 첫 화면 퀵 버튼에 ‘인기’ 표시를 붙이는 대표 품목 */
  featured?: boolean;
}

export interface CatalogGroup {
  id: CatalogGroupId;
  index: string;
  title: string;
  /** 그룹 필터 버튼에 쓰는 짧은 이름 */
  label: string;
  kicker: string;
  description: string;
  items: CatalogItem[];
}

export const catalogGroups: CatalogGroup[] = [
  {
    id: "health",
    index: "01",
    title: "영양제/건강",
    label: "영양제/건강",
    kicker: "Health",
    description:
      "같은 성분이라도 표기 숫자와 실제 함량이 다릅니다. 영양제는 첨가물·부형제 여부까지 확인하고, 원료 순도와 실제 함량을 꼼꼼히 비교·추천합니다.",
    items: [
      {
        name: "100% 순수 비타민C 분말",
        shortName: "비타민C",
        categoryId: "vitamin-c",
        detail: "100% 아스코르빈산 분말 · 10g당 비교",
        status: "ready",
        featured: true,
      },
      {
        name: "NMN 캡슐·정",
        shortName: "NMN 알약",
        categoryId: "nmn-pill",
        detail: "캡슐·정만 · 1일 NMN mg · 10g당 비교",
        status: "ready",
        featured: true,
      },
      {
        name: "NMN 가루·파우더",
        shortName: "NMN 가루",
        categoryId: "nmn-powder",
        detail: "파우더만 · 1일 NMN mg · 10g당 비교",
        status: "ready",
      },
      {
        name: "크레아틴 알약·캡슐",
        shortName: "크레아틴 알약",
        categoryId: "creatine-pill",
        detail: "캡슐·정만 · 순수 크레아틴 10g당 비교",
        status: "ready",
      },
      {
        name: "크레아틴 가루·파우더",
        shortName: "크레아틴 가루",
        categoryId: "creatine-powder",
        detail: "모노하이드레이트 파우더 · 크레아퓨어 구분",
        status: "ready",
      },
      {
        name: "저분자 콜라겐 가루·스틱",
        shortName: "콜라겐 가루",
        categoryId: "collagen-powder",
        detail: "스틱·파우더만 · 1일 콜라겐 mg · 10g당 비교",
        status: "ready",
        featured: true,
      },
      {
        name: "저분자 콜라겐 알약·캡슐",
        shortName: "콜라겐 알약",
        categoryId: "collagen-pill",
        detail: "정제·캡슐만 · 1일 콜라겐 mg · 10g당 비교",
        status: "ready",
      },
      {
        name: "생 로얄젤리 (프레시)",
        shortName: "로얄젤리 프레시",
        categoryId: "royal-jelly-fresh",
        detail: "생로얄젤리 · 100g당 비교 · 국산/수입산",
        status: "ready",
      },
      {
        name: "동결건조 로얄젤리 분말",
        shortName: "로얄젤리 분말",
        categoryId: "royal-jelly-powder",
        detail: "동결건조 분말 · 10g당 비교 · 10-HDA 표기",
        status: "ready",
      },
      {
        name: "로얄젤리 캡슐·정",
        shortName: "로얄젤리 캡슐",
        categoryId: "royal-jelly-pill",
        detail: "캡슐·정만 · 1일 로열젤리 mg · 10g당 비교",
        status: "ready",
      },
      {
        name: "피세틴 (Fisetin) 캡슐·정",
        shortName: "피세틴",
        categoryId: "fisetin",
        detail: "순수 피세틴 100mg당 비교 · 상단 팩트 체크(노화 역전·수명 연장 임상 근거, 고용량 연구 프로토콜) · 노부세틴·베피세틴·바이오피세틴 구분",
        status: "ready",
      },
      {
        name: "레스베라트롤 (Resveratrol) 캡슐",
        shortName: "레스베라트롤",
        categoryId: "resveratrol",
        detail: "트랜스-레스베라트롤 100mg당 비교 · 상단 팩트 체크(SIRT1·장수 주장 임상 근거) · 단일 성분·Veri-te·복합 제제 구분",
        status: "ready",
      },
      {
        name: "오메가3 (EPA+DHA 기준)",
        shortName: "오메가3",
        categoryId: "omega3",
        detail: "오메가3 10종 · 어유(캡슐) 무게가 아닌 EPA+DHA 1,000mg당 비교 · rTG·EE·식물성·1캡슐 900mg+·IFOS 필터 · 1캡슐 EPA+DHA·순도·인증 100점 스펙 점수",
        status: "ready",
        featured: true,
      },
      {
        name: "마그네슘 (원소 마그네슘 기준)",
        shortName: "마그네슘",
        categoryId: "magnesium",
        detail: "마그네슘 10종 · 원료 화합물 무게가 아닌 원소 마그네슘 100mg당 비교 · 글리시네이트·구연산·말레이트·산화·마그테인 필터 · 1정 400~500mg 일일 상한 350mg 주의",
        status: "ready",
      },
      {
        name: "단백질 보충제 (WPC·WPI·ISP)",
        shortName: "단백질",
        categoryId: "protein",
        detail: "단백질 보충제 10종 · 스쿱 무게가 아닌 순수 단백질 10g당 비교 · WPC·WPI·식물성(ISP)·블렌드·당류 2g 이하 필터 · 1스쿱 단백질·순도·인증 100점 스펙 점수",
        status: "ready",
      },
      {
        name: "유산균 (프로바이오틱스)",
        shortName: "유산균",
        categoryId: "probiotic",
        detail: "유산균 10종 · 투입균수가 아닌 보장균수 10억 CFU당 비교 · 국내 건기식·해외직구·하루 100억+·실온/냉장·단일/복합 균주 필터 · 균주 코드·인증 100점 스펙 점수",
        status: "ready",
      },
      {
        name: "종합비타민 (멀티비타민)",
        shortName: "종합비타민",
        categoryId: "multivitamin",
        detail: "종합비타민 12종 · 1정 가격이 아닌 1일분당 비교 · 1일 3정·2정·1병 환산 · 1일 300원 이하·활성형·킬레이트·국내 건기식·고스펙 해외 필터 · 성분 수·활성형·인증 100점 스펙 점수",
        status: "ready",
        featured: true,
      },
      {
        name: "칼슘 (원소 칼슘 기준)",
        shortName: "칼슘",
        categoryId: "calcium",
        detail: "칼슘 11종 · 화합물 무게가 아닌 원소 칼슘 100mg당 비교 · 구연산·킬레이트·Mg·D 동반·국내 건기식·어골칼슘 필터 · 1일 원소 칼슘·형태·인증 100점 스펙 점수",
        status: "ready",
      },
      {
        name: "코엔자임Q10 (CoQ10 기준)",
        shortName: "코엔자임Q10",
        categoryId: "coq10",
        detail: "코엔자임Q10 10종 · CoQ10 100mg당 비교 · 유비퀴논·유비퀴놀·Kaneka·BioPerine·1일 200mg+·국내 건기식 필터 · 1일 CoQ10·형태·흡수 보조 100점 스펙 점수",
        status: "ready",
      },
      {
        name: "비오틴 (1,000mcg 기준)",
        shortName: "비오틴",
        categoryId: "biotin",
        detail: "비오틴 10종 · 한 통 가격이 아닌 비오틴 1,000mcg당 비교 · 5,000mcg+·10,000mcg·맥주효모·국내 건기식 필터 · 고함량 혈액검사 간섭 주의 · 1일 비오틴·형태·인증 100점 스펙 점수",
        status: "ready",
      },
    ],
  },
  {
    id: "beauty",
    index: "02",
    title: "뷰티/스킨케어",
    label: "뷰티/스킨케어",
    kicker: "Beauty",
    description:
      "표기 퍼센트보다 전성분 1번과 배합 비율을 먼저 봅니다. 알로에젤·컨실러·헤어 오일과 토너·에센스·수분크림·유분크림 스킨케어 40종, 선크림·샴푸·트리트먼트 30종을 성분과 단위당 가격, 성분·스펙 점수로 비교합니다.",
    items: [
      {
        name: "무정제수 알로에 수딩젤",
        shortName: "알로에젤",
        categoryId: "aloe",
        detail: "무정제수 수딩젤 · 100ml당 비교",
        status: "ready",
        featured: true,
      },
      {
        name: "한스킨 블레미쉬 커버 컨실러 12g",
        shortName: "블레미쉬 커버",
        categoryId: "blemish-cover",
        detail: "한스킨 컨실러 12g · 1+1·배송비 포함 10g당 비교",
        status: "ready",
      },
      {
        name: "헤어 오일 (식물성·실리콘 비교)",
        shortName: "헤어오일",
        categoryId: "hair-oil",
        detail: "100% 식물성 오일·실리콘 베이스 구분 · 배송비 포함 100ml당 비교 · 성분·스펙 점수",
        status: "ready",
        featured: true,
      },
      {
        name: "토너 (수분·진정·각질 토너)",
        shortName: "토너",
        categoryId: "toner",
        detail: "토너 10종 · 대용량·리필·무향료·최고급 필터 · 배송비 포함 100ml당 비교 · 핵심 성분·클린 처방·각질 성분 성분·스펙 점수",
        status: "ready",
        featured: true,
      },
      {
        name: "에센스 (앰플·퍼스트 에센스)",
        shortName: "에센스",
        categoryId: "essence",
        detail: "에센스 10종 · 2만원 이하·발효·무향료·최고급 필터 · 배송비 포함 100ml당 비교 · 핵심 활성·기능성 표기 성분·스펙 점수 · 프리미엄은 국내 정상 유통가",
        status: "ready",
      },
      {
        name: "수분크림 (수분·장벽 크림)",
        shortName: "수분크림",
        categoryId: "moisturizer",
        detail: "수분크림 10종 · 대용량·무향료·수딩·최고급 필터 · 배송비 포함 100ml당 비교 · 히알루론산·세라마이드·수분 제형 성분·스펙 점수",
        status: "ready",
        featured: true,
      },
      {
        name: "유분크림 (고지질·장벽 재생 크림)",
        shortName: "유분크림",
        categoryId: "oil-cream",
        detail: "유분크림 10종 · 대용량·더모·무향료·최고급 필터 · 배송비 포함 100ml(100g)당 비교 · 보습 지질·장벽 재생 성분 성분·스펙 점수 · 바디 겸용·더모·럭셔리 구분",
        status: "ready",
      },
      {
        name: "선크림 (차단방식·SPF/PA)",
        shortName: "선크림",
        categoryId: "sunscreen",
        detail: "선크림 10종 · 무기자차·저자극·워터프루프·미백·주름 기능성·최고급 필터 · 배송비 포함 100ml당 비교 · SPF·PA·차단방식·클린 처방 성분·스펙 점수 · 2개·기획세트 100ml당",
        status: "ready",
        featured: true,
      },
      {
        name: "샴푸 (대용량·기능성)",
        shortName: "샴푸",
        categoryId: "shampoo",
        detail: "샴푸 10종 · 1L 이상·탈모완화 기능성·약산성·클린 처방 필터 · 배송비 포함 100ml(g)당 비교 · 탈모완화·약산성·케어 성분 성분·스펙 점수",
        status: "ready",
        featured: true,
      },
      {
        name: "트리트먼트 (린스·헤어팩·노워시)",
        shortName: "트리트먼트",
        categoryId: "treatment",
        detail: "트리트먼트 10종 · 1L 이상·헤어팩·탈모완화 기능성·노워시 필터 · 배송비 포함 100ml(g)당 비교 · 단백질·탈모완화·실리콘·헹굼 방식 성분·스펙 점수",
        status: "ready",
      },
    ],
  },
  {
    id: "living",
    index: "03",
    title: "생활/뷰티기기",
    label: "생활/뷰티기기",
    kicker: "Living & Device",
    description:
      "묶음·리필 구성이 단가를 바꿉니다. 실제로 사는 구성으로 계산하고, MTS 롤러·크라이오 쿨러·고주파·EMS·LED 마스크·물방울 초음파(LDM)·집중초음파(HIFU)·갈바닉·워터필링 같은 홈케어 기기와 가습기 같은 계절가전, 키보드 같은 데스크 장비는 공개된 스펙을 점수로 바꿔 비교합니다.",
    items: [
      {
        name: "두루마리 화장지 (3겹·4겹)",
        shortName: "화장지",
        categoryId: "toilet-paper",
        detail: "두루마리 · 총 길이(롤 수×1롤 m) · 10m당 비교 · 겹수·평량·폭",
        status: "ready",
        featured: true,
      },
      {
        name: "83% 소독용 에탄올 (의약외품)",
        shortName: "소독용 에탄올",
        categoryId: "ethanol",
        detail: "의약외품 83% · 용량·배송비 포함 100ml당 비교 · 70%·스프레이·무수 구분",
        status: "ready",
      },
      {
        name: "필라테스 스파인코렉터",
        shortName: "스파인코렉터",
        categoryId: "spine-corrector",
        detail: "필라테스 보드 · 재질(EPP·원목)·규격·무게·내하중 표기 · 배송비 포함 1개 값 비교",
        status: "ready",
      },
      {
        name: "MTS 마이크로니들 롤러",
        shortName: "MTS 롤러",
        categoryId: "mts-roller",
        detail: "마이크로니들 · 0.25·0.3mm 규격별 · 스펙·정보 공개 6항목 점수",
        status: "ready",
      },
      {
        name: "크라이오 쿨링 마사지기",
        shortName: "크라이오 쿨러",
        categoryId: "cryo-cooler",
        detail: "유선형·무선형 구분(전동 냉각만) · 배송비 포함 1개 실결제 가격 · 냉각 방식·도달 온도·이온토·A/S 스펙 점수",
        status: "ready",
        featured: true,
      },
      {
        name: "가습기 (가열식·자연기화식·복합식·초음파식)",
        shortName: "가습기",
        categoryId: "humidifier",
        detail: "가열식·자연기화식·복합식·초음파식 · 물통 1L당 실결제액 · 물통 용량·연속 시간·가습량(cc/h)·스테인리스 수조·세척·살균·필터비·소음·안전장치 품질 점수",
        status: "ready",
        featured: true,
      },
      {
        name: "키보드 (사무·타건·기계식·디자인)",
        shortName: "키보드",
        categoryId: "keyboard",
        detail: "사무/무선·타건/기계식·디자인/감성 필터 · 1개 실결제액 · 타건·구조·하우징·연결·키캡·소프트웨어·기능·보증 완성도 점수 · 정품/해외구매 구분 · 핑크·딸기우유·딸기라떼·말차라떼·라벤더·라일락 컬러 감성 108키 풀배열 6종+미니 1종",
        status: "ready",
      },
      {
        name: "고주파/RF 리프팅 기기",
        shortName: "고주파 리프팅",
        categoryId: "rf-lifting",
        detail: "고주파·RF 리프팅 7종 · 주파수 공개·복합 에너지·20만원 이하·50만원 이상 필터 · 1대 실결제액 · 주파수·출력·복합 에너지·인증·소모품(전용젤) 스펙 점수",
        status: "ready",
        featured: true,
      },
      {
        name: "EMS·미세전류 탄력 기기",
        shortName: "EMS 탄력",
        categoryId: "ems-mask",
        detail: "EMS·미세전류 탄력 7종 · 10만원 이하·LED 포함·젤 필요·인증 확인 필터 · 1대 실결제액 · 미세전류·복합 케어·편의·인증·젤 스펙 점수",
        status: "ready",
      },
      {
        name: "LED 마스크 (광케어)",
        shortName: "LED 마스크",
        categoryId: "led-mask",
        detail: "LED 마스크 7종 · 100 LED 이상·블루·3파장·20만원 이하·앱·센서 필터 · 1대 실결제액 · LED 개수·파장·복사조도 공개·인증(FDA 510k)·무게 스펙 점수",
        status: "ready",
        featured: true,
      },
      {
        name: "초음파 물방울 리프팅 기기 (LDM·MHz)",
        shortName: "초음파 리프팅",
        categoryId: "ultrasonic-ldm",
        detail: "물방울 초음파(LDM·MHz) 8종 · 3종·4종 주파수 이상·쿨링·LED 복합·30만원 이하·50만원 이상 필터 · 1대 실결제액 · 주파수·복합 에너지·조작·편의·인증·무게 스펙 점수",
        status: "ready",
        featured: true,
      },
      {
        name: "집중초음파 리프팅 기기 (HIFU·울쎄라 계열)",
        shortName: "집중초음파(HIFU)",
        categoryId: "hifu-lifting",
        detail: "집중초음파(HIFU·MFU) 8종 · 무한샷·카트리지 교체·30만원 이하·50만원 이상·복합(RF·LED·EP)·인증 확인 필터 · 1대 실결제액 · HIFU 주파수·샷·타겟 깊이·복합 에너지·편의 스펙 점수",
        status: "ready",
        featured: true,
      },
      {
        name: "갈바닉·이온토 뷰티기기",
        shortName: "갈바닉·이온토",
        categoryId: "galvanic",
        detail: "갈바닉·이온토 8종 · 5만원 이하·LED·쿨링·인증 확인·20만원 이상 필터 · 1대 실결제액 · 갈바닉·이온 방식·복합 케어·편의·인증·무게 스펙 점수",
        status: "ready",
      },
      {
        name: "워터필링·아쿠아 필링기 (피지제거)",
        shortName: "워터필링",
        categoryId: "ultrasonic-peeler",
        detail: "워터필링·아쿠아 필링기 8종 · 3만원 이하·3만원대·갈바닉·미세전류 복합·인증 확인·5만원 이상 필터 · 1대 실결제액 · 방식·진동수 공개·헤드·인증·방수 스펙 점수",
        status: "ready",
      },
    ],
  },
  {
    id: "food",
    index: "04",
    title: "식품/간식",
    label: "식품/간식",
    kicker: "Food & Snack",
    description:
      "같은 오리지널 감자칩이라도 원감자 형태·함량과 튀김 기름, 전성분, 나트륨이 다릅니다. 맛 시즈닝을 뺀 오리지널(솔트) 감자칩을 100g당 가격과 성분·스펙 점수로, 올리브유는 생식용 엑스트라버진과 튀김용 퓨어·포마스를, 아보카도유는 비정제 엑스트라버진과 정제(퓨어)를 100ml당 가격과 스펙 점수로 비교합니다.",
    items: [
      {
        name: "감자칩 (오리지널·생감자 비교)",
        shortName: "감자칩",
        categoryId: "potato-chips",
        detail: "조미 시즈닝 제외 오리지널만 · 생감자 vs 성형 · 얇은 칩 vs 케틀칩 · 100g당 비교 · 성분·스펙 점수",
        status: "ready",
        featured: true,
      },
      {
        name: "올리브유 (생식용·엑스트라버진)",
        shortName: "올리브유 생식용",
        categoryId: "olive-oil-evoo",
        detail: "생식·드레싱용 엑스트라버진만 · 산도·냉압착·품종·차광 유리병 · 100ml당 비교 · 성분·스펙 점수",
        status: "ready",
        featured: true,
      },
      {
        name: "올리브유 (튀김·고열 조리용)",
        shortName: "올리브유 튀김용",
        categoryId: "olive-oil-frying",
        detail: "튀김·부침용 퓨어·라이트·포마스 · 정제 비율·용매 추출 표기·용기 · 100ml당 비교 · 성분·스펙 점수",
        status: "ready",
      },
      {
        name: "아보카도유 (엑스트라버진·정제)",
        shortName: "아보카도유",
        categoryId: "avocado-oil",
        detail: "비정제 엑스트라버진·냉압착 vs 정제(퓨어) · HASS 품종·차광 유리 · 혼합유 주의 · 100ml당 비교 · 성분·스펙 점수",
        status: "ready",
      },
    ],
  },
];

/**
 * 품목 목록 끝에 붙는 별도 코너 바로가기.
 * 성분·단가로 비교하는 품목이 아니라 금융 코너(/cards)라서 그룹·품목 수에는 넣지 않고,
 * 탐색 바와 카테고리 영역에서 파랑(price) 포인트로 구분해 바로 연결한다.
 */
export const cardsShortcut = {
  label: "💳 카드 피킹률",
  index: "금융",
  href: "/cards",
  detail: "12월 신규 캐시백 10종 · 피킹률·실적 조건 비교",
  subLabel: "캐시백·피킹률 순위",
  keywords: [
    "카드",
    "피킹률",
    "신용카드",
    "체크카드",
    "캐시백",
    "연회비",
    "카드 추천",
    "할인건 실적",
    "무이자할부 실적",
    "아파트 관리비 실적",
  ],
};

/**
 * 생활비 코너(/telecom) 바로가기 — 성분·단가 품목 24개와 섞지 않도록
 * 탐색 바·카테고리 영역에서 파랑(price) 포인트로 구분해 바로 연결한다.
 */
export const telecomShortcut = {
  label: "📱 통신비 비교",
  index: "생활",
  href: "/telecom",
  detail: "일반·알뜰폰 요금 · 제휴카드 · 인터넷+TV 결합",
  subLabel: "일반·알뜰폰·카드·인터넷",
  keywords: [
    "통신비",
    "통신비 비교",
    "통신요금",
    "일반 요금제",
    "다이렉트 요금제",
    "알뜰폰",
    "제휴카드",
    "통신사",
    "요금제",
    "할인카드",
    "MVNO",
    "SKT",
    "KT",
    "LG U+",
    "유플러스",
    "인터넷 결합",
    "인터넷 사은품",
    "경품고시제",
  ],
};

/** 탐색 바 검색·바로가기에 쓰는 별도 코너 목록 */
export const cornerShortcuts = [cardsShortcut, telecomShortcut] as const;

/** 검색에서 품목·상품에 함께 붙는 주요 성분·키워드 — 봄 님이 예시로 든 말을 포함한다 */
export const categoryKeywords: Record<CategoryId, string[]> = {
  aloe: ["알로에", "수딩젤", "수딩", "정제수", "무정제수", "보습", "젤", "아로마티카", "시드물", "브링그린"],
  "vitamin-c": ["비타민C", "비타민 C", "비타민씨", "아스코르빈산", "분말", "스틱", "메가도스", "순도"],
  "nmn-pill": ["NMN", "엔엠엔", "니코틴아미드", "알약", "캡슐", "정"],
  "nmn-powder": ["NMN", "엔엠엔", "니코틴아미드", "가루", "파우더", "분말"],
  "creatine-pill": ["크레아틴", "크레아틴 알약", "모노하이드레이트", "캡슐", "정제"],
  "creatine-powder": ["크레아틴", "크레아틴 가루", "모노하이드레이트", "크레아퓨어", "파우더"],
  "collagen-powder": ["콜라겐", "저분자", "피쉬콜라겐", "스틱", "가루", "파우더"],
  "collagen-pill": ["콜라겐", "저분자", "콜라겐 알약", "캡슐", "정제"],
  "blemish-cover": ["블레미쉬", "블레미쉬 커버", "컨실러", "한스킨", "커버", "잡티"],
  "royal-jelly-fresh": ["로얄젤리", "생로얄젤리", "프레시", "원액", "10-HDA"],
  "royal-jelly-powder": ["로얄젤리", "동결건조", "분말", "로얄젤리 분말", "10-HDA"],
  "royal-jelly-pill": ["로얄젤리", "캡슐", "정", "로얄젤리 캡슐", "10-HDA"],
  "mts-roller": ["MTS", "마이크로니들", "롤러", "바늘", "마이크로니들 롤러", "홈케어", "0.25", "0.3"],
  "toilet-paper": ["화장지", "휴지", "두루마리", "3겹", "4겹", "천연펄프", "롤", "평량"],
  ethanol: ["에탄올", "소독", "소독용 에탄올", "알코올", "의약외품", "83%", "스프레이", "무수"],
  "spine-corrector": ["스파인코렉터", "필라테스", "보드", "척추", "스트레칭", "등", "EPP"],
  "cryo-cooler": ["크라이오", "쿨링", "마사지기", "냉각", "펠티어", "쿨러", "크라이오 쿨러", "이온토", "얼굴"],
  "hair-oil": ["헤어오일", "헤어 오일", "아르간", "호호바", "동백", "식물성 오일", "실리콘", "두피", "모발"],
  "potato-chips": ["감자칩", "포카칩", "수미칩", "포테토칩", "생생감자칩", "노브랜드", "커클랜드", "케틀칩", "얇은 칩", "얇은칩", "레이즈", "프링글스", "볼더캐년", "토레스", "라치나타", "굿크리스프", "아보카도유", "올리브유", "오리지널", "솔트", "나트륨"],
  "olive-oil-evoo": ["올리브유", "올리브오일", "엑스트라버진", "엑스트라 버진", "EVOO", "생식용", "냉압착", "저온압착", "산도", "드레싱", "샐러드", "폰타나", "데체코", "올리타리아", "커클랜드", "가르페아", "미오솔", "PDO", "유기농"],
  "olive-oil-frying": ["올리브유", "올리브오일", "튀김용", "튀김", "부침", "볶음", "고열", "퓨어", "라이트", "포마스", "올리브박", "정제올리브유", "발연점", "올리타리아", "페페브루노", "데체코", "라리", "모니니", "루글리오", "아몰리바"],
  fisetin: ["피세틴", "Fisetin", "노부세틴", "Novusetin", "베피세틴", "BeFisetin", "바이오피세틴", "세놀리틱", "스모크트리", "Rhus succedanea", "노화세포", "항산화", "플라보노이드", "뉴로간", "닥터스베스트", "라이프익스텐션", "스완슨", "더블우드", "뉴트리코스트", "프로헬스", "비타코스트", "토니크"],
  resveratrol: ["레스베라트롤", "Resveratrol", "트랜스레스베라트롤", "트랜스-레스베라트롤", "trans-Resveratrol", "호장근", "폴리페놀", "SIRT1", "시르투인", "싱클레어", "장수", "노화", "항산화", "Veri-te", "베리테", "뉴로간", "나우푸드", "닥터스베스트", "솔가", "프로헬스", "토니크", "비타코스트", "라이프익스텐션", "캘리포니아골드뉴트리션"],
  "avocado-oil": ["아보카도유", "아보카도오일", "아보카도 오일", "아보카도", "엑스트라버진", "비정제", "냉압착", "저온압착", "정제", "퓨어", "HASS", "하스", "산루카스", "초슨푸드", "커클랜드", "그로브", "사보르델수르", "백설", "보뚜", "리즐온", "종근당", "GNM", "노브랜드", "차광 유리"],
  humidifier: ["가습기", "가열식 가습기", "자연기화식", "기화식 가습기", "복합식 가습기", "초음파 가습기", "스팀 가습기", "올스텐 가습기", "대용량 가습기", "무연 가습기", "조지루시", "루메나", "위닉스", "쿠쿠", "쿠첸", "르젠", "무아스", "듀플렉스", "샤오미", "벤타", "LG 퓨리케어", "스텐팟", "바이온", "물통 1L", "UV살균", "완벽세척", "백분"],
  toner: ["토너", "스킨", "수분 토너", "진정 토너", "각질 토너", "대용량 토너", "리필 토너", "나드", "라운드랩", "독도 토너", "토리든", "다이브인", "스킨1004", "센텔라", "아누아", "어성초", "비플레인", "녹두", "라네즈", "크림스킨", "설화수", "자음수", "SK-II", "클리어 로션", "에스티로더", "마이크로 에센스"],
  essence: ["에센스", "앰플", "세럼", "퍼스트 에센스", "달팽이", "뮤신", "스네일", "코스알엑스", "스킨1004", "병풀", "미샤", "타임 레볼루션", "5X", "웰라쥬", "히알루로닉", "설화수", "윤조에센스", "더후", "비첩 자생", "랑콤", "제니피끄", "에스티로더", "ANR", "갈색병", "SK-II", "피테라", "발효"],
  moisturizer: ["수분크림", "수분 크림", "보습크림", "수딩크림", "겔크림", "라운드랩", "자작나무", "토리든", "다이브인", "독도 크림", "에스네이처", "스쿠알란", "웰라쥬", "닥터지", "레드 블레미쉬", "라네즈", "워터뱅크", "프레쉬", "로즈", "SK-II", "스킨파워", "히알루론산", "세라마이드"],
  "oil-cream": ["유분크림", "고보습크림", "영양크림", "리치 크림", "밤", "바디크림", "세타필", "니베아", "일리윤", "세라마이드 아토", "아벤느", "시칼파트", "아토팜", "판테놀", "리얼베리어", "익스트림", "라로슈포제", "시카플라스트", "랑콤", "압솔뤼", "라메르", "크렘 드 라 메르", "더후", "비첩 자윤", "더모", "장벽"],
  keyboard: ["키보드", "기계식 키보드", "무접점 키보드", "정전용량 무접점", "리얼포스", "해피해킹", "HHKB", "REALFORCE", "로지텍 키보드", "MX Keys", "MX Mechanical", "K380", "K380S", "POP Keys", "POP ICON KEYS", "라일락", "로지볼트", "로프리", "FLOW 2", "플로우 2", "NuPhy", "뉴피", "AIR75", "키크론", "Keychron", "V1 Ultra", "AULA", "S102", "F87", "F87 Pro", "F99", "F108", "F108 Pro", "F108 Pro V2", "블러쉬 핑크", "앱코", "K561", "레오폴드", "FC750RBT", "한글 키보드", "게이밍 키보드", "광축", "자석축", "래피드트리거", "Wooting", "우팅", "80HE", "Razer", "Huntsman", "헌츠맨", "가스켓", "핫스왑", "QMK", "VIA", "ZMK", "풀알루미늄", "사무용 키보드", "무선 키보드", "텐키리스", "75%", "미니 키보드", "회목축", "황축", "바나나축", "저소음", "해외구매", "병행수입", "컬러 키보드", "감성 키보드", "파스텔 키보드", "핑크 키보드", "딸기우유", "딸기라떼", "말차라떼", "라벤더", "프리플로우", "Archon", "AK39", "AK68", "DualDial", "듀얼 다이얼", "QSENN", "큐센", "Q108", "SPM", "PL108W", "아라", "멤브레인", "풀배열"],
  omega3: ["오메가3", "오메가 3", "EPA", "DHA", "EPA+DHA", "rTG", "알티지", "EE", "에틸에스터", "IFOS", "식물성", "미세조류", "피쉬오일", "어유", "커클랜드", "파마젠", "내츄럴플러스", "고려은단", "스포츠리서치", "나우푸드", "뉴트리코스트", "종근당", "프로메가", "Viva", "노르딕", "Nordic"],
  magnesium: ["마그네슘", "원소 마그네슘", "산화마그네슘", "구연산마그네슘", "시트레이트", "글리시네이트", "말레이트", "마그테인", "Magtein", "L-트레온산", "TRAACS", "Albion", "킬레이트", "나우푸드", "닥터스베스트", "쏜", "Thorne", "라이프 익스텐션", "21세기", "대웅제약", "다이소", "상한 350mg"],
  protein: ["단백질", "단백질 보충제", "웨이", "웨이 프로틴", "WPC", "WPI", "ISP", "분리유청", "농축유청", "분리대두", "가수분해", "블렌드", "마이프로틴", "옵티멈", "골드 스탠다드", "셀렉스", "프로핏", "다이마타이즈", "ISO 100", "BPI", "아이소HD", "머슬팜", "자이언트스포츠", "뉴트렉스", "베네틴", "뉴욕웨이", "Informed Choice", "Labdoor", "스쿱"],
  probiotic: ["유산균", "프로바이오틱스", "보장균수", "투입균수", "CFU", "락토핏", "락토핏 골드", "코어맥스", "덴프스", "덴마크 유산균 이야기", "GNM", "비피더스", "락토비프", "나우푸드", "프로바이오틱-10", "자로우", "도피러스", "EPS", "컬처렐", "LGG", "BB-12", "BB536", "드시모네", "캡슐 플러스", "VSL#3", "개별인정형", "장용성", "이눌린", "프리바이오틱스"],
  multivitamin: ["종합비타민", "멀티비타민", "비타민", "멀티", "1일분", "센트룸", "실버 우먼", "실버 포맨", "맨 더블업", "아임비타", "커클랜드", "고려은단", "얼라이브", "원스데일리", "GNC", "메가맨", "오쏘몰", "이뮨", "라이프익스텐션", "투퍼데이", "쏜리서치", "베이직 뉴트리언트", "퓨어인캡슐레이션", "O.N.E.", "활성형", "메틸코발라민", "킬레이트", "TRAACS"],
  calcium: ["칼슘", "원소 칼슘", "구연산칼슘", "시트레이트", "해조칼슘", "어골칼슘", "탄산칼슘", "칼마디", "마그네슘", "비타민D", "GNM", "나우푸드", "솔가", "종근당", "센트룸", "유한메디카", "라이프익스텐션", "본 리스토어", "뉴트리코어", "뉴트리원", "GNC", "안국건강"],
  coq10: ["코엔자임Q10", "코엔자임", "코큐텐", "CoQ10", "Q10", "유비퀴논", "유비퀴놀", "Kaneka", "바이오페린", "BioPerine", "커클랜드", "고려은단", "닥터스베스트", "종근당", "뉴트리코어", "나우푸드", "자로우", "Q-앱솔브", "라이프익스텐션", "솔가", "흡수"],
  biotin: ["비오틴", "Biotin", "맥주효모", "10,000mcg", "10000mcg", "d-Biotin", "닥터스베스트", "뉴트리가든", "메가플러스", "스포츠리서치", "솔가", "나우푸드", "쏜리서치", "종근당", "벤비티", "내츄럴플러스", "GNM", "혈액검사"],
  sunscreen: ["선크림", "선스크린", "썬크림", "썬스크린", "자외선차단제", "무기자차", "유기자차", "혼합자차", "SPF", "PA++++", "워터프루프", "미백", "주름", "조선미녀", "닥터지", "그린 마일드 업", "구달", "어성초", "토리든", "다이브인", "셀퓨전씨", "라운드랩", "자작나무", "스킨1004", "워터핏", "헤라", "선메이트", "아넷사", "랑콤", "UV 엑스퍼트"],
  shampoo: ["샴푸", "약산성 샴푸", "탈모완화", "탈모완화 샴푸", "기능성샴푸", "대용량 샴푸", "설페이트프리", "실리콘프리", "케라시스", "부케가르니", "나드", "팬틴", "헤드앤숄더", "TS", "시트러스", "닥터방기원", "댄드러프", "바이오가", "비오틴", "라보에이치", "아로마티카", "로즈마리", "두피"],
  treatment: ["트리트먼트", "린스", "컨디셔너", "헤어팩", "노워시", "노워시 트리트먼트", "헤어 트리트먼트", "케라틴", "LPP", "PPT", "케라시스", "팬틴", "헤드앤숄더", "제이숲", "아로마티카", "라보에이치", "모레모", "실크 케라틴"],
  "rf-lifting": ["고주파", "고주파 리프팅", "RF", "RF 리프팅", "홈케어 기기", "리프팅 기기", "울트라튠", "부스터 프로", "부스터 프로 X2", "유쎄라 딥 샷", "듀얼소닉", "알토", "프라엘", "써마샷", "행커", "써마쎄라", "메디큐브"],
  "ems-mask": ["EMS", "미세전류", "마이크로커런트", "탄력", "갈바닉", "누페이스", "미니플러스", "마미케어", "브이쎄라", "마데카 프라임", "앤모드", "뷰앤디", "메디킨", "쿠쿠", "한울", "ERAN", "몽블루", "괄사"],
  "led-mask": ["LED 마스크", "LED마스크", "LED", "근적외선", "광케어", "프라엘", "더마 LED", "BWJ1", "BWJ2", "셀리턴", "플래티넘", "플래티넘R", "클렙튼", "보텍", "퓨리스킨", "리쥼"],
  "ultrasonic-ldm": ["초음파 리프팅", "물방울 초음파", "LDM", "MHz", "초음파", "부스터 글로우", "글림빛 세모", "미니튠", "쿼드쎄라", "인젝티어", "앳홈", "톰 더 글로우", "펜타 F1"],
  "hifu-lifting": ["HIFU", "하이푸", "집중초음파", "울쎄라", "써마쎄라", "MFU", "무한샷", "카트리지", "타겟 깊이", "하이 포커스 샷", "마데카 프라임 인피니티", "풀쎌라", "펄샷", "듀얼소닉 맥시멈", "듀얼소닉 옵티멈", "하이이피 더블샷"],
  galvanic: ["갈바닉", "이온토", "이온 도입", "갈바닉부스터", "쿨더마", "비타그램", "펄케어", "브리즈티", "로츠", "메르비", "프라엘", "BBJ1", "BLP1", "멀티케어"],
  "ultrasonic-peeler": ["워터필링", "아쿠아 필링", "필링기", "피지제거", "피지제거기", "초음파 필링", "나무팩토리", "라피타", "페이스팩토리", "라벨르", "디디다", "오아", "브리즈티"],
};

/** 첫 화면 검색창 아래 추천 검색어 */
export const popularKeywords = [
  "알로에",
  "비타민C",
  "콜라겐",
  "NMN",
  "크레아틴",
  "쿨링",
  "헤어오일",
  "화장지",
  "에탄올",
  "감자칩",
  "올리브유",
  "피세틴",
  "레스베라트롤",
  "아보카도유",
  "가습기",
  "키보드",
  "토너",
  "수분크림",
  "오메가3",
  "마그네슘",
  "유산균",
  "종합비타민",
  "칼슘",
  "코엔자임Q10",
  "비오틴",
  "선크림",
  "샴푸",
  "트리트먼트",
  "고주파 리프팅",
  "LED 마스크",
  "초음파 리프팅",
  "집중초음파(HIFU)",
  "갈바닉",
  "워터필링",
];

/** 품목 목록에서 ‘인기’ 표시가 붙은 대표 품목 id */
export const featuredCategories = catalogGroups
  .flatMap((group) => group.items)
  .filter((item) => item.featured && item.categoryId)
  .map((item) => item.categoryId as CategoryId);

/** 품목이 속한 탐색 그룹 — 그룹 필터와 섹션 이동에 쓴다 */
export function groupForCategory(categoryId: CategoryId): NavigatorGroupId {
  const found = catalogGroups.find((group) =>
    group.items.some((item) => item.status === "ready" && item.categoryId === categoryId),
  );
  return found?.id ?? "all";
}

/** 지금 고른 그룹 필터 안에 이 품목이 보이는지 */
export function categoryInGroup(group: NavigatorGroupId, categoryId: CategoryId): boolean {
  if (group === "all") return true;
  return groupForCategory(categoryId) === group;
}
