"use client";

import { useState } from "react";
import type { FormGuide } from "@/data/products";

/**
 * 품목 헤더 아래의 ‘유형 차이’ 안내.
 *
 * 로얄젤리처럼 한 품목이 프레시·분말·캡슐로 나뉘어 서로 다른 저울에 올라가는 경우,
 * 같은 100g이라도 무엇을 재는 값인지 먼저 알려 준다.
 * 기대 효능 패널(BenefitsPanel)과 같은 접이식 버튼·카드 톤을 그대로 쓴다.
 */
export default function FormGuidePanel({ guide }: { guide: FormGuide }) {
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
            {guide.title}
          </span>
          <span className="min-w-0 truncate text-[11.5px] sm:text-[13.5px] text-ink-soft">{guide.summary}</span>
        </span>
        <span className="shrink-0 whitespace-nowrap text-[11.5px] sm:text-[13.5px] font-medium text-forest">
          {open ? "접기 ▴" : "차이 보기 ▾"}
        </span>
      </button>

      {open && (
        <div className="border-t border-line">
          <div className={guide.forms.length === 4 ? "grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4" : "grid gap-px bg-line sm:grid-cols-3"}>
            {guide.forms.map((form) => (
              <section key={form.name} className="bg-paper-card px-4 py-4 sm:px-5">
                <p className="font-serif text-[14px] sm:text-[16px] leading-tight text-ink">{form.name}</p>
                <p className="mt-1 text-[10px] sm:text-[12px] tracking-wide text-forest">{form.tag}</p>
                <ul className="mt-2 space-y-1.5">
                  {form.points.map((line) => (
                    <li
                      key={line}
                      className="text-[11.5px] sm:text-[13.5px] leading-[1.7] text-ink-soft before:mr-1.5 before:text-forest/60 before:content-['·']"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
                <p className="mt-2.5 text-[11px] sm:text-[13px] leading-[1.65] text-clay">{form.fit}</p>
              </section>
            ))}
          </div>

          <div className="border-t border-line bg-mint/30 px-4 py-3 sm:px-5">
            <p className="text-[11.5px] sm:text-[13.5px] leading-[1.75] text-ink">
              <span className="mr-1.5 font-medium text-forest">그래서 뭘 사면 되나</span>
              {" "}
              {guide.pick}
            </p>
          </div>

          {guide.note && (
            <p className="border-t border-line px-4 py-2.5 text-[10px] sm:text-[12px] leading-[1.7] text-ink-faint sm:px-5">
              {guide.note}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
