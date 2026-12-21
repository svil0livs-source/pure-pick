import Image from "next/image";
import { availableCategories, categories, products, sellingUnit } from "@/data/products";
import {
  SITE_NAME,
  SITE_NAME_EN,
  SITE_SUBTITLE,
  SLOGAN_AXES,
  SLOGAN_MAIN,
  SLOGAN_LEAD,
  SLOGAN_STORY,
  SLOGAN_STORY_CLOSING,
  SLOGAN_STORY_TITLE,
  SLOGAN_SUB,
} from "@/data/site";
import { DropMark } from "./SiteHeader";

/** 품목 안에서 가장 비싼 단가와 가장 싼 단가의 차이 */
function stats() {
  const compared = products.filter((product) => product.tone !== "caution").length;
  const ratios = categories.map((category) => {
    const prices = products
      .filter((product) => product.category === category.id && product.tone !== "caution")
      .map((product) => sellingUnit(product, category));
    return prices.length > 1 ? Math.max(...prices) / Math.min(...prices) : 0;
  });
  return {
    compared,
    items: availableCategories().length,
    ratio: Math.max(...ratios),
  };
}

/**
 * 첫 화면 상단 — 브랜드 블록 + 메인 슬로건 + '만든 이유' 스토리.
 * 스토리는 접지 않고 항상 펼쳐 두어, 들어오자마자 사이트를 만든 이유를 읽게 한다.
 */
export default function Hero() {
  const numbers = stats();
  const [sloganLead, sloganAccent] = SLOGAN_MAIN.split(", ");

  return (
    <section id="top" className="relative overflow-hidden border-b border-line bg-gradient-to-b from-mint/45 via-paper to-paper">
      {/* 배경의 옅은 세이지 번짐 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] h-[400px] w-[400px] rounded-full bg-sage/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-40 h-[260px] w-[260px] rounded-full bg-mint/70 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 pt-5 pb-5 sm:px-8 sm:pt-9 sm:pb-8">
        <div className="grid gap-4 sm:gap-5 md:grid-cols-[224px_minmax(0,1fr)] md:gap-x-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-x-8">
          {/* 오른쪽 위 — 브랜드 블록 + 메인 슬로건 */}
          <div className="md:col-start-2 md:row-start-1">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-paper shadow-[0_6px_18px_-6px_rgba(30,63,40,0.55)] sm:h-12 sm:w-12">
                  <DropMark className="h-6 w-6 sm:h-7 sm:w-7" innerFill="var(--color-forest)" />
                </span>
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-[24px] font-bold leading-none tracking-[-0.02em] text-forest-deep sm:text-[30px]">
                      {SITE_NAME}
                    </span>
                    <span className="text-[9px] font-medium tracking-[0.26em] text-forest/70 sm:text-[11px]">
                      {SITE_NAME_EN}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[10px] tracking-[0.04em] text-ink-faint sm:text-[12px]">
                    {SITE_SUBTITLE}
                  </p>
                </div>
              </div>

              <p className="tnum hidden text-right text-[11px] leading-relaxed text-ink-faint sm:block sm:text-[12.5px]">
                상품 {numbers.compared}종 · 품목 {numbers.items}개
                <br />
                품목 내 단가 차이 최대 {numbers.ratio.toFixed(1)}배
              </p>
            </div>

            <div className="mt-5 sm:mt-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-sage/80 px-3 py-1 text-[10.5px] font-medium text-forest-deep sm:text-[12.5px]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-forest" />
                {SLOGAN_SUB}
              </p>

              <h1 className="mt-2.5 font-serif text-[1.65rem] leading-[1.2] tracking-[-0.02em] text-ink sm:mt-3 sm:text-[2.55rem]">
                {sloganLead},{" "}
                <span className="relative inline-block text-forest">
                  {sloganAccent ?? ""}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 220 12"
                    className="absolute -bottom-1.5 left-0 h-2 w-full text-forest/35"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 8c48-6 108-7 216-3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="mt-2.5 max-w-xl break-keep text-[12.5px] leading-[1.65] text-ink-soft sm:mt-3 sm:text-[14.5px]">
                <span className="font-medium text-forest">무조건 싼 제품은 NO!</span> {SLOGAN_LEAD}
              </p>

              <p className="mt-2.5 hidden items-center gap-2 rounded-full border border-line-strong bg-paper-card px-3 py-1 text-[11px] sm:text-[13px] font-medium text-forest sm:mt-3 sm:inline-flex">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-forest" />
                {SLOGAN_AXES.join(" · ")}
              </p>
            </div>
          </div>

          {/* 브랜드 모델 이미지 — 모바일은 원본 비율 그대로 전체 노출, PC는 왼쪽 세로 카드 */}
          <figure className="relative mx-auto aspect-[1211/1299] w-full max-w-[340px] overflow-hidden rounded-3xl border border-line-strong/70 bg-sage/40 shadow-[0_18px_40px_-26px_rgba(30,63,40,0.5)] ring-1 ring-forest/5 md:col-start-1 md:row-span-2 md:row-start-1 md:mx-0 md:max-w-none md:self-center">
            <Image
              src="/purepick-model.jpg"
              alt="순수픽 브랜드 모델 — 좋은 성분, 합리적인 선택, 성분함량 비교 · 진짜 가성비 추천"
              fill
              sizes="(min-width: 1024px) 320px, (min-width: 768px) 224px, 340px"
              loading="eager"
              className="object-contain object-top"
            />
          </figure>

          {/* 만든 이유 — 접지 않고 항상 펼쳐 둔다 */}
          <div className="max-w-2xl rounded-2xl border border-line-strong bg-paper-card/90 px-4 py-4 sm:px-6 sm:py-5 md:col-start-2 md:row-start-2 md:max-w-none">
            <p className="text-[9.5px] sm:text-[11.5px] tracking-[0.24em] text-forest">만든 이유</p>
            <p className="mt-2 break-keep font-serif text-[17px] leading-[1.45] tracking-[-0.01em] text-ink sm:text-[19px]">
              {SLOGAN_STORY_TITLE}
            </p>

            <div className="mt-3 space-y-2.5 break-keep text-[12.5px] leading-[1.8] text-ink-soft sm:text-[14.5px]">
              {SLOGAN_STORY.map((paragraph) => (
                <p key={paragraph} className="whitespace-pre-line">
                  {paragraph}
                </p>
              ))}
            </div>

            <p className="mt-4 break-keep border-t border-line pt-3 font-serif text-[13.5px] leading-[1.6] text-ink sm:text-[15.5px]">
              {SLOGAN_STORY_CLOSING[0]}
              <br />
              <span className="text-forest">{SLOGAN_STORY_CLOSING[1]}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
