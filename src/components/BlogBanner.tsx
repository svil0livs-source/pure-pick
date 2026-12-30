import { SITE_BLOGS } from "@/data/site";

/**
 * 순수픽 블로그(티스토리 · 네이버 블로그) 배너.
 *
 * - `<BlogBanner />`      : 공통 푸터 맨 위에 들어가는 2열 카드 배너.
 *                           홈·품목 상세·카드·통신비 페이지 하단에 공통으로 노출된다.
 * - `<BlogMiniBanner />`  : 순위표·비교 목록 바로 아래에 한 줄로 끼우는 얇은 가로형 배너.
 * - `<BlogHomeBanner />`  : 홈 상단(품목 탐색 바로 아래 · 상품 비교 바로 위)에 끼우는 2장 카드 배너.
 *
 * 애드센스 심사 중이라 광고판처럼 보이지 않도록, 기존 에메랄드·페이퍼 톤 안에서
 * 링크 카드 정도의 위계로만 둔다. 외부(블로그)로 나가는 링크라 새 창 + noopener 로 연다.
 */

const BLOG_LINK_PROPS = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

/** 푸터 상단 — 티스토리 · 네이버 블로그 2장 카드 (모바일에서는 세로 스택) */
export function BlogBanner() {
  return (
    <section
      aria-labelledby="blog-banner-title"
      className="mb-10 border-b border-line pb-10 sm:mb-12 sm:pb-12"
    >
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <div>
          <p className="eyebrow">순수픽 블로그</p>
          <h2
            id="blog-banner-title"
            className="mt-2.5 break-keep font-serif text-[1.15rem] leading-snug tracking-[-0.01em] text-forest-deep sm:text-[1.45rem]"
          >
            비교표에 다 담지 못한 후기와 해설은 블로그에서 이어집니다.
          </h2>
        </div>
        <p className="shrink-0 text-[10.5px] leading-relaxed text-ink-faint sm:text-right sm:text-[12px]">
          두 블로그 모두 순수픽이 직접 운영합니다.
        </p>
      </div>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-2 sm:gap-3">
        {SITE_BLOGS.map((blog) => (
          <a
            key={blog.id}
            href={blog.url}
            {...BLOG_LINK_PROPS}
            className="group flex items-start justify-between gap-3 rounded-2xl border border-line bg-paper-card px-4 py-3.5 shadow-[0_16px_36px_-30px_rgba(23,33,28,0.45)] transition-colors hover:border-forest hover:bg-mint/30 sm:px-5 sm:py-4"
          >
            <span className="flex min-w-0 items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint font-serif text-[14px] font-bold leading-none text-forest ring-1 ring-forest/15 sm:h-9 sm:w-9 sm:text-[15px]"
              >
                {blog.mark}
              </span>
              <span className="min-w-0">
                <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="font-serif text-[15px] leading-snug text-ink transition-colors group-hover:text-forest sm:text-[18px]">
                    {blog.name}
                  </span>
                  <span className="whitespace-nowrap rounded-full border border-forest/20 bg-mint/50 px-2 py-[1px] text-[9px] font-medium tracking-[0.06em] text-forest sm:text-[10.5px]">
                    {blog.tag}
                  </span>
                </span>
                <span className="mt-1 block break-keep text-[11px] leading-relaxed text-ink-soft sm:text-[12.5px]">
                  {blog.desc}
                </span>
                <span className="mt-1 block break-all text-[9.5px] leading-none text-ink-faint sm:text-[11px]">
                  {blog.host}
                </span>
              </span>
            </span>
            <span
              aria-hidden="true"
              className="mt-1 shrink-0 text-[12px] text-forest transition-transform group-hover:-translate-y-0.5 sm:text-[13.5px]"
            >
              ↗
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

/** 비교 목록 바로 아래 — 얇은 가로형 미니 배너 */
export function BlogMiniBanner({ className = "" }: { className?: string }) {
  return (
    <aside
      aria-label="순수픽 블로그 바로가기"
      className={[
        "flex flex-col gap-2 rounded-2xl border border-forest/15 bg-mint/30 px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-4 sm:py-3",
        className,
      ].join(" ")}
    >
      <p className="min-w-0 break-keep text-[11px] leading-snug text-ink-soft sm:text-[12.5px]">
        <span className="font-medium text-forest">
          실사용 후기 · 상세 약관 정리는 순수픽 블로그에서
        </span>
        <span className="mt-0.5 hidden text-[10.5px] text-ink-faint lg:mt-0 lg:ml-1.5 lg:inline">
          티스토리 · 네이버 블로그에 나눠 정리했습니다
        </span>
      </p>

      <div className="flex shrink-0 items-center gap-1.5">
        {SITE_BLOGS.map((blog) => (
          <a
            key={blog.id}
            href={blog.url}
            {...BLOG_LINK_PROPS}
            className="inline-flex items-center gap-1 rounded-full border border-forest/25 bg-paper-card px-2.5 py-1 text-[10.5px] font-medium text-forest transition-colors hover:border-forest hover:bg-mint sm:px-3 sm:py-1.5 sm:text-[12px]"
          >
            {blog.name}
            <span aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </aside>
  );
}

/** 홈 상단(품목 탐색 바로 아래 · 상품 비교 바로 위) — 티스토리 · 네이버 블로그 2장 컴팩트 카드 */
export function BlogHomeBanner({ className = "" }: { className?: string }) {
  return (
    <aside
      aria-label="순수픽 블로그 바로가기"
      className={[
        "rounded-[22px] border border-forest/15 bg-mint/30 px-3.5 py-3 sm:px-5 sm:py-4",
        className,
      ].join(" ")}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        <p className="eyebrow">순수픽 블로그</p>
        <p className="break-keep text-[10.5px] leading-snug text-ink-soft sm:text-[12.5px]">
          비교표에 다 담지 못한 후기와 해설은 블로그에서 이어집니다
        </p>
      </div>

      <div className="mt-2.5 grid gap-2 sm:mt-3 sm:grid-cols-2 sm:gap-3">
        {SITE_BLOGS.map((blog) => (
          <a
            key={blog.id}
            href={blog.url}
            {...BLOG_LINK_PROPS}
            className="group flex items-center justify-between gap-2.5 rounded-xl border border-line bg-paper-card px-3 py-2.5 transition-colors hover:border-forest hover:bg-mint/40 sm:gap-3 sm:px-4 sm:py-3"
          >
            <span className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mint font-serif text-[12px] font-bold leading-none text-forest ring-1 ring-forest/15 sm:h-9 sm:w-9 sm:text-[15px]"
              >
                {blog.mark}
              </span>
              <span className="min-w-0">
                <span className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                  <span className="font-serif text-[14px] leading-snug text-ink transition-colors group-hover:text-forest sm:text-[17px]">
                    {blog.name}
                  </span>
                  <span className="whitespace-nowrap rounded-full border border-forest/20 bg-mint/50 px-2 py-[1px] text-[9px] font-medium tracking-[0.04em] text-forest sm:text-[10.5px]">
                    {blog.tag}
                  </span>
                </span>
                <span className="mt-0.5 block break-keep text-[10.5px] leading-snug text-ink-soft sm:text-[12px]">
                  {blog.desc}
                </span>
                <span className="mt-0.5 hidden break-all text-[10px] leading-none text-ink-faint sm:block">
                  {blog.host}
                </span>
              </span>
            </span>
            <span
              aria-hidden="true"
              className="shrink-0 text-[12px] text-forest transition-transform group-hover:-translate-y-0.5 sm:text-[13.5px]"
            >
              ↗
            </span>
          </a>
        ))}
      </div>
    </aside>
  );
}

export default BlogBanner;
