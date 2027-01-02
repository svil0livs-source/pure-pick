"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { catalogGroups, type NavigatorGroupId } from "@/data/catalog";
import { categoryPath } from "@/data/categoryPaths";
import { CATCH_COMPARE } from "@/data/site";
import { RANK_THEME, valueEvidence, winnerScoreInfo } from "@/data/evidence";
import { priceCheckedLabel } from "@/data/priceDates";
import {
  activePriceFormula,
  activePriceLabel,
  activeShort,
  buyButtonLabel,
  buyCaption,
  categories,
  categoryWinners,
  contentDisplay,
  cryoPointChips,
  cryoScore,
  evaluate,
  formatAmount,
  formatWon,
  isAffiliateUrl,
  isBeautyCategory,
  isPartnerLink,
  isPriceComparisonBuyLink,
  isSkincareCategory,
  isScoreValueCategory,
  isSupplementCategory,
  matchesFilter,
  mtsSafety,
  mtsValueUnit,
  offerUnit,
  offerUnitLabel,
  primaryOffer,
  products,
  PRICE_AS_OF,
  rankModeLabel,
  rankModeSummary,
  rankModes,
  rankExclusionReason,
  rankProducts,
  sellingPriceFormula,
  scoreValuePointPrice,
  winnerLabel,
  sellingPriceLabel,
  type Category,
  type CategoryId,
  type Product,
  type ProductRating,
  type RankModeId,
  type ScoredProduct,
} from "@/data/products";
import { AvocadoOilSpecDetail, AvocadoOilSpecSummary } from "./AvocadoOilSpecPanel";
import BenefitsPanel from "./BenefitsPanel";
import { BeautySpecDetail, BeautySpecSummary } from "./BeautySpecPanel";
import { BlogMiniBanner } from "./BlogBanner";
import { CryoSpecDetail, CryoSpecSummary } from "./CryoSpecPanel";
import FactCheckPanel from "./FactCheckPanel";
import FormGuidePanel from "./FormGuidePanel";
import { MtsSpecDetail, MtsSpecSummary } from "./MtsSpecPanel";
import { HumidifierSpecDetail, HumidifierSpecSummary } from "./HumidifierSpecPanel";
import { KeyboardSpecDetail, KeyboardSpecSummary } from "./KeyboardSpecPanel";
import { OliveOilSpecDetail, OliveOilSpecSummary } from "./OliveOilSpecPanel";
import { PotatoChipSpecDetail, PotatoChipSpecSummary } from "./PotatoChipSpecPanel";
import { SkincareSpecDetail, SkincareSpecSummary } from "./SkincareSpecPanel";
import { SupplementSpecDetail, SupplementSpecSummary } from "./SupplementSpecPanel";
import { useSelection } from "./CategorySelection";
import ProductThumb from "./ProductThumb";
import { WinnerSummary } from "./WinnerCard";

/** 별점 옆에 붙이는 리뷰 수 표기 — 숫자면 천 단위 쉼표, ‘999+’면 그대로 */
function ratingReviewsLabel(rating: ProductRating): string {
  if (rating.reviewsText) return rating.reviewsText;
  if (typeof rating.reviews === "number") return rating.reviews.toLocaleString("ko-KR");
  return "";
}

/** 정렬 설명 — 품목마다 필터·기준의 의미가 달라 카테고리 데이터에서 가져온다 */
function bottomNote(category: Category, filter: string, mode: RankModeId) {
  // 감자칩 ‘얇은 칩만’·올리브유 필터처럼 필터 자체를 설명하는 문장은 정렬 기준이 달라도 함께 보여 준다
  const scopeNote =
    (category.id === "potato-chips" ||
      category.id === "olive-oil-evoo" ||
      category.id === "olive-oil-frying" ||
      category.id === "avocado-oil" ||
      category.id === "humidifier" ||
      category.id === "keyboard" ||
      isSkincareCategory(category.id) ||
      isBeautyCategory(category.id) ||
      isScoreValueCategory(category.id)) &&
    filter !== "all"
      ? category.filterNotes[filter]
      : null;
  if (mode === "content") {
    const base =
      category.contentSortNote ??
      `${category.content.label}이(가) 높은 순입니다. 같으면 무첨가(무향료·무에탄올)가 많은 순이고, 그것까지 같을 때만 판매 단가를 봅니다.`;
    return `${scopeNote ? `${scopeNote} ` : ""}${base} 필터에 걸린 제품만 대상으로 줄을 세웠습니다.`;
  }
  if (mode === "value") {
    // MTS 롤러는 100핀당이 아니라 스펙·정보 공개 점수 1점당 결제금액으로 줄을 세운다
    const base =
      category.id === "mts-roller"
        ? "스펙·정보 공개 점수 1점당 결제금액이 낮은 순입니다."
        : category.id === "spine-corrector"
          ? "스펙 점수 1점당 결제금액이 낮은 순입니다."
          : category.id === "cryo-cooler"
            ? "스펙 점수 대비 가격이 합리적인 순입니다."
            : category.id === "hair-oil"
              ? "성분·스펙 점수 1점당 결제금액이 낮은 순입니다."
              : category.id === "potato-chips"
                ? "성분·스펙 점수 1점당 결제금액(100g당 가격 ÷ 점수)이 낮은 순입니다."
                : category.id === "olive-oil-evoo" || category.id === "olive-oil-frying"
                  ? "성분·스펙 점수 1점당 결제금액(100ml당 가격 ÷ 점수)이 낮은 순입니다."
                  : category.id === "avocado-oil"
                    ? "성분·스펙 점수 1점당 결제금액(100ml당 가격 ÷ 점수)이 낮은 순입니다."
                    : category.id === "humidifier"
                      ? "품질 점수 1점당 결제금액(물통 1L당 가격 ÷ 점수)이 낮은 순입니다."
                      : category.id === "keyboard"
                        ? "완성도 점수 1점당 결제금액(1개 실결제액 ÷ 점수)이 낮은 순입니다."
                        : isSkincareCategory(category.id)
                          ? "성분·스펙 점수 1점당 결제금액(100ml당 가격 ÷ 점수)이 낮은 순입니다."
                          : isBeautyCategory(category.id)
                            ? category.unit === "count"
                              ? "스펙 점수 1점당 결제금액(1대 실결제액 ÷ 점수)이 낮은 순입니다."
                              : "성분·스펙 점수 1점당 결제금액(단가 ÷ 점수)이 낮은 순입니다."
                            : isScoreValueCategory(category.id)
                            ? `영양제 스펙 점수 1점당 결제금액(${category.selling.label} 가격 ÷ 100점 스펙 점수)이 낮은 순입니다.`
                            : `${activePriceLabel(category)}가 낮은 순입니다.`;
    const valueText = category.valueNote ? `${base} ${category.valueNote}` : base;
    return scopeNote ? `${scopeNote} ${valueText}` : valueText;
  }
  return category.filterNotes[filter] ?? category.filterNotes.all;
}

/** 접힌 행에서도 보이게 하는 경고 배지 — cautionLabel이 없으면 ‘성분 확인’ */
function cautionBadge(category: Category, product: Product): string | null {
  // MTS 롤러는 스펙 표기 확인 결과를 그대로 배지로 쓴다
  if (category.lengthTabs && product.mts) {
    const safety = mtsSafety(product);
    if (!safety.rankable) return "규격 미확인";
    return safety.sterilizationUnknown ? "멸균 미확인" : null;
  }
  if (product.cautionLabel) return product.cautionLabel;
  if (product.caution) return "성분 확인";
  return null;
}

/** 유효성분·점수 환산 단가의 짧은 이름 (예: 완성도 1점당 · 스펙 1점당 · 알로에 100ml당) */
function activeUnitShortLabel(category: Category): string {
  const basis = category.activeBasis.label.endsWith("당")
    ? category.activeBasis.label
    : `${category.activeBasis.basis}${category.activeBasis.measure}당`;
  return `${activeShort(category)} ${basis}`;
}

/** 접힌 행의 보조 숫자 — 지금 고른 순위 기준의 값 (맨 위에는 항상 실제 실결제액을 크게 보여 준다) */
function rowMetric(
  category: Category,
  product: Product,
  entry: ScoredProduct,
  mode: RankModeId,
): { value: string; suffix: string; label: string } {
  if (mode === "content") {
    const display = contentDisplay(product, category);
    return { value: display.value, suffix: display.unit, label: display.label };
  }
  if (mode === "value") {
    if (category.id === "mts-roller") {
      const value = mtsValueUnit(product, category);
      if (value <= 0) return { value: "—", suffix: "", label: "스펙 미확인" };
      return { value: formatWon(value), suffix: "원", label: "스펙·정보 공개 점수 1점당" };
    }
    if (
      category.id === "olive-oil-evoo" ||
      category.id === "olive-oil-frying" ||
      category.id === "avocado-oil"
    ) {
      if (entry.activeUnit > 0) {
        return { value: formatWon(entry.activeUnit), suffix: "원", label: "100ml당 스펙 1점당" };
      }
      return { value: "—", suffix: "", label: "점수 미산출" };
    }
    if (category.id === "humidifier") {
      if (entry.activeUnit > 0) {
        return { value: formatWon(entry.activeUnit), suffix: "원", label: "1L당 품질 1점당" };
      }
      return { value: "—", suffix: "", label: "점수 미산출" };
    }
    if (category.id === "keyboard" || category.id === "cryo-cooler") {
      if (entry.activeUnit > 0) {
        return { value: formatWon(entry.activeUnit), suffix: "원", label: activeUnitShortLabel(category) };
      }
      return { value: "—", suffix: "", label: "점수 미산출" };
    }
    if (isSkincareCategory(category.id)) {
      if (entry.activeUnit > 0) {
        return { value: formatWon(entry.activeUnit), suffix: "원", label: "100ml당 스펙 1점당" };
      }
      return { value: "—", suffix: "", label: "점수 미산출" };
    }
    if (isBeautyCategory(category.id)) {
      if (entry.activeUnit > 0) {
        return {
          value: formatWon(entry.activeUnit),
          suffix: "원",
          label: category.unit === "count" ? "스펙 1점당" : `${category.selling.label} 스펙 1점당`,
        };
      }
      return { value: "—", suffix: "", label: "점수 미산출" };
    }
    if (isScoreValueCategory(category.id)) {
      const perPoint = scoreValuePointPrice(product, category);
      if (perPoint > 0) {
        return { value: formatAmount(perPoint), suffix: "원", label: `${category.selling.label} 스펙 1점당` };
      }
      return { value: "—", suffix: "", label: "점수 미산출" };
    }
    if (entry.activeUnit > 0) {
      return {
        value: formatWon(entry.activeUnit),
        suffix: "원",
        label: activeUnitShortLabel(category),
      };
    }
    return { value: "—", suffix: "", label: product.active.priceNote ?? "단가 산출 불가" };
  }
  return {
    value: formatWon(entry.unit),
    suffix: "원",
    label: category.selling.label,
  };
}

/** 판매 단가 · 유효성분 기준 단가를 이름과 계산식까지 같이 보여 준다 */
function MetricTable({
  category,
  product,
  entry,
}: {
  category: Category;
  product: Product;
  entry: ScoredProduct;
}) {
  // 함량(%)만 다른 제품(비타민C 100%)과 총 길이를 10m당으로 나눈 화장지에서만 ‘판매 단가와 같다’고 적는다.
  const sameValue =
    entry.unit === entry.activeUnit &&
    entry.activeUnit > 0 &&
    (product.active.contentUnit === "%" || category.unit === "length");

  return (
    <dl className="mt-3 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
      <div className="bg-paper-deep/50 px-3.5 py-2.5">
        <dt className="text-[10px] sm:text-[12px] leading-tight text-ink-faint">{sellingPriceLabel(category)}</dt>
        <dd className="tnum mt-1 font-serif text-[17px] sm:text-[19px] leading-none text-ink">
          {formatWon(entry.unit)}
          <span className="ml-0.5 font-sans text-[10.5px] sm:text-[12.5px] text-ink-soft">원</span>
        </dd>
        <p className="mt-1 text-[9.5px] sm:text-[11.5px] leading-tight text-ink-faint">
          {sellingPriceFormula(category)} · {primaryOffer(product).label}
        </p>
      </div>
      <div className="bg-paper-card px-3.5 py-2.5">
        <dt className="text-[10px] sm:text-[12px] leading-tight text-forest">
          {category.id === "cryo-cooler" ? "스펙 점수 (10점 만점)" : activePriceLabel(category)}
        </dt>
        {category.id === "cryo-cooler" ? (
          <>
            <dd className="tnum mt-1 font-serif text-[17px] sm:text-[19px] leading-none text-forest">
              {cryoScore(product).score}
              <span className="ml-0.5 font-sans text-[10.5px] sm:text-[12.5px] text-forest/70">/10점</span>
            </dd>
            <p className="mt-1 text-[9.5px] sm:text-[11.5px] leading-tight text-ink-faint">
              {cryoPointChips(product)
                .map((chip) => `${chip.label} ${chip.point}`)
                .join(" · ")}
            </p>
          </>
        ) : entry.activeUnit > 0 ? (
          <>
            <dd className="tnum mt-1 font-serif text-[17px] sm:text-[19px] leading-none text-forest">
              {formatWon(entry.activeUnit)}
              <span className="ml-0.5 font-sans text-[10.5px] sm:text-[12.5px] text-forest/70">원</span>
            </dd>
            <p className="mt-1 text-[9.5px] sm:text-[11.5px] leading-tight text-ink-faint">
              {sameValue
                ? category.unit === "length"
                  ? `총 길이 ${formatAmount(product.active.activeTotal)}m 기준이라 판매 단가와 같습니다`
                  : `${category.content.short} ${formatAmount(product.active.contentValue)}${product.active.contentUnit} — 판매 단가와 같습니다`
                : activePriceFormula(category, product)}
            </p>
          </>
        ) : (
          <>
            <dd className="mt-1 font-serif text-[13px] sm:text-[15px] leading-snug text-clay">
              {product.active.priceNote ?? "산출 불가"}
            </dd>
            <p className="mt-1 text-[9.5px] sm:text-[11.5px] leading-tight text-ink-faint">
              {product.active.activeTotal > 0
                ? "이 배합으로 나눈 단가는 의미가 없어 숫자를 표시하지 않았습니다"
                : "순수 유효성분량을 확인할 수 없어 나누지 않았습니다"}
            </p>
          </>
        )}
      </div>
    </dl>
  );
}

/**
 * 판매처별 가격 — 다나와처럼 같은 상품을 파는 쇼핑몰의 배송비 포함 가격을 낮은 순으로 보여 준다.
 * `shops`가 있는 상품에서만 나타나고, 가격은 확인 시점 값이라 결제 전에 다시 보라고 안내한다.
 */
function ShopPriceTable({
  product,
  category,
}: {
  product: Product;
  category: Category;
}) {
  const shops = product.shops ?? [];
  if (shops.length === 0) return null;

  const baseSize = primaryOffer(product).size;
  const unitOf = (price: number, rowSize: number) =>
    rowSize > 0 ? price / (rowSize / category.selling.basis) : null;
  // 묶음 행이 섞여 있어도 기준 단위(100ml·10g·10m당) 단가가 낮은 순으로 줄을 세운다
  const rows = shops
    .map((shop) => ({ shop, rowSize: shop.size ?? baseSize }))
    .sort(
      (a, b) =>
        (unitOf(a.shop.price, a.rowSize) ?? a.shop.price) -
        (unitOf(b.shop.price, b.rowSize) ?? b.shop.price),
    );
  const rating = product.rating;
  const ratingShop = rating?.shop ?? "";

  return (
    <div className="overflow-hidden rounded-xl border border-line">
      <div className="flex items-baseline justify-between gap-2 border-b border-line bg-paper-deep/50 px-3 py-1.5">
        <p className="text-[9.5px] sm:text-[11.5px] font-medium tracking-[0.14em] text-forest">판매처별 가격</p>
        <p className="text-[9px] sm:text-[11px] text-ink-faint">
          배송비 포함 · {category.selling.label} 낮은 순
        </p>
      </div>
      <ul>
        {rows.slice(0, 7).map(({ shop, rowSize }, index) => {
          const unit = unitOf(shop.price, rowSize);
          return (
            <li
              key={`${shop.shop}-${shop.url}`}
              className={`flex items-center gap-2 px-3 py-2 sm:gap-3 ${index === 0 ? "" : "row-rule"}`}
            >
              <span className="tnum w-4 shrink-0 font-serif text-[11px] sm:text-[13px] leading-none text-ink-faint">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5">
                  <span className="truncate text-[12.5px] sm:text-[14.5px] font-medium text-ink">{shop.shop}</span>
                  {ratingShop === shop.shop && rating && (
                    <span
                      className="tnum shrink-0 whitespace-nowrap text-[9.5px] sm:text-[11px] leading-none text-clay"
                      title={`${rating.source} 별점`}
                    >
                      ★ {rating.score.toFixed(1)}
                    </span>
                  )}
                  {rowSize !== baseSize && (
                    <span className="shrink-0 rounded-full bg-paper-deep px-1.5 py-[1px] text-[8.5px] sm:text-[10.5px] text-ink-soft">
                      {category.unit === "length"
                        ? `${formatAmount(rowSize)}m 묶음`
                        : `${formatAmount(rowSize / baseSize)}개 묶음`}
                    </span>
                  )}
                  {index === 0 && (
                    <span className="shrink-0 rounded-full bg-forest/10 px-1.5 py-[1px] text-[8.5px] sm:text-[10.5px] font-medium tracking-[0.08em] text-forest">
                      {rowSize !== baseSize
                        ? category.unit === "length"
                          ? "10m당 최저"
                          : `${category.selling.label} 최저`
                        : "최저가"}
                    </span>
                  )}
                </p>
                <p className="mt-0.5 break-keep text-[9.5px] sm:text-[11.5px] leading-tight text-ink-faint">
                  {[shop.shipping, shop.note].filter(Boolean).join(" · ")}
                </p>
              </div>

              <div className="shrink-0 text-right">
                <p className="tnum whitespace-nowrap font-serif text-[14.5px] leading-none text-forest sm:text-[15.5px]">
                  {formatWon(shop.price)}
                  <span className="ml-0.5 font-sans text-[9.5px] sm:text-[11.5px] text-forest/70">원</span>
                </p>
                {unit !== null && (
                  <p className="tnum mt-0.5 whitespace-nowrap text-[9px] sm:text-[11px] leading-none text-ink-faint">
                    {category.selling.label} {formatWon(unit)}원
                  </p>
                )}
              </div>

              <a
                href={shop.url}
                target="_blank"
                rel={isAffiliateUrl(shop.url) ? "noopener noreferrer sponsored" : "noopener noreferrer"}
                aria-label={`${product.name} ${shop.shop} 가격 보기`}
                className="shrink-0 rounded-full border border-line-strong bg-paper-card px-2.5 py-1.5 text-[10.5px] sm:text-[12.5px] text-ink-soft transition-colors hover:border-forest hover:text-forest"
              >
                이동
              </a>
            </li>
          );
        })}
      </ul>
      <p className="border-t border-line px-3 py-1.5 text-[9px] sm:text-[11px] leading-relaxed text-ink-faint">
        {PRICE_AS_OF} 확인한 배송비 포함 가격입니다. 묶음 행은 {category.selling.label} 단가로
        환산해 줄을 세웠고, 쿠폰·카드 할인 조건에 따라 결제 금액이 달라질 수 있습니다.
        {product.dealTip ? ` ${product.dealTip}` : ""}
      </p>
    </div>
  );
}

/** 컴팩트 순위 행 — 기본은 한 줄, ‘상세’를 누르면 전성분·계산식·옵션이 펼쳐진다 */
function ProductRow({
  product,
  rank,
  category,
  mode,
  exclusionReason,
  winnerModes = [],
  focused = false,
  focusNonce = 0,
}: {
  product: Product;
  rank: number | null;
  category: Category;
  mode: RankModeId;
  /** 지금 순위 기준에서 빼서 번호를 주지 않은 이유 — 있으면 행에 그대로 적는다 */
  exclusionReason?: string;
  /** 이 상품이 1위인 기준들 — 최저가(파랑) · 고함량/고스펙(주황) · 진짜가성비(초록) */
  winnerModes?: RankModeId[];
  /** 검색에서 고른 상품이면 카드를 펼치고 그 자리로 안내한다 */
  focused?: boolean;
  /** 같은 상품을 다시 검색했을 때도 다시 안내하도록 올라가는 번호 */
  focusNonce?: number;
}) {
  const [open, setOpen] = useState(focused);
  const isCaution = product.tone === "caution";
  const isExcluded = !isCaution && Boolean(exclusionReason);
  const top = rank === 1;
  const scored = evaluate(product, category);
  const metric = rowMetric(category, product, scored, mode);
  const offer = primaryOffer(product);
  // 오른쪽 가격의 맨 위에는 항상 실제 실결제액(대표 구성, 배송비 포함)을 크게 보여 준다.
  // 같은 값이 반복되면(최저가 정렬의 1개당 단가) 환산 단가로 바꿔 보조 줄에 둔다.
  const actualLabel = category.selling.basis === 1 ? "1개 실결제액" : "실결제액 (배송비 포함)";
  const metricRepeatsActual =
    mode === "price" && category.selling.basis === 1 && metric.value === formatWon(offer.price);
  const activeUnitMetric =
    scored.activeUnit > 0
      ? { value: formatWon(scored.activeUnit), suffix: "원", label: activeUnitShortLabel(category) }
      : null;
  // 점수 기반 품목(1점당 결제금액으로 가성비를 매기는 품목)은 목록 카드에서도
  // 스펙 점수와 1점당 가격을 한 줄로 함께 보여 주고, 큰 숫자는 실결제 가격을 유지한다.
  const scoreInfo = winnerScoreInfo(category, scored);
  const scoreSubMetric = scoreInfo
    ? {
        value: `${scoreInfo.scoreText} · ${scoreInfo.perPointLabel} ${
          scoreInfo.perPoint > 0 ? `${formatAmount(scoreInfo.perPoint)}원` : "미산출"
        }`,
        suffix: "",
        label: scoreInfo.label,
      }
    : null;
  const useScoreSub = Boolean(scoreInfo && (mode !== "price" || metricRepeatsActual));
  const subMetric = useScoreSub ? scoreSubMetric : metricRepeatsActual ? activeUnitMetric : metric;
  const badge = cautionBadge(category, product);
  const checkedLabel = priceCheckedLabel(product);
  const ranked = !isCaution && !isExcluded;
  const evidence = ranked ? valueEvidence(product, category, scored) : null;
  // 이 상품이 1위인 기준 — 지금 정렬 기준이 1위면 그 색, 아니면 첫 번째 1위 기준 색으로 행을 강조
  const winnerMode: RankModeId | null = ranked
    ? winnerModes.includes(mode)
      ? mode
      : winnerModes[0] ?? null
    : null;
  const rowTheme = winnerMode ? RANK_THEME[winnerMode] : null;
  const metricTheme = RANK_THEME[mode];

  useEffect(() => {
    if (!focused) return;
    // 검색 결과에서 고른 상품 카드를 펼치고 화면 가운데로 안내한다
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(true);
    const timer = window.setTimeout(() => {
      // 펼쳐진 상세까지 길어질 수 있어 행의 맨 위(제품명·가격)가 보이도록 맞춘다
      document
        .getElementById(`product-${product.id}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [focused, focusNonce, product.id]);
  // 구성 표에서 개당 단가가 가장 낮은 행에 배지를 붙인다
  const offerUnits = product.offers.map((item) => offerUnit(item, product, category));
  const cheapestUnit = Math.min(...offerUnits.filter((value) => value > 0));
  const cheapestIndex =
    product.offers.length > 1 ? offerUnits.findIndex((value) => value === cheapestUnit) : -1;
  // 메인 버튼(수익으로 이어지는 ‘판매처 N곳 보기’ 또는 제휴 수익링크)은 큼직하고 진하게,
  // 가격비교(다나와·에누리) 보조 버튼은 한 단계 작고 연하게 낮춰 눈이 메인으로 먼저 가게 한다.
  // 참고(저가) 행은 성분을 접고 가격만 보는 분이 바로 누를 수 있게 버튼 색(주황)을 바꾼다.
  const mainBtnClass = isCaution
    ? "buy !min-h-[42px] sm:!min-h-[48px] !px-4 sm:!px-5 !py-2.5 sm:!py-3 !text-[13px] sm:!text-[15px] !font-bold !bg-clay hover:!bg-[#8d4a1a] shadow-md shadow-clay/25"
    : "buy !min-h-[42px] sm:!min-h-[48px] !px-4 sm:!px-5 !py-2.5 sm:!py-3 !text-[13px] sm:!text-[15px] !font-bold !bg-forest-deep hover:!bg-forest shadow-md shadow-forest-deep/30";
  // 판매처 목록(shops)이 있는데 buyUrl이 수수료 없는 가격비교(다나와·에누리) 링크라면,
  // 수익으로 이어지는 ‘판매처 N곳 보기’ 버튼을 왼쪽 메인(진한 버튼)으로 두고 가격비교 링크는 오른쪽 보조로 낮춘다.
  // buyUrl이 제휴 수익링크(쿠팡 파트너스·링크프라이스·애드픽)면 그 버튼을 메인으로 그대로 둔다.
  const shopCount = product.shops?.length ?? 0;
  const shopsPrimary = shopCount > 0 && isPriceComparisonBuyLink(product);
  const secondaryClass =
    "inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-line bg-paper-card/70 px-2.5 py-1 sm:py-1.5 text-[10px] sm:text-xs font-medium text-ink-faint transition-colors hover:border-forest/50 hover:text-forest";
  const buyLinkEl = (
    <a
      href={product.buyUrl}
      target="_blank"
      rel={isPartnerLink(product) ? "noopener noreferrer sponsored" : "noopener noreferrer"}
      className={shopsPrimary ? secondaryClass : mainBtnClass}
      aria-label={`${product.name} ${buyButtonLabel(product)}`}
      onClick={(event) => event.stopPropagation()}
    >
      {buyButtonLabel(product)}
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        className={shopsPrimary ? "h-2 w-2" : "h-2.5 w-2.5"}
        fill="none"
      >
        <path
          d="M5 11 11 5M6 5h5v5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
  const shopsButtonEl = (
    <button
      type="button"
      aria-expanded={open}
      onClick={() => setOpen((prev) => !prev)}
      className={shopsPrimary ? mainBtnClass : secondaryClass}
    >
      {open ? "접기 ▴" : shopCount > 0 ? `판매처 ${shopCount}곳 보기 ▾` : "상세 ▾"}
    </button>
  );

  return (
    <article
      id={`product-${product.id}`}
      className={[
        "group relative scroll-mt-4 overflow-hidden rounded-xl transition-colors sm:scroll-mt-[76px]",
        isCaution
          ? "border border-amber-line bg-amber-soft/40"
          : isExcluded
            ? "border border-line-strong bg-paper-deep/35"
            : rowTheme
              ? `border-2 ${rowTheme.rowTop}${top ? " shadow-[0_16px_34px_-28px_rgba(30,63,40,0.6)]" : ""}`
              : "border border-line bg-paper-card",
        focused ? "ring-2 ring-forest/55 ring-offset-2 ring-offset-paper" : "",
      ].join(" ")}
    >
      <div className="flex flex-col gap-2 px-3 py-3 sm:flex-row sm:items-center sm:gap-4 sm:px-4">
        {/* 모바일: 대표 이미지가 있는 상품은 카드 우측 상단에 큼직하게 먼저 보여 준다 */}
        {product.imageUrl && (
          <div className="flex w-full justify-end sm:hidden">
            <ProductThumb product={product} size="aside" />
          </div>
        )}

        {/* 순위 */}
        <div className="flex items-center gap-2 sm:w-[76px] sm:shrink-0 sm:flex-col sm:items-start sm:gap-1">
          {rank === null ? (
            <span className="text-[10px] sm:text-[12px] tracking-widest text-clay">
              {isExcluded ? "제외" : category.cautionRankLabel ?? "참고"}
            </span>
          ) : (
            <span className="tnum font-serif text-[19px] sm:text-[21px] leading-none text-ink-faint">
              {String(rank).padStart(2, "0")}
            </span>
          )}
          {top && (
            <span
              className={`whitespace-nowrap rounded-full px-2 py-[2px] text-[9px] sm:text-[11px] font-medium tracking-[0.1em] ${metricTheme.badge}`}
              title={winnerLabel(category, mode)}
            >
              1위
            </span>
          )}
        </div>

        {/* 제품명 · 배지 · 핵심 숫자 — 누르면 상세가 펼쳐진다 */}
        <div className="min-w-0 flex-1">
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            className="flex w-full items-start gap-2.5 text-left sm:gap-3"
          >
          <span className="block min-w-0 flex-1">
          {winnerModes.length > 0 && (
            <span className="mb-1.5 flex flex-wrap items-center gap-1">
              {winnerModes.map((winnerMode) => (
                <span
                  key={winnerMode}
                  className={[
                    "whitespace-nowrap rounded-full px-2 py-[2px] text-[9.5px] sm:text-[11.5px] font-medium tracking-[0.06em]",
                    winnerMode === mode ? RANK_THEME[winnerMode].badge : RANK_THEME[winnerMode].outline,
                  ].join(" ")}
                >
                  {winnerLabel(category, winnerMode)}
                </span>
              ))}
              <span className="text-[9.5px] sm:text-[11.5px] text-ink-faint">이 품목에서 1위</span>
            </span>
          )}
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-[10.5px] sm:text-[12.5px] tracking-wide text-ink-faint">{product.maker}</span>
            {badge && (
              <span className="whitespace-nowrap rounded-full border border-amber-line bg-amber-soft px-2 py-[1px] text-[10px] sm:text-[12px] font-medium text-clay">
                ⚠️ {badge}
              </span>
            )}
          </span>

          <span className="mt-0.5 block font-serif text-[15px] leading-snug text-ink transition-colors group-hover:text-forest sm:text-[17px] md:text-[18px]">
            {product.name}
          </span>

          <span className="tnum mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[10.5px] text-ink-faint sm:text-[12.5px]">
            <span>
              실결제액 <span className="font-medium text-ink-soft">{formatWon(offer.price)}원</span>
            </span>
            <span className="text-[9.5px] sm:text-[11.5px] text-ink-faint">(배송비 포함)</span>
            <span aria-hidden="true">·</span>
            <span className="rounded-full bg-paper-deep px-1.5 py-[1px] text-[10px] sm:text-[12px] text-ink-soft">
              {offer.label}
              {product.offers.length > 1 ? " 기준" : ""}
            </span>
            {checkedLabel && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tnum rounded-full border border-line bg-paper-card px-1.5 py-[1px] text-[9.5px] sm:text-[11.5px] text-ink-faint">
                  가격 {checkedLabel}
                </span>
              </>
            )}
            {product.rating && (
              <>
                <span aria-hidden="true">·</span>
                <span
                  className="tnum rounded-full border border-amber-line bg-amber-soft/60 px-1.5 py-[1px] text-[9.5px] sm:text-[11.5px] text-clay"
                  title={`${product.rating.source} · 보조 정보(순위 미반영)`}
                >
                  ★ {product.rating.score.toFixed(1)}
                  {ratingReviewsLabel(product.rating) ? ` · 리뷰 ${ratingReviewsLabel(product.rating)}` : ""}
                </span>
              </>
            )}
            {product.dealTip && (
              <>
                <span aria-hidden="true">·</span>
                <span className="rounded-full border border-line bg-paper-deep/60 px-1.5 py-[1px] text-[9.5px] sm:text-[11.5px] text-ink-soft">
                  할인 팁 있음
                </span>
              </>
            )}
            {category.id !== "cryo-cooler" && scored.activeUnit > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-forest-deep">
                  {activeShort(category)} {formatWon(scored.activeUnit)}원/{category.activeBasis.label}
                </span>
              </>
            )}
            {product.ply && product.ply >= 4 && category.unit === "length" && (
              <>
                <span aria-hidden="true">·</span>
                <span>{product.ply}겹</span>
              </>
            )}
            {product.active.contentValue > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-ink-soft">
                  {category.content.label} {formatAmount(product.active.contentValue)}
                  {product.active.contentUnit}
                </span>
              </>
            )}
            {(product.active.caveatShort || product.active.claimNote) && (
              <span className="text-clay">
                · {product.active.caveatShort ?? product.active.claimNote}
              </span>
            )}
          </span>

          {/* 왜 이 가격이 가성비인지 — 함량·단위당 가격 근거를 카드마다 한눈에 보여 준다 */}
          {evidence && (
            <span className="mt-2 block rounded-xl border border-forest/15 bg-mint/30 px-2.5 py-2">
              <span className="flex flex-wrap items-center gap-1">
                <span className="mr-0.5 inline-flex items-center rounded-md bg-forest px-1.5 py-[2px] text-[9px] sm:text-[10.5px] font-medium tracking-[0.04em] text-paper">
                  왜 가성비
                </span>
                {evidence.chips.slice(0, 4).map((chip) => (
                  <span
                    key={chip}
                    className="rounded-md border border-forest/20 bg-paper-card px-1.5 py-[2px] text-[9.5px] sm:text-[11.5px] font-medium leading-tight text-forest-deep"
                  >
                    {chip}
                  </span>
                ))}
              </span>
              <span className="mt-1 block break-keep text-[10px] sm:text-[12px] leading-[1.6] text-ink-soft">
                {evidence.reason}
              </span>
            </span>
          )}
          </span>
          </button>

          {category.lengthTabs && <MtsSpecSummary product={product} />}
          {category.id === "cryo-cooler" && <CryoSpecSummary product={product} />}
          {category.id === "potato-chips" && <PotatoChipSpecSummary product={product} />}
          {(category.id === "olive-oil-evoo" || category.id === "olive-oil-frying") && (
            <OliveOilSpecSummary product={product} />
          )}
          {category.id === "avocado-oil" && <AvocadoOilSpecSummary product={product} />}
          {category.id === "humidifier" && <HumidifierSpecSummary product={product} />}
          {category.id === "keyboard" && <KeyboardSpecSummary product={product} />}
          {isBeautyCategory(category.id) && (
            <BeautySpecSummary product={product} categoryId={category.id} />
          )}
          {isSkincareCategory(category.id) && <SkincareSpecSummary product={product} />}
          {isSupplementCategory(category.id) && (
            <SupplementSpecSummary product={product} category={category} />
          )}
        </div>

        {/* 기준 값 + 구매 + 상세 — 대표 이미지가 있으면 ‘다나와에서 보기’ 위에 큼직하게 둔다 */}
        <div className={`flex flex-col gap-1 sm:min-w-0 ${product.imageUrl ? "sm:items-end" : ""}`}>
          {product.imageUrl && (
            <div className="hidden w-full justify-end sm:flex">
              <ProductThumb product={product} size="aside" className="mb-1.5" />
            </div>
          )}
          {isCaution && (
            <p className="text-[9.5px] sm:text-[11.5px] leading-tight text-clay sm:text-right">
              {category.cautionRowHint ?? (
                <>
                  성분 상관없이 <span className="font-medium">무조건 최저가</span>만 원한다면 ↓
                </>
              )}
            </p>
          )}
          {isExcluded && (
            <p className="max-w-[190px] text-[9.5px] sm:text-[11.5px] leading-tight text-ink-soft sm:text-right">
              {exclusionReason}
            </p>
          )}
          <div className="flex w-full flex-wrap items-center justify-between gap-2 sm:justify-end sm:gap-3">
            {/* 맨 위에 실제 실결제액(1개 가격)을 가장 크게, 그 아래 지금 순위 기준의 환산 단가를 작게 병기한다 */}
            {!(isExcluded && metric.value === "—") && (
              <div className="text-right sm:w-[160px]">
                <p className="tnum whitespace-nowrap font-serif text-[21px] sm:text-[25px] font-bold leading-none text-ink">
                  {formatWon(offer.price)}
                  <span className="ml-0.5 font-sans text-[10px] sm:text-[12px] font-semibold text-ink-soft">원</span>
                </p>
                <p className="mt-1 text-[9px] sm:text-[11px] leading-tight break-keep text-ink-soft">{actualLabel}</p>
                {subMetric && (
                  <p className="tnum mt-1 text-[10px] sm:text-[12px] leading-snug break-keep text-ink-faint">
                    <span className="font-medium">{subMetric.label}</span>{" "}
                    <span className={`font-serif font-bold ${metricTheme.metric}`}>
                      {subMetric.value}
                      {subMetric.suffix}
                    </span>
                  </p>
                )}
              </div>
            )}

            {/* 버튼 두 개는 좁은 화면에서 넘치면 다음 줄로 접히게 묶는다 */}
            <div className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2">
              {shopsPrimary ? (
                <>
                  {shopsButtonEl}
                  {buyLinkEl}
                </>
              ) : (
                <>
                  {buyLinkEl}
                  {shopsButtonEl}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-paper-card px-3 pb-3.5 pt-3 sm:px-4">
          <div className="flex flex-wrap gap-1.5">
            {product.claims.map((claim) => {
              const negative = claim.includes("포함") || claim.includes("1번") || claim.includes("미표기");
              return (
                <span
                  key={claim}
                  className={[
                    "rounded-full border px-2 py-[2px] text-[10.5px] sm:text-[12.5px]",
                    negative
                      ? "border-amber-line bg-amber-soft/70 text-clay"
                      : "border-mint-deep bg-mint/40 text-forest",
                  ].join(" ")}
                >
                  {claim}
                </span>
              );
            })}
          </div>

          {category.lengthTabs && <MtsSpecDetail product={product} />}
          {category.id === "cryo-cooler" && <CryoSpecDetail product={product} />}
          {category.id === "potato-chips" && <PotatoChipSpecDetail product={product} />}
          {(category.id === "olive-oil-evoo" || category.id === "olive-oil-frying") && (
            <OliveOilSpecDetail product={product} />
          )}
          {category.id === "avocado-oil" && <AvocadoOilSpecDetail product={product} />}
          {category.id === "humidifier" && <HumidifierSpecDetail product={product} />}
          {category.id === "keyboard" && <KeyboardSpecDetail product={product} />}
          {isBeautyCategory(category.id) && (
            <BeautySpecDetail product={product} categoryId={category.id} />
          )}
          {isSkincareCategory(category.id) && <SkincareSpecDetail product={product} />}
          {isSupplementCategory(category.id) && (
            <SupplementSpecDetail product={product} category={category} />
          )}

          {product.shops && product.shops.length > 0 && (
            <div className="mt-2.5">
              <ShopPriceTable product={product} category={category} />
            </div>
          )}

          <p className="mt-2.5 text-[12px] sm:text-[14px] leading-[1.75] text-ink-soft">{product.note}</p>

          {(product.rating || product.dealTip) && (
            <div className="mt-2.5 rounded-lg border border-line bg-paper-deep/35 px-3 py-2 sm:py-2.5">
              <p className="text-[9.5px] sm:text-[11.5px] font-medium tracking-[0.14em] text-forest">
                참고 정보 · 순위 미반영
              </p>
              {product.rating && (
                <p className="mt-1 break-keep text-[11px] sm:text-[13px] leading-[1.7] text-ink-soft">
                  <span className="tnum font-medium text-clay">★ {product.rating.score.toFixed(1)}</span>
                  {ratingReviewsLabel(product.rating) ? ` · 리뷰 ${ratingReviewsLabel(product.rating)}` : ""} — {product.rating.shop}
                  {product.rating.source ? ` (${product.rating.source}, ${product.rating.checkedOn} 확인)` : ""}
                </p>
              )}
              {product.dealTip && (
                <p className="mt-1 break-keep text-[11px] sm:text-[13px] leading-[1.7] text-ink-soft">
                  <span className="mr-1 rounded bg-paper-card px-1.5 py-[1px] text-[9.5px] sm:text-[11px] font-medium text-forest">
                    할인 팁
                  </span>
                  {product.dealTip}
                </p>
              )}
            </div>
          )}

          {product.active.blendNote && (
            <p className="mt-2.5 rounded-lg border border-amber-line bg-amber-soft/60 px-3 py-2 text-[11px] sm:text-[13px] leading-[1.7] text-ink-soft">
              <span className="mr-1 font-medium text-clay">표기와 배합</span>
              {product.active.blendNote}
            </p>
          )}

          {product.caution && (
            <div className="mt-2.5 rounded-lg border border-amber-line bg-amber-soft/70 px-3 py-2.5">
              <p className="text-[9.5px] sm:text-[11.5px] font-medium tracking-[0.14em] text-clay">
                {product.cautionLabel ?? "주의"}
              </p>
              <p className="mt-1 text-[11.5px] sm:text-[13.5px] leading-[1.7] text-ink-soft">{product.caution}</p>
            </div>
          )}

          <div className="mt-3 rounded-xl border border-line">
            <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-3 border-b border-line px-3 py-1.5 text-[9.5px] sm:text-[11.5px] tracking-wide text-ink-faint sm:grid-cols-[1fr_auto_120px]">
              <span>구성</span>
              <span className="text-right">실결제액</span>
              <span className="tnum col-span-2 text-right sm:col-span-1">{offerUnitLabel(category)}</span>
            </div>
            <ul>
              {product.offers.map((item, index) => (
                <li
                  key={item.label}
                  className="grid grid-cols-[1fr_auto] items-baseline gap-x-3 px-3 py-1.5 text-[11.5px] sm:text-[13.5px] sm:grid-cols-[1fr_auto_120px]"
                >
                  <span className="flex flex-wrap items-center gap-1.5 text-ink-soft">
                    {item.label}
                    {index === cheapestIndex && (
                      <span className="whitespace-nowrap rounded-full bg-forest/10 px-1.5 py-[1px] text-[9px] sm:text-[11px] font-medium tracking-[0.06em] text-forest">
                        개당 최저
                      </span>
                    )}
                  </span>
                  <span className="tnum text-right text-ink">{formatWon(item.price)}원</span>
                  <span className="tnum col-span-2 text-right text-[11px] sm:text-[13px] text-ink-faint sm:col-span-1">
                    {offerUnit(item, product, category) > 0
                      ? `${formatWon(offerUnit(item, product, category))}원`
                      : "—"}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {product.bundleNote && (
            <div className="mt-2 rounded-lg border border-mint-deep bg-mint/40 px-3 py-2">
              <p className="text-[9.5px] sm:text-[11.5px] font-medium tracking-[0.14em] text-forest">묶음 단가</p>
              <p className="mt-1 text-[11.5px] sm:text-[13.5px] leading-[1.7] text-ink-soft">{product.bundleNote}</p>
            </div>
          )}

          <MetricTable category={category} product={product} entry={scored} />

          <div className="mt-2.5 flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
            <p className="text-[9.5px] sm:text-[11.5px] leading-relaxed text-ink-faint">표기 근거 · {product.active.source}</p>
            <p className="text-[9.5px] sm:text-[11.5px] leading-relaxed text-ink-faint">
              가격 확인일 · {checkedLabel || "미확인"} · {buyCaption(product)}
            </p>
          </div>
        </div>
      )}
    </article>
  );
}


/** 품목 하나의 비교 섹션 — 홈에서는 19개 품목이 이 섹션으로 이어 붙고, /category/[slug]에서는 하나만 펼쳐 보인다 */
function CategorySection({ category, single }: { category: Category; single: boolean }) {
  const { mode, setMode, filters, setFilter, focusId, focusNonce, clearFocus } = useSelection();
  const filter = filters[category.id] ?? category.defaultFilter ?? "all";
  const [expanded, setExpanded] = useState(single);

  // 검색에서 이 품목의 상품을 고르면 순위 목록을 자동으로 펼치고 그 상품 행을 연다
  const focusedEntry = focusId ? products.find((product) => product.id === focusId) : undefined;
  const hasFocus = focusedEntry?.category === category.id;
  const showList = single || expanded || hasFocus;
  const totalCount = products.filter((product) => product.category === category.id).length;

  const { ranked, excluded, cautions, hidden } = rankProducts(category, filter, mode);
  const count = ranked.length + excluded.length + cautions.length;

  // 세 기준의 1위 상품에 각각 최저가(파랑)·고함량/고스펙(주황)·진짜가성비(초록) 배지를 붙인다
  const winners = categoryWinners(category, filter);
  const winnerModesById = new Map<string, RankModeId[]>();
  if (winners) {
    for (const winnerMode of ["price", "content", "value"] as RankModeId[]) {
      const productId = winners[winnerMode].product.id;
      winnerModesById.set(productId, [...(winnerModesById.get(productId) ?? []), winnerMode]);
    }
  }
  // 지금 필터에서 가려진 저가 참고 상품 — 펼치기 버튼 아래에 함께 열린다고 알려 준다
  const hiddenCaution = products.filter(
    (product) =>
      product.category === category.id &&
      product.tone === "caution" &&
      !matchesFilter(product, filter),
  ).length;

  function toggleList() {
    // 검색으로 자동으로 펼쳐진 상태에서 접기를 누르면 검색 강조도 함께 닫는다
    if (!expanded && hasFocus) {
      clearFocus();
      return;
    }
    setExpanded((prev) => !prev);
  }

  return (
    <section
      id={`cat-${category.id}`}
      className={single ? undefined : "border-t border-line pt-8 first:border-t-0 first:pt-0 sm:pt-10 sm:first:pt-0"}
    >
      {/* 품목 헤더 + 기대 효능·복용 팁·주의사항 */}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h2 className="flex items-baseline gap-2 font-serif text-[18px] leading-snug text-ink sm:text-[25px]">
            <span className="tnum text-[11px] sm:text-[13px] tracking-[0.18em] text-forest">{category.index}</span>
            {!single ? (
              <Link
                href={categoryPath(category.id)}
                className="decoration-forest/40 underline-offset-4 hover:underline"
                title={`${category.title} 품목 페이지`}
              >
                {category.title}
              </Link>
            ) : (
              category.title
            )}
          </h2>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="text-[10.5px] sm:text-[12.5px] text-ink-faint">
              {category.kicker} · {category.selling.label} 기준
            </p>
            {!single && (
              <Link
                href={categoryPath(category.id)}
                className="rounded-full border border-forest/30 bg-mint/50 px-2.5 py-1 text-[10.5px] sm:text-[12.5px] font-medium text-forest transition-colors hover:border-forest"
              >
                이 품목만 크게 보기 →
              </Link>
            )}
          </div>
        </div>

        {single && category.factCheck && <FactCheckPanel guide={category.factCheck} />}
        {single && category.benefits && <BenefitsPanel guide={category.benefits} />}
        {single && category.formGuide && <FormGuidePanel guide={category.formGuide} />}
      </div>

      {/* 지금 품목·필터 기준 1위 요약 3종 — 목록과 같은 계산을 쓴다 */}
      <div className="mt-3">
        <WinnerSummary category={category} />
      </div>

      {/* 홈에서는 전체 순위 목록을 접어 두고, 이 버튼으로 펼친다 */}
      {!single && (
        <div className="mt-3 flex flex-col items-center gap-1.5">
          <button
            type="button"
            aria-expanded={showList}
            aria-controls={`rank-${category.id}`}
            onClick={toggleList}
            className="inline-flex items-center gap-2 rounded-full border border-forest/30 bg-mint/50 px-4 py-2 text-[12px] sm:text-[14px] font-medium text-forest transition-colors hover:border-forest hover:bg-mint"
          >
            {showList ? "전체 순위 접기 ▴" : `전체 ${totalCount}종 순위 보기 ▾`}
          </button>
          {!showList && (
            <p className="text-[10.5px] sm:text-[12.5px] leading-relaxed text-ink-faint">
              최저가·{rankModeLabel(category, "content")}·{rankModeLabel(category, "value")} 순위와 상품 상세를 펼쳐 봅니다
            </p>
          )}
        </div>
      )}

      {showList && (
        <div id={`rank-${category.id}`}>
          {!single && category.factCheck && <FactCheckPanel guide={category.factCheck} />}
          {!single && category.benefits && <BenefitsPanel guide={category.benefits} />}
          {!single && category.formGuide && <FormGuidePanel guide={category.formGuide} />}

          {/* 순위 기준 + 필터 */}
          <div className="mt-3 rounded-xl border border-line bg-paper-card px-3 py-2 sm:px-4 sm:py-2.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
              <span className="mr-1 text-[10.5px] sm:text-[12.5px] font-medium tracking-[0.18em] text-forest">순위 기준</span>
              {rankModes.map((item) => {
                const selected = item.id === mode;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setMode(item.id)}
                    title={rankModeSummary(category, item.id)}
                    className={[
                      "rounded-full border px-3 py-1.5 text-[12px] sm:text-[14px] transition-colors",
                      selected
                        ? "border-forest bg-forest text-paper"
                        : "border-line-strong bg-paper text-ink-soft hover:border-forest hover:text-forest",
                    ].join(" ")}
                  >
                    {rankModeLabel(category, item.id)}
                  </button>
                );
              })}
            </div>

            {category.lengthTabs ? (
              <div className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1.5 border-t border-line pt-2">
                <span className="mr-1 text-[10.5px] sm:text-[12.5px] font-medium tracking-wider text-ink-faint">
                  바늘 규격
                </span>
                {category.lengthTabs.map((item) => {
                  const selected = item.id === filter;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      title={item.note}
                      onClick={() => setFilter(category.id, item.id)}
                      className={[
                        "rounded-full border px-3.5 py-1.5 text-[12.5px] sm:text-[14.5px] transition-colors",
                        selected
                          ? "border-ink bg-ink text-paper"
                          : "border-line-strong bg-paper text-ink-soft hover:border-forest hover:text-forest",
                      ].join(" ")}
                    >
                      {item.label}
                    </button>
                  );
                })}
                <span className="ml-auto text-[10.5px] sm:text-[12.5px] text-ink-faint">{count}개 상품</span>
              </div>
            ) : (
              <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1.5 border-t border-line pt-2">
                <span className="mr-1 text-[10.5px] sm:text-[12.5px] tracking-wider text-ink-faint">필터</span>
                {category.filters.map((item) => {
                  const selected = item.id === filter;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setFilter(category.id, item.id)}
                      className={[
                        "rounded-full border px-2.5 py-1 text-[11.5px] sm:text-[13.5px] transition-colors",
                        selected
                          ? "border-forest bg-mint/70 text-forest"
                          : "border-line bg-paper text-ink-soft hover:border-forest/60 hover:text-forest",
                      ].join(" ")}
                    >
                      {item.label}
                    </button>
                  );
                })}
                <span className="ml-auto text-[10.5px] sm:text-[12.5px] text-ink-faint">{count}개 상품</span>
              </div>
            )}
          </div>

          {/* MTS 롤러: 스펙 표기 기준 3단계 — 가격 순위보다 먼저 읽히게 둔다 */}
          {category.safetyLegend && (
            <div className="mt-2 grid gap-1.5 rounded-xl border border-line bg-paper-card px-3 py-2 sm:grid-cols-3 sm:gap-2 sm:px-4">
              {category.safetyLegend.map((item) => (
                <div key={item.label} className="flex items-baseline gap-1.5">
                  <span
                    className={[
                      "shrink-0 rounded-full border px-1.5 py-[1px] text-[9px] sm:text-[11px] font-medium",
                      item.tone === "ok"
                        ? "border-forest bg-forest text-paper"
                        : item.tone === "warn"
                          ? "border-amber-line bg-amber-soft text-clay"
                          : "border-line-strong bg-paper-deep text-ink-soft",
                    ].join(" ")}
                  >
                    {item.label}
                  </span>
                  <span className="text-[10.5px] sm:text-[12.5px] leading-snug text-ink-soft">{item.desc}</span>
                </div>
              ))}
              <p className="border-t border-line pt-1.5 text-[10px] sm:text-[12px] leading-relaxed text-ink-soft sm:col-span-3">
                {category.id === "potato-chips"
                  ? "이 점수는 제품 표기·정보 공개 충실도 기준이며, 건강 효과를 보증하지 않습니다. ‘얇은 칩’ 배지는 얇게 썬 일반 슬라이스 칩, ‘케틀칩’ 배지는 소량 배치로 저온 튀긴 두껍고 단단한 칩입니다."
                  : "이 점수는 제품 표기·정보 공개 충실도 기준이며, 의료적·시술 안전성을 보증하지 않습니다."}
              </p>
            </div>
          )}

          {/* 컴팩트 순위표 */}
          <div className="mt-2 flex flex-col gap-1.5">
            {ranked.map((entry, index) => (
              <ProductRow
                key={entry.product.id}
                product={entry.product}
                rank={index + 1}
                category={category}
                mode={mode}
                winnerModes={winnerModesById.get(entry.product.id) ?? []}
                focused={focusId === entry.product.id}
                focusNonce={focusNonce}
              />
            ))}

            {/*
              지금 기준에 맞지 않아 번호를 매기지 않은 상품 — 순위표 바로 아래에 이유와 함께 따로 둔다.
              최저가 순위에서는 이 상품들도 번호를 받으므로, 제목에 그 사실을 함께 적는다.
            */}
            {excluded.length > 0 && (
              <>
                <div className="mt-1 rounded-xl border border-line-strong bg-paper-deep/60 px-3 py-2.5 sm:px-4">
                  <p className="text-[9.5px] sm:text-[11.5px] font-medium tracking-[0.14em] text-ink-soft">
                    {category.excludedTitle ??
                      `${rankModeLabel(category, mode)} 순위에서 뺀 상품`}
                  </p>
                  <p className="mt-1 text-[11.5px] sm:text-[13.5px] leading-[1.7] text-ink-soft">
                    {category.excludedNote ??
                      "이 기준에 맞지 않아 번호를 매기지 않았습니다. 확인한 값은 그대로 적었으니, 값만 보실 때는 최저가 순위에서 고르세요."}
                  </p>
                </div>
                {excluded.map((entry) => (
                  <ProductRow
                    key={`excluded-${entry.product.id}`}
                    product={entry.product}
                    rank={null}
                    category={category}
                    mode={mode}
                    exclusionReason={
                      rankExclusionReason(entry.product, category, mode) ?? "이 기준에서 뺀 상품"
                    }
                    focused={focusId === entry.product.id}
                    focusNonce={focusNonce}
                  />
                ))}
              </>
            )}

            {cautions.length > 0 && (
              <div className="mt-1 rounded-xl border border-amber-line bg-amber-soft/60 px-3 py-2.5 sm:px-4">
                <p className="text-[9.5px] sm:text-[11.5px] font-medium tracking-[0.14em] text-clay">
                  {category.cautionTitle ?? "참고 · 무조건 최저가 선택 시"}
                </p>
                {category.cautionNote ? (
                  <p className="mt-1 text-[11.5px] sm:text-[13.5px] leading-[1.7] text-ink-soft">{category.cautionNote}</p>
                ) : (
                  <p className="mt-1 text-[11.5px] sm:text-[13.5px] leading-[1.7] text-ink-soft">
                    성분은 접어 두고 <span className="font-medium text-ink">가격만 보고 고르셔도 됩니다.</span> 아래{" "}
                    {cautions.length}종은 순위에서 뺀 참고 상품이고, 각 행의 주황색 구매 버튼으로 판매처에 바로 갈 수
                    있습니다. 성분이 걸리시면 위 순위표에서 고르세요.
                  </p>
                )}
              </div>
            )}

            {cautions.map((entry) => (
              <ProductRow
                key={entry.product.id}
                product={entry.product}
                rank={null}
                category={category}
                mode={mode}
                focused={focusId === entry.product.id}
                focusNonce={focusNonce}
              />
            ))}
          </div>

          <p className="mt-3 text-[11px] sm:text-[13px] leading-relaxed text-ink-faint">
            {bottomNote(category, filter, mode)}
          </p>

          {filter !== "all" && hidden > 0 && (
            <div className="mt-4 flex flex-col items-center gap-1.5">
              <button
                type="button"
                onClick={() => setFilter(category.id, "all")}
                className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-paper-card px-4 py-2 text-[12px] sm:text-[14px] text-ink-soft transition-colors hover:border-forest hover:text-forest"
              >
                {category.expandLabel} {hidden}종 더 비교하기
                <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3 w-3" fill="none">
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              {hiddenCaution > 0 && (
                <p className="max-w-md text-center text-[10.5px] sm:text-[12.5px] leading-relaxed text-ink-faint">
                  지금 필터에서 빠진 <span className="text-clay">참고 {hiddenCaution}종</span>도 함께 열립니다 —{" "}
                  {category.cautionTitle
                    ? "순위에 넣지 않은 제품입니다."
                    : "성분 상관없이 무조건 최저가만 원하시면 여기서 펼쳐 보세요."}
                </p>
              )}
            </div>
          )}

          <p className="mt-3 text-[10.5px] sm:text-[12.5px] leading-relaxed text-ink-faint">
            구매 버튼을 누르면 판매처 페이지로 이동합니다. 가격은 {PRICE_AS_OF} 확인 값이라 결제 전에 한 번 더
            확인하세요.
          </p>

          {/* 품목 상세(단일 품목 페이지)에서만 — 비교 목록 바로 아래 얇은 블로그 미니 배너 */}
          {single && <BlogMiniBanner className="mt-4" />}

          {/* 이 품목을 읽는 법 — 스크롤을 막지 않도록 순위표 뒤에 둔다 */}
          <div className="mt-6 grid gap-3 border-t border-line pt-5 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="text-[10.5px] sm:text-[12.5px] tracking-[0.2em] text-forest">이 품목을 읽는 법</p>
              <p className="mt-2 text-[12.5px] sm:text-[14.5px] leading-[1.85] text-ink-soft">{category.intro}</p>
            </div>
            <div
              className={[
                "relative overflow-hidden rounded-xl border px-4 py-3.5",
                category.banner.tone === "warn"
                  ? "border-amber-line bg-amber-soft/70"
                  : "border-mint-deep bg-mint/50",
              ].join(" ")}
            >
              <div
                aria-hidden="true"
                className={[
                  "absolute inset-y-0 left-0 w-1",
                  category.banner.tone === "warn" ? "bg-clay/70" : "bg-forest/50",
                ].join(" ")}
              />
              <p
                className={[
                  "text-[10px] sm:text-[12px] font-medium tracking-[0.14em]",
                  category.banner.tone === "warn" ? "text-clay" : "text-forest",
                ].join(" ")}
              >
                {category.banner.tone === "warn" ? "확인 포인트" : "읽기 전에"}
              </p>
              <p className="mt-1.5 font-serif text-[15px] sm:text-[17px] leading-snug text-ink">{category.banner.title}</p>
              <p className="mt-1.5 text-[11.5px] sm:text-[13.5px] leading-[1.7] text-ink-soft">{category.banner.body}</p>
            </div>
          </div>

          {single && (
            <p className="mt-5 text-[11px] sm:text-[13px] leading-relaxed text-ink-faint">
              지금은 {categories.length}개 품목, 상품 {products.filter((product) => product.tone !== "caution").length}종을
              비교하고 있습니다. 성분이 다른 참고 상품은 순위에서 빼고, 무조건 최저가로 사려는 분을 위해 목록 끝에
              구매 버튼과 함께 따로 모았습니다. 같은 기준으로 상품군을 계속 넓혀 갑니다.
            </p>
          )}
        </div>
      )}
    </section>
  );
}

/** 탐색 그룹 필터에 맞는 품목 목록 — ‘전체’는 19개 품목을 번호 순으로 모두 보여 준다 */
function categoriesForGroup(group: NavigatorGroupId): Category[] {
  const groups = group === "all" ? catalogGroups : catalogGroups.filter((item) => item.id === group);
  return groups
    .flatMap((item) =>
      item.items
        .filter((entry) => entry.status === "ready" && entry.categoryId)
        .map((entry) => categories.find((category) => category.id === entry.categoryId)),
    )
    .filter((category): category is Category => Boolean(category))
    .sort((a, b) => a.index.localeCompare(b.index));
}

export default function ProductExplorer({ categoryId }: { categoryId?: CategoryId }) {
  const { group } = useSelection();
  const single = Boolean(categoryId);
  const category = categories.find((item) => item.id === categoryId) ?? categories[0];
  const visibleCategories = single ? [category] : categoriesForGroup(group);
  const activeGroup = group === "all" ? null : catalogGroups.find((item) => item.id === group) ?? null;

  return (
    <section id="compare" className="mx-auto max-w-6xl px-5 pt-4 pb-14 sm:px-8 sm:pt-7 lg:pb-20">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <p className="eyebrow">상품 비교</p>
        {single ? (
          <Link
            href="/#catalog"
            className="text-[10.5px] sm:text-[12.5px] text-forest underline-offset-2 hover:underline"
          >
            전체 {categories.length}개 품목 검색·보기 →
          </Link>
        ) : (
          <Link
            href="#catalog"
            className="inline-flex items-center gap-1 rounded-full border border-forest/25 bg-mint/50 px-2.5 py-1 text-[10.5px] sm:text-[12.5px] font-medium text-forest transition-colors hover:border-forest"
          >
            <span aria-hidden="true">↑</span> 다른 품목 검색·선택
          </Link>
        )}
      </div>

      {/* 비교 철학 캐치프레이즈 — 메인 슬로건보다 한 단계 작게, 비교 영역 머리에 녹여 둔다 */}
      <div className="mt-3 flex items-center gap-3 sm:mt-4 sm:gap-4">
        <Image
          src="/mascot/picky_01_magnifying_glass.png"
          width={368}
          height={325}
          alt="돋보기로 꼼꼼히 따져 보는 순수픽 마스코트 픽이"
          sizes="(min-width: 640px) 82px, 62px"
          className="h-[62px] w-auto shrink-0 rounded-2xl border border-line-strong/60 shadow-[0_12px_26px_-18px_rgba(30,63,40,0.65)] sm:h-[82px]"
        />
        <div className="border-l-2 border-forest/25 pl-3 sm:pl-4">
          <p className="break-keep font-serif text-[13.5px] leading-snug tracking-[-0.01em] text-ink sm:text-[16.5px]">
            {CATCH_COMPARE.headline}
          </p>
          <p className="mt-0.5 break-keep text-[10.5px] leading-relaxed text-ink-faint sm:text-[12.5px]">
            {CATCH_COMPARE.sub}
          </p>
        </div>
      </div>

      {single ? (
        <div className="mt-3">
          <CategorySection category={category} single />
        </div>
      ) : (
        <>
          <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <p className="text-[12px] sm:text-[14px] text-ink-soft">
              <span className="font-medium text-ink">
                {activeGroup ? activeGroup.title : `전체 ${categories.length}개 품목`}
              </span>{" "}
              · {visibleCategories.length}개 품목 비교
            </p>
            <p className="text-[10.5px] sm:text-[12.5px] text-ink-faint">
              스크롤하며 품목별 1위를 비교하고, ‘전체 N종 순위 보기’로 전체 순위를 펼쳐 보세요
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-10 sm:mt-8 sm:gap-12">
            {visibleCategories.map((item) => (
              <CategorySection key={item.id} category={item} single={false} />
            ))}
          </div>

          <p className="mt-8 text-[11px] sm:text-[13px] leading-relaxed text-ink-faint">
            지금은 {categories.length}개 품목, 상품 {products.filter((product) => product.tone !== "caution").length}종을
            비교하고 있습니다. 성분이 다른 참고 상품은 순위에서 빼고, 무조건 최저가로 사려는 분을 위해 각 품목 목록 끝에
            구매 버튼과 함께 따로 모았습니다. 같은 기준으로 상품군을 계속 넓혀 갑니다.
          </p>
        </>
      )}
    </section>
  );
}
