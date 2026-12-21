import Image from "next/image";
import { AFFILIATE_DISCLOSURE } from "@/data/products";
import {
  CATCH_FOOTER,
  SITE_NAME,
  SITE_NAME_EN,
  SITE_SUBTITLE,
  SLOGAN_BODY,
  SLOGAN_MAIN,
  SLOGAN_SUB,
} from "@/data/site";
import { DropMark } from "./SiteHeader";

export default function SiteFooter({ homePrefix = "" }: { homePrefix?: string }) {
  return (
    <footer className="mt-24 border-t border-line bg-paper-deep/60">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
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
            <p className="mt-4 font-serif text-[15px] leading-relaxed text-ink-soft sm:text-[17px]">
              {SLOGAN_MAIN}
              <br />
              <span className="text-[13px] text-ink-faint sm:text-[15px]">{SLOGAN_SUB}</span>
            </p>
            <p className="mt-3 text-[12px] sm:text-[14px] leading-relaxed text-ink-faint">{SLOGAN_BODY}</p>
            <p className="mt-3 text-[12px] sm:text-[14px] leading-relaxed text-ink-faint">
              광고성 후기가 아닌 성분표와 단가로 정리하는 성분·함량·가격 비교 플랫폼. 최저가·고함량·진짜가성비, 세 가지 기준으로 상품군을 계속 넓혀 갑니다.
            </p>
            {/* 브랜드 메시지 — 하단에 녹아드는 작은 위계, 하트 픽이와 함께 */}
            <div className="mt-4 flex items-center gap-3 border-t border-line pt-3">
              <Image
                src="/mascot/picky_04_heart.png"
                width={368}
                height={325}
                alt="하트를 안고 있는 순수픽 마스코트 픽이"
                sizes="56px"
                className="h-12 w-auto shrink-0 rounded-2xl border border-line-strong/50 shadow-[0_10px_20px_-16px_rgba(30,63,40,0.55)] sm:h-[56px]"
              />
              <p>
                <span className="block break-keep font-serif text-[13.5px] leading-snug text-forest-deep sm:text-[15px]">
                  {CATCH_FOOTER.headline}
                </span>
                <span className="mt-1 block break-keep text-[11.5px] leading-relaxed text-ink-faint sm:text-[13px]">
                  {CATCH_FOOTER.sub}
                </span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-3 text-[13px] sm:text-[15px] text-ink-soft">
            <a href={`${homePrefix}#catalog`} className="hover:text-forest">
              비교 품목
            </a>
            <a href={`${homePrefix}#method`} className="hover:text-forest">
              비교 원칙
            </a>
            <a href={`${homePrefix}#compare`} className="hover:text-forest">
              비교 목록
            </a>
            <a href={`${homePrefix}#calculator`} className="hover:text-forest">
              단가 계산기
            </a>
            <a href={`${homePrefix}#basis`} className="hover:text-forest">
              가격 기준
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-line pt-6">
          <p className="text-[11px] sm:text-[13px] leading-relaxed text-ink-faint">{AFFILIATE_DISCLOSURE}</p>
          <p className="mt-2 text-[11px] sm:text-[13px] leading-relaxed text-ink-faint">
            가격은 2026년 12월 확인 기준이며 판매처 사정에 따라 수시로 바뀝니다. 성분·함량 표기는 각
            브랜드 공식 표기를 따랐고, 개인의 피부·건강 상태에 따라 선택은 달라질 수 있습니다.
          </p>
          <p className="mt-4 text-[11px] sm:text-[13px] text-ink-faint">© 2026 {SITE_NAME} 편집실</p>
        </div>
      </div>
    </footer>
  );
}
