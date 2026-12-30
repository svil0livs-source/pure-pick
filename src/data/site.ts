/**
 * 사이트 이름·주소·문구를 한 곳에서 관리합니다.
 * 이름이 다시 바뀌면 SITE_NAME 한 줄만 고치면 헤더·푸터·메타데이터에 모두 반영됩니다.
 */

export const SITE_NAME = "순수픽";
export const SITE_NAME_EN = "PURE PICK";
/** 예전 이름이자 서브 부제 — 검색 직관성을 위해 함께 둔다 */
export const SITE_SUBTITLE = "진짜가성비 비교사이트";
export const SITE_URL = "https://pure-pick-seven.vercel.app";

/**
 * 순수픽 블로그 두 곳 — 사이트 하단(푸터) 카드 배너와 비교 목록 아래 미니 배너에서 함께 쓴다.
 * · 티스토리: 상세 약관·카드/통신비 분석·심층 비교 글 아카이브
 * · 네이버 블로그: 실사용 후기·생활 리뷰·꿀팁
 */
export const SITE_BLOGS = [
  {
    id: "tistory",
    name: "티스토리",
    mark: "T",
    url: "https://vsil0lisv.tistory.com",
    host: "vsil0lisv.tistory.com",
    tag: "심층 분석 아카이브",
    desc: "상세 약관 · 카드·통신비 분석 · 심층 비교 글",
  },
  {
    id: "naver",
    name: "네이버 블로그",
    mark: "N",
    url: "https://blog.naver.com/vsil0lisv",
    host: "blog.naver.com/vsil0lisv",
    tag: "실사용 후기",
    desc: "실사용 후기 · 생활 리뷰 · 꿀팁",
  },
] as const;

/* 확정 슬로건 — 봄 님이 정한 공식 브랜드 문구 */
export const SLOGAN_MAIN = "좋은 성분, 합리적인 선택";
export const SLOGAN_SUB = "성분함량 비교 · 진짜 가성비 추천";
export const SLOGAN_LEAD = "성분과 함량까지 따져보고 진짜 가치 있는 제품을 찾아드립니다.";
export const SLOGAN_BODY = "성분·함량·용량·단위당 가격을 한 저울에 올려 비교합니다.";

/**
 * 사이트를 만든 이유 — 봄 님이 직접 쓴 히어로 스토리.
 * 표현과 말투는 원문 그대로 두고 문단만 나눈다.
 */
export const SLOGAN_STORY_TITLE = "알로에 99%는 진짜 알로에 99%가 아니다?!";
export const SLOGAN_STORY = [
  "알로에 99%가 왜 이렇게 저렴하지? 하고 막상 써보면 이게 정말 알로에가 맞나? 하는 생각이 드신 적 없으신가요.\n실제 알로에를 보신 적 있으시다면 더 그랬을 텐데요,",
  "시중에는 99%라면서 알로에가 아니라 200배 농축 분말에 물을 탄 제품도 있다는 사실!!\n실제로 전성분은 가장 많이 들어간 것부터 표기하는데, 제일 앞에 ‘정제수’가 나오는 제품이 있습니다.",
  "항상 물건을 살 때 최저가 검색을 해보고 사는데요, 무조건적인 최저가를 고르려는 게 아니었죠.\n진짜 알로에가 많이 든 것 중 비교해야 유의미합니다.",
  "NMN 등 영양제 또한 순도와 함량을 비교하고 같은 함량끼리 비교해야 진정한 최저가인 것이죠.",
];
export const SLOGAN_STORY_CLOSING = [
  "그래서 내가 필요해서 만든 사이트!!",
  "순수픽의 시작입니다.",
];
/**
 * 브랜드 캐치프레이즈 3종 — 봄 님이 정한 문구.
 * ① 메인 히어로에서만 크게 강조하고, ② 비교 영역·③ 하단은 위치에 녹아드는 작은 위계로 둔다.
 */
export const CATCH_MAIN = {
  headline: "싼 제품보다, 제대로 따져 고른 제품.",
  sub: "순수픽은 가격 너머의 가치를 비교합니다.",
};
export const CATCH_COMPARE = {
  headline: "얼마나 싼지보다 무엇이 얼마나 들어 있는지.",
  sub: "순수픽은 성분과 함량부터 제대로 비교합니다.",
};
export const CATCH_FOOTER = {
  headline: "가격은 물론, 성분과 함량까지.",
  sub: "살수록 차이가 느껴지는 똑똑한 소비의 기준.",
};

/** 순위 기준 3축 — 배지·키워드로 쓴다 */
export const SLOGAN_AXES = ["최저가", "고함량", "진짜가성비"];

/** 3가지 기준의 짧은 설명 — 첫 화면 요약에 쓴다 */
export const RANK_CRITERIA = [
  { label: "최저가", detail: "단위당 가격" },
  { label: "고함량", detail: "유효성분 비교" },
  { label: "진짜가성비", detail: "함량 대비 가격" },
];

/**
 * 검색 노출용 문구 — 봄 님이 정한 공식 페이지 제목
 * title: “순수픽 — 좋은 성분, 합리적인 선택 | 성분함량 비교 · 진짜 가성비 추천”
 */
export const SITE_TITLE = `${SITE_NAME} — ${SLOGAN_MAIN} | ${SLOGAN_SUB}`;
export const SITE_DESCRIPTION =
  "알로에·비타민C·NMN·크레아틴·콜라겐·로얄젤리·피세틴·레스베라트롤·MTS 롤러·헤어 오일·감자칩·올리브유·아보카도유·가습기·키보드 등 주요 품목을 성분·함량·배송비 포함 단위당 가격으로 비교하는 순수픽. 좋은 성분, 합리적인 선택.";
