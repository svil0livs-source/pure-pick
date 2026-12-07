/**
 * 사이트 이름·주소·문구를 한 곳에서 관리합니다.
 * 이름이 다시 바뀌면 SITE_NAME 한 줄만 고치면 헤더·푸터·메타데이터에 모두 반영됩니다.
 */

export const SITE_NAME = "진짜가성비 비교사이트";
export const SITE_URL = "https://pure-pick-seven.vercel.app";

/* 확정 슬로건 */
export const SLOGAN_MAIN = "무조건 싼 제품은 NO!";
export const SLOGAN_SUB = "성분과 함량까지 따져보고 진짜 가치 있는 제품을 찾아드립니다.";
export const SLOGAN_BODY = "성분·함량·용량·단위당 가격을 한 저울에 올려 비교합니다.";
/** 사이트를 만든 이유 — 히어로에 한 줄로 둔다 */
export const SLOGAN_ORIGIN =
  "알로에 수딩젤의 ‘99%’ 표기 속 정제수 함량을 보고 충격을 받았습니다. 그래서 내가 필요해서 만든 사이트!";
/** 순위 기준 3축 — 배지·키워드로 쓴다 */
export const SLOGAN_AXES = ["최저가", "고함량", "진짜가성비"];

/** 3가지 기준의 짧은 설명 — 첫 화면 요약에 쓴다 */
export const RANK_CRITERIA = [
  { label: "최저가", detail: "단위당 가격" },
  { label: "고함량", detail: "유효성분 비교" },
  { label: "진짜가성비", detail: "함량 대비 가격" },
];

/**
 * 검색 노출용 문구 — 네이버 서치어드바이저 권장 기준
 * title: 공백 포함 40자 이내
 * description: 공백 포함 80자 이내
 */
export const SITE_TITLE = `${SITE_NAME} — 무조건 싼 제품은 NO! 성분·함량 비교`;
export const SITE_DESCRIPTION =
  "알로에·비타민C·NMN·크레아틴·콜라겐을 성분과 함량, 단가로 비교합니다. 무조건 싼 제품은 NO! 진짜 가성비를 찾는 곳.";
