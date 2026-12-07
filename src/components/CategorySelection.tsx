"use client";

import { createContext, useContext, useMemo, useState } from "react";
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

export function CategorySelectionProvider({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState<CategoryId>(categories[0].id);
  const [mode, setMode] = useState<RankModeId>("value");
  const [filters, setFilters] = useState<Filters>(initialFilters);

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
