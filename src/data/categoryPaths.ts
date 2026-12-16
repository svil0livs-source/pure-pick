import type { CategoryId } from "./products";

/** 품목별 개별 페이지 주소 — 카테고리 id를 그대로 영문 slug로 쓴다 */
export function categoryPath(id: CategoryId): string {
  return `/category/${id}`;
}
