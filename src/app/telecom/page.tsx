import type { Metadata } from "next";
import Link from "next/link";
import { BlogMiniBanner } from "@/components/BlogBanner";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import TelecomExplorer, { type TelecomTabId } from "@/components/TelecomExplorer";
import TelecomSimulator from "@/components/TelecomSimulator";
import { SITE_NAME, SITE_URL } from "@/data/site";
import {
  BUNDLE_CARRIER_LABEL,
  CARRIER_PLANS,
  INTERNET_BUNDLES,
  MVNO_PLANS,
  TELECOM_AS_OF_LABEL,
  TELECOM_CARDS,
  TELECOM_CARD_BASIS,
  TELECOM_DISCLAIMER,
  TELECOM_BUNDLE_BASIS,
  TELECOM_MVNO_BASIS,
  TELECOM_OFFICIAL_LINKS,
  TELECOM_PAGE_PATH,
  TELECOM_PLAN_BASIS,
  TELECOM_TIPS,
  TELECOM_UPDATE_NOTICE,
  bundleNetMonthly,
  bundleNetTotal,
  mvnoMonthlyAvg,
  planMonthlyWithContract,
  rankCarrierPlans,
  rankMvnoPlans,
  rankTelecomCards,
} from "@/data/telecom";

const PAGE_TITLE = "2026년 12월 통신비 비교 — 일반·알뜰폰 요금제, 제휴카드, 인터넷+TV 결합 실익";
const PAGE_DESCRIPTION =
  "2026년 12월 29일 기준 SKT·KT·LG U+ 일반 요금제와 온라인 다이렉트 요금제(선택약정 25% 적용가), 알뜰폰 프로모션 요금제 12종, 통신비 제휴카드 12종, 인터넷+TV 결합 12종을 36개월 총액 − 사은품으로 비교합니다. 현금 사은품 70~80만 원 경품고시제 팩트체크와 통신비 절약 시뮬레이터까지.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "통신비 비교",
    "통신비 절약",
    "일반 통신사 요금제",
    "SKT 요금제",
    "KT 요금제",
    "LG U+ 요금제",
    "다이렉트 요금제",
    "선택약정 25%",
    "알뜰폰 요금제 추천",
    "알뜰폰 프로모션",
    "통신비 제휴카드",
    "통신요금 할인 카드",
    "인터넷 TV 결합",
    "인터넷 사은품",
    "경품고시제",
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
  const planRanking = rankCarrierPlans("all", "all", true).slice(0, 12);
  const bundleRanking = [...INTERNET_BUNDLES].sort(
    (a, b) => bundleNetMonthly(a) - bundleNetMonthly(b),
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "통신비 비교", item: pageUrl },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#carrier-plans`,
        name: "2026년 12월 SKT·KT·LG U+ 일반·다이렉트 요금제 월 실부담 순위",
        description:
          "일반 요금제는 선택약정 25% 적용 후 월 요금, 온라인 전용 다이렉트 요금제는 무약정 정가 기준으로 정리한 목록입니다.",
        numberOfItems: planRanking.length,
        itemListElement: planRanking.map((plan, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${plan.carrier === "skt" ? "SKT" : plan.carrier === "kt" ? "KT" : "LG U+"} ${plan.name}`,
          description: `${plan.dataLabel} · 정가 월 ${won(plan.monthlyFee)}원${
            plan.contractFee != null
              ? ` · 선택약정 25% 월 ${won(plan.contractFee)}원`
              : " · 온라인 전용 무약정(선택약정 불가)"
          }`,
        })),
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
        "@type": "ItemList",
        "@id": `${pageUrl}#internet-bundles`,
        name: "2026년 12월 인터넷+TV 결합 36개월 총액 − 사은품 진짜 월 체감 요금 순위",
        description:
          "SK브로드밴드·KT·LG U+ 인터넷+TV 3년 약정 월 요금에 36개월을 곱하고 경품고시 상한 기준 사은품을 빼서 36으로 나눈 진짜 월 체감 요금 순입니다.",
        numberOfItems: bundleRanking.length,
        itemListElement: bundleRanking.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${BUNDLE_CARRIER_LABEL[item.carrier]} ${item.internetName} + ${item.tvName}`,
          description: `월 ${won(item.monthlyFee)}원 · 36개월 ${won(item.monthlyFee * 36)}원 − 사은품 ${won(item.giftCap)}원 = ${won(bundleNetTotal(item))}원 (월 ${won(bundleNetMonthly(item))}원)`,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "선택약정 25% 할인가와 온라인 다이렉트 요금제 중 어느 쪽이 싼가요?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "데이터 구간마다 다릅니다. 2026년 12월 기준 소량(6~15GB)은 LG U+ 너겟26 월 26,000원, 중간(20~150GB)은 KT 요고 38 월 38,000원, 무제한은 LG U+ 너겟59 월 59,000원이 가장 낮았습니다. 다만 일반 요금제는 휴대폰 구매 시 단말 지원금과 가족결합·제휴카드 할인을 함께 받을 수 있어 단말 지원금까지 합친 총액으로 비교해야 합니다. 온라인 다이렉트(다이렉트5G·요고·너겟)는 약정이 없는 대신 선택약정 25%와 단말 지원금을 받을 수 없습니다.",
            },
          },
          {
            "@type": "Question",
            name: "인터넷+TV 결합의 ‘진짜 월 체감 요금’은 어떻게 계산하나요?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "(인터넷+TV 3년 약정 월 요금 × 36 − 사은품) ÷ 36입니다. 예를 들어 LG U+ 100M+U+tv 실속형(월 39,600원)에 경품고시 상한 기준 사은품 47만 원을 넣으면 (39,600×36 − 470,000) ÷ 36 = 월 26,544원, 3년 실부담 955,600원입니다. 1G·고가 TV 조합에 현금 70만 원을 받아도 3년 실부담이 더 높을 수 있습니다.",
            },
          },
          {
            "@type": "Question",
            name: "현금 사은품 70~80만 원을 주겠다는데 받아도 되나요?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "방송미디어통신위원회 경품고시는 고정 상한을 정하지 않지만, 사업자 평균 경품액의 ±15%를 벗어난 차별 지급을 금지하고 현금 지급은 부당 차별로 추정합니다. 2026년 12월 인터넷+TV 사은품 상단은 45~47만 원대라 70~80만 원대 광고는 제휴카드 청구할인·상품권·가전·휴대폰 지원금을 합산했거나 고시 범위를 넘는 값일 수 있습니다. 사전승낙서·보증보험, 지급일·조건의 서면 확인이 필요합니다.",
            },
          },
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

export default async function TelecomPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string | string[] }>;
}) {
  const structuredData = telecomStructuredData();
  const resolvedParams = await searchParams;
  const rawTab = Array.isArray(resolvedParams.tab) ? resolvedParams.tab[0] : resolvedParams.tab;
  const initialTab: TelecomTabId =
    rawTab === "cards" || rawTab === "mvno" || rawTab === "bundle" || rawTab === "plans"
      ? rawTab
      : "plans";

  // 안내 문구용 — 데이터에서 바로 계산해 숫자가 어긋나지 않게 한다
  const bestAt30 = rankTelecomCards("all", 300000).find((item) => item.tier);
  const bestAt50 = rankTelecomCards("all", 500000).find((item) => item.tier);
  const bestMvno12 = rankMvnoPlans("large", 12)[0];
  const bestMvno24 = rankMvnoPlans("large", 24)[0];
  const cheapestPlan = rankCarrierPlans("all", "all", true)[0];
  const cheapestBundle = [...INTERNET_BUNDLES].sort(
    (a, b) => bundleNetMonthly(a) - bundleNetMonthly(b),
  )[0];
  const priciestBundle = [...INTERNET_BUNDLES].sort((a, b) => b.monthlyFee - a.monthlyFee)[0];
  const priciestWith70 = bundleNetTotal(priciestBundle, 700000);
  const bundleGap = priciestWith70 - bundleNetTotal(cheapestBundle);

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
              <span className="text-ink-soft">통신비 비교</span>
            </nav>

            <p className="eyebrow mt-4">생활비 · 📱 통신비 비교</p>
            <h1 className="mt-2 max-w-3xl break-keep font-serif text-[1.65rem] leading-[1.24] tracking-[-0.01em] text-ink sm:text-[2.3rem]">
              2026년 12월 통신비 비교 — 일반·알뜰폰 요금, 제휴카드, 인터넷+TV 결합
            </h1>
            <p className="mt-3 max-w-3xl break-keep text-[13px] leading-[1.8] text-ink-soft sm:text-[15px]">
              SKT·KT·LG U+ 일반 요금제는{" "}
              <strong className="font-medium text-ink">선택약정 25% 적용가</strong>와 온라인 무약정 다이렉트를 같은
              줄에 놓고, 알뜰폰은{" "}
              <strong className="font-medium text-ink">12·24개월 월평균 실부담</strong>으로, 통신비 제휴카드는{" "}
              <strong className="font-medium text-ink">연회비를 뺀 진짜 월 체감 할인액</strong>으로 비교했습니다.
              인터넷+TV 결합은{" "}
              <strong className="font-medium text-ink">36개월 총 요금 − 사은품</strong>을 36으로 나눈 진짜 월 체감
              요금으로 따지고, 현금 70~80만 원 사은품이 왜 조심해야 할지도 정리했습니다.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-1.5 text-[10.5px] sm:text-[12.5px] text-ink-soft">
              <span className="tnum rounded-full border border-line bg-paper-card px-2.5 py-1">
                {TELECOM_AS_OF_LABEL}
              </span>
              <span className="tnum rounded-full border border-forest/25 bg-mint/60 px-2.5 py-1 font-medium text-forest">
                일반 요금제 {CARRIER_PLANS.length}종
              </span>
              <span className="tnum rounded-full border border-line bg-paper-card px-2.5 py-1">
                알뜰폰 {MVNO_PLANS.length}종
              </span>
              <span className="tnum rounded-full border border-line bg-paper-card px-2.5 py-1">
                제휴카드 {TELECOM_CARDS.length}종
              </span>
              <span className="tnum rounded-full border border-line bg-paper-card px-2.5 py-1">
                인터넷+TV {INTERNET_BUNDLES.length}종
              </span>
              <span className="rounded-full border border-line bg-paper-card px-2.5 py-1">
                선택약정 25% 반영
              </span>
              <span className="rounded-full border border-line bg-paper-card px-2.5 py-1">
                36개월 총액 − 사은품
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-2 rounded-2xl border border-line-strong bg-paper-card/90 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5">
              <p className="break-keep text-[11.5px] sm:text-[13.5px] leading-relaxed text-ink-soft">
                <span className="font-medium text-forest">📌 {TELECOM_UPDATE_NOTICE}</span>
                <span className="block text-[10.5px] sm:text-[12px] text-ink-faint">
                  통신사 요금제·제휴카드·알뜰폰 공식 요금과 인터넷+TV 판매점 요금을 2026-12-29에 확인했습니다.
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

        {/* 1. 일반 통신사 요금 · 2. 알뜰폰 · 3. 제휴카드 · 4. 인터넷+TV 결합 탐색 (탭) */}
        <div className="pt-5 sm:pt-7">
          <TelecomExplorer initialTab={initialTab} />
        </div>

        {/* 통신비 비교 목록 바로 아래 — 블로그 미니 배너 */}
        <div className="mx-auto max-w-6xl px-5 pt-4 sm:px-8">
          <BlogMiniBanner />
        </div>

        {/* 통신비 절약 시뮬레이터 */}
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

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col rounded-2xl border border-line bg-paper-card px-4 py-4 sm:px-5 sm:py-5">
                <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.18em] text-forest">
                  STEP 01
                </p>
                <h3 className="mt-1.5 font-serif text-[17px] sm:text-[20px] text-ink">
                  일반 요금제 vs 다이렉트부터
                </h3>
                <p className="mt-2 break-keep text-[11.5px] sm:text-[13px] leading-[1.75] text-ink-soft">
                  약정이 끝난 폰이거나 자급제폰이라면 선택약정 25% 요금할인을 먼저 챙기고, 같은 데이터
                  구간의 온라인 다이렉트와 비교하세요. 지금 필터 기준 최저는{" "}
                  <span className="font-medium text-ink">
                    {cheapestPlan
                      ? `${cheapestPlan.carrier === "skt" ? "SKT" : cheapestPlan.carrier === "kt" ? "KT" : "LG U+"} ${cheapestPlan.name} 월 ${won(planMonthlyWithContract(cheapestPlan, true))}원`
                      : "—"}
                  </span>
                  입니다.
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

              <div className="flex flex-col rounded-2xl border border-amber-line bg-amber-soft/35 px-4 py-4 sm:px-5 sm:py-5">
                <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.18em] text-clay">
                  STEP 04
                </p>
                <h3 className="mt-1.5 font-serif text-[17px] sm:text-[20px] text-ink">
                  인터넷+TV는 사은품보다 3년 총액
                </h3>
                <p className="mt-2 break-keep text-[11.5px] sm:text-[13px] leading-[1.75] text-ink-soft">
                  가장 저렴한 조합은{" "}
                  <span className="font-medium text-ink">
                    {BUNDLE_CARRIER_LABEL[cheapestBundle.carrier]} {cheapestBundle.speedLabel} +{" "}
                    {cheapestBundle.tvName}(월 {won(bundleNetMonthly(cheapestBundle))}원)
                  </span>
                  입니다. 반대로{" "}
                  <span className="font-medium text-ink">
                    {BUNDLE_CARRIER_LABEL[priciestBundle.carrier]} {priciestBundle.speedLabel} +{" "}
                    {priciestBundle.tvName}
                  </span>
                  에 현금 70만 원 사은품을 받아도 3년 실부담이{" "}
                  <span className="font-medium text-clay">{won(bundleGap)}원</span> 더 큽니다.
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
            제휴카드·알뜰폰·인터넷 결합, 놓치기 쉬운 8가지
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
              통신사 요금제 · 제휴카드 · 알뜰폰 · 인터넷 공식 확인처
            </h2>
            <p className="mt-2 text-[11.5px] sm:text-[13px] leading-relaxed text-ink-faint">
              통신 요금·카드 프로모션·알뜰폰 요금·인터넷 사은품은 매월 바뀝니다. 가입·발급 전 아래 공식
              페이지에서 최신 조건을 확인하세요.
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
              {TELECOM_PLAN_BASIS}
            </p>
            <p className="mt-1 text-[10px] sm:text-[11.5px] leading-relaxed text-ink-faint">
              {TELECOM_CARD_BASIS}
            </p>
            <p className="mt-1 text-[10px] sm:text-[11.5px] leading-relaxed text-ink-faint">
              {TELECOM_MVNO_BASIS}
            </p>
            <p className="mt-1 text-[10px] sm:text-[11.5px] leading-relaxed text-ink-faint">
              {TELECOM_BUNDLE_BASIS}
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
