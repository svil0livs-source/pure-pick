"use client";

import { useState } from "react";
import type { Product } from "@/data/products";

type ThumbSize = "list" | "aside" | "mini" | "summary";

/**
 * 썸네일 크기
 * - list: 목록 카드의 작은 정사각형(예전 크기, 호환용)
 * - aside: 목록 카드 오른쪽 위에 놓는 큰 가로형(데스크톱 360×160 · 모바일 270×120)
 * - mini: 히어로 1위 카드의 작은 정사각형(52·60px)
 * - summary: 목록 위 1위 요약 카드의 카드 폭 전체 가로 배너(가로:세로 = 9:4)
 */
const BOX_SIZE: Record<ThumbSize, string> = {
  list: "h-[72px] w-[72px] sm:h-[92px] sm:w-[92px]",
  aside: "h-[120px] w-[270px] max-w-full sm:h-[160px] sm:w-[360px]",
  mini: "h-[52px] w-[52px] sm:h-[60px] sm:w-[60px]",
  summary: "aspect-[9/4] w-full",
};

/**
 * 상자 가로:세로 비율 — 이미지 확대 배율(`product.imageScale`)은 2.25:1 가로형 상자 기준이라,
 * 사각형 상자에서는 이 비율만큼 자동으로 환산해 잘림 없이 같은 비율로 채운다.
 */
const BOX_ASPECT: Record<ThumbSize, number> = {
  list: 1,
  aside: 2.25,
  mini: 1,
  summary: 2.25,
};

/** imageScale을 적은 기준 상자의 가로세로 비율 */
const SCALE_BASE_ASPECT = 2.25;

/** 확대하지 않는 이미지의 안쪽 여백 — 큰 썸네일은 여유 있게, 작은 썸네일은 촘촘하게 */
const IMAGE_PAD: Record<ThumbSize, string> = {
  list: "p-1 sm:p-1.5",
  aside: "p-1.5 sm:p-2",
  mini: "p-1 sm:p-1.5",
  summary: "p-1.5 sm:p-2",
};

/** 키보드 모양 아이콘 — 이미지를 못 불러왔을 때 대표 컬러 위에 얹는 폴백 그림 */
function KeyboardGlyph({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className="h-[58%] w-[58%]" fill="none">
      <rect x="4" y="12" width="32" height="17" rx="4" stroke={color} strokeWidth="2.2" />
      <path
        d="M9 18h1M13 18h1M17 18h1M21 18h1M25 18h1M29 18h1M9 23h1M13 23h1M17 23h1M21 23h1M25 23h1M29 23h1M15 27h10"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** 컬러 정보가 없는 품목의 이미지 폴백 — 작은 사진 아이콘 */
function ImageGlyph() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className="h-[52%] w-[52%] text-ink-faint" fill="none">
      <rect x="6" y="8" width="28" height="24" rx="4" stroke="currentColor" strokeWidth="2" />
      <path d="m10 28 8-8 5 5 4-4 3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="15" cy="15" r="2" fill="currentColor" />
    </svg>
  );
}

/**
 * 상품 대표 이미지 썸네일 — 상품 카드(목록)와 1위 요약 카드에서 쓴다.
 * - `product.imageUrl`이 없으면 아무것도 그리지 않아 다른 품목 레이아웃은 그대로다.
 * - 공개 상품 이미지 주소를 참조만 한다(내려받아 보관하지 않음). `referrerPolicy="no-referrer"`·
 *   `loading="lazy"`로 불러오고, 주소가 바뀌거나 막히면 onError로 대표 컬러 파스텔 박스 폴백으로 바꿔 엑박을 보이지 않는다.
 * - 출처(`imageCredit`)는 툴팁에만 조용히 적는다.
 * - `product.imageScale`이 있으면 원본 사진 안의 흰 여백을 잘라내 키보드 본체가 상자 가로의 90%를 차지하도록
 *   확대한다(상자 비율에 맞춰 배율을 환산하므로 사각형 상자에서도 잘리지 않는다).
 */
export default function ProductThumb({
  product,
  size = "list",
  className = "",
}: {
  product: Product;
  size?: ThumbSize;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (!product.imageUrl) return null;

  const alt = product.imageAlt ?? `${product.name} 대표 이미지`;
  const colorHex = product.keyboard?.colorHex;
  const tooltip = product.imageCredit ? `${alt} · 이미지 출처: ${product.imageCredit}` : alt;
  const zoom = product.imageScale ?? 1;
  // 2.25:1 기준 배율 → 이 상자 비율에 맞춘 배율
  const scale = zoom * (BOX_ASPECT[size] / SCALE_BASE_ASPECT);

  return (
    <span
      className={[
        "relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-white",
        BOX_SIZE[size],
        className,
      ].join(" ")}
      title={tooltip}
    >
      {failed ? (
        <span
          role="img"
          aria-label={`${alt} (이미지를 불러오지 못해 대표 컬러로 표시)`}
          className="flex h-full w-full items-center justify-center"
          style={colorHex ? { background: `linear-gradient(145deg, ${colorHex}33, ${colorHex}10)` } : undefined}
        >
          {colorHex ? <KeyboardGlyph color={colorHex} /> : <ImageGlyph />}
        </span>
      ) : (
        // 외부 상품 이미지 주소는 수시로 바뀔 수 있어 next/image 대신 일반 img + onError 폴백으로 둔다
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={product.imageUrl}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          style={zoom !== 1 ? { transform: `scale(${scale.toFixed(3)})` } : undefined}
          className={`h-full w-full object-contain ${zoom !== 1 ? "" : IMAGE_PAD[size]}`}
        />
      )}
    </span>
  );
}
