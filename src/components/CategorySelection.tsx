"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { categoryInGroup, groupForCategory, type NavigatorGroupId } from "@/data/catalog";
import { categories, type CategoryId, type RankModeId } from "@/data/products";

/**
 * 품목·순위 기준·필터 선택값.
 *
 * 상단 탐색(검색·그룹 필터·품목 퀵 버튼), 1위 요약, 비교 목록이 같은 값을 보도록 한 곳에 모았습니다.
 * 검색 결과에서 상품을 누르면 그 상품이 있는 품목을 고르고, 카드도 펼쳐서 보여 줍니다.
 */

type Filters = Record<string, string>;

interface Selection {
  active: CategoryId;
  select: (id: CategoryId) => void;
  mode: RankModeId;
  setMode: (mode: RankModeId) => void;
  filters: Filters;
  setFilter: (id: CategoryId, filter: string) => void;
  /** 상단 탐색의 그룹 필터 — 전체 · 영양제/건강 · 뷰티/스킨케어 · 생활/뷰티기기 */
  group: NavigatorGroupId;
  setGroup: (group: NavigatorGroupId) => void;
  /** 검색에서 고른 상품 — 비교 목록이 이 카드를 펼치고 안내한다 */
  focusId: string | null;
  /** 같은 상품을 다시 골라도 다시 안내하도록 올라가는 번호 */
  focusNonce: number;
  focusProduct: (categoryId: CategoryId, productId: string) => void;
  clearFocus: () => void;
}

const SelectionContext = createContext<Selection | null>(null);

/* 품목별 기본 필터 — 알로에처럼 품목이 정한 기본값(`defaultFilter`)이 있으면 그 값으로 연다 */
const initialFilters: Filters = categories.reduce<Filters>((acc, category) => {
  acc[category.id] = category.defaultFilter;
  return acc;
}, {});

export function CategorySelectionProvider({
  children,
  initialCategory,
}: {
  children: React.ReactNode;
  initialCategory?: CategoryId;
}) {
  const [active, setActive] = useState<CategoryId>(initialCategory ?? categories[0].id);
  const [mode, setMode] = useState<RankModeId>("value");
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const [group, setGroup] = useState<NavigatorGroupId>("all");
  const [focusId, setFocusId] = useState<string | null>(null);
  const [focusNonce, setFocusNonce] = useState(0);

  // 공유 링크용 — ?item=mts-roller 로 열면 그 품목을 바로 보여 준다.
  // (서버가 그린 화면은 알로에라서, 첫 렌더 뒤에 한 번만 맞춘다)
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("item");
    if (!wanted) return;
    const found = categories.find((category) => category.id === wanted);
    if (!found) return;
    // 주소창(?item=)은 React 바깥 상태라서, 첫 렌더 뒤 한 번만 맞춘다.
    // (서버가 그린 화면은 알로에라서 렌더 중에 읽으면 hydration이 어긋난다)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActive(found.id);
    if (window.location.hash) {
      // ?item= 품목으로 열었으면 그 품목 섹션으로 내려간다 (예전 #compare 링크도 품목 섹션으로)
      const hash = window.location.hash;
      const target = hash && hash !== "#compare" ? hash.slice(1) : `cat-${found.id}`;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.getElementById(target)?.scrollIntoView({ block: "start" });
        });
      });
    }
  }, []);

  const value = useMemo<Selection>(
    () => ({
      active,
      select: (id) => {
        setActive(id);
        setFocusId(null);
      },
      mode,
      setMode,
      filters,
      setFilter: (id, filter) => setFilters((prev) => ({ ...prev, [id]: filter })),
      group,
      setGroup,
      focusId,
      focusNonce,
      focusProduct: (categoryId, productId) => {
        setActive(categoryId);
        // 검색한 상품이 지금 필터에 가려지지 않도록 그 품목은 전체 비교로 열어 둔다
        setFilters((prev) => ({ ...prev, [categoryId]: "all" }));
        // 그룹 필터에 가려진 품목이면 그 품목이 보이는 그룹으로 옮겨 준다
        setGroup((prev) => (categoryInGroup(prev, categoryId) ? prev : groupForCategory(categoryId)));
        setFocusId(productId);
        setFocusNonce((prev) => prev + 1);
      },
      clearFocus: () => setFocusId(null),
    }),
    [active, mode, filters, group, focusId, focusNonce],
  );

  return <SelectionContext.Provider value={value}>{children}</SelectionContext.Provider>;
}

export function useSelection(): Selection {
  const context = useContext(SelectionContext);
  if (!context) {
    throw new Error("useSelection은 CategorySelectionProvider 안에서만 씁니다.");
  }
  return context;
}
