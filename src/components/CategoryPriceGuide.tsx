import Link from "next/link";
import {
  activePriceLabel,
  isBeautyCategory,
  isDailySupplementCategory,
  isSkincareCategory,
  isSupplementCategory,
  PRICE_AS_OF,
  rankModeLabel,
  rankModeSummary,
  rankModes,
  sellingPriceFormula,
  sellingPriceLabel,
  type Category,
} from "@/data/products";
import { priceCheckedRange } from "@/data/priceDates";

/**
 * 품목 개별 페이지의 가격 기준 안내 — 메인 페이지의 Basis와 같은 데이터 함수로
 * 이 품목의 판매 단가·성분 단가·정렬 기준·실제 가격 확인일을 보여 준다.
 */
export default function CategoryPriceGuide({ category }: { category: Category }) {
  const range = priceCheckedRange(category.id);
  const isMts = category.id === "mts-roller";
  const isSpine = category.id === "spine-corrector";
  const isCryo = category.id === "cryo-cooler";
  const isHairOil = category.id === "hair-oil";
  const isPotato = category.id === "potato-chips";
  const isEvoo = category.id === "olive-oil-evoo";
  const isFry = category.id === "olive-oil-frying";
  const isAvocado = category.id === "avocado-oil";
  const isHumidifier = category.id === "humidifier";
  const isKeyboard = category.id === "keyboard";
  const isResveratrol = category.id === "resveratrol";
  const isFisetin = category.id === "fisetin";
  const isSkincare = isSkincareCategory(category.id);
  const isSupplement = isSupplementCategory(category.id);
  const isDailySupplement = isDailySupplementCategory(category.id);

  return (
    <section
      id="category-guide"
      className="mx-auto max-w-6xl px-5 pb-14 pt-2 sm:px-8 lg:pb-20"
      aria-labelledby="category-guide-title"
    >
      <div className="border-t border-line pt-8">
        <p className="eyebrow">가격 기준</p>
        <h2
          id="category-guide-title"
          className="mt-3 font-serif text-[1.5rem] leading-tight text-ink sm:text-[1.9rem]"
        >
          {category.title}의 가격 계산 기준
        </h2>
        <p className="mt-2 max-w-2xl text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
          같은 기준으로 다시 계산한 값만 순위에 올립니다. 카드마다 실제 가격을 확인한 날짜를 함께 표시했고, 결제 전
          가격은 판매처에서 한 번 더 확인하세요.
        </p>

        <dl className="mt-6 border-t border-line">
          <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
            <dt className="font-serif text-[14px] sm:text-[16px] text-forest">판매 단가</dt>
            <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
              <span className="font-medium text-ink">{sellingPriceLabel(category)}</span> ·{" "}
              {sellingPriceFormula(category)}
            </dd>
          </div>
          <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
            <dt className="font-serif text-[14px] sm:text-[16px] text-forest">
              {isSupplement
                ? "영양제 스펙 점수 기준"
                : isSpine || isCryo || isHairOil || isPotato || isEvoo || isFry || isAvocado || isHumidifier || isKeyboard || isMts || isSkincare || isBeautyCategory(category.id)
                  ? "스펙 점수 기준"
                  : "함량·성분 기준"}
            </dt>
            <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
              <span className="font-medium text-ink">{activePriceLabel(category)}</span> ·{" "}
              {isCryo
                ? "냉각 방식·도달 온도 공개·이온토(갈바닉·EMS) 유무·제조국·A/S 표기를 더해 최대 10점으로 매기고, 카드에서는 배송비 포함 1개 실결제 가격과 스펙 점수·항목별 내역·핵심 스펙을 나란히 보여 줍니다. ‘진짜가성비’ 순위는 1개 가격을 스펙 점수로 나눈 가성비 순으로 매깁니다. 온열 모드는 점수에 넣지 않습니다."
                : isSpine
                  ? "재질·내하중·규격·무게·원산지·구성을 표기한 항목을 점수로 바꿔(최대 10점) 점수 1점을 얻는 데 드는 결제금액을 계산합니다. 표기가 없으면 점수가 낮아집니다."
                  : isHairOil
                    ? "식물성 오일 배합 위치(4점)·핵심 오일 함량 표기(2점)·전성분 전체 공개(2점)·무향(1점)·열보호 표기(1점)를 더한 성분·스펙 점수(최대 10점)로 점수 1점을 얻는 데 드는 결제금액을 계산합니다."
                    : isPotato
                      ? "원감자 형태·함량(4점)·오일 종류(3점)·전성분 단순성(2점)·100g당 나트륨(1점)을 더한 성분·스펙 점수(최대 10점)로, 100g당 가격을 점수로 나눠 1점당 결제금액을 계산합니다. 맛 시즈닝 제품을 제외한 오리지널(솔트) 감자칩만 비교합니다."
                      : isEvoo
                        ? "산도(3점)·냉압착·저온 추출 표기(2점)·품종·원산지(2점)·용기(차광 유리 2 · 유리 1.5 · 플라스틱 0점)·유기농·PDO/IGP 인증(1점)을 더한 성분·스펙 점수(최대 10점)로, 100ml당 가격을 점수로 나눠 1점당 결제금액을 계산합니다. 생으로 먹는 엑스트라버진만 비교합니다."
                        : isFry
                          ? "등급·발연점(퓨어·라이트 3 · 포마스 2 · 엑스트라버진 1점)·정제·추출 투명 표기(2점)·용기(차광 유리·캔 2 · 유리 1.5 · 플라스틱 0.5점)·원산지(2점)·HACCP 등 표기(1점)를 더한 성분·스펙 점수(최대 10점)로, 100ml당 가격을 점수로 나눠 1점당 결제금액을 계산합니다."
                          : isAvocado
                            ? "유형·등급(엑스트라버진 3 · 버진 2.5 · 퓨어(정제) 2 · 혼합 0점)·원물·가공 표기(2점)·원산지·품종(2점)·용기(짙은 차광 유리 2 · 녹색·투명 유리·캔 1.5 · 플라스틱 0.5점)·인증·표기(1점)를 더한 성분·스펙 점수(최대 10점)로, 100ml당 가격을 점수로 나눠 1점당 결제금액을 계산합니다."
                            : isHumidifier
                              ? "방식·살균(가열식 3 · 복합식 2.5 · 자연기화식 2 · 초음파식 1.5, UV살균이 있으면 초음파식 2점)·수조 소재(316 스테인리스 2 · 스테인리스 수조 1.5 · 진동자·가열판 등 부분 1 · 미표기·플라스틱 0.5점)·세척·건조(완벽세척+자동건조·자동세척 2 · 1개(+UV) 1.5 · 간편세척 1 · 표기 없음 0.5점)·물통 용량(1점)·최대 분무량(0.5점)·필터·유지비(1점)·안전장치(0.5점)를 더한 품질 점수(최대 10점)로, 물통 1L당 가격을 점수로 나눠 1점당 결제금액을 계산합니다."
                              : isKeyboard
                                ? "타건·구조(4점)·하우징 재질(1점)·연결 방식(1.5점)·키캡(1점)·소프트웨어·리맵(1점)·기능·확장(1점)·보증(0.5점)을 더한 완성도 점수(최대 10점)로, 1개 실결제액을 점수로 나눠 1점당 결제금액을 계산합니다. 정전용량 무접점·사무용 로우프로파일 펜타그래프·광축/자석축 게이밍·CNC 풀알루미늄 디자인이 각각 최상급 배점을 받을 수 있게 나눴고, 배터리 용량은 스펙 표에만 적고 점수에는 넣지 않았습니다."
                                : isMts
                            ? "바늘 수(핀)를 표기한 제품은 100핀당 단가로 환산하고, 바늘 수를 적지 않은 제품은 ‘—’로 둡니다. 스펙·정보 공개 점수(최대 16점)는 바늘 길이·소재·멸균·바늘 수·제조국·개별 포장 여섯 항목을 표기한 정도로 매기며, ‘진짜가성비’는 이 점수 1점당 결제금액이 낮은 순입니다."
                            : isSupplement
                            ? isDailySupplement
                              ? `${category.content.note} ‘진짜가성비’는 그 단가를 영양제 스펙 점수로 나눈 1점당 결제금액이 낮은 순입니다.`
                              : "1회분 유효성분 함량·순도(40점: 1캡슐·1스쿱·1정 기준 순수 유효성분 30점 + 순도 % 10점, 로열젤리는 10-HDA % 40점 — 수치 없이 ‘식약처 기준 125%’처럼 배수만 적으면 20점, 100% 품목은 배합 % 40점) · 원료 브랜드·제조 투명성(25점: 특허·글로벌 원료 브랜드 15점 + 원산지·제조사 공개 10점) · 제3자 품질 인증·시험(20점: 건강기능식품·3자 검사 10점, cGMP·GMP·ISO 8점, 중금속 검사·GRAS·식약처 공시 5점, 합계 20점까지) · 부원료·첨가물 클린도(15점: 첨가물·부형제 없음 15점, 기능성 부원료만 10점, 첨가물 있음·정보 미표기 0점)를 더한 100점 만점 ‘영양제 스펙 점수’로 ‘고스펙’ 순위를 매깁니다. 동점이면 순수 함량(mg) 높은 순 → 인증 개수 많은 순 → 판매 단가 순이고, 데이터에 표기되지 않은 인증·원료·첨가물은 추정하지 않고 0점(미표기)으로 둡니다. ‘진짜가성비’는 기존대로 순수 유효성분 기준 단가가 낮은 순입니다."
                            : category.content.note}
            </dd>
          </div>
          {isResveratrol && (
            <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
              <dt className="font-serif text-[14px] sm:text-[16px] text-clay">팩트 체크</dt>
              <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
                레스베라트롤은 수명 연장·노화 방지·SIRT1 활성화가 사람 임상에서 입증되지 않았습니다. 이 순위는
                효능 순위가 아니라 라벨의 트랜스-레스베라트롤 mg을 기준으로 계산한 가격 순위입니다. 원문 논문 수치는
                품목 상단의 팩트 체크 패널에 있습니다.
              </dd>
            </div>
          )}
          {isFisetin && (
            <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
              <dt className="font-serif text-[14px] sm:text-[16px] text-clay">팩트 체크</dt>
              <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
                피세틴은 ‘노화 역전·수명 연장’이 아직 사람 임상에서 입증되지 않았습니다. 체중 1kg당 하루 20mg을 이틀
                먹고 1달 쉬는 고용량 요법은 임상시험에서 검증 중인 연구 프로토콜이지 복용 지침이 아닙니다. 이 순위는
                효능 순위가 아니라 라벨의 순수 피세틴 mg을 기준으로 계산한 가격 순위입니다. 원문 논문 수치와 출처는 품목
                상단의 팩트 체크 패널에 있습니다.
              </dd>
            </div>
          )}
          {isCryo && (
            <>
              <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                <dt className="font-serif text-[14px] sm:text-[16px] text-forest">비교 대상</dt>
                <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
                  냉장고나 냉동실에 얼려 쓰는 무전원 냉매 스틱은 사용 중 금방 미지근해지기 때문에 비교 대상에서
                  제외했습니다. 전기를 쓰는 전동 냉각(펠티어·크라이오셀) 기기만 비교합니다. 유선형(어댑터·거치형)은
                  방열 팬과 전원 직결로 냉각이 오래 유지되고, 무선형(충전식)은 휴대가 편하지만 장시간 사용하면
                  발열·냉각 저하가 있을 수 있습니다.
                </dd>
              </div>
              <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                <dt className="font-serif text-[14px] sm:text-[16px] text-forest">이온토란?</dt>
                <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
                  미세전류(갈바닉·EMS·이온토포레시스)로 앰플·크림 유효성분을 피부 깊숙이 밀어 넣어 흡수를 돕는
                  기능이에요. 열감·붓기 진정(순수 쿨링)만 원하면 없어도 됩니다.
                </dd>
              </div>
            </>
          )}
          {rankModes.map((item) => (
            <div
              key={item.id}
              className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6"
            >
              <dt className="font-serif text-[14px] sm:text-[16px] text-forest">{rankModeLabel(category, item.id)}</dt>
              <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
                {rankModeSummary(category, item.id)}
              </dd>
            </div>
          ))}
          <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
            <dt className="font-serif text-[14px] sm:text-[16px] text-forest">가격 확인일</dt>
            <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
              {range ? (
                <>
                  이 품목 제품의 실제 가격 확인일은{" "}
                  <span className="tnum font-medium text-ink">{range}</span>입니다.
                </>
              ) : (
                "각 상품 카드에 실제 가격 확인일을 표시합니다."
              )}{" "}
              가격은 {PRICE_AS_OF} 기준이며 판매처 사정과 쿠폰에 따라 달라질 수 있습니다.
            </dd>
          </div>
          {isMts && (
            <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
              <dt className="font-serif text-[14px] sm:text-[16px] text-clay">점수 안내</dt>
              <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
                스펙·정보 공개 점수는 제품 표기·정보 공개 충실도 기준이며, 의료적·시술 안전성을 보증하지 않습니다.
                점수 산정 기준과 배점은 그대로 유지했습니다.
              </dd>
            </div>
          )}
          {isSpine && (
            <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
              <dt className="font-serif text-[14px] sm:text-[16px] text-clay">점수 안내</dt>
              <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
                스펙 점수는 재질(EPP 3 · 원목·바이오폼 2 · PVC·폼 1점) · 내하중 표기 2점 · 원산지(국내 2 · 해외 1점) ·
                규격 표기 1점 · 무게 표기 1점 · 구성·구조 표기 1점을 더한 값(최대 10점)입니다. 제품 표기·정보 공개
                충실도 기준이며, 내구성·안전성이나 ‘척추 교정’ 효과를 보증하지 않습니다.
              </dd>
            </div>
          )}
          {isCryo && (
            <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
              <dt className="font-serif text-[14px] sm:text-[16px] text-clay">점수 안내</dt>
              <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
                스펙 점수는 냉각 방식(펠티어 반도체 3 · 거치형 크라이오셀 2 · 전동 냉각 1점) · 도달 온도
                공개(영하 3 · 0~5℃ 2 · 6~10℃ 1점 · 피부 온도 감소폭만 공개 1점) · 이온토(갈바닉·EMS) 2점 ·
                제조국 공개 1점 · A/S 공개 1점을 더한 값(최대 10점)입니다. 카드에는 어려운 ‘1점당 금액’ 대신
                1개 실결제 가격과 스펙 점수·핵심 스펙을 바로 비교할 수 있게 적었습니다. 온열 모드는 점수에 넣지
                않았습니다. 제품 표기·정보 공개 충실도 기준이며 실제 냉각 성능이나 피부 효과를 보증하지 않습니다.
              </dd>
            </div>
          )}
          {isHairOil && (
            <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
              <dt className="font-serif text-[14px] sm:text-[16px] text-clay">점수 안내</dt>
              <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
                성분·스펙 점수는 식물성 오일 중심도(전성분 1번 식물성 오일 4점 · 2~5번 3점 · 6~15번 2점 · 그 뒤 또는
                함량만 1점) · 핵심 오일 함량 표기(100% 단일 또는 10% 이상 2점 · 미표기 또는 10% 미만 1점) · 전성분
                공개(전체 2점 · 주요 성분만 1점) · 무향 1점 · 열보호 표기 1점을 더한 값(최대 10점)입니다. 제품
                표기·정보 공개 충실도 기준이며 모발 개선 효과를 보증하지 않습니다.
              </dd>
            </div>
          )}
          {isEvoo && (
            <>
              <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                <dt className="font-serif text-[14px] sm:text-[16px] text-forest">비교 대상</dt>
                <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
                  샐러드·드레싱·공복 음용 등 생으로 먹는 엑스트라버진(압착올리브유 100%)만 비교합니다.
                  퓨어(정제+압착)·포마스(올리브박)·다국적 혼합유는 생식용 저울이 아니라 이 품목에서 빼고 ‘올리브유(튀김·고열
                  조리용)’ 품목에 따로 두었습니다. 플라스틱 용기 제품은 순위에 올리되 용기 0점으로 감점합니다.
                </dd>
              </div>
              <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                <dt className="font-serif text-[14px] sm:text-[16px] text-clay">점수 안내</dt>
                <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
                  성분·스펙 점수는 산도(0.2% 이하 3 · 0.21~0.3% 2.5 · 0.31~0.5% 2 · 0.51~0.8% 1.5 · 미표기 1점) ·
                  냉압착·저온 추출 표기(2점 · 미표기 1점) · 품종·원산지(단일 품종 2 · 단일 원산지 1.5 · 혼합 1점) ·
                  용기(차광 유리 2 · 유리 1.5 · 플라스틱 0점) · 유기농·PDO/IGP 인증(1점)을 더한 값(최대 10점)입니다.
                  제품 표기·정보 공개 충실도 기준이며 건강 효과를 보증하지 않습니다. 산도·품종은 제품 라벨·판매처 표기에 있는
                  값만 적고, 표기가 없으면 추정하지 않고 ‘미표기’로 두었습니다.
                </dd>
              </div>
            </>
          )}
          {isFry && (
            <>
              <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                <dt className="font-serif text-[14px] sm:text-[16px] text-forest">비교 대상</dt>
                <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
                  튀김·부침·볶음용으로 파는 퓨어(정제+압착)·라이트·포마스 올리브유만 비교합니다. 발연점이 낮은
                  엑스트라버진(압착올리브유 100%)은 순위에서 빼고 맨 아래 참고로만 두었습니다. 포마스 오일은 올리브박에서
                  용매(헥산 등)로 기름을 추출한 뒤 정제하는 공정이 일반적이며, 국내 한글 표기에는 ‘정제포마스올리브유’로만 적혀
                  용매 추출 여부가 별도로 표시되지 않습니다.
                </dd>
              </div>
              <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                <dt className="font-serif text-[14px] sm:text-[16px] text-clay">점수 안내</dt>
                <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
                  성분·스펙 점수는 등급·발연점(퓨어·라이트 3 · 포마스 2 · 엑스트라버진 1점) · 정제·추출 투명 표기(퓨어:
                  정제+압착 비율 공개 2 · 비율 미공개 1 · 포마스 1점) · 용기(차광 유리·캔 2 · 유리 1.5 · 플라스틱 0.5점) ·
                  원산지(단일 2 · 혼합 1점) · HACCP 등 표기(1점)를 더한 값(최대 10점)입니다. 발연점 수치는 제조사 표기가 아닌
                  일반 기준(퓨어·라이트·포마스 230~240°C 안팎, 엑스트라버진 190~210°C 안팎)이며, 제품 표기·정보 공개 충실도
                  기준입니다. 건강 효과를 보증하지 않습니다.
                </dd>
              </div>
            </>
          )}
          {isHumidifier && (
            <>
              <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                <dt className="font-serif text-[14px] sm:text-[16px] text-forest">비교 대상</dt>
                <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
                  가정용 3L 이상 가습기 18종을 가열식·자연기화식·복합식·초음파식으로 나눠 같은 저울에 올렸습니다.
                  무선 미니 휴대용 가습기·차량용·산업용 대형(15L 이상)은 같은 기준으로 묶기 어려워 뺐습니다.
                  ‘복합식’은 제품마다 조합이 달라(가열+초음파 / UV+초음파) 스펙표의 가열·UV·완벽세척 여부를 따로
                  확인해 배점했습니다.
                </dd>
              </div>
              <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                <dt className="font-serif text-[14px] sm:text-[16px] text-clay">점수 안내</dt>
                <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
                  품질 점수는 ① 방식·살균(가열식 3 · 복합식 2.5 · 자연기화식 2 · 초음파식 1.5, UV살균이 있으면
                  초음파식 2점) ② 수조 소재(316 스테인리스 2 · 스테인리스 수조 1.5 · 진동자·가열판 등 부분 1 · 미표기·플라스틱
                  0.5점) ③ 세척·건조(완벽세척+자동건조·자동세척 2 · 1개(+UV) 1.5 · 간편세척 1 · 표기 없음 0.5점) ④ 물통
                  용량(6L 이상 1 · 4~5.9L 0.75 · 3~3.9L 0.5 · 3L 미만 0.25점) ⑤ 최대 분무량(500cc/h 이상 0.5 · 400~499cc 0.4 ·
                  300~399cc 0.3 · 미표기 0점) ⑥ 필터·유지비(필터 없음 1 · 세척용 필터 0.75 · 교체형 필터 0.5점) ⑦ 안전장치(3개
                  이상 0.5 · 2개 0.4 · 1개 0.25점)를 더한 값(최대 10점)입니다. 제품 표기·정보 공개 충실도 기준이며 실제 살균력·소음·
                  전기요금을 보증하지 않습니다. 가격은 2026년 12월 30일 다나와·에누리에서 배송비 포함 금액으로 확인했고,
                  카드 조건가 · N+멤버십 적립 조건가 · 쿠폰 적용가는 순위와 단가에서 제외했습니다.
                </dd>
              </div>
            </>
          )}
          {isKeyboard && (
            <>
              <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                <dt className="font-serif text-[14px] sm:text-[16px] text-forest">비교 대상</dt>
                <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
                  사무용·게이밍·커스텀 기계식·무접점·컬러 감성 키보드 21종을 같은 저울에 올렸습니다. ‘전체 · 사무/무선 · 타건/기계식 ·
                  디자인/감성’ 필터로 용도별로 좁혀볼 수 있습니다. 디자인/감성 필터에는 컬러가 뚜렷한 감성 모델 7종(핑크·딸기우유·딸기라떼·
                  말차라떼·라벤더·라일락·블러쉬 핑크)만 넣었고, 숫자키가 있는 108키 풀배열이 6종·미니가 1종입니다. 그중 AULA S102(22,900원·
                  멤브레인 감성 입문)과 프리플로우 Archon AK39(29,900원·펜타그래프)도 디자인/감성 라인으로 포함하되, 다른 제품과 같은 완성도
                  기준으로 정직하게 매겼습니다. 국내 정품을 대표로 두었고, 해외구매·병행수입만 있는 제품(AULA F99·로프리
                  FLOW 2 84·Wooting 80HE·HHKB)은 카드에 ‘해외구매/병행(국내 정품 A/S 제한)’을 명시했습니다. AULA F99처럼
                  국내 정품(한글·76,000원)과 해외구매(영문·55,110원)가 나뉘는 제품은 해외구매를 대표 가격으로 두고 국내 정품 가격을 카드에
                  함께 적었습니다. 리얼포스 R3는 국내 정품(한글 460,000원)을 대표로 하고 해외구매 R3HB13(403,500원)을 카드에 적었습니다.
                  컬러 감성 라인 밖의 저가 멤브레인·멀티미디어 키보드와 마우스·키캡 단품은 비교하지 않았습니다.
                </dd>
              </div>
              <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                <dt className="font-serif text-[14px] sm:text-[16px] text-clay">점수 안내</dt>
                <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
                  완성도 점수는 ① 타건·구조(최대 4점: 정전용량 무접점 또는 CNC 풀알루미늄+가스켓+다층 흡음재 4.0 · 가스켓 마운트+흡음재 3.25 ·
                  로우프로파일 전용 설계(알루미늄 프레임·사무용 최상급 펜타그래프) 2.75 · 광축·로우프로파일 기계식 등 정밀 스위치 설계 2.25 ·
                  스텝스컬쳐2·스테빌라이저·흡음재 보강 표준 기계식 1.75 · 기본 펜타그래프 1.5 · 기본 구조 1.25 · 기본 멤브레인 0.75) ② 하우징 재질(CNC 풀알루미늄 1.0 · 알루미늄
                  프레임·상판 0.75 · 플라스틱 0.25) ③ 연결 방식(3모드 1.5 · 유선+블루투스 멀티페어링 또는 블루투스+전용 동글 1.25 · 무선
                  단독 1.0 · 유선 전용 0.5) ④ 키캡(PBT 이중사출·염료승화 1.0 · ABS·미표기 0.5) ⑤ 소프트웨어·리맵(QMK/VIA·ZMK 또는
                  아날로그 감도까지 설정하는 전용 소프트웨어 1.0 · 제조사 리맵·매크로 소프트웨어 0.5 · 없음 0) ⑥ 기능·확장(래피드트리거·아날로그
                  0.5 · 8000Hz 0.25 · 핫스왑 0.25 · 노브·터치바 0.25 · 백라이트 0.25, 합계 최대 1.0) ⑦ 보증(2년 0.5 · 1년 0.25 ·
                  미표기 0)을 더한 값(최대 10점)입니다. 정전용량 무접점·사무용 로우프로파일·게이밍 광축/자석축·CNC 풀알루미늄 디자인이 각각
                  최상급 배점을 받을 수 있게 나눴고, 배터리 용량은 스펙 표에만 적고 점수에는 넣지 않았습니다. 제품 표기·정보 공개 기준이며
                  실제 타건감·내구성을 보증하지 않습니다. 가격은 2026년 12월 30일~31일 다나와·에누리에서 배송비 포함 금액으로 확인했고,
                  카드 조건가·쿠폰 적용가는 순위와 단가에서 제외했습니다.
                </dd>
              </div>
            </>
          )}
          {isAvocado && (
            <>              <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                <dt className="font-serif text-[14px] sm:text-[16px] text-forest">비교 대상</dt>
                <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
                  냉압착·비정제 엑스트라버진과 압착 후 정제한 퓨어(정제) 아보카도유를 같은 저울에 올렸습니다.
                  이름만 아보카도유이고 아보카도 51%에 올리브유·해바라기유를 섞은 혼합유(블렌드)는 순위에서 빼고 맨 아래
                  참고로만 두었고, 피부·모발용 비식용 아보카도 오일은 아예 비교하지 않았습니다.
                </dd>
              </div>
              <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                <dt className="font-serif text-[14px] sm:text-[16px] text-clay">점수 안내</dt>
                <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
                  성분·스펙 점수는 유형·등급(엑스트라버진 3 · 버진 2.5 · 퓨어(정제) 2 · 혼합 0점) · 원물·가공 표기(아보카도 100% +
                  냉압착·비정제 또는 정제 표기 2 · 100%만 1.5 · 미표기 0.5점) · 원산지·품종(단일 품종 2 · 단일 원산지 1.5 ·
                  혼합·미표기 1점) · 용기(짙은 차광 유리 2 · 녹색·투명 유리·캔 1.5 · 플라스틱 0.5점) · 인증·표기(1점)를 더한
                  값(최대 10점)입니다. ‘퓨어(Pure)’는 최상급이 아니라 정제유라는 뜻이고, 용기 색·품종(HASS)은 상품 사진·판매처
                  표기로 확인한 값만 적었습니다. 제품 표기·정보 공개 충실도 기준이며 건강 효과를 보증하지 않습니다.
                </dd>
              </div>
            </>
          )}
          {isPotato && (
            <>
              <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                <dt className="font-serif text-[14px] sm:text-[16px] text-forest">비교 대상</dt>
                <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
                  조미 시즈닝 제품을 제외한 오리지널(솔트·씨솔트·클래식) 감자칩만 비교합니다. 어니언·치즈·바베큐·허니버터·식초
                  등 맛 시즈닝이 들어간 제품은 비교 대상에서 뺐습니다. 식감은 케틀칩(소량 배치 저온 튀김·두껍고 단단한 칩)과
                  얇은 칩(얇게 썬 일반 슬라이스 칩)을 배지로 구분하며, ‘얇은 칩만’ 필터로 케틀칩을 빼고 볼 수 있습니다.
                </dd>
              </div>
              <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                <dt className="font-serif text-[14px] sm:text-[16px] text-clay">점수 안내</dt>
                <dd className="text-[12.5px] sm:text-[14.5px] leading-[1.8] text-ink-soft">
                  성분·스펙 점수는 원감자 형태·함량(생감자 90% 이상 4점 · 80~89% 3점 · 60~79% 2점 · 감자플레이크·전분
                  성형 0점) · 오일 종류(아보카도·올리브 3점 · 해바라기·홍화 2점 · 옥수수·카놀라·미강 1점 · 팜올레인유
                  0점) · 전성분 단순성(감자·오일·소금뿐 2점 · 단순 조미 1점 · 합성향료·MSG·감미료·유화제 0점) · 100g당
                  나트륨(300mg 이하 1점 · 301~450mg 0.5점 · 451mg 이상 0점)을 더한 값(최대 10점)입니다. 제품
                  표기·정보 공개 충실도 기준이며 건강 효과를 보증하지 않습니다.
                </dd>
              </div>
            </>
          )}
        </dl>

        <p className="mt-4 text-[11px] sm:text-[13px] leading-relaxed text-ink-faint">
          전체 품목에 공통으로 적용하는 계산 원칙과 제외 기준은{" "}
          <Link href="/#basis" className="text-forest underline-offset-2 hover:underline">
            메인 페이지의 가격 기준
          </Link>
          에서 볼 수 있습니다.
        </p>
      </div>
    </section>
  );
}
