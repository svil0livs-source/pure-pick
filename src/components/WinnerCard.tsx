"use client";

import {
  availableCategories,
  categoryWinners,
  rankModes,
  winnerLabel,
  winnerValue,
  type Category,
  type RankModeId,
  type ScoredProduct,
  type Winners,
} from "@/data/products";
import { useSelection } from "./CategorySelection";

/**
 * 세 기준 1위 요약 — 상단 카드와 비교 목록 위 요약이 같은 계산(`categoryWinners`)을
 * 쓰기 때문에, 보이는 상품과 숫자는 목록의 1위와 항상 같습니다.
 */

function jumpToCompare() {
  document.getElementById("compare")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function scopeLabel(category: Category, filter: string): string {
  if (filter === "all") return "전체 비교";
  const found = category.filters.find((item) => item.id === filter);
  return found ? found.label : "전체 비교";
}

/** 세 기준 1위가 모두 같은 상품이면 그렇게 적어 준다 (함량이 같아 단가로만 갈리는 품목) */
function sameWinnerNote(winners: Winners): string | null {
  const ids = [winners.price.product.id, winners.content.product.id, winners.value.product.id];
  if (new Set(ids).size !== 1) return null;
  return "이 품목은 성분·함량 차이가 없어, 세 기준 1위가 같은 상품입니다.";
}

function Value({ category, mode, entry }: { category: Category; mode: RankModeId; entry: ScoredProduct }) {
  const { value, unit } = winnerValue(category, mode, entry);
  return (
    <span className="tnum whitespace-nowrap font-serif text-[17px] leading-none sm:text-[21px]">
      {value}
      <span className="ml-1 font-sans text-[10.5px] sm:text-[12.5px] font-normal opacity-70">{unit}</span>
    </span>
  );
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
    jumpToCompare();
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
                return (
                  <li key={item.id} className="border-b border-paper/12">
                    <button
                      type="button"
                      onClick={() => pick(item.id)}
                      className="group flex w-full flex-col gap-1 py-3.5 text-left transition-colors hover:text-mint"
                      aria-label={`${item.label} 1위 ${entry.product.name} — 이 기준으로 비교 목록 보기`}
                    >
                      <span className="flex items-baseline justify-between gap-3">
                        <span className="text-[10px] sm:text-[12px] tracking-[0.2em] text-mint/70">
                          {winnerLabel(category, item.id)}
                        </span>
                        <Value category={category} mode={item.id} entry={entry} />
                      </span>
                      <span className="text-[12px] sm:text-[14px] leading-snug text-paper/85">
                        {entry.product.maker} · {entry.product.name}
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
          href="#compare"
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

  return (
    <div className="rounded-2xl border border-line bg-paper-card px-4 py-3.5 sm:px-6 sm:py-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="text-[11px] sm:text-[13px] font-medium tracking-[0.22em] text-forest">이 품목의 1위</p>
        <p className="hidden text-[11px] sm:text-[13px] text-ink-faint sm:block">
          {scopeLabel(category, filter)} · 주의 상품 제외 · 누르면 그 기준으로 정렬
        </p>
      </div>

      <div className="mt-2.5 grid grid-cols-1 gap-1 sm:mt-4 sm:grid-cols-3 sm:gap-2">
        {rankModes.map((item) => {
          const entry = winners[item.id];
          const selected = mode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setMode(item.id)}
              className={[
                "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 rounded-xl border px-3 py-1.5 text-left transition-colors sm:block sm:px-4 sm:py-3",
                selected
                  ? "border-forest bg-mint/60"
                  : "border-line bg-paper hover:border-forest/50",
              ].join(" ")}
            >
              <span className="w-[70px] shrink-0 text-[9px] leading-tight tracking-[0.12em] text-ink-faint sm:block sm:w-auto sm:text-[11.5px] sm:tracking-[0.16em]">
                {winnerLabel(category, item.id)}
              </span>
              <span className="ml-auto shrink-0 sm:ml-0 sm:mt-1.5 sm:block">
                <Value category={category} mode={item.id} entry={entry} />
              </span>
              <span className="order-last w-full min-w-0 truncate font-serif text-[13px] text-ink sm:order-none sm:mt-1 sm:block sm:text-[16px]">
                {entry.product.name}
              </span>
              <span className="hidden text-[10px] sm:text-[12px] text-ink-faint sm:block">{entry.product.maker}</span>
            </button>
          );
        })}
      </div>

      {sameWinnerNote(winners) && (
        <p className="mt-3 text-[10.5px] sm:text-[12.5px] leading-relaxed text-ink-faint">{sameWinnerNote(winners)}</p>
      )}
    </div>
  );
}
