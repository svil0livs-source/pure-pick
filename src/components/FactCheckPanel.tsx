import type { FactCheckGuide } from "@/data/products";

/**
 * 품목 상단 고정 ‘팩트 체크’ 패널 — 레스베라트롤처럼 효능 주장과 실제 임상 근거의
 * 간격이 큰 품목에서, 구매 전에 원문 수치를 먼저 보여 준다.
 * 기대 효능 패널(BenefitsPanel)과 같은 둥근 카드·톤을 쓰고, 접지 않고 항상 펼쳐 둔다.
 */
export default function FactCheckPanel({ guide }: { guide: FactCheckGuide }) {
  return (
    <section
      aria-labelledby="fact-check-title"
      className="mt-4 overflow-hidden rounded-2xl border border-amber-line bg-amber-soft/40"
    >
      <div className="border-b border-amber-line bg-amber-soft/70 px-4 py-4 sm:px-5">
        <p className="text-[10.5px] sm:text-[12.5px] font-medium tracking-[0.16em] text-clay">{guide.eyebrow}</p>
        <h3
          id="fact-check-title"
          className="mt-1.5 break-keep font-serif text-[16px] leading-snug text-ink sm:text-[21px]"
        >
          {guide.title}
        </h3>
        <p className="mt-2 max-w-3xl break-keep text-[11.5px] sm:text-[13.5px] leading-[1.8] text-ink-soft">
          {guide.lead}
        </p>
      </div>

      <div className="px-4 py-4 sm:px-5">
        <p className="text-[10px] sm:text-[12px] font-medium tracking-[0.14em] text-ink-faint">
          {guide.verdictTitle}
        </p>
        <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
          {guide.verdicts.map((item) => (
            <div
              key={item.claim}
              className={[
                "flex flex-col justify-between gap-1.5 rounded-xl border px-2.5 py-2",
                item.tone === "no"
                  ? "border-amber-line bg-paper-card"
                  : item.tone === "partial"
                    ? "border-forest/25 bg-mint/50"
                    : "border-line bg-paper-deep/60",
              ].join(" ")}
            >
              <p className="text-[10.5px] sm:text-[12px] leading-snug text-ink-soft">{item.claim}</p>
              <p
                className={[
                  "text-[11px] sm:text-[13px] font-medium leading-snug",
                  item.tone === "no"
                    ? "text-clay"
                    : item.tone === "partial"
                      ? "text-forest"
                      : "text-ink-soft",
                ].join(" ")}
              >
                {item.verdict}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-4 text-[10px] sm:text-[12px] font-medium tracking-[0.14em] text-clay">
          {guide.factsTitle}
        </p>
        <ol className="mt-2 space-y-2">
          {guide.facts.map((fact, index) => (
            <li
              key={fact.claim}
              className="rounded-xl border border-line bg-paper-card px-3 py-3 sm:px-4"
            >
              <div className="flex gap-2 sm:gap-3">
                <span className="tnum shrink-0 pt-0.5 font-serif text-[11px] sm:text-[13px] tracking-[0.1em] text-clay">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <p className="break-keep font-serif text-[13px] sm:text-[15.5px] leading-snug text-ink">
                    {fact.claim}
                  </p>
                  <p className="mt-1.5 break-keep text-[11.5px] sm:text-[13.5px] leading-[1.78] text-ink-soft">
                    {fact.finding}
                  </p>
                  <p className="mt-1.5 text-[10px] sm:text-[12px] leading-relaxed text-ink-faint">
                    {fact.source}
                    {fact.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-1.5 text-forest underline decoration-forest/40 underline-offset-2 hover:decoration-forest"
                      >
                        {link.label} ↗
                      </a>
                    ))}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-4 rounded-xl border border-amber-line bg-paper-card px-3 py-3 sm:px-4">
          <p className="break-keep font-serif text-[13.5px] sm:text-[16px] leading-snug text-ink">
            {guide.bottomTitle}
          </p>
          <ul className="mt-2 space-y-1">
            {guide.bottomLines.map((line) => (
              <li
                key={line}
                className="break-keep text-[11.5px] sm:text-[13.5px] leading-[1.72] text-ink-soft before:mr-1.5 before:text-clay/70 before:content-['·']"
              >
                {line}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[10px] sm:text-[12px] leading-relaxed text-ink-faint">
            {guide.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
