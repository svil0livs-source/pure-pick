"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  cardsShortcut,
  catalogGroups,
  categoryInGroup,
  categoryKeywords,
  cornerShortcuts,
  featuredCategories,
  groupForCategory,
  popularKeywords,
  telecomShortcut,
  type NavigatorGroupId,
} from "@/data/catalog";
import {
  categories,
  formatWon,
  primaryOffer,
  products,
  type Category,
  type CategoryId,
  type Product,
} from "@/data/products";
import { useSelection } from "./CategorySelection";

/**
 * 첫 화면 바로 아래 탐색 바 — 검색 + 그룹 필터 + 품목 퀵 버튼.
 *
 * 예전에는 비교 목록 안의 18개 탭과 카테고리 영역이 같은 품목을 두 번 보여 줬는데,
 * 이 탐색 바로 하나로 모아 첫 화면 가까이에서 검색·그룹 이동·품목 선택을 끝냅니다.
 * (검색은 품목명·상품명·브랜드·성분 키워드를 모두 훑습니다)
 */

const normalize = (value: string) => value.toLowerCase().replace(/[\s\-_/(),.%·+/]+/g, "");

const categoryById = new Map(categories.map((category) => [category.id, category]));

const categoryHay = new Map<CategoryId, string>(
  categories.map((category) => [
    category.id,
    normalize(
      [
        category.title,
        category.shortTitle,
        category.kicker,
        category.content.label,
        category.content.short,
        category.content.note,
        category.intro,
        category.banner.title,
        category.banner.body,
        ...(categoryKeywords[category.id] ?? []),
        category.filters.map((filter) => filter.label).join(" "),
      ].join(" "),
    ),
  ]),
);

interface ProductEntry {
  product: Product;
  category: Category;
  hay: string;
}

const productEntries: ProductEntry[] = products.flatMap((product) => {
  const category = categoryById.get(product.category);
  if (!category) return [];
  return [
    {
      product,
      category,
      hay: normalize(
        [
          product.name,
          product.maker,
          product.claims.join(" "),
          product.note,
          product.tags.join(" "),
          category.shortTitle,
          category.title,
          ...(categoryKeywords[category.id] ?? []),
        ].join(" "),
      ),
    },
  ];
});

const shortcutEntries = cornerShortcuts.map((shortcut) => ({
  shortcut,
  hay: normalize(
    [shortcut.label, shortcut.detail, shortcut.index, shortcut.subLabel, ...shortcut.keywords].join(" "),
  ),
}));

interface CategoryHit {
  category: Category;
  score: number;
}

interface ProductHit extends ProductEntry {
  score: number;
}

function searchIndex(rawQuery: string) {
  const tokens = rawQuery
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .map(normalize)
    .filter(Boolean);
  if (tokens.length === 0)
    return { categoryHits: [], productHits: [], shortcutHits: [] as (typeof cornerShortcuts)[number][] };

  const nq = tokens.join("");
  const shortcutHits = shortcutEntries
    .filter((entry) => tokens.every((token) => entry.hay.includes(token)))
    .map((entry) => entry.shortcut);

  const categoryHits: CategoryHit[] = categories
    .map((category) => {
      const hay = categoryHay.get(category.id) ?? "";
      if (!tokens.every((token) => hay.includes(token))) return null;
      const shortName = normalize(category.shortTitle);
      const title = normalize(category.title);
      const keywords = (categoryKeywords[category.id] ?? []).map(normalize);
      let score = 50;
      if (shortName === nq) score = 130;
      else if (shortName.includes(nq)) score = 110;
      else if (keywords.some((keyword) => keyword === nq)) score = 100;
      else if (keywords.some((keyword) => keyword.includes(nq) || nq.includes(keyword))) score = 90;
      else if (title.includes(nq)) score = 80;
      return { category, score };
    })
    .filter((hit): hit is CategoryHit => hit !== null)
    .sort((a, b) => b.score - a.score || a.category.index.localeCompare(b.category.index))
    .slice(0, 6);

  const productHits: ProductHit[] = productEntries
    .map((entry) => {
      if (!tokens.every((token) => entry.hay.includes(token))) return null;
      const name = normalize(entry.product.name);
      const maker = normalize(entry.product.maker);
      const claims = normalize(entry.product.claims.join(" "));
      let score = 40;
      if (name.includes(nq)) score = 90;
      else if (maker.includes(nq)) score = 75;
      else if (claims.includes(nq)) score = 70;
      return { ...entry, score };
    })
    .filter((hit): hit is ProductHit => hit !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);

  return { categoryHits, productHits, shortcutHits };
}

const groupCounts: Record<NavigatorGroupId, number> = {
  all: categories.length,
  ...Object.fromEntries(
    catalogGroups.map((group) => [
      group.id,
      group.items.filter((item) => item.status === "ready").length,
    ]),
  ),
} as Record<NavigatorGroupId, number>;

export default function CategoryNavigator() {
  const { active, select, group, setGroup, focusProduct } = useSelection();
  const [query, setQuery] = useState("");
  const trimmed = query.trim();
  const searching = trimmed.length > 0;

  const { categoryHits, productHits, shortcutHits } = useMemo(() => searchIndex(query), [query]);

  const currentGroup = catalogGroups.find((item) => item.id === group) ?? null;
  const visibleGroups = group === "all" ? catalogGroups : catalogGroups.filter((item) => item.id === group);
  const quickItems = visibleGroups.flatMap((item) =>
    item.items
      .filter((entry) => entry.status === "ready" && entry.categoryId)
      .map((entry) => ({
        item: entry,
        category: categoryById.get(entry.categoryId as CategoryId),
      }))
      .filter((entry): entry is { item: (typeof item.items)[number]; category: Category } => Boolean(entry.category)),
  ).sort((a, b) => a.category.index.localeCompare(b.category.index));

  function scrollToCategory(id: CategoryId) {
    // 그룹 필터나 선택값이 바뀐 뒤에 그 품목 섹션이 그려지므로 두 프레임 뒤에 내려간다
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function goCategory(id: CategoryId) {
    select(id);
    // 지금 그룹 필터에 가려진 품목이면 그 품목이 보이는 그룹으로 옮긴 뒤 그 섹션으로 내려간다
    if (!categoryInGroup(group, id)) setGroup(groupForCategory(id));
    setQuery("");
    scrollToCategory(id);
  }

  function goProduct(product: Product) {
    focusProduct(product.category, product.id);
    setQuery("");
  }

  function submitSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (categoryHits.length > 0) {
      goCategory(categoryHits[0].category.id);
    } else if (productHits.length > 0) {
      goProduct(productHits[0].product);
    }
  }

  const totalHits = categoryHits.length + productHits.length + shortcutHits.length;

  return (
    <section id="catalog" className="relative z-10 border-b border-line bg-paper">
      <div className="mx-auto max-w-6xl px-5 pt-2 pb-7 sm:px-8 sm:pt-3 sm:pb-9">
        <div className="rounded-[26px] border border-forest/15 bg-paper-card px-4 py-4 shadow-[0_26px_55px_-42px_rgba(30,63,40,0.65)] sm:px-6 sm:py-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <p className="eyebrow">품목 검색 · 탐색</p>
            <p className="hidden text-[11px] sm:block sm:text-[12.5px] text-ink-faint">
              품목 이름·상품명·브랜드·성분 키워드로 바로 찾습니다
            </p>
          </div>

          {/* 사이트 내 검색창 */}
          <form role="search" onSubmit={submitSearch} className="relative mt-2.5">
            <label htmlFor="site-search" className="sr-only">
              순수픽 품목·상품·성분 검색
            </label>
            <svg
              viewBox="0 0 20 20"
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-forest sm:h-5 sm:w-5"
              fill="none"
            >
              <circle cx="9" cy="9" r="5.6" stroke="currentColor" strokeWidth="1.7" />
              <path d="m13.3 13.3 3.7 3.7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
            <input
              id="site-search"
              type="search"
              autoComplete="off"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="예) 알로에, 비타민C, 콜라겐, NMN, 크레아틴, 감자칩, 올리브유, 아보카도유, 가습기, 키보드"
              className="w-full rounded-2xl border-2 border-forest/25 bg-paper py-3 pl-11 pr-11 text-[14px] sm:pl-12 sm:py-3.5 sm:text-[16px] text-ink outline-none transition-colors placeholder:text-ink-faint/70 focus:border-forest focus:bg-paper-card"
            />
            {searching && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="검색어 지우기"
                className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-paper-card text-[14px] text-ink-soft transition-colors hover:border-forest hover:text-forest"
              >
                ×
              </button>
            )}
          </form>

          {!searching && (
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[10.5px] sm:text-[12px]">
              <span className="mr-0.5 text-ink-faint">인기 검색어</span>
              {popularKeywords.map((keyword) => (
                <button
                  key={keyword}
                  type="button"
                  onClick={() => setQuery(keyword)}
                  className="rounded-full border border-line bg-paper px-2.5 py-1 text-ink-soft transition-colors hover:border-forest hover:bg-mint/50 hover:text-forest"
                >
                  {keyword}
                </button>
              ))}
            </div>
          )}

          {searching ? (
            <div className="mt-3 overflow-hidden rounded-2xl border border-line bg-paper">
              <div className="flex items-center justify-between gap-2 border-b border-line bg-paper-deep/60 px-3.5 py-2 sm:px-4">
                <p className="text-[11px] sm:text-[13px] text-ink-soft">
                  <span className="font-medium text-ink">‘{trimmed}’</span> 검색 결과{" "}
                  <span className="tnum font-medium text-forest">{totalHits}건</span>
                </p>
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-[10.5px] sm:text-[12px] text-forest underline-offset-2 hover:underline"
                >
                  전체 품목 보기
                </button>
              </div>

              {categoryHits.length > 0 && (
                <div>
                  <p className="px-3.5 pt-2.5 text-[9.5px] sm:px-4 sm:text-[11.5px] font-medium tracking-[0.16em] text-forest">
                    품목
                  </p>
                  <ul className="mt-1 pb-1">
                    {categoryHits.map(({ category }) => (
                      <li key={category.id} className="px-1.5">
                        <button
                          type="button"
                          onClick={() => goCategory(category.id)}
                          className="flex w-full items-center gap-2.5 rounded-xl px-2 py-2 text-left transition-colors hover:bg-mint/50 sm:gap-3 sm:px-3"
                        >
                          <span className="tnum w-6 shrink-0 font-serif text-[10px] sm:text-[12px] tracking-[0.12em] text-ink-faint">
                            {category.index}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block break-keep font-serif text-[14px] sm:text-[16px] leading-snug text-ink">
                              {category.title}
                            </span>
                            <span className="mt-0.5 block text-[10.5px] sm:text-[12px] text-ink-faint">
                              {category.content.label} · {category.selling.label} 기준
                            </span>
                          </span>
                          <span className="shrink-0 whitespace-nowrap rounded-full bg-forest/10 px-2.5 py-1 text-[10.5px] sm:text-[12.5px] font-medium text-forest">
                            바로 비교 →
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {shortcutHits.length > 0 && (
                <div className={categoryHits.length > 0 ? "border-t border-line" : ""}>
                  <p className="px-3.5 pt-2.5 text-[9.5px] sm:px-4 sm:text-[11.5px] font-medium tracking-[0.16em] text-price-deep">
                    금융·생활 코너
                  </p>
                  <ul className="mt-1 pb-1">
                    {shortcutHits.map((shortcut) => (
                      <li key={shortcut.href} className="px-1.5">
                        <Link
                          href={shortcut.href}
                          className="flex w-full items-center gap-2.5 rounded-xl px-2 py-2 text-left transition-colors hover:bg-price-soft/70 sm:gap-3 sm:px-3"
                        >
                          <span className="tnum w-6 shrink-0 font-serif text-[10px] sm:text-[12px] tracking-[0.12em] text-price-deep">
                            {shortcut.index}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block break-keep font-serif text-[14px] sm:text-[16px] leading-snug text-ink">
                              {shortcut.label}
                            </span>
                            <span className="mt-0.5 block text-[10.5px] sm:text-[12px] text-ink-faint">
                              {shortcut.detail}
                            </span>
                          </span>
                          <span className="shrink-0 whitespace-nowrap rounded-full bg-price-deep/10 px-2.5 py-1 text-[10.5px] sm:text-[12.5px] font-medium text-price-deep">
                            바로 보기 →
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {productHits.length > 0 && (
                <div className={categoryHits.length > 0 || shortcutHits.length > 0 ? "border-t border-line" : ""}>
                  <p className="px-3.5 pt-2.5 text-[9.5px] sm:px-4 sm:text-[11.5px] font-medium tracking-[0.16em] text-forest">
                    상품
                  </p>
                  <ul className="mt-1 pb-1">
                    {productHits.map(({ product, category }) => (
                      <li key={product.id} className="px-1.5">
                        <button
                          type="button"
                          onClick={() => goProduct(product)}
                          className="flex w-full items-center gap-2.5 rounded-xl px-2 py-2 text-left transition-colors hover:bg-mint/50 sm:gap-3 sm:px-3"
                        >
                          <span className="min-w-0 flex-1">
                            <span className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[10px] sm:text-[12px] text-ink-faint">
                              <span>{product.maker}</span>
                              <span aria-hidden="true">·</span>
                              <span className="rounded-full bg-paper-deep px-1.5 py-[1px] text-[9.5px] sm:text-[11px] text-ink-soft">
                                {category.shortTitle}
                              </span>
                              {product.tone === "caution" && (
                                <span className="text-clay">참고 상품</span>
                              )}
                            </span>
                            <span className="mt-0.5 block break-keep font-serif text-[13.5px] sm:text-[15.5px] leading-snug text-ink">
                              {product.name}
                            </span>
                            {product.claims.length > 0 && (
                              <span className="mt-0.5 block truncate text-[10px] sm:text-[11.5px] text-ink-faint">
                                {product.claims.slice(0, 2).join(" · ")}
                              </span>
                            )}
                          </span>
                          <span className="shrink-0 text-right">
                            <span className="tnum block whitespace-nowrap font-serif text-[13px] sm:text-[15px] text-forest">
                              {formatWon(primaryOffer(product).price)}원
                            </span>
                            <span className="mt-0.5 block whitespace-nowrap text-[9.5px] sm:text-[11px] text-ink-faint">
                              카드 보기 →
                            </span>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {totalHits === 0 && (
                <div className="px-4 py-6 text-center">
                  <p className="text-[13px] sm:text-[15px] text-ink-soft">
                    ‘{trimmed}’에 맞는 품목·상품을 찾지 못했습니다.
                  </p>
                  <p className="mt-1 text-[11px] sm:text-[13px] text-ink-faint">
                    성분 이름이나 짧은 품목명으로 다시 찾아보세요.
                  </p>
                  <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                    {popularKeywords.map((keyword) => (
                      <button
                        key={keyword}
                        type="button"
                        onClick={() => setQuery(keyword)}
                        className="rounded-full border border-line bg-paper-card px-2.5 py-1 text-[11px] sm:text-[12.5px] text-ink-soft transition-colors hover:border-forest hover:text-forest"
                      >
                        {keyword}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              {/* 그룹 필터 */}
              <div className="mt-4 flex flex-wrap items-center gap-1.5" role="group" aria-label="품목 그룹 필터">
                {(
                  [
                    { id: "all" as NavigatorGroupId, label: "전체" },
                    ...catalogGroups.map((item) => ({ id: item.id as NavigatorGroupId, label: item.label })),
                  ]
                ).map((item) => {
                  const selected = group === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setGroup(item.id)}
                      className={[
                        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] sm:px-4 sm:py-2 sm:text-[13.5px] transition-colors",
                        selected
                          ? "border-forest bg-forest text-paper"
                          : "border-line-strong bg-paper text-ink-soft hover:border-forest hover:text-forest",
                      ].join(" ")}
                    >
                      {item.label}
                      <span
                        className={[
                          "tnum rounded-full px-1.5 py-[1px] text-[9.5px] sm:text-[11px]",
                          selected ? "bg-paper/20 text-paper" : "bg-paper-deep text-ink-faint",
                        ].join(" ")}
                      >
                        {groupCounts[item.id]}
                      </span>
                    </button>
                  );
                })}
                <span className="ml-auto hidden text-[10.5px] sm:inline sm:text-[12px] text-ink-faint">
                  품목을 누르면 아래 해당 품목 섹션으로, 💳 카드 피킹률·📱 통신비 비교는 전용 페이지로 이동합니다
                </span>
              </div>

              <p className="mt-2 break-keep text-[11.5px] sm:text-[13px] leading-relaxed text-ink-soft">
                {currentGroup
                  ? currentGroup.description
                  : `성분·함량·단위당 가격을 같은 기준으로 비교하는 ${categories.length}개 품목입니다. 그룹을 고르거나 검색해 바로 비교해 보세요.`}
              </p>

              {/* 대표·그룹별 품목 퀵 버튼 + 금융·생활 별도 코너 바로가기.
                  12칸 그리드에서 품목은 4칸(모바일 3열)·3칸(sm 4열)·2칸(lg 6열)을 차지한다.
                  품목 26개(키보드) 뒤에 코너 타일 두 개가 붙어, 그룹이 ‘전체’일 때는 모바일 4+4+4(마지막은 키보드 8칸과 코너 타일 6+6칸),
                  sm 3칸×28타일 = 7줄, lg 2칸×26 + 코너 타일 4+4칸 = 5줄로 빈 칸 없이 한 줄이 맞는다.
                  그룹을 고른 화면에서는 코너 타일이 숨으므로 키보드 타일은 보통 4칸으로 돌아간다. */}
              <div className="mt-3 grid grid-cols-12 gap-1.5">
                {quickItems.map(({ item, category }) => {
                  const selected = active === category.id;
                  const featured = featuredCategories.includes(category.id);
                  const spanTweak =
                    category.id === "keyboard" && group === "all" ? "col-span-8" : "col-span-4";
                  return (
                    <button
                      key={category.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => goCategory(category.id)}
                      className={[
                        `${spanTweak} flex min-w-0 flex-col items-start gap-0.5 rounded-xl border px-2.5 py-2 text-left transition-colors sm:col-span-3 sm:px-3 sm:py-2.5 lg:col-span-2`,
                        selected
                          ? "border-ink bg-ink text-paper shadow-[0_10px_20px_-14px_rgba(23,33,28,0.8)]"
                          : "border-line bg-paper text-ink hover:border-forest hover:bg-mint/40",
                      ].join(" ")}
                    >
                      <span className="flex w-full items-center justify-between gap-1">
                        <span
                          className={[
                            "tnum font-serif text-[9px] sm:text-[11px] leading-none tracking-[0.12em]",
                            selected ? "text-mint/80" : "text-ink-faint",
                          ].join(" ")}
                        >
                          {category.index}
                        </span>
                        {featured && (
                          <span
                            className={[
                              "rounded-full px-1.5 py-[1px] text-[8px] sm:text-[9.5px] font-medium leading-none",
                              selected ? "bg-paper/20 text-paper" : "bg-clay/10 text-clay",
                            ].join(" ")}
                          >
                            인기
                          </span>
                        )}
                      </span>
                      <span className="mt-0.5 block w-full break-keep font-serif text-[12px] sm:text-[14.5px] leading-[1.25]">
                        {item.shortName}
                      </span>
                      <span
                        className={[
                          "block w-full truncate text-[9px] sm:text-[10.5px] leading-none",
                          selected ? "text-paper/70" : "text-ink-faint",
                        ].join(" ")}
                      >
                        {category.selling.label} 기준
                      </span>
                    </button>
                  );
                })}

                {/* 금융·생활 별도 코너 바로가기 — 그룹 '전체'에서만, 품목 26번 바로 옆 같은 줄에 보인다.
                    모바일은 6+6칸 반반, sm은 품목과 같은 3칸×4열, lg는 4+4칸으로 빈 칸을 채운다. */}
                {group === "all" && (
                  <>
                    <Link
                      href={cardsShortcut.href}
                      className="col-span-6 flex min-w-0 flex-col items-start gap-0.5 rounded-xl border border-price-line bg-price-soft px-2.5 py-2 text-left transition-colors hover:border-price-deep hover:bg-price-soft/70 sm:col-span-3 sm:px-3 sm:py-2.5 lg:col-span-4"
                    >
                      <span className="flex w-full items-center justify-between gap-1">
                        <span className="tnum font-serif text-[9px] sm:text-[11px] leading-none tracking-[0.12em] text-price-deep">
                          {cardsShortcut.index}
                        </span>
                        <span className="rounded-full bg-price-deep px-1.5 py-[1px] text-[8px] sm:text-[9.5px] font-medium leading-none text-paper">
                          바로가기
                        </span>
                      </span>
                      <span className="mt-0.5 block w-full break-keep font-serif text-[12px] sm:text-[14.5px] leading-[1.25] text-price-deep">
                        {cardsShortcut.label}
                      </span>
                      <span className="block w-full break-keep text-[9px] sm:text-[10.5px] leading-tight text-price-deep/70">
                        {cardsShortcut.subLabel}
                      </span>
                    </Link>
                    <Link
                      href={telecomShortcut.href}
                      className="col-span-6 flex min-w-0 flex-col items-start gap-0.5 rounded-xl border border-price-line bg-price-soft px-2.5 py-2 text-left transition-colors hover:border-price-deep hover:bg-price-soft/70 sm:col-span-3 sm:px-3 sm:py-2.5 lg:col-span-4"
                    >
                      <span className="flex w-full items-center justify-between gap-1">
                        <span className="tnum font-serif text-[9px] sm:text-[11px] leading-none tracking-[0.12em] text-price-deep">
                          {telecomShortcut.index}
                        </span>
                        <span className="rounded-full bg-price-deep px-1.5 py-[1px] text-[8px] sm:text-[9.5px] font-medium leading-none text-paper">
                          바로가기
                        </span>
                      </span>
                      <span className="mt-0.5 block w-full break-keep font-serif text-[12px] sm:text-[14.5px] leading-[1.25] text-price-deep">
                        {telecomShortcut.label}
                      </span>
                      <span className="block w-full break-keep text-[9px] sm:text-[10.5px] leading-tight text-price-deep/70">
                        {telecomShortcut.subLabel}
                      </span>
                    </Link>
                  </>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
