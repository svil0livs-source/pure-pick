import { SITE_NAME } from "@/data/site";

export function DropMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className} fill="none">
      <path
        d="M16 2.6c4.1 5.9 8.8 11.2 8.8 16.6A8.8 8.8 0 0 1 7.2 19.2C7.2 13.8 11.9 8.5 16 2.6Z"
        fill="currentColor"
      />
      <path
        d="M16 24.1c-3.4-2.3-3.8-7.2 0-9.9 3.8 2.7 3.4 7.6 0 9.9Z"
        fill="var(--color-paper)"
      />
    </svg>
  );
}

export default function SiteHeader({ homePrefix = "" }: { homePrefix?: string }) {
  // 모바일에서는 헤더를 고정하지 않는다 — 순위표를 가리지 않도록 스크롤하면 위로 사라지고,
  // sm 이상에서만 상단에 붙는다.
  // 품목 개별 페이지에서는 homePrefix="/"를 넘겨 홈의 해당 섹션으로 이동하게 한다.
  return (
    <header className="z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md sm:sticky sm:top-0">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <a href={`${homePrefix}#top`} className="flex min-w-0 items-center gap-2.5">
          <DropMark className="h-6 w-6 shrink-0 text-forest" />
          <span className="truncate font-serif text-[15px] font-bold tracking-tight text-ink sm:text-[18px] lg:text-[19px]">
            {SITE_NAME}
          </span>
        </a>

        <nav className="hidden items-center gap-5 text-[13px] sm:text-[15px] text-ink-soft md:flex" aria-label="주요 섹션">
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
        </nav>

        <span className="tnum shrink-0 rounded-full border border-line bg-paper-card px-3 py-1 text-[11px] sm:text-[13px] text-ink-soft">
          {`2026.12 기준`}
        </span>
      </div>
    </header>
  );
}
