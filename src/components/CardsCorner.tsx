import Link from "next/link";
import { CARDS_AS_OF_LABEL, CARDS_UPDATE_NOTICE, CREDIT_CARDS } from "@/data/cards";

const CASHBACK_COUNT = CREDIT_CARDS.filter((card) => card.cashback).length;

/**
 * 홈의 ‘금융·카드 피킹률’ 코너 안내.
 * 성분·단가 최저가 품목과 섞이지 않도록 별도 배경·파랑(price) 포인트로 구분하고,
 * 피킹률 상위 3장만 맛보기로 보여 준 뒤 전용 페이지(/cards)로 연결한다.
 */
export default function CardsCorner() {
  const top3 = [...CREDIT_CARDS].sort((a, b) => b.pickingRate - a.pickingRate).slice(0, 3);

  return (
    <section
      id="cards-corner"
      aria-labelledby="cards-corner-title"
      className="border-y border-line bg-paper-deep/70"
    >
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-10">
          <div>
            <p className="eyebrow">금융 · 카드 피킹률</p>
            <h2
              id="cards-corner-title"
              className="mt-4 font-serif text-[1.7rem] leading-[1.3] tracking-[-0.01em] text-ink sm:text-[2.2rem]"
            >
              카드도 <span className="text-price-deep">피킹률</span>로
              <br className="hidden sm:block" /> 따져 고르세요.
            </h2>
            <p className="mt-3 max-w-xl break-keep text-[12.5px] leading-[1.8] text-ink-soft sm:text-[14.5px]">
              성분·단가 최저가 품목과는 별도로 운영하는 금융 코너입니다. 12월 31일 응모 마감인 신규 발급
              캐시백 {CASHBACK_COUNT}종과 소비 패턴별 피킹률 상위 카드를 연회비 차감 실수령액으로 비교했습니다.
              할인건·무이자할부·세금·관리비·공과금의 전월 실적 인정 조건도 함께 볼 수 있습니다.
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5 text-[10.5px] sm:text-[12.5px]">
              <span className="rounded-full border border-price-line bg-price-soft px-2.5 py-1 font-medium text-price-deep">
                12월 신규 캐시백 {CASHBACK_COUNT}종
              </span>
              <span className="rounded-full border border-line bg-paper-card px-2.5 py-1 text-ink-soft">
                고정비·생활비
              </span>
              <span className="rounded-full border border-line bg-paper-card px-2.5 py-1 text-ink-soft">
                온라인·구독
              </span>
              <span className="rounded-full border border-line bg-paper-card px-2.5 py-1 text-ink-soft">
                무실적
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/cards"
                className="inline-flex items-center gap-1.5 rounded-full bg-price-deep px-4 py-2.5 text-[12px] sm:text-[14px] font-medium text-paper transition-transform hover:translate-y-[-1px]"
              >
                금융·카드 피킹률 보기
                <span aria-hidden="true">→</span>
              </Link>
              <span className="text-[10px] sm:text-[11.5px] leading-snug text-ink-faint">
                {CARDS_UPDATE_NOTICE}
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-price-line bg-paper-card px-4 py-4 shadow-[0_18px_40px_-32px_rgba(23,33,28,0.45)] sm:px-5 sm:py-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
              <p className="text-[10px] sm:text-[12px] font-medium tracking-[0.16em] text-price-deep">
                피킹률 상위 3
              </p>
              <p className="text-[9.5px] sm:text-[11.5px] text-ink-faint">
                {CARDS_AS_OF_LABEL} · 월 70만 원 기준
              </p>
            </div>

            <ul className="mt-2">
              {top3.map((card) => (
                <li
                  key={card.id}
                  className="flex items-center justify-between gap-3 border-t border-line py-2.5 first:border-t-0 first:pt-0"
                >
                  <span className="min-w-0">
                    <span className="block text-[10px] sm:text-[11.5px] text-ink-faint">
                      {card.issuer}
                    </span>
                    <span className="mt-0.5 block truncate font-serif text-[14px] sm:text-[16px] text-ink">
                      {card.name}
                    </span>
                  </span>
                  <span className="tnum shrink-0 font-serif text-[19px] sm:text-[22px] leading-none text-price-deep">
                    {card.pickingLabel}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href="/cards"
              className="mt-3 flex items-center justify-center gap-1.5 rounded-full border border-price-line bg-price-soft/60 px-4 py-2 text-[11.5px] sm:text-[13px] font-medium text-price-deep transition-colors hover:border-price-deep"
            >
              12월 캐시백 실수령순으로 보기
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
