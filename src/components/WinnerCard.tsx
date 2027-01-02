"use client";

import {
  RANK_THEME,
  contentWinnerPrice,
  winnerCompareNote,
  winnerEvidence,
  winnerScoreInfo,
} from "@/data/evidence";
import {
  availableCategories,
  formatAmount,
  categoryWinners,
  contentDisplay,
  formatWon,
  rankModeLabel,
  rankModes,
  rankProducts,
  winnerLabel,
  winnerValue,
  type Category,
  type RankModeId,
  type ScoredProduct,
  type Winners,
} from "@/data/products";
import { useSelection } from "./CategorySelection";
import ProductThumb from "./ProductThumb";

/**
 * 세 기준 1위 요약 — 상단 카드와 비교 목록 위 요약이 같은 계산(`categoryWinners`)을
 * 쓰기 때문에, 보이는 상품과 숫자는 목록의 1위와 항상 같습니다.
 * 각 1위 카드에는 ‘왜 그 기준에서 1위인지’ 성분·함량·단위당 가격 근거를 함께 붙입니다.
 */

function jumpToCompare(categoryId?: string) {
  const target = categoryId ? document.getElementById(`cat-${categoryId}`) : null;
  (target ?? document.getElementById("compare"))?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function scopeLabel(category: Category, filter: string): string {
  if (filter === "all") return "전체 비교";
  const found = category.filters.find((item) => item.id === filter);
  return found ? found.label : "전체 비교";
}

/** 세 기준 1위가 모두 같은 상품이면 그 상품을 돌려준다 (3관왕 통합 카드용) */
function sweepWinner(winners: Winners): ScoredProduct | null {
  const ids = [winners.price.product.id, winners.content.product.id, winners.value.product.id];
  return new Set(ids).size === 1 ? winners.price : null;
}

/** 세 기준 1위가 모두 같은 상품이면 그렇게 적어 준다 (가격·함량을 함께 봐도 가장 앞선 제품) */
function sameWinnerNote(winners: Winners): string | null {
  const ids = [winners.price.product.id, winners.content.product.id, winners.value.product.id];
  if (new Set(ids).size !== 1) return null;
  return "세 기준 1위가 모두 같은 상품입니다 — 이 품목에서 가격과 함량·스펙을 함께 보면 가장 앞선 제품입니다.";
}

function ratingReviews(rating: NonNullable<ScoredProduct["product"]["rating"]>): string {
  if (rating.reviewsText) return rating.reviewsText;
  if (typeof rating.reviews === "number") return rating.reviews.toLocaleString("ko-KR");
  return "";
}

function ValueText({ value, unit }: { value: string; unit: string }) {
  return (
    <span className="tnum whitespace-nowrap font-serif text-[20px] leading-none sm:text-[25px]">
      {value}
      <span className="ml-1 font-sans text-[10.5px] sm:text-[12.5px] font-normal opacity-70">{unit}</span>
    </span>
  );
}

function Value({ category, mode, entry }: { category: Category; mode: RankModeId; entry: ScoredProduct }) {
  // 1점당 결제금액으로 가성비를 매기는 품목은 어느 기준 카드든 ‘1대·1개·단위당 실결제 가격’을
  // 가장 큰 숫자로 통일한다(스펙 점수·1점당 가격은 아래 보조 줄로). 그 밖의 유효성분 단가 품목은 기존대로.
  if (winnerScoreInfo(category, entry)) {
    const price = winnerValue(category, "price", entry);
    return <ValueText value={price.value} unit={price.unit} />;
  }
  // 고함량·고스펙 1위 카드도 다른 두 카드와 같은 기준 단가를 큰 숫자로 보여 준다
  if (mode === "content") {
    const price = contentWinnerPrice(category, entry);
    return <ValueText value={price.primary.value} unit={price.primary.unit} />;
  }
  const { value, unit } = winnerValue(category, mode, entry);
  return <ValueText value={value} unit={unit} />;
}

/** 점수와 스펙 1점당 결제금액을 한 줄로 — 큰 가격 아래 보조 정보 */
function scoreLineText(category: Category, entry: ScoredProduct): string | null {
  const info = winnerScoreInfo(category, entry);
  if (!info) return null;
  return `${info.label} ${info.scoreText}${info.perPoint > 0 ? ` · ${info.perPointLabel} ${formatAmount(info.perPoint)}원` : ""}`;
}

/** 상단 Hero 오른쪽 — 품목을 바꾸면 데이터에서 1위를 다시 계산한다 */
export function HeroWinnerCard() {
  const { active, select, setMode, filters } = useSelection();
  const options = availableCategories();
  const category = options.find((item) => item.id === active) ?? options[0];
  const filter = filters[category.id] ?? "all";
  const winners = categoryWinners(category, filter);

  function pick(mode: RankModeId) {
    setMode(mode);
    jumpToCompare(category.id);
  }

  return (
    <div className="grain relative overflow-hidden rounded-[26px] bg-forest-deep px-7 py-8 text-paper shadow-[0_40px_70px_-50px_rgba(9,63,46,0.9)] sm:px-9 sm:py-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-mint/15 blur-2xl"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        fill="none"
        className="pointer-events-none absolute -bottom-20 -right-16 h-64 w-64 text-paper/[0.08]"
      >
        <circle cx="100" cy="100" r="98" stroke="currentColor" />
        <circle cx="100" cy="100" r="72" stroke="currentColor" />
        <circle cx="100" cy="100" r="46" stroke="currentColor" />
      </svg>

      <div className="relative">
        <div className="flex items-center justify-between text-[10px] sm:text-[12px] tracking-[0.3em] text-mint/70">
          <span>DATA PICK</span>
          <span className="tnum">2026.12</span>
        </div>

        <p className="mt-7 font-serif text-[19px] sm:text-[21px] leading-snug text-paper">
          성분표로 다시 뽑은 1위
        </p>

        {/* 품목 전환 — 아래 비교 목록과 같은 선택값을 쓴다 */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {options.map((option) => {
            const selected = option.id === category.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={selected}
                onClick={() => select(option.id)}
                title={option.title}
                className={[
                  "rounded-full border px-3 py-1 text-[11.5px] sm:text-[13.5px] transition-colors",
                  selected
                    ? "border-paper bg-paper font-medium text-forest-deep"
                    : "border-paper/25 text-paper/80 hover:border-paper/60 hover:text-paper",
                ].join(" ")}
              >
                {option.shortTitle}
              </button>
            );
          })}
        </div>

        {winners ? (
          <>
            <ul className="mt-6 border-t border-paper/12">
              {rankModes.map((item) => {
                const entry = winners[item.id];
                const scoreLine = scoreLineText(category, entry);
                const contentPrice = item.id === "content" && !scoreLine ? contentWinnerPrice(category, entry) : null;
                return (
                  <li key={item.id} className="border-b border-paper/12">
                    <button
                      type="button"
                      onClick={() => pick(item.id)}
                      className="group flex w-full items-start gap-3 py-3.5 text-left transition-colors hover:text-mint"
                      aria-label={`${item.label} 1위 ${entry.product.name} — 이 기준으로 비교 목록 보기`}
                    >
                      <ProductThumb product={entry.product} size="mini" />
                      <span className="flex min-w-0 flex-1 flex-col gap-1">
                        <span className="flex items-baseline justify-between gap-3">
                          <span className="text-[10px] sm:text-[12px] tracking-[0.2em] text-mint/70">
                            {winnerLabel(category, item.id)}
                          </span>
                          <Value category={category} mode={item.id} entry={entry} />
                        </span>
                        <span className="text-[12px] sm:text-[14px] leading-snug text-paper/85">
                          {entry.product.maker} · {entry.product.name}
                        </span>
                        {entry.product.rating && (
                          <span className="tnum text-[10px] sm:text-[12px] leading-snug text-mint/75">
                            ★ {entry.product.rating.score.toFixed(1)}
                            {ratingReviews(entry.product.rating) ? ` · 리뷰 ${ratingReviews(entry.product.rating)}` : ""} · {" "}
                            {entry.product.rating.shop}
                          </span>
                        )}
                        {scoreLine && (
                          <span className="tnum text-[10px] sm:text-[12px] leading-snug text-mint/80">{scoreLine}</span>
                        )}
                        {contentPrice && (
                          <span className="text-[10.5px] sm:text-[12.5px] leading-snug text-mint/80">
                            {rankModeLabel(category, "content")} 근거 {contentPrice.basis}
                            {contentPrice.secondary ? ` · ${contentPrice.secondary}` : ""}
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            {sameWinnerNote(winners) && (
              <p className="mt-3 text-[10.5px] sm:text-[12.5px] leading-relaxed text-mint/60">
                {sameWinnerNote(winners)}
              </p>
            )}
          </>
        ) : (
          <p className="mt-6 border-t border-paper/12 pt-5 text-[12px] sm:text-[14px] leading-relaxed text-mint/70">
            이 품목은 비교 데이터를 준비하고 있습니다.
          </p>
        )}

        <p className="mt-5 text-[11px] sm:text-[13px] leading-relaxed text-mint/60">
          {scopeLabel(category, filter)} · 주의 상품 제외 · 2026년 12월 확인 가격
          <br />
          숫자를 누르면 그 기준으로 비교 목록을 정렬합니다.
        </p>

        <a
          href={`#cat-${category.id}`}
          className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-paper px-5 py-2.5 text-[13px] sm:text-[15px] font-medium text-forest-deep transition-transform hover:translate-y-[-1px]"
        >
          비교 목록 보기
          <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3 w-3" fill="none">
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </div>
  );
}

/** 비교 목록 위 요약 — 지금 고른 필터·기준과 같은 범위로 1위를 보여 준다 */
export function WinnerSummary({ category }: { category: Category }) {
  const { mode, setMode, filters } = useSelection();
  const filter = filters[category.id] ?? "all";
  const winners = categoryWinners(category, filter);

  if (!winners) return null;

  // 세 기준 1위가 모두 같은 제품이면(3관왕) 통합 카드 하나 + 차선 2위로 보여 준다
  const sweepEntry = sweepWinner(winners);
  const sweepScoreInfo = sweepEntry ? winnerScoreInfo(category, sweepEntry) : null;
  const runnerUps: { mode: RankModeId; entry: ScoredProduct }[] = [];
  if (sweepEntry) {
    const championId = sweepEntry.product.id;
    const valueRunner =
      rankProducts(category, filter, "value").ranked.find((entry) => entry.product.id !== championId) ?? null;
    const priceRunner =
      rankProducts(category, filter, "price").ranked.find((entry) => entry.product.id !== championId) ?? null;
    if (valueRunner) runnerUps.push({ mode: "value", entry: valueRunner });
    if (priceRunner && priceRunner.product.id !== valueRunner?.product.id) {
      runnerUps.push({ mode: "price", entry: priceRunner });
    }
  }

  return (
    <div id="winner-summary" className="rounded-2xl border border-line bg-paper-card px-4 py-4 sm:px-6 sm:py-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <div>
          <p className="text-[11px] sm:text-[13px] font-medium tracking-[0.22em] text-forest">이 품목의 1위</p>
          <p className="mt-1 break-keep text-[11.5px] sm:text-[13.5px] text-ink-soft">
            가격만 낮은 게 아니라{" "}
            <span className="font-medium text-forest">왜 이 가격이 가성비인지</span> — 성분·함량·단위당 가격
            근거를 함께 적었습니다.
          </p>
        </div>
        <p className="hidden text-[11px] sm:text-[13px] text-ink-faint sm:block">
          {scopeLabel(category, filter)} · 주의 상품 제외 · 카드를 누르면 그 기준으로 정렬
        </p>
      </div>

      {sweepEntry ? (
        <div className="mt-3 grid grid-cols-1 items-start gap-2.5 sm:mt-4 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
          {/* 세 기준 1위가 같은 제품일 때는 같은 카드를 3번 그리지 않고 3관왕 통합 카드 하나로 보여 준다 */}
          <div className="grain relative overflow-hidden rounded-2xl border-2 border-forest bg-forest-deep px-4 py-4 text-paper shadow-[0_36px_64px_-46px_rgba(9,63,46,0.95)] sm:px-6 sm:py-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-16 h-52 w-52 rounded-full bg-mint/15 blur-2xl"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 200 200"
              fill="none"
              className="pointer-events-none absolute -bottom-16 -right-12 h-52 w-52 text-paper/[0.08]"
            >
              <circle cx="100" cy="100" r="98" stroke="currentColor" />
              <circle cx="100" cy="100" r="72" stroke="currentColor" />
              <circle cx="100" cy="100" r="46" stroke="currentColor" />
            </svg>

            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1.5 text-[11px] sm:text-[14px] font-semibold tracking-[0.02em] text-forest-deep shadow-[0_8px_18px_-10px_rgba(0,0,0,0.55)]">
                  🏆 3관왕 통합 1위
                </span>
                <span className="text-[9px] sm:text-[11px] tracking-[0.2em] text-mint/60">TRIPLE CROWN</span>
              </div>
              <p className="mt-2.5 break-keep text-[11px] sm:text-[13px] leading-relaxed text-mint/80">
                최저가 · {rankModeLabel(category, "content")} · 진짜가성비 — 세 기준 1위가 모두 이 제품 하나입니다.
              </p>

              {/* 세 기준의 핵심 숫자 — 누르면 그 기준으로 비교 목록을 정렬한다.
                  점수 기반 품목은 ‘1대·단위당 실결제 가격’을 큰 숫자로, 스펙 점수·1점당 가격을 보조 줄로 보여 준다. */}
              {sweepScoreInfo ? (
                <>
                  <div className="mt-3.5 rounded-xl border border-paper/15 bg-paper/[0.07] px-3 py-2.5 sm:px-3.5 sm:py-3">
                    <span className="text-[9px] sm:text-[10.5px] font-medium tracking-[0.04em] text-mint/75">
                      {sweepEntry.product.maker} · {category.selling.label} 실결제 가격
                    </span>
                    <p className="tnum mt-1 break-keep font-serif text-[23px] leading-none text-paper sm:text-[30px]">
                      {formatWon(sweepEntry.unit)}
                      <span className="ml-1 font-sans text-[10.5px] sm:text-[12.5px] font-normal opacity-70">
                        원 / {category.selling.label}
                      </span>
                    </p>
                    <p className="tnum mt-1.5 break-keep text-[10.5px] sm:text-[12.5px] leading-snug text-mint/85">
                      {sweepScoreInfo.label} {sweepScoreInfo.scoreText}
                      {sweepScoreInfo.perPoint > 0
                        ? ` · ${sweepScoreInfo.perPointLabel} ${formatAmount(sweepScoreInfo.perPoint)}원`
                        : ""}
                    </p>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {rankModes.map((item) => {
                      const selected = mode === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setMode(item.id)}
                          title={`${winnerLabel(category, item.id)} — 이 기준으로 비교 목록 정렬`}
                          className={[
                            "rounded-full border px-3 py-1.5 text-[10px] sm:text-[12px] font-medium transition-colors",
                            selected
                              ? "border-paper bg-paper text-forest-deep"
                              : "border-paper/25 text-paper/85 hover:border-mint/70 hover:text-paper",
                          ].join(" ")}
                        >
                          {rankModeLabel(category, item.id)} 1위로 정렬
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div className="mt-3.5 grid grid-cols-3 gap-1.5 sm:gap-2">
                  {rankModes.map((item) => {
                    const selected = mode === item.id;
                    const display =
                      item.id === "content"
                        ? contentDisplay(sweepEntry.product, category)
                        : winnerValue(category, item.id, sweepEntry);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setMode(item.id)}
                        title={`${winnerLabel(category, item.id)} — 이 기준으로 비교 목록 정렬`}
                        className={[
                          "flex flex-col items-start rounded-xl border px-2.5 py-2 text-left transition-colors sm:px-3 sm:py-2.5",
                          selected
                            ? "border-paper bg-paper text-forest-deep"
                            : "border-paper/15 bg-paper/[0.07] text-paper hover:border-mint/70 hover:bg-paper/[0.12]",
                        ].join(" ")}
                      >
                        <span
                          className={[
                            "text-[9px] sm:text-[10.5px] font-medium tracking-[0.04em]",
                            selected ? "text-forest" : "text-mint/75",
                          ].join(" ")}
                        >
                          {rankModeLabel(category, item.id)} 1위
                        </span>
                        <span className="tnum mt-1.5 break-keep font-serif text-[15px] leading-none sm:text-[20px]">
                          {display.value}
                          <span className="ml-1 font-sans text-[8.5px] sm:text-[10.5px] font-normal opacity-70">
                            {display.unit}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* 대표 이미지 — 통합 카드는 폭이 넓어 가로 배너가 크게 들어간다 */}
              {sweepEntry.product.imageUrl && (
                <ProductThumb product={sweepEntry.product} size="summary" className="mt-3.5" />
              )}

              <div className="mt-3 min-w-0">
                <p className="break-keep font-serif text-[16px] sm:text-[21px] leading-snug text-paper">
                  {sweepEntry.product.name}
                </p>
                <p className="mt-0.5 text-[10.5px] sm:text-[12px] text-mint/70">{sweepEntry.product.maker}</p>
                {sweepEntry.product.rating && (
                  <p className="tnum mt-0.5 text-[9.5px] sm:text-[11px] leading-snug text-mint/70">
                    ★ {sweepEntry.product.rating.score.toFixed(1)}
                    {ratingReviews(sweepEntry.product.rating)
                      ? ` · 리뷰 ${ratingReviews(sweepEntry.product.rating)}`
                      : ""}{" "}
                    · {sweepEntry.product.rating.shop}
                  </p>
                )}
              </div>

              {(() => {
                const evidence = winnerEvidence(sweepEntry.product, category, sweepEntry, "content");
                return (
                  <>
                    {evidence.chips.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1">
                        {evidence.chips.slice(0, 4).map((chip) => (
                          <span
                            key={chip}
                            className="rounded-md border border-paper/15 bg-paper/[0.07] px-1.5 py-[2px] text-[9.5px] sm:text-[11px] font-medium leading-tight text-paper/90"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    )}
                    <p className="mt-2 break-keep text-[10.5px] sm:text-[12px] leading-[1.65] text-mint/75">
                      {evidence.reason}
                    </p>
                  </>
                );
              })()}
            </div>
          </div>

          {/* 참고용 차선 2위 — 3관왕 다음으로 가격·가성비가 앞선 제품을 작게 보여 준다 */}
          <aside className="flex flex-col rounded-2xl border border-line bg-paper-card px-3.5 py-3 sm:px-4 sm:py-4">
            <p className="text-[10px] sm:text-[12px] font-medium tracking-[0.2em] text-forest">참고 · 차선 2위</p>
            <p className="mt-1 break-keep text-[10.5px] sm:text-[12px] leading-relaxed text-ink-faint">
              3관왕에 이어 가격·가성비가 앞선 제품입니다. 누르면 그 기준으로 비교 목록을 정렬합니다.
            </p>
            {runnerUps.length > 0 ? (
              <div className="mt-2.5 flex flex-col gap-1.5">
                {runnerUps.map(({ mode: runnerMode, entry: runner }) => {
                  // 점수 기반 품목은 차선 2위도 1대·단위당 실결제 가격을 보여 준다
                  const value = winnerValue(
                    category,
                    winnerScoreInfo(category, runner) ? "price" : runnerMode,
                    runner,
                  );
                  return (
                    <button
                      key={runnerMode}
                      type="button"
                      onClick={() => setMode(runnerMode)}
                      title={`${rankModeLabel(category, runnerMode)} 2위 — 이 기준으로 비교 목록 정렬`}
                      className="group flex w-full items-center gap-2.5 rounded-xl border border-line bg-paper px-2.5 py-2 text-left transition-colors hover:border-forest/50 hover:bg-mint/30 sm:px-3"
                    >
                      {runner.product.imageUrl && <ProductThumb product={runner.product} size="mini" />}
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="flex items-baseline justify-between gap-2">
                          <span className="shrink-0 text-[9.5px] sm:text-[11px] font-medium text-forest">
                            {rankModeLabel(category, runnerMode)} 2위
                          </span>
                          <span className="tnum text-right font-serif text-[13px] sm:text-[15px] leading-none text-ink">
                            {value.value}
                            <span className="ml-0.5 font-sans text-[8.5px] sm:text-[10px] font-normal text-ink-faint">
                              {value.unit}
                            </span>
                          </span>
                        </span>
                        <span className="mt-1 line-clamp-2 break-keep text-[11px] sm:text-[12.5px] leading-snug text-ink">
                          {runner.product.maker} · {runner.product.name}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="mt-2 text-[10.5px] text-ink-faint">비교할 다른 제품이 없습니다.</p>
            )}
            <p className="mt-auto pt-2.5 text-[9px] sm:text-[10.5px] leading-relaxed text-ink-faint">
              차선 2위는 같은 필터 기준으로 계산한 진짜가성비·최저가 순위의 다음 제품입니다.
            </p>
          </aside>
        </div>
      ) : (
        <>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:mt-4 sm:grid-cols-3 sm:gap-2.5">
            {rankModes.map((item) => {
          const entry = winners[item.id];
          const selected = mode === item.id;
          const theme = RANK_THEME[item.id];
          const evidence = winnerEvidence(entry.product, category, entry, item.id);
          // 점수 기반 품목: 큰 숫자는 1대·1개·단위당 실결제 가격, 아래 보조 줄에 스펙 점수·1점당 가격
          const scoreInfo = winnerScoreInfo(category, entry);
          // 고함량·고스펙 1위 카드 — 다른 두 카드와 같은 기준 단가 + 1위 근거(96%·1,000mg·9/10점)를 함께 크게 보여 준다
          const contentPrice = item.id === "content" && !scoreInfo ? contentWinnerPrice(category, entry) : null;
          // 큰 숫자 바로 아래에 반대 기준 단가를 한 줄로 병기한다 (예: 알로에 100ml당 1,444원 ↔ 100ml당 1,386원)
          const compareNote = scoreInfo ? null : winnerCompareNote(category, item.id, entry);
          // 큰 숫자·보조 줄에 이미 적은 숫자는 근거 배지에서 겹쳐 보이지 않게 뺀다
          const shownTokens = [
            `${formatWon(entry.unit)}원`,
            entry.activeUnit > 0 ? `${formatWon(entry.activeUnit)}원` : null,
            scoreInfo ? scoreInfo.scoreText : null,
            scoreInfo && scoreInfo.perPoint > 0 ? `${formatAmount(scoreInfo.perPoint)}원` : null,
            scoreInfo && scoreInfo.perPoint > 0 ? `${formatWon(scoreInfo.perPoint)}원` : null,
          ].filter((token): token is string => token !== null);
          const chips = evidence.chips.filter(
            (chip) =>
              (!contentPrice || (chip !== contentPrice.basis && chip !== contentPrice.secondary)) &&
              !shownTokens.some((token) => chip.includes(token)),
          );
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setMode(item.id)}
              className={[
                "relative flex flex-col overflow-hidden rounded-2xl border-2 px-3.5 py-3 text-left transition-colors sm:px-4 sm:py-3.5",
                selected ? theme.cardSelected : theme.card,
              ].join(" ")}
            >
              <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 ${theme.accentBar}`} />
              <span className="mt-1 flex flex-wrap items-center justify-between gap-1.5">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] sm:text-[12px] font-medium tracking-[0.08em] ${theme.badge}`}
                >
                  {winnerLabel(category, item.id)}
                </span>
                {selected && (
                  <span className="text-[9.5px] sm:text-[11px] font-medium text-forest">지금 정렬 기준</span>
                )}
              </span>

              <span className="mt-2.5 block">
                <Value category={category} mode={item.id} entry={entry} />
              </span>

              {scoreInfo && (
                <span className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-1">
                  {item.id === "content" && (
                    <span className="shrink-0 rounded bg-clay px-1.5 py-[2px] text-[9px] sm:text-[10.5px] font-medium leading-none text-paper">
                      {rankModeLabel(category, "content")} 근거
                    </span>
                  )}
                  <span className="tnum break-keep font-sans text-[11px] sm:text-[13px] font-semibold leading-snug text-ink">
                    {scoreInfo.label} {scoreInfo.scoreText}
                    {scoreInfo.perPoint > 0
                      ? ` · ${scoreInfo.perPointLabel} ${formatAmount(scoreInfo.perPoint)}원`
                      : ""}
                  </span>
                </span>
              )}

              {compareNote && (
                <span className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                  <span className="shrink-0 rounded bg-ink/80 px-1.5 py-[2px] text-[9px] sm:text-[10.5px] font-medium leading-none text-paper">
                    {compareNote.label}
                  </span>
                  <span className="tnum break-keep font-sans text-[11.5px] sm:text-[13px] font-semibold leading-snug text-ink">
                    {compareNote.text}
                  </span>
                </span>
              )}

              {contentPrice && (
                <span className="mt-2 inline-flex max-w-full flex-wrap items-center gap-1.5 self-start rounded-lg border border-clay/35 bg-paper-card px-2 py-1">
                  <span className="shrink-0 rounded bg-clay px-1.5 py-[2px] text-[9px] sm:text-[10.5px] font-medium leading-none text-paper">
                    {rankModeLabel(category, "content")} 근거
                  </span>
                  <span className="break-keep font-serif text-[13px] sm:text-[15px] font-bold leading-snug text-ink">
                    {contentPrice.basis}
                  </span>
                </span>
              )}

              {/* 대표 이미지가 있는 품목은 카드 폭 전체 가로 배너로 큼직하게 보여 준다 */}
              {entry.product.imageUrl && (
                <ProductThumb product={entry.product} size="summary" className="mt-2.5" />
              )}

              <span className="mt-2 block min-w-0">
                <span className="block break-keep font-serif text-[14px] sm:text-[17px] leading-snug text-ink">
                  {entry.product.name}
                </span>
                <span className="block text-[10.5px] sm:text-[12px] text-ink-faint">{entry.product.maker}</span>
                {entry.product.rating && (
                  <span className="tnum mt-0.5 block text-[9.5px] sm:text-[11px] leading-snug text-clay">
                    ★ {entry.product.rating.score.toFixed(1)}
                    {ratingReviews(entry.product.rating) ? ` · 리뷰 ${ratingReviews(entry.product.rating)}` : ""} · {" "}
                    {entry.product.rating.shop}
                  </span>
                )}
              </span>

              {/* 왜 이 가격이 가성비인지 — 근거 배지와 한 줄 설명 */}
              {chips.length > 0 && (
                <span className="mt-2.5 flex flex-wrap gap-1">
                  {chips.slice(0, 3).map((chip) => (
                    <span
                      key={chip}
                      className={`rounded-md border px-1.5 py-[2px] text-[9.5px] sm:text-[11px] font-medium leading-tight ${theme.chip}`}
                    >
                      {chip}
                    </span>
                  ))}
                </span>
              )}
              <span className="mt-1.5 block break-keep text-[10.5px] sm:text-[12px] leading-[1.65] text-ink-soft">
                {evidence.reason}
              </span>
            </button>
          );
        })}
          </div>
        </>
      )}
    </div>
  );
}
