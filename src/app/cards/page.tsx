import type { Metadata } from "next";
import Link from "next/link";
import { BlogMiniBanner } from "@/components/BlogBanner";
import CardExplorer from "@/components/CardExplorer";
import CardPickingCalculator from "@/components/CardPickingCalculator";
import PerformanceCriteriaGrid from "@/components/PerformanceCriteriaGrid";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import {
  CARD_APPLY_CHANNELS,
  CARD_CAUTIONS,
  CARD_PATTERN_GUIDE,
  CARD_TIMING_TIPS,
  CARDS_AS_OF_LABEL,
  CARDS_BLOG_TITLE,
  CARDS_BLOG_URL,
  CARDS_CASHBACK_BASIS,
  CARDS_DEADLINE_LABEL,
  CARDS_DISCLAIMER,
  CARDS_PAGE_PATH,
  CARDS_PERFORMANCE_BASIS,
  CARDS_PICKING_BASIS,
  CARDS_UPDATE_NOTICE,
  CREDIT_CARDS,
  DISCONTINUED_CARDS,
} from "@/data/cards";
import { SITE_NAME, SITE_URL } from "@/data/site";

const CASHBACK_COUNT = CREDIT_CARDS.filter((card) => card.cashback).length;

const PAGE_TITLE = "2026년 12월 신용카드 피킹률 순위 · 신규 발급 캐시백 총정리";
const PAGE_DESCRIPTION = `2026년 12월 29일 기준 신용카드 피킹률 상위 카드와 12월 31일 응모 마감인 신규 발급 캐시백 ${CASHBACK_COUNT}종을 연회비 차감 실수령액으로 비교합니다. 할인건·무이자할부·국세/지방세·아파트 관리비·공과금의 전월 실적 인정 조건과 소비 패턴별 추천, 피킹률 계산법까지.`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "신용카드 추천",
    "신용카드 피킹률",
    "피킹률 높은 카드",
    "12월 신규 발급 캐시백",
    "신규 발급 캐시백",
    "무실적 신용카드",
    "2026년 12월 카드 이벤트",
    "카드 피킹률 계산",
    "할인건 실적 포함 카드",
    "무이자할부 실적 포함",
    "카드 전월 실적 제외 항목",
    "아파트 관리비 실적 인정 카드",
  ],
  alternates: { canonical: CARDS_PAGE_PATH },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: `${SITE_URL}${CARDS_PAGE_PATH}`,
    siteName: SITE_NAME,
    title: `${PAGE_TITLE} · ${SITE_NAME}`,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${PAGE_TITLE} — ${SITE_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} · ${SITE_NAME}`,
    description: PAGE_DESCRIPTION,
    images: ["/og.png"],
  },
};

function cardsStructuredData() {
  const pageUrl = `${SITE_URL}${CARDS_PAGE_PATH}`;
  const byPicking = [...CREDIT_CARDS].sort((a, b) => b.pickingRate - a.pickingRate);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "금융·카드 피킹률", item: pageUrl },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#card-list`,
        name: "2026년 12월 신용카드 피킹률 순위",
        description:
          "2026년 12월 29일 기준 피킹률(연회비 반영)과 12월 신규 발급 캐시백 실수령액, 전월 실적 인정 조건으로 비교한 신용카드 목록입니다.",
        numberOfItems: byPicking.length,
        itemListElement: byPicking.map((card, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${card.issuer} ${card.name}`,
          description: `피킹률 ${card.pickingLabel}${
            card.cashback
              ? ` · 12월 신규 발급 캐시백 실수령 ${card.cashback.netLabel} (${card.cashback.channel})`
              : ""
          }`,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "카드 피킹률은 어떻게 계산하나요?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "피킹률(%) = (월 혜택 − 연회비 ÷ 12) ÷ 월 결제액 × 100으로 계산합니다. 예를 들어 월 50만 원을 쓰고 월 3만 6,500원 할인, 연회비 2만 원인 카드는 (36,500 − 1,667) ÷ 500,000 × 100 = 6.97%입니다.",
            },
          },
          {
            "@type": "Question",
            name: "12월 신규 발급 캐시백 실수령은 어떻게 계산하나요?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "실수령 = 신규 발급 캐시백 − 연회비입니다. 예를 들어 신한 KaPick은 캐시백 25만 원에서 연회비 1만 9,000원을 빼면 실수령 23.1만 원입니다.",
            },
          },
          {
            "@type": "Question",
            name: "12월 신규 발급 캐시백은 언제까지 응모해야 하나요?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "2026년 12월 31일까지 이벤트 페이지에서 사전 응모해야 하며, 해당 카드사 개인 신용카드 이용 이력이 직전 6개월(2026년 6월 1일~11월 30일) 동안 없는 분이 대상입니다. 응모 없이 사용하면 캐시백은 지급되지 않습니다.",
            },
          },
          {
            "@type": "Question",
            name: "할인받은 결제금액도 전월 실적에 포함되나요?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "카드마다 다릅니다. 우리 카드의정석2 ROUTINE·하나 MOVING카드 ONLINE모드·신한 Deep Oil·KB국민 ALL point·삼성 iD 달달할인·BC 바로 케이뱅크 히든카드는 할인받은 결제도 실적에 포함되지만, KB국민 굿데이는 할인받은 매출 전체가 실적에서 제외되고 삼성 iD SELECT UP은 선택 서비스 할인분만 전액 제외됩니다. 카드 상세의 '실적 인정 조건' 표를 확인하세요.",
            },
          },
          {
            "@type": "Question",
            name: "무이자할부·세금·아파트 관리비는 전월 실적에 들어가나요?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "카드별로 다릅니다. 무이자할부는 롯데 LOCA 365·우리 카드의정석2 ROUTINE·네이버 현대카드 Edition3·BC 바로 케이뱅크 히든카드가 실적에서 제외하고, 그 외 카드는 공식 실적 제외 목록에 없습니다. KB국민 ALL point는 지방세만 제외하고 국세는 실적에 포함합니다. 카드 상세 표의 포함·제외·제외 미명시 표기를 확인하세요.",
            },
          },
        ],
      },
    ],
  };
}

export default function CardsPage() {
  const structuredData = cardsStructuredData();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <p className="border-b border-line bg-paper-deep px-5 py-2 text-center text-[10.5px] sm:text-[12.5px] leading-relaxed text-ink-faint sm:px-8">
        {CARDS_DISCLAIMER}
      </p>

      <SiteHeader homePrefix="/" active="cards" />

      <main>
        {/* 헤더 · 요약 */}
        <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-mint/45 via-paper to-paper">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[-8%] h-[320px] w-[320px] rounded-full bg-sage/60 blur-3xl"
          />
          <div className="relative mx-auto max-w-6xl px-5 pt-5 pb-6 sm:px-8 sm:pt-7 sm:pb-8">
            <nav
              aria-label="breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-[13px] text-ink-faint"
            >
              <Link href="/" className="hover:text-forest">
                홈
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink-soft">금융·카드 피킹률</span>
            </nav>

            <p className="eyebrow mt-4">금융 · 카드 피킹률</p>
            <h1 className="mt-2 max-w-3xl break-keep font-serif text-[1.65rem] leading-[1.24] tracking-[-0.01em] text-ink sm:text-[2.3rem]">
              2026년 12월 신용카드 피킹률 순위 &amp; 신규 발급 캐시백
              <span className="ml-1.5 whitespace-nowrap text-forest">(12/31 마감)</span>
            </h1>
            <p className="mt-3 max-w-3xl break-keep text-[13px] leading-[1.8] text-ink-soft sm:text-[15px]">
              성분·단가 최저가 품목과는 별도로 운영하는 금융 코너입니다. 12월 31일 응모 마감인{" "}
              <strong className="font-medium text-ink">신규 발급 캐시백 {CASHBACK_COUNT}종</strong>과{" "}
              <strong className="font-medium text-ink">소비 패턴별 피킹률 상위 카드</strong>를
              실수령액(캐시백 − 연회비) 기준으로 비교했습니다. 카드마다{" "}
              <strong className="font-medium text-ink">
                할인건·무이자할부·국세/지방세·아파트 관리비·공과금
              </strong>
              이 전월 실적에 잡히는지까지 한눈에 확인하고, ‘✅ 할인건 실적포함’ 필터로 바로 추려 보세요.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-1.5 text-[10.5px] sm:text-[12.5px] text-ink-soft">
              <span className="tnum rounded-full border border-line bg-paper-card px-2.5 py-1">
                {CARDS_AS_OF_LABEL}
              </span>
              <span className="rounded-full border border-forest/25 bg-mint/60 px-2.5 py-1 font-medium text-forest">
                {CARDS_DEADLINE_LABEL}
              </span>
              <span className="rounded-full border border-line bg-paper-card px-2.5 py-1">
                직전 6개월 무실적 조건
              </span>
              <span className="tnum rounded-full border border-line bg-paper-card px-2.5 py-1">
                카드 {CREDIT_CARDS.length}종 비교
              </span>
              <span className="rounded-full border border-line bg-paper-card px-2.5 py-1">
                실적 인정 조건 6항목
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-2 rounded-2xl border border-line-strong bg-paper-card/90 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5">
              <p className="break-keep text-[11.5px] sm:text-[13.5px] leading-relaxed text-ink-soft">
                <span className="font-medium text-forest">📌 {CARDS_UPDATE_NOTICE}</span>
                <span className="block text-[10.5px] sm:text-[12px] text-ink-faint">
                  티스토리 12월 카드 글과 같은 수치로 정리했습니다.
                </span>
              </p>
              <a
                href={CARDS_BLOG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-forest/30 bg-mint/50 px-3.5 py-2 text-[11.5px] sm:text-[13px] font-medium text-forest transition-colors hover:border-forest hover:bg-mint"
              >
                티스토리에서 자세히 보기
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        {/* 정렬·필터 탐색 + 카드 목록 */}
        <div className="pt-5 sm:pt-7">
          <CardExplorer />
        </div>

        {/* 카드 비교 목록 바로 아래 — 블로그 미니 배너 */}
        <div className="mx-auto max-w-6xl px-5 pt-4 sm:px-8">
          <BlogMiniBanner />
        </div>

        {/* 피킹률 계산 안내 */}
        <CardPickingCalculator />

        {/* 소비 패턴별 추천 요약 */}
        <section
          aria-labelledby="pattern-guide-title"
          className="mx-auto max-w-6xl px-5 pb-4 sm:px-8"
        >
          <div className="border-t border-line pt-10">
            <p className="eyebrow">소비 패턴별 추천</p>
            <h2
              id="pattern-guide-title"
              className="mt-4 font-serif text-[1.5rem] leading-tight tracking-[-0.01em] text-ink sm:text-[2rem]"
            >
              내 소비 패턴에 맞는 카드는?
            </h2>
            <p className="mt-3 max-w-2xl break-keep text-[13px] leading-[1.8] text-ink-soft sm:text-[15px]">
              캐시백은 한 번 받고 끝이지만, 피킹률은 앞으로 몇 년간 매달 따라옵니다. 아래 세 갈래 중 내
              지출이 많은 쪽을 고르고, 위 탐색 바의 ‘소비 패턴’ 필터로 해당 카드만 모아 보세요.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {CARD_PATTERN_GUIDE.map((guide) => (
                <div
                  key={guide.id}
                  className="flex flex-col rounded-2xl border border-line bg-paper-card px-4 py-4 sm:px-5 sm:py-5"
                >
                  <h3 className="font-serif text-[17px] sm:text-[20px] text-ink">{guide.title}</h3>
                  <p className="mt-1.5 break-keep text-[11.5px] sm:text-[13px] leading-[1.7] text-ink-faint">
                    {guide.lead}
                  </p>
                  <ul className="mt-3 space-y-2 border-t border-line pt-3 text-[11.5px] sm:text-[13px] leading-[1.65] text-ink-soft">
                    {guide.picks.map((pick) => {
                      const [name, desc] = pick.split(" — ");
                      return (
                        <li key={pick} className="break-keep">
                          <span className="block font-medium text-forest-deep">{name}</span>
                          {desc && <span className="block text-ink-soft">{desc}</span>}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[10.5px] sm:text-[12px] leading-relaxed text-ink-faint">
              ※ 롯데 LOCA LIKIT 1.2는 2026년 7월 31일부터 신규 발급이 중단되어, 지금 발급 가능한 LOCA LIKIT
              1.5 기준으로 안내합니다.
            </p>
          </div>
        </section>

        {/* 주의사항 + 타이밍 팁 */}
        <section aria-labelledby="card-caution-title" className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-14">
          <p className="eyebrow">발급 전 체크리스트</p>
          <h2
            id="card-caution-title"
            className="mt-4 font-serif text-[1.5rem] leading-tight tracking-[-0.01em] text-ink sm:text-[2rem]"
          >
            발급 전 꼭 확인할 4가지 주의사항
          </h2>

          <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {CARD_CAUTIONS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-line bg-paper-card px-4 py-4 sm:px-5 sm:py-5"
              >
                <h3 className="font-serif text-[15.5px] sm:text-[18px] leading-snug text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 break-keep text-[11.5px] sm:text-[13px] leading-[1.8] text-ink-soft">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <p className="eyebrow">발급 타이밍</p>
            <h3 className="mt-3 font-serif text-[1.25rem] leading-tight text-ink sm:text-[1.6rem]">
              연말(12/31) vs 새해(1월 초), 언제 발급하는 게 좋을까?
            </h3>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
              {CARD_TIMING_TIPS.map((tip) => (
                <div
                  key={tip.title}
                  className="rounded-2xl border border-line bg-paper-card px-4 py-4 sm:px-5"
                >
                  <h4 className="font-serif text-[14.5px] sm:text-[16.5px] leading-snug text-forest-deep">
                    {tip.title}
                  </h4>
                  <p className="mt-2 break-keep text-[11.5px] sm:text-[13px] leading-[1.75] text-ink-soft">
                    {tip.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 단종·기존 보유자 참고 */}
        <section aria-labelledby="discontinued-card-title" className="mx-auto max-w-6xl px-5 pb-10 sm:px-8">
          <div className="border-t border-line pt-10">
            <p className="eyebrow">단종 · 기존 보유자 참고</p>
            <h2
              id="discontinued-card-title"
              className="mt-4 font-serif text-[1.5rem] leading-tight tracking-[-0.01em] text-ink sm:text-[2rem]"
            >
              신규 발급이 중단된 카드
            </h2>
            <p className="mt-3 max-w-2xl break-keep text-[13px] leading-[1.8] text-ink-soft sm:text-[15px]">
              아래 카드는 신규 발급(또는 유효기간 연장)이 중단된 카드입니다. 위 발급 순위·캐시백 비교에는 넣지
              않았고, 이미 가지고 계신 분들이 조건을 확인할 수 있도록 상세 스펙과 실적 인정 조건만 정리했습니다.
            </p>

            <div className="mt-6 grid gap-3 lg:grid-cols-2">
              {DISCONTINUED_CARDS.map((card) => (
                <article
                  key={card.id}
                  id={`card-${card.id}`}
                  className="flex flex-col rounded-2xl border border-line bg-paper-card px-4 py-4 sm:px-5 sm:py-5"
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10.5px] sm:text-[12.5px] tracking-wide text-ink-faint">
                      {card.issuer}
                    </span>
                    {card.brand && (
                      <span className="whitespace-nowrap rounded-full border border-line bg-paper px-2 py-[1px] text-[9.5px] sm:text-[11px] text-ink-soft">
                        {card.brand}
                      </span>
                    )}
                    <span className="whitespace-nowrap rounded-full border border-amber-line bg-amber-soft/70 px-2 py-[1px] text-[9.5px] sm:text-[11px] font-medium text-clay">
                      단종 · {card.availability}
                    </span>
                  </div>

                  <h3 className="mt-1.5 font-serif text-[18px] sm:text-[21px] leading-snug text-ink">
                    {card.name}
                  </h3>
                  <p className="mt-1 break-keep text-[11.5px] sm:text-[13px] leading-[1.65] text-ink-soft">
                    {card.headline}
                  </p>
                  <p className="mt-1.5 text-[10px] sm:text-[12px] text-ink-faint">
                    전월 실적: {card.spendRequirement} · 연회비 {card.annualFeeLabel}
                  </p>

                  <ul className="mt-3 space-y-1.5 border-t border-line pt-3 text-[11.5px] sm:text-[13px] leading-[1.7] text-ink-soft">
                    {card.benefits.map((benefit) => (
                      <li key={benefit} className="flex gap-1.5">
                        <span aria-hidden="true" className="mt-[3px] shrink-0 text-forest">
                          ·
                        </span>
                        <span className="break-keep">{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3 rounded-xl border border-line bg-paper-deep/30 px-3 py-2.5">
                    <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.14em] text-forest">
                      전월 실적 인정 조건
                    </p>
                    <div className="mt-2">
                      <PerformanceCriteriaGrid criteria={card.performance} showLegend={false} />
                    </div>
                  </div>

                  {card.caveat && (
                    <p className="mt-2 break-keep rounded-xl border border-amber-line bg-amber-soft/60 px-3 py-2 text-[10.5px] sm:text-[12.5px] text-clay">
                      참고 · {card.caveat}
                    </p>
                  )}

                  <div className="mt-3">
                    <a
                      href={card.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={card.applyNote}
                      className="inline-flex items-center gap-1 rounded-full border border-line-strong bg-paper px-3 py-1.5 text-[11px] sm:text-[12.5px] text-ink-soft transition-colors hover:border-forest hover:text-forest"
                    >
                      {card.applyLabel}
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-3 text-[10.5px] sm:text-[12px] leading-relaxed text-ink-faint">
              {CARDS_PERFORMANCE_BASIS}
            </p>
          </div>
        </section>

        {/* 바로가기 링크 */}
        <section aria-labelledby="card-links-title" className="mx-auto max-w-6xl px-5 pb-10 sm:px-8">
          <div className="rounded-2xl border border-line bg-paper-card px-4 py-6 sm:px-6 sm:py-7">
            <p className="eyebrow">바로가기</p>
            <h2
              id="card-links-title"
              className="mt-3 font-serif text-[1.35rem] leading-snug text-ink sm:text-[1.7rem]"
            >
              카드 신청 · 12월 캐시백 이벤트 바로가기
            </h2>
            <p className="mt-2 text-[11.5px] sm:text-[13px] leading-relaxed text-ink-faint">
              12월 캐시백 이벤트와 카드별 혜택은 아래 공식 페이지에서 최신 조건을 확인할 수 있습니다.
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {CARD_APPLY_CHANNELS.map((channel) => (
                <a
                  key={channel.name}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-2 rounded-xl border border-line bg-paper px-3.5 py-3 transition-colors hover:border-forest hover:bg-mint/30"
                >
                  <span className="min-w-0">
                    <span className="block text-[12.5px] sm:text-[14px] font-medium text-ink group-hover:text-forest">
                      {channel.name}
                    </span>
                    <span className="mt-0.5 block break-keep text-[10.5px] sm:text-[12px] leading-snug text-ink-faint">
                      {channel.note}
                    </span>
                  </span>
                  <span aria-hidden="true" className="shrink-0 text-[12px] text-forest">
                    ↗
                  </span>
                </a>
              ))}
            </div>
            <p className="mt-4 text-[10px] sm:text-[11.5px] leading-relaxed text-ink-faint">
              {CARDS_PICKING_BASIS}
            </p>
            <p className="mt-1 text-[10px] sm:text-[11.5px] leading-relaxed text-ink-faint">
              {CARDS_CASHBACK_BASIS}
            </p>
          </div>
        </section>

        {/* 티스토리 블로그 연결 */}
        <section className="mx-auto max-w-6xl px-5 pb-10 sm:px-8">
          <div className="flex flex-col gap-3 rounded-2xl border border-forest/20 bg-mint/35 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6 sm:py-6">
            <div className="min-w-0">
              <p className="text-[10px] sm:text-[12px] font-medium tracking-[0.16em] text-forest">
                순수픽 블로그 · 참고 글
              </p>
              <p className="mt-1.5 break-keep font-serif text-[15px] leading-snug text-forest-deep sm:text-[19px]">
                {CARDS_BLOG_TITLE}
              </p>
              <p className="mt-1.5 text-[11px] sm:text-[13px] leading-relaxed text-ink-soft">
                이 페이지의 수치와 같은 기준으로 정리한 12월 카드 글에서 주의사항과 발급 타이밍을 더 자세히
                볼 수 있습니다. (티스토리 vsil0lisv.tistory.com)
              </p>
            </div>
            <a
              href={CARDS_BLOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-forest px-4 py-2.5 text-[12px] sm:text-[13.5px] font-medium text-paper transition-colors hover:bg-forest-deep"
            >
              티스토리 카드 글 보기
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        {/* 홈으로 */}
        <section className="border-t border-line bg-forest-deep">
          <div className="mx-auto max-w-4xl px-5 py-12 text-center sm:px-8 lg:py-16">
            <p className="text-[10px] sm:text-[12px] tracking-[0.32em] text-mint/60">
              {SITE_NAME}의 다른 코너
            </p>
            <p className="mt-5 font-serif text-[1.3rem] leading-[1.6] text-paper sm:text-[1.7rem]">
              성분과 함량을 따지는
              <br />
              <span className="text-mint">성분·단가 최저가 비교</span>도 함께 보세요.
            </p>
            <Link
              href="/#catalog"
              className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-paper px-5 py-2.5 text-[12.5px] sm:text-[14.5px] font-medium text-forest-deep transition-transform hover:translate-y-[-1px]"
            >
              성분·단가 비교 품목 보기 →
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter homePrefix="/" />
    </>
  );
}
