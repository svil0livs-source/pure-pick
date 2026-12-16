import Link from "next/link";
import {
  activePriceLabel,
  PRICE_AS_OF,
  rankModeLabel,
  rankModeSummary,
  rankModes,
  sellingPriceFormula,
  sellingPriceLabel,
  type Category,
} from "@/data/products";
import { priceCheckedRange } from "@/data/priceDates";

/**
 * 품목 개별 페이지의 가격 기준 안내 — 메인 페이지의 Basis와 같은 데이터 함수로
 * 이 품목의 판매 단가·성분 단가·정렬 기준·실제 가격 확인일을 보여 준다.
 */
export default function CategoryPriceGuide({ category }: { category: Category }) {
  const range = priceCheckedRange(category.id);
  const isMts = category.id === "mts-roller";

  return (
    <section
      id="category-guide"
      className="mx-auto max-w-6xl px-5 pb-14 pt-2 sm:px-8 lg:pb-20"
      aria-labelledby="category-guide-title"
    >
      <div className="border-t border-line pt-8">
        <p className="eyebrow">가격 기준</p>
        <h2
          id="category-guide-title"
          className="mt-3 font-serif text-[1.5rem] leading-tight text-ink sm:text-[1.9rem]"
        >
          {category.title}은 이렇게 계산했습니다
        </h2>
        <p className="mt-2 max-w-2xl text-[12.5px] leading-[1.8] text-ink-soft">
          같은 기준으로 다시 계산한 값만 순위에 올립니다. 카드마다 실제 가격을 확인한 날짜를 함께 표시했고, 결제 전
          가격은 판매처에서 한 번 더 확인하세요.
        </p>

        <dl className="mt-6 border-t border-line">
          <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
            <dt className="font-serif text-[14px] text-forest">판매 단가</dt>
            <dd className="text-[12.5px] leading-[1.8] text-ink-soft">
              <span className="font-medium text-ink">{sellingPriceLabel(category)}</span> ·{" "}
              {sellingPriceFormula(category)}
            </dd>
          </div>
          <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
            <dt className="font-serif text-[14px] text-forest">함량·성분 기준</dt>
            <dd className="text-[12.5px] leading-[1.8] text-ink-soft">
              <span className="font-medium text-ink">{activePriceLabel(category)}</span> ·{" "}
              {category.content.note}
            </dd>
          </div>
          {rankModes.map((item) => (
            <div
              key={item.id}
              className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6"
            >
              <dt className="font-serif text-[14px] text-forest">{rankModeLabel(category, item.id)}</dt>
              <dd className="text-[12.5px] leading-[1.8] text-ink-soft">
                {rankModeSummary(category, item.id)}
              </dd>
            </div>
          ))}
          <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
            <dt className="font-serif text-[14px] text-forest">가격 확인일</dt>
            <dd className="text-[12.5px] leading-[1.8] text-ink-soft">
              {range ? (
                <>
                  이 품목 제품의 실제 가격 확인일은{" "}
                  <span className="tnum font-medium text-ink">{range}</span>입니다.
                </>
              ) : (
                "각 상품 카드에 실제 가격 확인일을 표시합니다."
              )}{" "}
              가격은 {PRICE_AS_OF} 기준이며 판매처 사정과 쿠폰에 따라 달라질 수 있습니다.
            </dd>
          </div>
          {isMts && (
            <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
              <dt className="font-serif text-[14px] text-clay">점수 안내</dt>
              <dd className="text-[12.5px] leading-[1.8] text-ink-soft">
                스펙·정보 공개 점수는 제품 표기·정보 공개 충실도 기준이며, 의료적·시술 안전성을 보증하지 않습니다.
                점수 산정 기준과 배점은 그대로 유지했습니다.
              </dd>
            </div>
          )}
        </dl>

        <p className="mt-4 text-[11px] leading-relaxed text-ink-faint">
          전체 품목에 공통으로 적용하는 계산 원칙과 제외 기준은{" "}
          <Link href="/#basis" className="text-forest underline-offset-2 hover:underline">
            메인 페이지의 가격 기준
          </Link>
          에서 볼 수 있습니다.
        </p>
      </div>
    </section>
  );
}
