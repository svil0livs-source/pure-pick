"use client";

import { useMemo, useState } from "react";
import {
  BUNDLE_CARRIERS,
  BUNDLE_CARRIER_LABEL,
  BUNDLE_CONTRACT_MONTHS,
  BUNDLE_SPEEDS,
  GIFT_FACTS,
  GIFT_GUIDE_BASIS,
  INTERNET_BUNDLES,
  MOBILE_BUNDLE_GUIDES,
  TELECOM_BUNDLE_BASIS,
  bundleNetMonthly,
  bundleNetTotal,
  bundleTotal,
  type BundleCarrierId,
  type BundleSpeedId,
  type InternetTvBundle,
} from "@/data/telecom";

function won(value: number): string {
  return Math.round(value).toLocaleString("ko-KR");
}

type GiftMode = "cap" | 500000 | 700000;

const GIFT_MODES: { id: GiftMode; label: string; hint: string }[] = [
  { id: "cap", label: "경품고시 상한", hint: "통신사별 상한(43·45·47만 원) 기준" },
  { id: 500000, label: "50만 원", hint: "모든 조합에 50만 원 사은품 가정" },
  { id: 700000, label: "70만 원", hint: "과다 사은품 70만 원 가정" },
];

function giftFor(item: InternetTvBundle, mode: GiftMode): number {
  return mode === "cap" ? item.giftCap : mode;
}

/* ────────────────────────── 경품고시 팩트체크 박스 ────────────────────────── */

function GiftFactPanel() {
  return (
    <div className="rounded-2xl border border-amber-line bg-amber-soft/35 px-3 py-4 sm:px-5 sm:py-5">
      <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.16em] text-clay">
        ⚠ {GIFT_FACTS.eyebrow}
      </p>
      <h3 className="mt-1.5 font-serif text-[19px] sm:text-[24px] leading-snug text-ink">
        {GIFT_FACTS.title}
      </h3>
      <p className="mt-2 break-keep text-[11.5px] sm:text-[13.5px] leading-[1.8] text-ink-soft">
        {GIFT_FACTS.summary}
      </p>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {GIFT_FACTS.points.map((point, index) => (
          <div
            key={point.title}
            className="rounded-xl border border-amber-line/70 bg-paper-card px-3 py-2.5"
          >
            <p className="flex items-baseline gap-1.5">
              <span className="tnum font-serif text-[11px] sm:text-[12px] text-clay">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="break-keep text-[12px] sm:text-[14px] font-medium text-ink">
                {point.title}
              </span>
            </p>
            <p className="mt-1 break-keep text-[10.5px] sm:text-[12.5px] leading-[1.75] text-ink-soft">
              {point.body}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        <div className="rounded-xl border border-amber-line bg-paper-card px-3 py-2.5">
          <p className="text-[10px] sm:text-[11.5px] font-medium tracking-[0.1em] text-clay">
            🚩 이런 광고·조건은 조심
          </p>
          <ul className="mt-1.5 space-y-1 text-[10.5px] sm:text-[12.5px] leading-[1.7] text-ink-soft">
            {GIFT_FACTS.redFlags.map((item) => (
              <li key={item} className="flex gap-1.5">
                <span aria-hidden="true" className="mt-[1px] shrink-0 text-clay">
                  ✕
                </span>
                <span className="break-keep">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-forest/20 bg-mint/35 px-3 py-2.5">
          <p className="text-[10px] sm:text-[11.5px] font-medium tracking-[0.1em] text-forest">
            ✓ 가입 전 확인 체크리스트
          </p>
          <ul className="mt-1.5 space-y-1 text-[10.5px] sm:text-[12.5px] leading-[1.7] text-ink-soft">
            {GIFT_FACTS.checklist.map((item) => (
              <li key={item} className="flex gap-1.5">
                <span aria-hidden="true" className="mt-[1px] shrink-0 text-forest">
                  ✓
                </span>
                <span className="break-keep">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-2 grid gap-2 sm:grid-cols-3">
        {GIFT_FACTS.renewal.map((item) => (
          <div key={item.title} className="rounded-xl border border-line bg-paper-card px-3 py-2.5">
            <p className="text-[11px] sm:text-[12.5px] font-medium text-ink">{item.title}</p>
            <p className="mt-1 break-keep text-[10.5px] sm:text-[12px] leading-[1.7] text-ink-soft">
              {item.body}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-2.5 break-keep text-[10px] sm:text-[11.5px] leading-relaxed text-ink-faint">
        {GIFT_GUIDE_BASIS}
      </p>
      <p className="mt-1 text-[10px] sm:text-[11.5px] text-ink-faint">
        출처:{" "}
        <a
          href={GIFT_FACTS.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-line-strong underline-offset-2 hover:text-forest"
        >
          {GIFT_FACTS.sourceLabel} ↗
        </a>
      </p>
    </div>
  );
}

/* ────────────────────────────── 결합 행 ────────────────────────────── */

function BundleRow({
  item,
  giftMode,
  rank,
  top,
}: {
  item: InternetTvBundle;
  giftMode: GiftMode;
  rank: number;
  top: boolean;
}) {
  const [open, setOpen] = useState(false);
  const gift = giftFor(item, giftMode);
  const total = bundleTotal(item);
  const netTotal = bundleNetTotal(item, gift);
  const netMonthly = bundleNetMonthly(item, gift);
  const savedMonthly = bundleNetMonthly(item) - bundleNetMonthly(item, 700000);

  return (
    <article
      id={`bundle-${item.id}`}
      className={[
        "group relative scroll-mt-4 overflow-hidden rounded-xl transition-colors sm:scroll-mt-[76px]",
        top
          ? "border-2 border-forest/45 bg-paper-card shadow-[0_16px_34px_-28px_rgba(30,63,40,0.6)]"
          : "border border-line bg-paper-card",
      ].join(" ")}
    >
      <div className="flex flex-col gap-2.5 px-3 py-3 sm:flex-row sm:items-start sm:gap-4 sm:px-4">
        <div className="flex items-center gap-2 sm:w-[72px] sm:shrink-0 sm:flex-col sm:items-start sm:gap-1">
          <span className="tnum font-serif text-[19px] sm:text-[21px] leading-none text-ink-faint">
            {String(rank).padStart(2, "0")}
          </span>
          {top && (
            <span className="whitespace-nowrap rounded-full bg-forest px-2 py-[2px] text-[9px] sm:text-[11px] font-medium tracking-[0.06em] text-paper">
              3년 총액 최저
            </span>
          )}
          {item.premium && (
            <span className="whitespace-nowrap rounded-full border border-amber-line bg-amber-soft/70 px-2 py-[2px] text-[9px] sm:text-[10.5px] text-clay">
              1G·고가 TV
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
            <span className="whitespace-nowrap rounded-full border border-price-line bg-price-soft px-2 py-[1px] text-[9.5px] sm:text-[11px] font-medium text-price-deep">
              {BUNDLE_CARRIER_LABEL[item.carrier]}
            </span>
            <span className="whitespace-nowrap rounded-full border border-forest/25 bg-mint/60 px-2 py-[1px] text-[9.5px] sm:text-[11px] font-medium text-forest">
              {item.speedLabel}
            </span>
            <span className="text-[10px] sm:text-[11.5px] text-ink-faint">
              {item.tvChannels} · 3년 약정
            </span>
          </div>

          <h3 className="mt-1 break-keep font-serif text-[15.5px] leading-snug text-ink sm:text-[18px]">
            {item.internetName} + {item.tvName}
          </h3>
          <p className="tnum mt-1 break-keep text-[11.5px] leading-[1.65] text-ink-soft sm:text-[13.5px]">
            월 {won(item.monthlyFee)}원 · 휴대폰 결합 시 월 {won(item.mobileFee)}원
            <span className="text-ink-faint"> (참고)</span>
          </p>
          <p className="tnum mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[10px] sm:text-[12px] text-ink-faint">
            <span>36개월 총 요금 {won(total)}원</span>
            <span aria-hidden="true">−</span>
            <span className="text-clay">
              사은품 {won(gift)}원 ({giftMode === "cap" ? "고시 상한" : "가정"})
            </span>
            <span aria-hidden="true">=</span>
            <span className="font-medium text-ink">3년 실부담 {won(netTotal)}원</span>
          </p>
        </div>

        <div className="flex items-start justify-between gap-3 rounded-lg bg-paper-deep/40 px-2.5 py-2 sm:w-[210px] sm:shrink-0 sm:flex-col sm:items-end sm:gap-1.5 sm:bg-transparent sm:p-0">
          <div className="text-right">
            <p className="tnum whitespace-nowrap font-serif text-[22px] sm:text-[25px] leading-none text-price-deep">
              {won(netMonthly)}원
            </p>
            <p className="mt-1 text-[9px] sm:text-[10.5px] leading-tight text-ink-faint">
              진짜 월 체감 요금 · 36개월 총액 − 사은품
            </p>
          </div>
          <div className="text-right">
            <p className="tnum whitespace-nowrap text-[10.5px] sm:text-[12px] leading-tight text-ink-soft">
              월 요금만 보면 {won(item.monthlyFee)}원
            </p>
            {giftMode !== 700000 && savedMonthly > 0 && (
              <p className="tnum mt-0.5 text-[9.5px] sm:text-[10.5px] leading-tight text-ink-faint">
                사은품 70만 원이면 월 {won(bundleNetMonthly(item, 700000))}원
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line/70 px-3 py-2 sm:px-4">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls={`bundle-detail-${item.id}`}
          className="rounded-full border border-line-strong bg-paper px-3 py-1 text-[11px] sm:text-[12.5px] text-ink-soft transition-colors hover:border-forest hover:text-forest"
        >
          {open ? "총액 계산·조건 접기 ▴" : "총액 계산·조건 자세히 보기 ▾"}
        </button>
        <a
          href={item.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="buy !px-3 !py-1.5 text-[11.5px] sm:text-[13.5px]"
        >
          요금 출처 보기
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      {open && (
        <div
          id={`bundle-detail-${item.id}`}
          className="border-t border-line/70 bg-paper-deep/30 px-3 py-3 text-[11.5px] leading-[1.7] sm:px-4 sm:py-4 sm:text-[13.5px]"
        >
          <div className="rounded-xl border border-line bg-paper-card px-3 py-2.5">
            <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.14em] text-forest">
              36개월 총액 계산
            </p>
            <p className="tnum mt-1.5 break-keep text-[11px] sm:text-[13px] text-ink-soft">
              월 {won(item.monthlyFee)}원 × {BUNDLE_CONTRACT_MONTHS}개월 = {won(total)}원 − 사은품{" "}
              {won(gift)}원 = <span className="font-medium text-price-deep">{won(netTotal)}원</span> ÷{" "}
              {BUNDLE_CONTRACT_MONTHS} = 월{" "}
              <span className="font-medium text-price-deep">{won(netMonthly)}원</span>
            </p>
            <p className="mt-1 text-[10px] sm:text-[11.5px] text-ink-faint">
              설치비(통신사별 약 3.6만~5.6만 원, 인터넷+TV 동시 설치 기준)는 넣지 않았습니다. 인터넷+TV
              3년 약정 월 요금에 부가세·와이파이·기본 셋톱 임대료가 포함된 금액입니다.
            </p>
          </div>

          <ul className="mt-2.5 space-y-1.5 text-ink-soft">
            <li className="flex gap-1.5">
              <span aria-hidden="true" className="mt-[2px] shrink-0 text-forest">
                ·
              </span>
              <span className="break-keep">
                같은 통신사 휴대폰과 결합하면 월 요금이 약 {won(item.monthlyFee - item.mobileFee)}원
                내려가 월 {won(item.mobileFee)}원이 됩니다(휴대폰 요금제·회선 수에 따라 달라지는 참고값).
                실제 할인은 아래 ‘휴대폰 결합 할인’ 안내에서 확인하세요.
              </span>
            </li>
            <li className="flex gap-1.5">
              <span aria-hidden="true" className="mt-[2px] shrink-0 text-forest">
                ·
              </span>
              <span className="break-keep">
                사은품 {won(item.giftCap)}원은 2026년 12월 경품고시 상한 기준 상단값입니다. 판매점
                안내액과 실제 지급액(현금·상품권 구성)은 다를 수 있습니다.
              </span>
            </li>
            {item.premium && (
              <li className="flex gap-1.5">
                <span aria-hidden="true" className="mt-[2px] shrink-0 text-clay">
                  ·
                </span>
                <span className="break-keep text-clay">
                  1G·고가 TV 조합입니다. 사은품이 조금 더 붙더라도 월 요금 차이가 커서 3년 총액은 100M·500M
                  적정 결합보다 높아지기 쉽습니다.
                </span>
              </li>
            )}
          </ul>

          <p className="mt-2 text-[10px] sm:text-[11.5px] text-ink-faint">
            출처: {item.sourceLabel}
          </p>
        </div>
      )}
    </article>
  );
}

/* ────────────────────────────── 본체 ────────────────────────────── */

export default function TelecomBundlePanel() {
  const [carrier, setCarrier] = useState<"all" | BundleCarrierId>("all");
  const [speed, setSpeed] = useState<"all" | BundleSpeedId>("all");
  const [giftMode, setGiftMode] = useState<GiftMode>("cap");

  const ranking = useMemo(() => {
    return INTERNET_BUNDLES.filter(
      (item) =>
        (carrier === "all" || item.carrier === carrier) && (speed === "all" || item.speed === speed),
    ).sort(
      (a, b) =>
        bundleNetMonthly(a, giftFor(a, giftMode)) - bundleNetMonthly(b, giftFor(b, giftMode)) ||
        a.monthlyFee - b.monthlyFee,
    );
  }, [carrier, speed, giftMode]);

  const insight = useMemo(() => {
    const byCap = [...INTERNET_BUNDLES].sort((a, b) => bundleNetMonthly(a) - bundleNetMonthly(b));
    const cheapest = byCap[0];
    const priciest = [...INTERNET_BUNDLES].sort((a, b) => b.monthlyFee - a.monthlyFee)[0];
    const priciestWith70 = bundleNetTotal(priciest, 700000);
    const cheapestNet = bundleNetTotal(cheapest);
    const feeDiff = bundleTotal(priciest) - bundleTotal(cheapest);
    const giftDiff = 700000 - cheapest.giftCap;
    return {
      cheapest,
      priciest,
      priciestWith70,
      cheapestNet,
      feeDiff,
      giftDiff,
      netDiff: priciestWith70 - cheapestNet,
    };
  }, []);

  return (
    <>
      {/* 현금 사은품 과다 지급(경품고시제) 팩트체크 */}
      <GiftFactPanel />

      {/* 결합 필터 */}
      <div className="mt-3 rounded-2xl border border-line bg-paper-card px-3 py-3 sm:px-4 sm:py-3.5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
          <span className="mr-1 text-[10.5px] sm:text-[12.5px] font-medium tracking-[0.18em] text-forest">
            통신사
          </span>
          {BUNDLE_CARRIERS.map((item) => {
            const selected = item.id === carrier;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setCarrier(item.id)}
                className={[
                  "rounded-full border px-3 py-1.5 text-[12px] sm:text-[14px] transition-colors",
                  selected
                    ? "border-forest bg-forest text-paper"
                    : "border-line-strong bg-paper text-ink-soft hover:border-forest hover:text-forest",
                ].join(" ")}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1.5 border-t border-line pt-2">
          <span className="mr-1 text-[10.5px] sm:text-[12.5px] font-medium tracking-wider text-ink-faint">
            인터넷 속도
          </span>
          {BUNDLE_SPEEDS.map((item) => {
            const selected = item.id === speed;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setSpeed(item.id)}
                className={[
                  "tnum rounded-full border px-2.5 py-1 text-[11.5px] sm:text-[13.5px] transition-colors",
                  selected
                    ? "border-forest bg-mint/70 text-forest"
                    : "border-line bg-paper text-ink-soft hover:border-forest/60 hover:text-forest",
                ].join(" ")}
              >
                {item.label}
              </button>
            );
          })}
          <span className="tnum ml-auto text-[10.5px] sm:text-[12.5px] text-ink-faint">
            {ranking.length}개 조합 · 3년 실부담 낮은 순
          </span>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1.5 border-t border-line pt-2">
          <span className="mr-1 text-[10.5px] sm:text-[12.5px] font-medium tracking-wider text-ink-faint">
            가정 사은품
          </span>
          {GIFT_MODES.map((option) => {
            const selected = option.id === giftMode;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={selected}
                title={option.hint}
                onClick={() => setGiftMode(option.id)}
                className={[
                  "rounded-full border px-2.5 py-1 text-[11.5px] sm:text-[13.5px] transition-colors",
                  selected
                    ? "border-clay bg-amber-soft text-clay"
                    : "border-line bg-paper text-ink-soft hover:border-clay/60 hover:text-clay",
                ].join(" ")}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <p className="mt-2 break-keep text-[10.5px] sm:text-[12.5px] leading-relaxed text-ink-faint">
          <span className="font-medium text-price-deep">진짜 월 체감 요금</span> = (인터넷+TV 3년 약정 월
          요금 × 36 − 사은품) ÷ 36. ‘경품고시 상한’은 SK브로드밴드 43만·KT 45만·LG유플러스 47만 원을
          적용했고, 50만·70만 원을 고르면 모든 조합에 같은 사은품을 받는다고 가정해 비교합니다.
        </p>
      </div>

      {/* 핵심 인사이트: 사은품을 더 받아도 1G·고가 TV는 비싸다 */}
      <div className="mt-2.5 rounded-2xl border border-forest/20 bg-mint/35 px-3 py-3 sm:px-4">
        <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.14em] text-forest">
          사은품을 더 받아도 월 요금이 비싼 1G·고가 TV vs 적정 100M·500M
        </p>
        <p className="mt-1.5 break-keep text-[11.5px] sm:text-[13.5px] leading-[1.75] text-ink-soft">
          가장 비싼 조합{" "}
          <span className="font-medium text-ink">
            {BUNDLE_CARRIER_LABEL[insight.priciest.carrier]} {insight.priciest.speedLabel} +{" "}
            {insight.priciest.tvName}
          </span>
          에 현금 <span className="font-medium text-clay">70만 원</span> 사은품을 받아도 3년 실부담은{" "}
          <span className="tnum font-medium text-price-deep">{won(insight.priciestWith70)}원</span>
          입니다. 가장 저렴한{" "}
          <span className="font-medium text-ink">
            {BUNDLE_CARRIER_LABEL[insight.cheapest.carrier]} {insight.cheapest.speedLabel} +{" "}
            {insight.cheapest.tvName}
          </span>
          (사은품 {won(insight.cheapest.giftCap)}원, 3년 실부담{" "}
          <span className="tnum font-medium text-forest-deep">{won(insight.cheapestNet)}원</span>)보다{" "}
          <span className="tnum font-medium text-clay">{won(insight.netDiff)}원</span> 더 비쌉니다.
        </p>
        <div className="mt-2 grid gap-1.5 sm:grid-cols-3">
          <div className="tnum rounded-xl border border-forest/15 bg-paper-card/80 px-3 py-2 text-[10.5px] sm:text-[12px] text-ink-soft">
            <span className="block text-[9.5px] sm:text-[10.5px] text-ink-faint">3년 요금 차이</span>
            <span className="font-medium text-ink">+{won(insight.feeDiff)}원</span>
          </div>
          <div className="tnum rounded-xl border border-forest/15 bg-paper-card/80 px-3 py-2 text-[10.5px] sm:text-[12px] text-ink-soft">
            <span className="block text-[9.5px] sm:text-[10.5px] text-ink-faint">사은품 차이 (70만 vs 상한)</span>
            <span className="font-medium text-clay">−{won(insight.giftDiff)}원</span>
          </div>
          <div className="tnum rounded-xl border border-forest/15 bg-paper-card/80 px-3 py-2 text-[10.5px] sm:text-[12px] text-ink-soft">
            <span className="block text-[9.5px] sm:text-[10.5px] text-ink-faint">그래도 남는 3년 차이</span>
            <span className="font-medium text-price-deep">+{won(insight.netDiff)}원</span>
          </div>
        </div>
      </div>

      <div className="mt-2.5 flex flex-col gap-1.5">
        {ranking.map((item, index) => (
          <BundleRow
            key={`${carrier}-${speed}-${giftMode}-${item.id}`}
            item={item}
            giftMode={giftMode}
            rank={index + 1}
            top={index === 0}
          />
        ))}
      </div>

      {/* 휴대폰 결합 할인 참고 */}
      <div className="mt-4 rounded-2xl border border-line bg-paper-card px-3 py-3.5 sm:px-4 sm:py-4">
        <p className="eyebrow">참고</p>
        <h3 className="mt-2 font-serif text-[17px] sm:text-[21px] leading-snug text-ink">
          휴대폰을 같은 통신사로 묶으면 인터넷 요금이 얼마나 더 빠지나
        </h3>
        <p className="mt-1.5 break-keep text-[10.5px] sm:text-[12.5px] leading-relaxed text-ink-faint">
          위 표의 ‘휴대폰 결합 시 월 요금’은 대표 결합을 가정한 참고값입니다. 실제 할인은 가족 휴대폰
          회선 수·요금제·결합상품에 따라 달라집니다. 아래는 통신 3사 공식 안내 기준(2026년 12월, 3년 약정)입니다.
        </p>
        <div className="mt-3 grid gap-2.5 lg:grid-cols-3">
          {MOBILE_BUNDLE_GUIDES.map((guide) => (
            <div
              key={guide.carrier}
              className="flex flex-col rounded-xl border border-line bg-paper px-3 py-3"
            >
              <p className="text-[10px] sm:text-[11.5px] tracking-wide text-ink-faint">
                {guide.carrierLabel}
              </p>
              <h4 className="mt-0.5 font-serif text-[15.5px] sm:text-[18px] text-ink">
                {guide.productName}
              </h4>
              <ul className="mt-2 space-y-1.5 text-[10.5px] sm:text-[12.5px] leading-[1.75] text-ink-soft">
                <li className="break-keep">
                  <span className="font-medium text-forest">인터넷 </span>
                  {guide.internet}
                </li>
                <li className="break-keep">
                  <span className="font-medium text-forest">휴대폰 </span>
                  {guide.phone}
                </li>
                <li className="break-keep">
                  <span className="font-medium text-forest">추가 </span>
                  {guide.extra}
                </li>
              </ul>
              <p className="mt-2 break-keep text-[10px] sm:text-[11.5px] leading-snug text-clay">
                주의 · {guide.caveat}
              </p>
              <a
                href={guide.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex w-fit items-center gap-1 rounded-full border border-line-strong bg-paper px-3 py-1 text-[10.5px] sm:text-[12px] text-ink-soft transition-colors hover:border-forest hover:text-forest"
              >
                {guide.linkLabel}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 space-y-1.5 rounded-xl border border-line bg-paper-deep/40 px-3 py-2.5 text-[10px] sm:px-4 sm:text-[11.5px] leading-relaxed text-ink-faint">
        <p>{TELECOM_BUNDLE_BASIS}</p>
        <p>{GIFT_GUIDE_BASIS}</p>
      </div>
    </>
  );
}
