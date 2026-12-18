import { AFFILIATE_URL } from "@/data/products";

/**
 * 상단 쿠팡 파트너스 바로가기 바 — 스크롤 없이 보이는 헤더 바로 아래에 둔다.
 * 대가성 고지는 페이지 맨 위 띠와 푸터에 이미 있으므로, 여기서는 짧은 배지만 붙인다.
 */
export default function PartnerBanner() {
  return (
    <aside aria-label="쿠팡 최저가 상품 바로가기" className="border-b border-line bg-mint/35">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-2 sm:gap-4 sm:px-8 sm:py-3">
        <p className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-[11px] leading-snug text-ink-soft sm:text-[13px]">
          <span className="rounded-full border border-forest/25 bg-paper/80 px-2 py-[2px] text-[9.5px] sm:text-[11.5px] tracking-[0.12em] text-forest">
            쿠팡 파트너스
          </span>
          <span className="min-w-0">
            <span className="hidden sm:inline">
              성분과 함량은 여기서 비교하고, 결제 전 가격은 쿠팡에서 한 번 더 확인하세요.
            </span>
            <span className="sm:hidden">결제 전 가격은 쿠팡에서 확인</span>
          </span>
        </p>

        <a
          href={AFFILIATE_URL}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-forest px-3 py-1.5 text-[11px] font-medium text-paper transition-colors hover:bg-forest-deep sm:px-4 sm:py-2 sm:text-[13.5px]"
        >
          <span className="sm:hidden">최저가 검색</span>
          <span className="hidden sm:inline">다른 최저가 상품 검색하기</span>
          <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3 w-3" fill="none">
            <path
              d="M5 11 11 5M6 5h5v5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </aside>
  );
}
