const steps = [
  {
    n: "01",
    title: "전성분 1번을 먼저",
    body: "표기 퍼센트보다 물이 들어갔는지부터 봅니다. ‘정제수’가 첫 번째 성분이라면 병에 든 것의 대부분은 물입니다.",
  },
  {
    n: "02",
    title: "같은 양으로 환산",
    body: "500ml와 1kg처럼 담는 양이 다르면 총액은 의미가 없습니다. 100ml·10g·10m당으로 나눠 같은 저울에 올립니다.",
  },
  {
    n: "03",
    title: "총액은 마지막",
    body: "리필·묶음 구성이 단가를 바꿉니다. 표시 가격이 아니라 내가 실제로 사는 구성의 값으로 계산합니다.",
  },
];

export default function Method() {
  return (
    <section id="method" className="border-b border-line bg-paper-card/70">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="eyebrow">비교 원칙</p>
            <h2 className="mt-5 font-serif text-[1.9rem] leading-tight tracking-[-0.01em] text-ink sm:text-[2.35rem]">
              세 번 재고, 한 번 고릅니다
            </h2>
          </div>
          <p className="max-w-xl text-[14px] sm:text-[16px] leading-[1.85] text-ink-soft lg:justify-self-end">
            리뷰 점수와 광고 문구는 비교에서 뺐습니다. 남은 기준은 성분표와 단가, 두 가지입니다.
            아래 목록은 고른 순위 기준(최저가·고함량·진짜가성비)과 필터에 따라 다시 줄을 세웁니다.
          </p>
        </div>

        <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {steps.map((step) => (
            <li key={step.n} className="bg-paper px-6 py-7 sm:px-7 sm:py-8">
              <span className="tnum font-serif text-[13px] sm:text-[15px] tracking-[0.2em] text-forest">{step.n}</span>
              <h3 className="mt-4 font-serif text-[18px] sm:text-[20px] text-ink">{step.title}</h3>
              <p className="mt-3 text-[13px] sm:text-[15px] leading-[1.75] text-ink-soft">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
