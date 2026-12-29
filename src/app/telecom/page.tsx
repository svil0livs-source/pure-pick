import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import TelecomExplorer from "@/components/TelecomExplorer";
import TelecomSimulator from "@/components/TelecomSimulator";
import { SITE_NAME, SITE_URL } from "@/data/site";
import {
  MVNO_PLANS,
  TELECOM_AS_OF_LABEL,
  TELECOM_CARDS,
  TELECOM_CARD_BASIS,
  TELECOM_DISCLAIMER,
  TELECOM_MVNO_BASIS,
  TELECOM_OFFICIAL_LINKS,
  TELECOM_PAGE_PATH,
  TELECOM_TIPS,
  TELECOM_UPDATE_NOTICE,
  mvnoMonthlyAvg,
  rankMvnoPlans,
  rankTelecomCards,
} from "@/data/telecom";

const PAGE_TITLE = "2026년 12월 통신비 제휴카드 실할인 순위 · 알뜰폰 프로모션 요금제 비교";
const PAGE_DESCRIPTION =
  "2026년 12월 29일 기준 통신비 제휴카드 12종을 연회비 차감 실할인액과 피킹률로, 알뜰폰 프로모션 요금제 12종을 12·24개월 월평균 실부담으로 비교합니다. 통신사·전월 실적·데이터 구간 필터와 통신비 절약 시뮬레이터까지.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "통신비 할인 카드",
    "통신비 제휴카드",
    "알뜰폰 요금제 추천",
    "알뜰폰 프로모션",
    "통신요금 할인 카드",
    "SKT 제휴카드",
    "KT 제휴카드",
    "LG U+ 제휴카드",
    "알뜰폰 전용 카드",
    "통신비 절약",
    "2026년 12월 알뜰폰",
  ],
  alternates: { canonical: TELECOM_PAGE_PATH },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: `${SITE_URL}${TELECOM_PAGE_PATH}`,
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

function won(value: number): string {
  return Math.round(value).toLocaleString("ko-KR");
}

function telecomStructuredData() {
  const pageUrl = `${SITE_URL}${TELECOM_PAGE_PATH}`;
  const cardRanking = rankTelecomCards("all", 500000).filter((item) => item.tier);
  const mvnoRanking = rankMvnoPlans("all", 12);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "통신비 제휴할인", item: pageUrl },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#telecom-cards`,
        name: "2026년 12월 통신비 제휴카드 실할인 순위",
        description:
          "전월 실적 50만 원 기준, 연회비 ÷ 12를 차감한 진짜 월 체감 할인액 순으로 정리한 통신비 제휴카드 목록입니다.",
        numberOfItems: cardRanking.length,
        itemListElement: cardRanking.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${item.card.issuer} ${item.card.name}`,
          description: `월 할인 ${won(item.tier?.monthly ?? 0)}원 − 연회비 월 ${won(item.card.annualFee / 12)}원 = 진짜 월 체감 할인 ${won(item.net)}원 (피킹률 ${item.rate.toFixed(2)}%)`,
        })),
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#mvno-plans`,
        name: "2026년 12월 알뜰폰 프로모션 요금제 12개월 월평균 실부담 순위",
        description:
          "프로모션 개월이 지난 뒤 정상 요금까지 반영한 12개월 월평균 실부담 순으로 정리한 알뜰폰 요금제 목록입니다.",
        numberOfItems: mvnoRanking.length,
        itemListElement: mvnoRanking.map((plan, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${plan.carrier} ${plan.name}`,
          description: `${plan.dataLabel} · ${plan.promoTypeLabel} ${won(plan.promoPrice)}원 → 12개월 월평균 ${won(mvnoMonthlyAvg(plan, 12))}원`,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "통신비 제휴카드 실할인액은 어떻게 계산하나요?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "진짜 월 체감 할인액 = 월 할인액 − (연회비 ÷ 12)이고, 피킹률(%) = (월 할인 − 연회비 ÷ 12) ÷ 전월 실적 × 100입니다. 예를 들어 전월 50만 원, 월 할인 2만 9,000원, 연회비 2만 원인 카드는 29,000 − 1,667 = 월 28,333원(연 34만 원)입니다.",
            },
          },
          {
            "@type": "Question",
            name: "알뜰폰 12개월·24개월 월평균 실부담은 어떻게 계산하나요?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "예: 프로모션 7개월 월 990원, 8개월째부터 33,000원인 요금제의 12개월 월평균은 (990×7 + 33,000×5) ÷ 12 = 14,328원, 24개월 월평균은 (990×7 + 33,000×17) ÷ 24 = 23,664원입니다. 유심비·eSIM 발급비·가입비는 넣지 않았습니다.",
            },
          },
          {
            "@type": "Question",
            name: "통신사 제휴카드 프로모션이 끝나면 할인은 얼마나 남나요?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "카드마다 다릅니다. SKT-현대카드M Edition3(통신할인형2.0)은 첫 할인월부터 24개월 뒤 통신요금 할인이 0원이 되고 M포인트 적립으로 전환됩니다. LG U+ X LOCA 롯데카드는 25개월부터 6,000~10,000원, LG U+ FAMILY 하나카드는 25개월부터 15%로 내려가고, KT 가족만족 DC 신한카드·T-economy KB국민카드·신한 Mr.Life·롯데 LOCA 365는 상시 할인입니다.",
            },
          },
          {
            "@type": "Question",
            name: "알뜰폰은 어떤 카드로 할인받나요?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "KT 알뜰폰은 KT 마이알뜰폰 BC 바로카드(30만 원 8,000원·70만 원 15,000원), U+ 알뜰폰은 U+알뜰폰 파트너스 삼성카드(30만 원 17,000원~120만 원 22,000원), 삼성 iD ON은 SK텔링크·KT스카이라이프·KT M모바일·헬로모바일·미디어로그 5개 사업자의 요금을 할인합니다. Mr.Life·LOCA 365와 통신 3사 제휴카드는 알뜰폰 요금을 할인하지 않습니다.",
            },
          },
        ],
      },
    ],
  };
}

export default function TelecomPage() {
  const structuredData = telecomStructuredData();

  // 안내 문구용 — 데이터에서 바로 계산해 숫자가 어긋나지 않게 한다
  const bestAt30 = rankTelecomCards("all", 300000).find((item) => item.tier);
  const bestAt50 = rankTelecomCards("all", 500000).find((item) => item.tier);
  const bestMvno12 = rankMvnoPlans("large", 12)[0];
  const bestMvno24 = rankMvnoPlans("large", 24)[0];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <p className="border-b border-line bg-paper-deep px-5 py-2 text-center text-[10.5px] sm:text-[12.5px] leading-relaxed text-ink-faint sm:px-8">
        {TELECOM_DISCLAIMER}
      </p>

      <SiteHeader homePrefix="/" active="telecom" />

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
              <span className="text-ink-soft">통신비 제휴할인</span>
            </nav>

            <p className="eyebrow mt-4">생활비 · 통신비 제휴할인</p>
            <h1 className="mt-2 max-w-3xl break-keep font-serif text-[1.65rem] leading-[1.24] tracking-[-0.01em] text-ink sm:text-[2.3rem]">
              2026년 12월 통신비 제휴카드 실할인 순위 &amp; 알뜰폰 프로모션 요금제
            </h1>
            <p className="mt-3 max-w-3xl break-keep text-[13px] leading-[1.8] text-ink-soft sm:text-[15px]">
              통신비 제휴카드는{" "}
              <strong className="font-medium text-ink">연회비를 12로 나눠 뺀 진짜 월 체감 할인액</strong>과
              피킹률로, 알뜰폰 프로모션 요금제는{" "}
              <strong className="font-medium text-ink">12·24개월 월평균 실부담</strong>으로 비교했습니다.
              프로모션 기간이 끝난 뒤의 기본 할인·정상 요금까지 반영해, 초기 몇 달만 싼 카드·요금제를 가려냅니다.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-1.5 text-[10.5px] sm:text-[12.5px] text-ink-soft">
              <span className="tnum rounded-full border border-line bg-paper-card px-2.5 py-1">
                {TELECOM_AS_OF_LABEL}
              </span>
              <span className="tnum rounded-full border border-forest/25 bg-mint/60 px-2.5 py-1 font-medium text-forest">
                제휴카드 {TELECOM_CARDS.length}종
              </span>
              <span className="tnum rounded-full border border-line bg-paper-card px-2.5 py-1">
                알뜰폰 프로모션 {MVNO_PLANS.length}종
              </span>
              <span className="rounded-full border border-line bg-paper-card px-2.5 py-1">
                연회비 차감 실할인
              </span>
              <span className="rounded-full border border-line bg-paper-card px-2.5 py-1">
                12·24개월 월평균
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-2 rounded-2xl border border-line-strong bg-paper-card/90 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5">
              <p className="break-keep text-[11.5px] sm:text-[13.5px] leading-relaxed text-ink-soft">
                <span className="font-medium text-forest">📌 {TELECOM_UPDATE_NOTICE}</span>
                <span className="block text-[10.5px] sm:text-[12px] text-ink-faint">
                  카드사 공식 안내(2026년 12월 프로모션)와 알뜰폰 사업자 공식 요금을 2026-12-29에 확인했습니다.
                </span>
              </p>
              <a
                href="#telecom-simulator"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-forest/30 bg-mint/50 px-3.5 py-2 text-[11.5px] sm:text-[13px] font-medium text-forest transition-colors hover:border-forest hover:bg-mint"
              >
                내 통신비로 절약액 계산해 보기
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* ① 제휴카드 · ② 알뜰폰 탐색 (탭) */}
        <div className="pt-5 sm:pt-7">
          <TelecomExplorer />
        </div>

        {/* ③ 통신비 절약 시뮬레이터 */}
        <TelecomSimulator />

        {/* 통신비 줄이는 순서 */}
        <section
          aria-labelledby="telecom-order-title"
          className="mx-auto max-w-6xl px-5 pb-4 sm:px-8"
        >
          <div className="border-t border-line pt-10">
            <p className="eyebrow">통신비 줄이는 순서</p>
            <h2
              id="telecom-order-title"
              className="mt-4 font-serif text-[1.5rem] leading-tight tracking-[-0.01em] text-ink sm:text-[2rem]"
            >
              요금제를 바꾸기 전에, 이 순서로 따져보세요
            </h2>
            <p className="mt-3 max-w-2xl break-keep text-[13px] leading-[1.8] text-ink-soft sm:text-[15px]">
              카드 할인은 이미 받고 있는 요금할인 위에 더해집니다. 순서를 바꾸면 같은 조건에서도 절약액이
              달라집니다.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="flex flex-col rounded-2xl border border-line bg-paper-card px-4 py-4 sm:px-5 sm:py-5">
                <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.18em] text-forest">
                  STEP 01
                </p>
                <h3 className="mt-1.5 font-serif text-[17px] sm:text-[20px] text-ink">
                  약정·선택약정부터 챙기기
                </h3>
                <p className="mt-2 break-keep text-[11.5px] sm:text-[13px] leading-[1.75] text-ink-soft">
                  약정이 끝난 폰이거나 자급제폰이라면 선택약정 25% 요금할인을 먼저 신청하세요. 카드·제휴
                  할인은 선택약정과 가족 결합이 끝난 요금 위에 더해집니다.
                </p>
              </div>

              <div className="flex flex-col rounded-2xl border border-line bg-paper-card px-4 py-4 sm:px-5 sm:py-5">
                <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.18em] text-forest">
                  STEP 02
                </p>
                <h3 className="mt-1.5 font-serif text-[17px] sm:text-[20px] text-ink">
                  통신사 제휴카드로 자동이체 옮기기
                </h3>
                <p className="mt-2 break-keep text-[11.5px] sm:text-[13px] leading-[1.75] text-ink-soft">
                  요금제를 바꾸지 않고 통신비만 줄이려면 통신사 제휴카드가 확실합니다. 전월 실적 30만 원
                  구간에서는{" "}
                  <span className="font-medium text-ink">
                    {bestAt30 ? `${bestAt30.card.name}(월 ${won(bestAt30.net)}원)` : "—"}
                  </span>
                  , 50만 원 구간에서는{" "}
                  <span className="font-medium text-ink">
                    {bestAt50 ? `${bestAt50.card.name}(월 ${won(bestAt50.net)}원)` : "—"}
                  </span>
                  이 실할인 1위입니다.
                </p>
              </div>

              <div className="flex flex-col rounded-2xl border border-line bg-paper-card px-4 py-4 sm:px-5 sm:py-5">
                <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.18em] text-forest">
                  STEP 03
                </p>
                <h3 className="mt-1.5 font-serif text-[17px] sm:text-[20px] text-ink">
                  알뜰폰 이동은 할인 종료일을 정하고
                </h3>
                <p className="mt-2 break-keep text-[11.5px] sm:text-[13px] leading-[1.75] text-ink-soft">
                  알뜰폰은 첫 7개월 요금이 가장 낮고 8개월째 요금이 오릅니다. 대용량 71GB+ 기준 12개월
                  월평균 1위는{" "}
                  <span className="font-medium text-ink">
                    {bestMvno12.carrier} {bestMvno12.name}({won(mvnoMonthlyAvg(bestMvno12, 12))}원)
                  </span>
                  , 24개월 월평균 1위는{" "}
                  <span className="font-medium text-ink">
                    {bestMvno24.carrier} {bestMvno24.name}({won(mvnoMonthlyAvg(bestMvno24, 24))}원)
                  </span>
                  입니다. 오래 쓸수록 12·24개월 할인형이나 평생 할인형이 유리합니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 주의사항 */}
        <section aria-labelledby="telecom-tip-title" className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-14">
          <p className="eyebrow">가입 전 체크리스트</p>
          <h2
            id="telecom-tip-title"
            className="mt-4 font-serif text-[1.5rem] leading-tight tracking-[-0.01em] text-ink sm:text-[2rem]"
          >
            제휴카드·알뜰폰, 놓치기 쉬운 6가지
          </h2>

          <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {TELECOM_TIPS.map((item) => (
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
        </section>

        {/* 공식 확인처 */}
        <section aria-labelledby="telecom-links-title" className="mx-auto max-w-6xl px-5 pb-10 sm:px-8">
          <div className="rounded-2xl border border-line bg-paper-card px-4 py-6 sm:px-6 sm:py-7">
            <p className="eyebrow">바로가기</p>
            <h2
              id="telecom-links-title"
              className="mt-3 font-serif text-[1.35rem] leading-snug text-ink sm:text-[1.7rem]"
            >
              통신사 제휴카드 · 알뜰폰 공식 확인처
            </h2>
            <p className="mt-2 text-[11.5px] sm:text-[13px] leading-relaxed text-ink-faint">
              카드 프로모션과 알뜰폰 요금은 매월 바뀝니다. 가입·발급 전 아래 공식 페이지에서 최신 조건을
              확인하세요.
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {TELECOM_OFFICIAL_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-2 rounded-xl border border-line bg-paper px-3.5 py-3 transition-colors hover:border-forest hover:bg-mint/30"
                >
                  <span className="min-w-0">
                    <span className="block text-[12.5px] sm:text-[14px] font-medium text-ink group-hover:text-forest">
                      {link.name}
                    </span>
                    <span className="mt-0.5 block break-keep text-[10.5px] sm:text-[12px] leading-snug text-ink-faint">
                      {link.note}
                    </span>
                  </span>
                  <span aria-hidden="true" className="shrink-0 text-[12px] text-forest">
                    ↗
                  </span>
                </a>
              ))}
            </div>
            <p className="mt-4 text-[10px] sm:text-[11.5px] leading-relaxed text-ink-faint">
              {TELECOM_CARD_BASIS}
            </p>
            <p className="mt-1 text-[10px] sm:text-[11.5px] leading-relaxed text-ink-faint">
              {TELECOM_MVNO_BASIS}
            </p>
          </div>
        </section>

        {/* 다른 코너 */}
        <section className="border-t border-line bg-forest-deep">
          <div className="mx-auto max-w-4xl px-5 py-12 text-center sm:px-8 lg:py-16">
            <p className="text-[10px] sm:text-[12px] tracking-[0.32em] text-mint/60">
              {SITE_NAME}의 다른 코너
            </p>
            <p className="mt-5 font-serif text-[1.3rem] leading-[1.6] text-paper sm:text-[1.7rem]">
              신용카드 피킹률과
              <br />
              <span className="text-mint">성분·단가 최저가 비교</span>도 함께 보세요.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              <Link
                href="/cards"
                className="inline-flex items-center gap-1.5 rounded-full bg-paper px-5 py-2.5 text-[12.5px] sm:text-[14.5px] font-medium text-forest-deep transition-transform hover:translate-y-[-1px]"
              >
                💳 카드 피킹률 보기 →
              </Link>
              <Link
                href="/#catalog"
                className="inline-flex items-center gap-1.5 rounded-full border border-paper/30 px-5 py-2.5 text-[12.5px] sm:text-[14.5px] font-medium text-paper transition-colors hover:bg-paper/10"
              >
                성분·단가 비교 품목 보기 →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter homePrefix="/" />
    </>
  );
}
