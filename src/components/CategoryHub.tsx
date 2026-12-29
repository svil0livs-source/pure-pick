"use client";

import Link from "next/link";
import {
  cardsShortcut,
  catalogGroups,
  telecomShortcut,
  type CatalogGroup,
  type CatalogGroupId,
} from "@/data/catalog";
import { categories, products } from "@/data/products";
import { useSelection } from "./CategorySelection";

/**
 * “어떤 제품을 비교할까요?” — 그룹(영양제/건강 · 뷰티/스킨케어 · 생활/뷰티기기 · 식품/간식) 안내.
 *
 * 예전에는 이 영역이 19개 품목 버튼을 비교 목록 탭과 똑같이 한 번 더 나열했는데,
 * 품목 선택은 첫 화면 바로 아래 탐색 바(검색 + 그룹 필터 + 퀵 버튼)로 모으고
 * 여기서는 그룹 설명과 ‘이 그룹 품목 보기’ 버튼만 둔다.
 */

function groupCounts(group: CatalogGroup) {
  const ids = group.items
    .map((item) => item.categoryId)
    .filter((id): id is NonNullable<typeof id> => Boolean(id));
  return {
    items: ids.length,
    products: products.filter(
      (product) => ids.includes(product.category) && product.tone !== "caution",
    ).length,
  };
}

export default function CategoryHub() {
  const { setGroup } = useSelection();

  function openGroup(groupId: CatalogGroupId) {
    setGroup(groupId);
    requestAnimationFrame(() => {
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  return (
    <section id="catalog-groups" className="border-b border-line bg-paper-card/60">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-end">
          <div>
            <p className="eyebrow">카테고리</p>
            <h2 className="mt-5 font-serif text-[1.9rem] leading-tight tracking-[-0.01em] text-ink sm:text-[2.35rem]">
              어떤 제품을 비교할까요?
            </h2>
          </div>
          <p className="max-w-lg text-[14px] sm:text-[16px] leading-[1.85] text-ink-soft lg:justify-self-end">
            같은 기준(최저가 · 고함량 · 진짜가성비)으로 {categories.length}개 품목을 네 그룹으로 나눴습니다. 그룹 버튼을
            누르면 위 탐색 바에서 그 그룹의 품목만 골라 바로 비교할 수 있습니다.
          </p>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {catalogGroups.map((group) => {
            const counts = groupCounts(group);
            const preview = group.items
              .filter((item) => item.status === "ready")
              .slice(0, 5)
              .map((item) => item.shortName)
              .join(" · ");
            return (
              <div
                key={group.id}
                className="flex flex-col rounded-2xl border border-line bg-paper px-5 py-5 sm:px-6 sm:py-6"
              >
                <div className="flex items-baseline justify-between">
                  <span className="tnum font-serif text-[11px] sm:text-[13px] tracking-[0.2em] text-ink-faint">
                    {group.index}
                  </span>
                  <span className="text-[9.5px] sm:text-[11.5px] tracking-[0.22em] uppercase text-ink-faint">
                    {group.kicker}
                  </span>
                </div>
                <h3 className="mt-2.5 font-serif text-[20px] sm:text-[23px] text-ink">{group.title}</h3>
                <p className="mt-1 text-[11px] sm:text-[13px] text-ink-faint">
                  {`품목 ${counts.items}개 · 비교 상품 ${counts.products}종`}
                </p>
                <p className="mt-3 text-[12px] sm:text-[14px] leading-[1.75] text-ink-soft">
                  {group.description}
                </p>
                <p className="mt-3 break-keep text-[10.5px] sm:text-[12px] leading-relaxed text-ink-faint">
                  {preview}
                </p>
                <button
                  type="button"
                  onClick={() => openGroup(group.id)}
                  className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-full border border-forest/30 bg-mint/50 px-4 py-2 text-[12px] sm:text-[13.5px] font-medium text-forest transition-colors hover:border-forest hover:bg-mint"
                >
                  {group.title} 품목 보기
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* 금융·생활 별도 코너(/cards · /telecom) — 성분·단가 비교 품목과 섞지 않도록 파랑 톤의 별도 카드로 둔다 */}
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Link
            href={cardsShortcut.href}
            className="flex flex-col gap-3 rounded-2xl border border-price-line bg-price-soft px-5 py-5 transition-colors hover:border-price-deep sm:px-6 sm:py-5"
          >
            <div className="min-w-0">
              <p className="text-[9.5px] sm:text-[11.5px] tracking-[0.22em] uppercase text-price-deep">
                Finance · 별도 코너
              </p>
              <h3 className="mt-1.5 font-serif text-[19px] sm:text-[22px] text-ink">{cardsShortcut.label}</h3>
              <p className="mt-1.5 break-keep text-[11.5px] sm:text-[13.5px] leading-[1.75] text-ink-soft">
                성분·단가 최저가 품목과는 별도로 운영하는 금융 코너입니다. 12월 신규 발급 캐시백 10종과 소비 패턴별
                피킹률 순위를 연회비 차감 실수령액으로 비교하고, 할인건·무이자할부·세금·관리비·공과금이 전월
                실적에 잡히는지도 함께 보여 드립니다.
              </p>
            </div>
            <span className="mt-auto inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-full bg-price-deep px-4 py-2 text-[12px] sm:text-[13.5px] font-medium text-paper">
              카드 피킹률 보기
              <span aria-hidden="true">→</span>
            </span>
          </Link>
          <Link
            href={telecomShortcut.href}
            className="flex flex-col gap-3 rounded-2xl border border-price-line bg-price-soft px-5 py-5 transition-colors hover:border-price-deep sm:px-6 sm:py-5"
          >
            <div className="min-w-0">
              <p className="text-[9.5px] sm:text-[11.5px] tracking-[0.22em] uppercase text-price-deep">
                Living · 별도 코너
              </p>
              <h3 className="mt-1.5 font-serif text-[19px] sm:text-[22px] text-ink">{telecomShortcut.label}</h3>
              <p className="mt-1.5 break-keep text-[11.5px] sm:text-[13.5px] leading-[1.75] text-ink-soft">
                
                SKT·KT·LG U+ 일반 요금제와 온라인 다이렉트, 알뜰폰 프로모션 요금제, 통신비 제휴카드,
                인터넷+TV 결합을 같은 기준으로 비교합니다. 내 통신비로 절약액을 계산하는 시뮬레이터도 함께 있습니다.
              </p>
            </div>
            <span className="mt-auto inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-full bg-price-deep px-4 py-2 text-[12px] sm:text-[13.5px] font-medium text-paper">
              📱 통신비 비교 보기
              <span aria-hidden="true">→</span>
            </span>
          </Link>
        </div>

        <p className="mt-4 text-[11px] sm:text-[13px] leading-relaxed text-ink-faint">
          비교 데이터는 품목마다 성분·함량·용량을 직접 확인한 뒤에만 올립니다. 같은 기준으로 상품군을 계속
          넓혀 갑니다.
        </p>
      </div>
    </section>
  );
}
