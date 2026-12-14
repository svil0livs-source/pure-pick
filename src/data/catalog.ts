/**
 * 카테고리 허브 — “어떤 제품을 비교할까요?”
 *
 * 4대 분류로 상품군을 넓혀 갑니다. 비교 데이터가 준비된 품목은 `categoryId`로
 * 연결해 바로 이동하고, 준비 중 품목은 `status: "soon"`으로 표시만 합니다.
 * 품목을 추가하려면 `src/data/products.ts`에 카테고리·상품을 넣고
 * 여기 항목의 `categoryId`를 채우면 됩니다.
 *
 * 알약·가루는 한 품목에 섞지 않고 별도 품목(03~08)으로 열어,
 * 알약끼리·가루끼리 각자의 1위를 계산합니다.
 */

import type { CategoryId } from "./products";

export type CatalogGroupId = "health" | "beauty" | "household" | "food";

export interface CatalogItem {
  name: string;
  /** 비교 데이터가 있는 품목이면 연결 */
  categoryId?: CategoryId;
  /** 무엇을 비교하는지 한 줄 */
  detail: string;
  status: "ready" | "soon";
}

export interface CatalogGroup {
  id: CatalogGroupId;
  index: string;
  title: string;
  kicker: string;
  description: string;
  items: CatalogItem[];
}

export const catalogGroups: CatalogGroup[] = [
  {
    id: "health",
    index: "01",
    title: "건강·영양",
    kicker: "Health",
    description:
      "같은 성분이라도 표기 숫자와 실제 함량이 다릅니다. 영양제는 불필요한 첨가물·부형제 없이 원료 순도와 실제 함량까지 꼼꼼히 따져 비교·추천합니다.",
    items: [
      {
        name: "비타민C",
        categoryId: "vitamin-c",
        detail: "100% 아스코르빈산 분말 · 10g당 비교",
        status: "ready",
      },
      {
        name: "NMN (알약·캡슐)",
        categoryId: "nmn-pill",
        detail: "캡슐·정만 · 1일 NMN mg · 100mg당 비교",
        status: "ready",
      },
      {
        name: "NMN (가루)",
        categoryId: "nmn-powder",
        detail: "파우더만 · 1일 NMN mg · 100mg당 비교",
        status: "ready",
      },
      {
        name: "크레아틴 (알약·정제)",
        categoryId: "creatine-pill",
        detail: "캡슐·정만 · 순수 크레아틴 10g당 비교",
        status: "ready",
      },
      {
        name: "크레아틴 (가루)",
        categoryId: "creatine-powder",
        detail: "모노하이드레이트 파우더 · 크레아퓨어 구분",
        status: "ready",
      },
      {
        name: "콜라겐 (가루·스틱)",
        categoryId: "collagen-powder",
        detail: "스틱·파우더만 · 1일 콜라겐 mg · 10g당 비교",
        status: "ready",
      },
      {
        name: "콜라겐 (알약·캡슐)",
        categoryId: "collagen-pill",
        detail: "정제·캡슐만 · 1일 콜라겐 mg · 10g당 비교",
        status: "ready",
      },
      {
        name: "로열젤리 (프레시)",
        categoryId: "royal-jelly-fresh",
        detail: "생로얄젤리 · 100g당 비교 · 국산/수입산",
        status: "ready",
      },
      {
        name: "로열젤리 (분말)",
        categoryId: "royal-jelly-powder",
        detail: "동결건조 분말 · 10g당 비교 · 10-HDA 표기",
        status: "ready",
      },
      {
        name: "로열젤리 (캡슐·정)",
        categoryId: "royal-jelly-pill",
        detail: "캡슐·정만 · 1일 로열젤리 mg · 10g당 비교",
        status: "ready",
      },
    ],
  },
  {
    id: "beauty",
    index: "02",
    title: "뷰티·케어",
    kicker: "Beauty",
    description: "표기 퍼센트보다 전성분 1번과 배합 비율을 먼저 봅니다.",
    items: [
      {
        name: "알로에젤",
        categoryId: "aloe",
        detail: "무정제수 수딩젤 · 100ml당 비교",
        status: "ready",
      },
      {
        name: "블레미쉬 커버",
        categoryId: "blemish-cover",
        detail: "한스킨 컨실러 12g · 1+1·배송비 포함 10g당 비교",
        status: "ready",
      },
      {
        name: "MTS 롤러",
        categoryId: "mts-roller",
        detail: "마이크로니들 · 0.25·0.3mm 규격별 · 안전 스펙 6항목 점수",
        status: "ready",
      },
      { name: "선크림", detail: "무기자차·유기자차 자외선 차단 성분", status: "soon" },
    ],
  },
  {
    id: "household",
    index: "03",
    title: "생활용품",
    kicker: "Household",
    description: "묶음·리필 구성이 단가를 바꿉니다. 실제로 사는 구성으로 계산합니다.",
    items: [
      {
        name: "화장지 (3겹·4겹)",
        categoryId: "toilet-paper",
        detail: "두루마리 · 총 길이(롤 수×1롤 m) · 10m당 비교 · 겹수·평량·폭",
        status: "ready",
      },
      {
        name: "소독용 에탄올 (83%)",
        categoryId: "ethanol",
        detail: "의약외품 83% · 용량·배송비 포함 100ml당 비교 · 70%·스프레이·무수 구분",
        status: "ready",
      },
      { name: "세제", detail: "세탁세제·주방세제", status: "soon" },
      { name: "샴푸", detail: "계면활성제 성분", status: "soon" },
    ],
  },
  {
    id: "food",
    index: "04",
    title: "식품·분말",
    kicker: "Food",
    description: "원재료 함량과 100g당 가격을 함께 올립니다.",
    items: [
      { name: "오트밀", detail: "귀리 함량 · 100g당 비교", status: "soon" },
      { name: "감미료", detail: "알룰로오스·스테비아", status: "soon" },
    ],
  },
];
