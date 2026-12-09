import { PRICE_AS_OF } from "@/data/products";
import { SITE_NAME } from "@/data/site";

const notes = [
  {
    k: "가격 기준일",
    v: `${PRICE_AS_OF} 확인 가격입니다. 판매처 사정과 쿠폰에 따라 수시로 바뀌니, 구매 전에 링크에서 한 번 더 확인하세요.`,
  },
  {
    k: "단가 계산",
    v: "판매 단가는 ‘판매가 ÷ 총 용량 × 100ml(또는 10g)’로 환산해 원 단위로 반올림했습니다. NMN처럼 병마다 총 함량이 크게 다른 품목은 한 통 가격과 총 NMN 100mg당 단가를 함께 적었습니다. 유효성분 기준 단가는 순수 성분량(알로에 배합 %, 크레아틴 모노 무게 × 87.9%, NMN 총 mg, 콜라겐 표시량)으로 나눈 값입니다. 로열젤리는 프레시(100g당)와 분말·캡슐(10g당)이 서로 다른 저울이라 각 품목 안에서만 비교했습니다. 배송비와 카드 할인은 원칙적으로 넣지 않았고, 콜라겐처럼 4만 원 미만이면 배송비가 붙는 품목은 실제 결제액(배송비 포함)을 대표 가격으로 적고 상품가와 배송비를 카드에 나눠 적었습니다.",
  },
  {
    k: "바늘 제품",
    v: "MTS 마이크로니들 롤러는 성분 대신 스펙을 비교합니다. 1개 값(배송비 포함)을 먼저 보고, 바늘 수를 표기한 제품만 100핀당 값을 냈습니다. 멸균 포장·국내생산·헤드 교체 여부는 가격에 들어 있어서 비싼 제품이 나쁜 것이 아닙니다. 같은 핀 수라도 바늘 길이(0.25mm·0.5mm)가 다르면 자극이 달라, 길이를 확인하지 않은 값은 순위에서 맨 뒤로 보냈습니다.",
  },
  {
    k: "영양제 원칙",
    v: "비타민C·NMN·크레아틴·콜라겐 같은 영양제는 불필요한 첨가물·부형제 없이 원료 순도와 실제 함량까지 꼼꼼히 따져 비교·추천합니다. 앞면 숫자나 표기 퍼센트가 아니라 원료명·함량 고시와 전성분으로 확인한 값만 순위에 올렸습니다.",
  },
  {
    k: "함량 표기",
    v: "‘순도 100%’처럼 원료를 환산한 표기는 그대로 적되, 실제 배합 비율(분말 0.5% + 정제수 99.5% 등)을 함께 밝혔습니다. 크레아틴의 ‘100%’는 모노하이드레이트가 유일 원료라는 뜻이고, ‘99.9% 고순도’는 원료 불순물 기준입니다. 콜라겐의 ‘3g’은 포 전체 중량이고, ‘29,700mg’처럼 한 병 전체 합계를 앞세우는 표기도 있습니다. 로열젤리는 ‘동결건조 100%’와 첨가물이 들어간 ‘로열젤리제품’의 10-HDA 기준이 다릅니다. 순위와 유효성분 단가는 표기 숫자가 아니라 실제 배합 함량으로 계산했습니다.",
  },
  {
    k: "성분 표기",
    v: "각 브랜드의 공식 전성분 표기를 따랐습니다. 같은 제품이라도 리뉴얼로 구성이 바뀔 수 있습니다.",
  },
  {
    k: "제외한 것",
    v: "직접 섭취 금지 식품첨가물 전용 비타민C 원료, 향·색소가 따로 들어간 혼합 제품, 이름만 비슷한 판크레아틴(소화효소)은 비교에서 뺐습니다. NMN 함량을 공개하지 않은 제품은 참고 카드로만 두고 단가를 내지 않았습니다.",
  },
];

export default function Basis() {
  return (
    <section id="basis" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">가격 기준</p>
          <h2 className="mt-5 font-serif text-[2rem] leading-tight tracking-[-0.01em] text-ink sm:text-[2.4rem]">
            무엇을 재고,
            <br />
            무엇을 뺐나
          </h2>
          <p className="mt-5 max-w-sm text-[13.5px] leading-[1.85] text-ink-soft">
            {SITE_NAME}는 최저가를 나열하는 곳이 아니라, 같은 조건에서 다시 재는 곳입니다. 그래서 어떤
            숫자를 어떻게 계산했는지 먼저 밝힙니다.
          </p>
          <p className="mt-6 max-w-sm text-[11px] leading-relaxed text-ink-faint">
            순위·단가는 위 기준으로 다시 계산했고, 구매 링크는 판매처로 바로 이어집니다. 수수료 여부는 첫 화면과
            맨 아래에서 한 번 더 안내합니다.
          </p>
        </div>

        <dl className="border-t border-line">
          {notes.map((note) => (
            <div
              key={note.k}
              className="grid gap-2 border-b border-line py-5 sm:grid-cols-[140px_1fr] sm:gap-6"
            >
              <dt className="font-serif text-[15px] text-forest">{note.k}</dt>
              <dd className="text-[13px] leading-[1.8] text-ink-soft">{note.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
