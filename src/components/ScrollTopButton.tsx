"use client";

import { useEffect, useState } from "react";

/**
 * 모바일 전용 ‘↑ 맨 위로’ 플로팅 버튼 — 봄 님 요청(2027-01-02).
 *
 * - 모바일은 상단 고정 바가 없어 길게 내려가면 맨 위로 돌아가기 불편하다.
 * - PC(md 이상)는 상단 sticky 헤더가 있어 그대로 두고, 이 버튼은 md:hidden으로 숨긴다.
 * - 400px 넘게 내리면 부드럽게 나타나고, 누르면 window.scrollTo({ top: 0, behavior: "smooth" }).
 * - 오른쪽 아래 엄지 자리, 홈 인디케이터(safe-area)를 피한 높이에 둔다.
 */
const SHOW_AFTER = 400;

export default function ScrollTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="맨 위로"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={[
        "fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 md:hidden",
        "flex h-[52px] w-[52px] flex-col items-center justify-center gap-[2px] rounded-full",
        "border border-forest/20 bg-forest-deep text-paper shadow-[0_12px_26px_-12px_rgba(9,63,46,0.85)]",
        "transition-all duration-300 ease-out active:scale-95",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      ].join(" ")}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4" fill="none">
        <path
          d="M8 12.5V3.5M4 7.5 8 3.5l4 4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-[8.5px] font-medium leading-none tracking-[0.02em]">맨 위로</span>
    </button>
  );
}
