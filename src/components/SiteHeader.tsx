import { SITE_NAME, SITE_NAME_EN, SLOGAN_MAIN, SLOGAN_SUB } from "@/data/site";

export function DropMark({
  className = "",
  innerFill = "var(--color-paper)",
}: {
  className?: string;
  innerFill?: string;
}) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className} fill="none">
      <path
        d="M16 2.6c4.1 5.9 8.8 11.2 8.8 16.6A8.8 8.8 0 0 1 7.2 19.2C7.2 13.8 11.9 8.5 16 2.6Z"
        fill="currentColor"
      />
      <path
        d="M16 24.1c-3.4-2.3-3.8-7.2 0-9.9 3.8 2.7 3.4 7.6 0 9.9Z"
        fill={innerFill}
      />
    </svg>
  );
}

export default function SiteHeader({
  homePrefix = "",
  active,
}: {
  homePrefix?: string;
  /** 지금 보고 있는 코너 — 해당 메뉴를 강조한다 */
  active?: "cards" | "telecom";
}) {
  // 모바일에서는 헤더를 고정하지 않는다 — 순위표를 가리지 않도록 스크롤하면 위로 사라지고,
  // sm 이상에서만 상단에 붙는다.
  // 품목 개별 페이지에서는 homePrefix="/"를 넘겨 홈의 해당 섹션으로 이동하게 한다.
  return (
    <header className="z-40 border-b border-forest/10 bg-paper/95 backdrop-blur-md sm:sticky sm:top-0">
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-forest-deep via-forest to-sage-deep"
      />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3.5 py-2.5 sm:gap-3 sm:px-8 sm:py-3">
        <a href={`${homePrefix}#top`} className="flex min-w-0 items-center gap-2 sm:gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage text-forest ring-1 ring-forest/10 sm:h-10 sm:w-10">
            <DropMark className="h-4 w-4 sm:h-[22px] sm:w-[22px]" />
          </span>
          <span className="min-w-0">
            <span className="flex items-baseline gap-1.5">
              <span className="whitespace-nowrap font-serif text-[18px] font-bold leading-none tracking-[-0.02em] text-forest-deep sm:text-[22px]">
                {SITE_NAME}
              </span>
              {/* 360px대 좁은 폭에서는 영문 서브 네임을 접어 배지 3개와 겹치지 않게 한다 */}
              <span className="hidden whitespace-nowrap text-[8px] font-medium leading-none tracking-[0.26em] text-forest/70 min-[380px]:inline sm:text-[9.5px]">
                {SITE_NAME_EN}
              </span>
            </span>
            <span className="mt-1 block truncate text-[10px] leading-none text-ink-soft sm:text-[11px]">
              {SLOGAN_MAIN}
              <span className="hidden text-ink-faint sm:inline md:hidden lg:inline">
                {" "}
                · {SLOGAN_SUB}
              </span>
            </span>
          </span>
        </a>

        <nav
          className="hidden items-center gap-4 text-[13px] text-ink-soft lg:flex lg:gap-5 lg:text-[15px]"
          aria-label="주요 섹션"
        >
          <a href={`${homePrefix}#catalog`} className="whitespace-nowrap transition-colors hover:text-forest">
            비교 품목
          </a>
          <a href={`${homePrefix}#compare`} className="whitespace-nowrap transition-colors hover:text-forest">
            비교 목록
          </a>
          <a href={`${homePrefix}#calculator`} className="whitespace-nowrap transition-colors hover:text-forest">
            단가 계산기
          </a>
          <a href={`${homePrefix}#method`} className="whitespace-nowrap transition-colors hover:text-forest">
            비교 원칙
          </a>
          <a href={`${homePrefix}#basis`} className="whitespace-nowrap transition-colors hover:text-forest">
            가격 기준
          </a>
          <a
            href={`${homePrefix}cards`}
            aria-current={active === "cards" ? "page" : undefined}
            className={[
              "whitespace-nowrap transition-colors hover:text-forest",
              active === "cards" ? "font-medium text-forest" : "",
            ].join(" ")}
          >
            카드 피킹률
          </a>
          <a
            href={`${homePrefix}telecom`}
            aria-current={active === "telecom" ? "page" : undefined}
            className={[
              "whitespace-nowrap transition-colors hover:text-forest",
              active === "telecom" ? "font-medium text-forest" : "",
            ].join(" ")}
          >
            통신비 비교
          </a>
        </nav>

        {/* 모바일·태블릿에서는 탐색 메뉴 대신 별도 배지로 ‘계산기’·‘카드’·‘통신비’ 코너를 나란히 안내한다 */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5 lg:hidden">
          <a
            href={`${homePrefix}#calculator`}
            className="inline-flex shrink-0 items-center gap-0.5 rounded-full border border-forest/25 bg-mint/60 px-1.5 py-1 text-[10px] font-medium text-forest transition-colors hover:border-forest hover:bg-mint sm:gap-1 sm:px-2.5 sm:text-[11.5px]"
          >
            <span aria-hidden="true">🧮</span>
            <span className="sm:hidden">계산기</span>
            <span className="hidden sm:inline">단가 계산기</span>
          </a>
          <a
            href={`${homePrefix}cards`}
            aria-current={active === "cards" ? "page" : undefined}
            className={[
              "inline-flex shrink-0 items-center gap-0.5 rounded-full border px-1.5 py-1 text-[10px] font-medium transition-colors sm:gap-1 sm:px-2.5 sm:text-[11.5px]",
              active === "cards"
                ? "border-forest bg-forest text-paper"
                : "border-forest/25 bg-mint/60 text-forest hover:border-forest hover:bg-mint",
            ].join(" ")}
          >
            <span aria-hidden="true">💳</span>
            <span className="sm:hidden">카드</span>
            <span className="hidden sm:inline">카드 피킹률</span>
          </a>
          <a
            href={`${homePrefix}telecom`}
            aria-current={active === "telecom" ? "page" : undefined}
            className={[
              "inline-flex shrink-0 items-center gap-0.5 rounded-full border px-1.5 py-1 text-[10px] font-medium transition-colors sm:gap-1 sm:px-2.5 sm:text-[11.5px]",
              active === "telecom"
                ? "border-forest bg-forest text-paper"
                : "border-forest/25 bg-mint/60 text-forest hover:border-forest hover:bg-mint",
            ].join(" ")}
          >
            <span aria-hidden="true">📱</span>
            <span className="sm:hidden">통신비</span>
            <span className="hidden sm:inline">통신비 비교</span>
          </a>
        </div>

        {/* 기준일 칩은 모바일·태블릿 폭이 좁아 배지 3개와 함께 들어가지 않으므로 데스크톱(lg)에서만 노출 */}
        <span className="tnum hidden shrink-0 rounded-full border border-forest/15 bg-mint/70 px-3 py-1 text-[11px] text-forest-deep lg:inline-flex lg:text-[13px]">
          {`2026.12 기준`}
        </span>
      </div>
    </header>
  );
}
