"use client";

import Link from "next/link";
import { catalogGroups, type CatalogGroup } from "@/data/catalog";
import { categoryPath } from "@/data/categoryPaths";
import { categories, products } from "@/data/products";
import { useSelection } from "./CategorySelection";

/**
 * “어떤 제품을 비교할까요?” — 4대 카테고리 허브.
 * 비교 데이터가 있는 품목은 누르면 아래 비교 목록이 그 품목으로 바뀝니다.
 */

function readyCount(group: CatalogGroup): number {
  const ids = group.items
    .map((item) => item.categoryId)
    .filter((id): id is NonNullable<typeof id> => Boolean(id));
  return ids.reduce(
    (sum, id) =>
      sum + products.filter((product) => product.category === id && product.tone !== "caution").length,
    0,
  );
}

export default function CategoryHub() {
  const { active, select } = useSelection();

  function open(categoryId: string) {
    select(categoryId as (typeof categories)[number]["id"]);
    document.getElementById("compare")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section id="catalog" className="border-b border-line bg-paper-card/60">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-end">
          <div>
            <p className="eyebrow">카테고리</p>
            <h2 className="mt-5 font-serif text-[1.9rem] leading-tight tracking-[-0.01em] text-ink sm:text-[2.35rem]">
              어떤 제품을 비교할까요?
            </h2>
          </div>
          <p className="max-w-lg text-[14px] sm:text-[16px] leading-[1.85] text-ink-soft lg:justify-self-end">
            같은 기준(최저가 · 고함량 · 진짜가성비)으로 상품군을 넓혀 갑니다. 지금 비교할 수 있는
            품목은 바로 열리고, 준비 중인 품목은 데이터를 확인한 뒤 순서대로 올립니다.
          </p>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {catalogGroups.map((group) => {
            const count = readyCount(group);
            return (
              <div
                key={group.id}
                className="flex flex-col rounded-2xl border border-line bg-paper px-5 py-5"
              >
                <div className="flex items-baseline justify-between">
                  <span className="tnum font-serif text-[11px] sm:text-[13px] tracking-[0.2em] text-ink-faint">
                    {group.index}
                  </span>
                  <span className="text-[9.5px] sm:text-[11.5px] tracking-[0.22em] uppercase text-ink-faint">
                    {group.kicker}
                  </span>
                </div>
                <h3 className="mt-2.5 font-serif text-[19px] sm:text-[21px] text-ink">{group.title}</h3>
                <p className="mt-1 text-[11px] sm:text-[13px] text-ink-faint">
                  {count > 0 ? `비교 중 ${count}종` : "확장 예정"}
                </p>
                <p className="mt-3 text-[11.5px] sm:text-[13.5px] leading-[1.7] text-ink-soft">{group.description}</p>

                <ul className="mt-4 flex flex-col gap-1.5 border-t border-line pt-4">
                  {group.items.map((item) => {
                    const ready = item.status === "ready" && item.categoryId;
                    if (ready) {
                      const selected = active === item.categoryId;
                      return (
                        <li key={item.name} className="flex flex-col gap-0.5">
                          <button
                            type="button"
                            onClick={() => open(item.categoryId!)}
                            className={[
                              "flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left transition-colors",
                              selected
                                ? "border-forest bg-mint/60 text-forest"
                                : "border-transparent bg-paper-deep/50 text-ink hover:border-forest/40 hover:text-forest",
                            ].join(" ")}
                          >
                            <span className="min-w-0">
                              <span className="block text-[13px] sm:text-[15px] font-medium">{item.name}</span>
                              <span className="mt-0.5 block text-[10.5px] sm:text-[12.5px] leading-snug text-ink-faint">
                                {item.detail}
                              </span>
                            </span>
                            <span className="shrink-0 whitespace-nowrap text-[11px] sm:text-[13px]">
                              {selected ? "보는 중" : "바로 비교"}
                              <span aria-hidden="true"> →</span>
                            </span>
                          </button>
                          <Link
                            href={categoryPath(item.categoryId!)}
                            className="self-end px-1 text-[10px] sm:text-[12px] text-forest/80 underline-offset-2 hover:text-forest hover:underline"
                          >
                            {item.name} 품목 페이지 →
                          </Link>
                        </li>
                      );
                    }
                    return (
                      <li
                        key={item.name}
                        className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-ink-faint"
                      >
                        <span className="min-w-0">
                          <span className="block text-[13px] sm:text-[15px]">{item.name}</span>
                          <span className="mt-0.5 block text-[10.5px] sm:text-[12.5px] leading-snug">
                            {item.detail}
                          </span>
                        </span>
                        <span className="shrink-0 whitespace-nowrap rounded-full border border-line px-2 py-[2px] text-[9.5px] sm:text-[11.5px] tracking-wide">
                          준비 중
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        <p className="mt-4 text-[11px] sm:text-[13px] leading-relaxed text-ink-faint">
          비교 데이터는 품목마다 성분·함량·용량을 직접 확인한 뒤에만 올립니다. 준비 중 품목은 공개
          시점을 정해 이 목록에서 먼저 알립니다.
        </p>
      </div>
    </section>
  );
}
