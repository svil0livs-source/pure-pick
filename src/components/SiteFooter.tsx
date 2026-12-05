import { AFFILIATE_DISCLOSURE } from "@/data/products";
import { DropMark } from "./SiteHeader";

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-paper-deep/60">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <DropMark className="h-6 w-6 text-forest" />
              <span className="font-serif text-lg font-bold text-ink">순수픽</span>
              <span className="text-[10px] tracking-[0.28em] text-ink-faint">PURE PICK</span>
            </div>
            <p className="mt-4 font-serif text-[15px] leading-relaxed text-ink-soft">
              표기 말고 전성분,
              <br />
              총액 말고 단위당 최저가.
            </p>
            <p className="mt-4 text-[12px] leading-relaxed text-ink-faint">
              광고성 후기가 아닌 성분표와 단가로 정리하는 생활용품 가격 리서치. 매달 두 품목씩 다시
              잽니다.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-3 text-[13px] text-ink-soft">
            <a href="#compare" className="hover:text-forest">
              비교 목록
            </a>
            <a href="#method" className="hover:text-forest">
              비교 원칙
            </a>
            <a href="#calculator" className="hover:text-forest">
              단가 계산기
            </a>
            <a href="#basis" className="hover:text-forest">
              가격 기준
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-line pt-6">
          <p className="text-[11px] leading-relaxed text-ink-faint">{AFFILIATE_DISCLOSURE}</p>
          <p className="mt-2 text-[11px] leading-relaxed text-ink-faint">
            가격은 2026년 12월 확인 기준이며 판매처 사정에 따라 수시로 바뀝니다. 성분 표기는 각 브랜드
            공식 표기를 따랐고, 개인의 피부·건강 상태에 따라 선택은 달라질 수 있습니다.
          </p>
          <p className="mt-4 text-[11px] text-ink-faint">© 2026 순수픽 편집실</p>
        </div>
      </div>
    </footer>
  );
}
