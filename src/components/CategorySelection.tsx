"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { categories, type CategoryId, type RankModeId } from "@/data/products";

/**
 * 품목·순위 기준·필터 선택값.
 *
 * 상단 1위 카드, 카테고리 허브, 비교 목록이 같은 값을 보도록 한 곳에 모았습니다.
 * (허브에서 ‘알로에’를 누르면 아래 비교 목록이 알로에로 바뀌는 식)
 */

type Filters = Record<string, string>;

interface Selection {
  active: CategoryId;
  select: (id: CategoryId) => void;
  mode: RankModeId;
  setMode: (mode: RankModeId) => void;
  filters: Filters;
  setFilter: (id: CategoryId, filter: string) => void;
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
    if (window.location.hash === "#compare") {
      requestAnimationFrame(() =>
        document.getElementById("compare")?.scrollIntoView({ block: "start" }),
      );
    }
  }, []);

  const value = useMemo<Selection>(
    () => ({
      active,
      select: setActive,
      mode,
      setMode,
      filters,
      setFilter: (id, filter) => setFilters((prev) => ({ ...prev, [id]: filter })),
    }),
    [active, mode, filters],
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
