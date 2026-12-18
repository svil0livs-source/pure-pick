"use client";

import { useState } from "react";
import type { BenefitGuide } from "@/data/products";

/**
 * 품목 헤더 아래의 ‘기대 효능 · 복용 팁 · 주의사항’.
 * 기본은 한 줄 요약만 보이고, ‘자세히 보기’를 누르면 세 칸으로 펼쳐진다.
 * 접힌 상태에서도 스크롤을 잡아먹지 않게 하려고 details 대신 버튼으로 폈다 접는다.
 */
export default function BenefitsPanel({ guide }: { guide: BenefitGuide }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-paper-card">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-mint/30 sm:px-5"
      >
        <span className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="shrink-0 text-[10.5px] sm:text-[12.5px] font-medium tracking-[0.16em] text-forest">
            기대 효능 · 복용 팁 · 주의사항
          </span>
          <span className="min-w-0 truncate text-[11.5px] sm:text-[13.5px] text-ink-soft">{guide.efficacy[0]}</span>
        </span>
        <span className="shrink-0 whitespace-nowrap text-[11.5px] sm:text-[13.5px] font-medium text-forest">
          {open ? "접기 ▴" : "자세히 보기 ▾"}
        </span>
      </button>

      {open && (
        <div className="grid gap-px border-t border-line bg-line sm:grid-cols-3">
          <section className="bg-paper-card px-4 py-4 sm:px-5">
            <h5 className="text-[10.5px] sm:text-[12.5px] font-medium tracking-[0.16em] text-forest">기대 효능</h5>
            <ul className="mt-2 space-y-1.5">
              {guide.efficacy.map((line) => (
                <li
                  key={line}
                  className="text-[11.5px] sm:text-[13.5px] leading-[1.7] text-ink-soft before:mr-1.5 before:text-forest/60 before:content-['·']"
                >
                  {line}
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-paper-card px-4 py-4 sm:px-5">
            <h5 className="text-[10.5px] sm:text-[12.5px] font-medium tracking-[0.16em] text-forest">복용 팁</h5>
            <ul className="mt-2 space-y-1.5">
              {guide.tips.map((line) => (
                <li
                  key={line}
                  className="text-[11.5px] sm:text-[13.5px] leading-[1.7] text-ink-soft before:mr-1.5 before:text-forest/60 before:content-['·']"
                >
                  {line}
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-amber-soft/60 px-4 py-4 sm:px-5">
            <h5 className="text-[10.5px] sm:text-[12.5px] font-medium tracking-[0.16em] text-clay">주의사항</h5>
            <ul className="mt-2 space-y-1.5">
              {guide.cautions.map((line) => (
                <li
                  key={line}
                  className="text-[11.5px] sm:text-[13.5px] leading-[1.7] text-ink-soft before:mr-1.5 before:text-clay/70 before:content-['!']"
                >
                  {line}
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}
