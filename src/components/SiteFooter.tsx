import Image from "next/image";
import { AFFILIATE_DISCLOSURE } from "@/data/products";
import {
  CATCH_FOOTER,
  SITE_NAME,
  SITE_NAME_EN,
  SITE_SUBTITLE,
  SLOGAN_BODY,
  SLOGAN_MAIN,
} from "@/data/site";
import BlogBanner from "./BlogBanner";
import { DropMark } from "./SiteHeader";

/** 푸터 메뉴 — 두 묶음으로 나눠 오른쪽 영역이 빈칸 없이 채워지게 한다 */
const FOOTER_NAV: {
  group: string;
  items: { hash?: string; href?: string; label: string }[];
}[] = [
  {
    group: "둘러보기",
    items: [
      { hash: "#catalog", label: "비교 품목" },
      { hash: "#compare", label: "비교 목록" },
      { hash: "#calculator", label: "단가 계산기" },
      { href: "/cards", label: "금융·카드 피킹률" },
      { href: "/telecom", label: "📱 통신비 비교" },
    ],
  },
  {
    group: "사이트 안내",
    items: [
      { hash: "#method", label: "비교 원칙" },
      { hash: "#basis", label: "가격 기준" },
    ],
  },
];

export default function SiteFooter({ homePrefix = "" }: { homePrefix?: string }) {
  return (
    <footer className="mt-24 border-t border-line bg-paper-deep/60">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        {/* 푸터 맨 위: 순수픽 블로그(티스토리 · 네이버 블로그) 2장 카드 배너 */}
        <BlogBanner />

        {/* 상단: 왼쪽 브랜드·소개 / 오른쪽 메뉴 — 좌우 높이를 비슷하게 맞춘다 */}
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between md:gap-10">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage text-forest ring-1 ring-forest/10">
                <DropMark className="h-5 w-5" />
              </span>
              <span>
                <span className="flex items-baseline gap-1.5">
                  <span className="font-serif text-[16px] font-bold leading-none text-forest-deep sm:text-[18px]">
                    {SITE_NAME}
                  </span>
                  <span className="text-[8px] font-medium tracking-[0.24em] text-forest/70 sm:text-[9.5px]">
                    {SITE_NAME_EN}
                  </span>
                </span>
                <span className="mt-1 block text-[10px] leading-none text-ink-faint sm:text-[11.5px]">
                  {SITE_SUBTITLE}
                </span>
              </span>
            </div>
            <p className="mt-4 font-serif text-[16px] leading-snug text-forest-deep sm:text-[19px]">
              {SLOGAN_MAIN}
            </p>
            <p className="mt-3 text-[12px] leading-relaxed text-ink-faint sm:text-[14px]">
              {SLOGAN_BODY} 광고성 후기가 아닌 성분표와 단가로 최저가·고함량·진짜가성비를 가려내는
              비교 플랫폼입니다.
            </p>
          </div>

          <nav
            aria-label="푸터 메뉴"
            className="shrink-0 md:border-l md:border-line md:pl-8 lg:pl-10"
          >
            <div className="grid grid-cols-2 gap-x-10 sm:gap-x-14">
              {FOOTER_NAV.map((group) => (
                <div key={group.group}>
                  <p className="mb-2.5 text-[10.5px] font-medium tracking-[0.16em] text-forest/70 sm:text-[12px]">
                    {group.group}
                  </p>
                  <ul className="space-y-2 text-[13px] text-ink-soft sm:text-[15px]">
                    {group.items.map((item) => (
                      <li key={item.href ?? item.hash}>
                        <a
                          href={item.href ?? `${homePrefix}${item.hash}`}
                          className="inline-block whitespace-nowrap transition-colors hover:text-forest"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
        </div>

        {/* 하단 풀폭: 하트 픽이 브랜드 바(왼쪽) + 저작권(오른쪽) */}
        <div className="mt-10 border-t border-line pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <Image
                src="/mascot/picky_04_heart.png"
                width={368}
                height={325}
                alt="하트를 안고 있는 순수픽 마스코트 픽이"
                sizes="72px"
                className="h-14 w-auto shrink-0 rounded-2xl border border-line-strong/50 shadow-[0_10px_20px_-16px_rgba(30,63,40,0.55)] sm:h-[68px]"
              />
              <div>
                <p className="break-keep font-serif text-[14px] leading-snug text-forest-deep sm:text-[17px]">
                  {CATCH_FOOTER.headline}
                </p>
                <p className="mt-1 break-keep text-[11.5px] leading-relaxed text-ink-faint sm:text-[13.5px]">
                  {CATCH_FOOTER.sub}
                </p>
              </div>
            </div>
            <p className="shrink-0 text-[11px] text-ink-faint sm:text-[13px]">
              © 2026 {SITE_NAME} 편집실
            </p>
          </div>

          <div className="mt-6 grid gap-2 border-t border-line/70 pt-5 text-[11px] leading-relaxed text-ink-faint sm:text-[13px] md:grid-cols-2 md:gap-x-10">
            <p>{AFFILIATE_DISCLOSURE}</p>
            <p>
              가격은 2026년 12월 확인 기준이며 판매처 사정에 따라 수시로 바뀝니다. 성분·함량 표기는 각
              브랜드 공식 표기를 따랐고, 개인의 피부·건강 상태에 따라 선택은 달라질 수 있습니다.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
