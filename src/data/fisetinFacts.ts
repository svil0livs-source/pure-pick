import type { FactCheckGuide } from "./products";

/**
 * 피세틴 팩트 체크 — 2026-12-26 원문·등록 기록 확인.
 *
 * 출처를 직접 확인해 수치와 결론을 옮겼다.
 * - Sandoval-Caballero et al., Nutrients 2026;18(18):2999 (PMC13610105) — 등록 임상 34건, 완료·결과 공개 4건
 * - ClinicalTrials.gov NCT03675724(AFFIRM-LITE) · NCT03430037(AFFIRM) · NCT06431932(Fisetin HIGH) · NCT06133634
 * - Darvish et al., Physiology 2026;41(S1) 초록 — 고령자 41명, BioFisetin 2mg/kg/일, FMD 41% 개선 등
 * - Kirkland & Tchkonia, J Intern Med 2020 (PMC7405395) — ‘hit-and-run’ 간헐 투여 근거
 * - NCT04210986 프로토콜 문서 — 20mg/kg/일 2일 후 28일 휴약, 요거트·푸딩 등에 섞어 복용, CYP2C9·CYP3A4 억제
 *
 * 고용량 요법 섹션은 의료 권고가 아니라 임상시험에서 검증 중인 연구 프로토콜 정보임을 배지로 먼저 밝힌다.
 * 이 데이터는 품목 상단 팩트 체크 패널(FactCheckPanel)에만 쓰고, 순위 계산에는 쓰지 않는다.
 */
export const FISETIN_FACT_CHECK: FactCheckGuide = {
  id: "fisetin",
  eyebrow: "팩트 체크 · 임상시험 등록 기록으로 확인",
  title: "‘노화 역전·수명 연장’은 아직 사람 임상에서 입증되지 않았습니다",
  lead:
    "‘노화 역전·수명 연장’은 아직 사람 임상에서 입증되지 않았습니다 — 고용량 요법은 현재 임상시험에서 검증 중인 연구 프로토콜입니다. 피세틴은 세포·동물 실험에서 노화세포를 제거하는 ‘세놀리틱’ 후보로 주목받았지만, 사람 대상 근거는 소규모·초기 단계에 머물러 있습니다. 2026년 9월 Nutrients 종합 리뷰와 ClinicalTrials.gov 등록 기록을 직접 확인한 결과, 사람 대상 노화 억제·질환 예방 효능과 장기 고용량 안전성은 아직 확립되지 않았습니다.",
  verdictTitle: "주장별 판정",
  verdicts: [
    { claim: "노화 역전 · 수명 연장", verdict: "입증 안 됨", tone: "no" },
    { claim: "노화세포 제거(세놀리틱)", verdict: "세포·동물 실험 위주", tone: "lab" },
    { claim: "노쇠 · 염증 개선(메이요 임상)", verdict: "진행 중 · 결과 미확정", tone: "lab" },
    { claim: "혈관 기능 · 노화 표지자", verdict: "소규모 파일럿 신호", tone: "partial" },
    { claim: "매일 먹는 일반 복용량", verdict: "정해진 용량 없음", tone: "no" },
    { claim: "고용량 간헐 복용 안전성", verdict: "장기 데이터 부족", tone: "no" },
  ],
  factsTitle: "실험 결과 데이터 팩트",
  facts: [
    {
      claim: "2026년 9월 Nutrients 종합 리뷰 — 등록 임상 34건 중 결과가 나온 사람 시험은 4건",
      finding:
        "Sandoval-Caballero 등이 ClinicalTrials.gov와 WHO ICTRP에서 피세틴 등록 임상시험 34건(2026년 8월 검색)을 분석했습니다. 이 중 완료돼 결과가 공개된 시험은 4건(11.8%)뿐이었고, 소규모·다중 중재·비대조·탐색적 설계 탓에 사람에서의 피세틴 효능을 확립하기 어렵다고 결론 내렸습니다. 사용 가능한 사람 근거만으로는 장기 고용량 안전성 프로필과 병용 약물 상호작용도 아직 충분히 규명되지 않았다고 밝혔습니다.",
      source: "Sandoval-Caballero et al., Nutrients 2026;18(18):2999 (2026-09-14)",
      links: [
        { label: "PMC13610105", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13610105/" },
        { label: "DOI 10.3390/nu18182999", url: "https://doi.org/10.3390/nu18182999" },
      ],
    },
    {
      claim: "메이요 클리닉 AFFIRM-LITE · AFFIRM — 70세 이상, 20mg/kg/일 × 연속 2일",
      finding:
        "메이요 클리닉은 70세 이상 노쇠 고령자 대상 AFFIRM-LITE(NCT03675724, 대상 40명)와 70세 이상 보행 장애가 있는 고령 여성 대상 AFFIRM(NCT03430037, 대상 40명) 2상 무작위·위약 대조시험을 진행 중입니다. 두 시험 모두 피세틴 20mg/kg/일을 연속 2일 투여하며, AFFIRM은 이를 2개월 연속 매월 반복합니다. 두 시험 모두 ‘초청에 의한 모집’ 상태이고 완료 예정은 2027년 11월이라, 노쇠·염증 개선을 확인할 대규모 효능·안전성 결과는 아직 나오지 않았습니다.",
      source: "ClinicalTrials.gov — Mayo Clinic (AFFIRM-LITE · AFFIRM)",
      links: [
        { label: "NCT03675724 AFFIRM-LITE", url: "https://clinicaltrials.gov/study/NCT03675724" },
        { label: "NCT03430037 AFFIRM", url: "https://clinicaltrials.gov/study/NCT03430037" },
      ],
    },
    {
      claim: "덴마크 Fisetin HIGH — 건강인 20명·만성질환 고령자 40명, 같은 20mg/kg/일 × 2일",
      finding:
        "Hvidovre 대학병원이 주도하고 메이요 클리닉 등이 협력하는 1상·2a상 파일럿(NCT06431932)입니다. 건강한 성인 20명(단일군 공개)과 만성질환을 가진 고령자 40명(무작위·위약 대조)에게 피세틴 20mg/kg/일을 연속 2일 투여한 뒤 최대 3개월간 약동학·안전성·염증·노화 표지자를 관찰합니다. 2026년 3월 24일 시작해 2028년 12월 31일 완료 예정인 모집 중 시험이라 결과는 아직 없습니다.",
      source: "ClinicalTrials.gov — NCT06431932 (Fisetin HIGH, Hvidovre University Hospital · Mayo Clinic)",
      links: [{ label: "NCT06431932 Fisetin HIGH", url: "https://clinicaltrials.gov/study/NCT06431932" }],
    },
    {
      claim: "2026년 5월 혈관 기능 소규모 RCT — 고령자 41명, 흡수 강화 제형 2mg/kg/일",
      finding:
        "65세 이상 고령자 41명(피세틴 22명·위약 19명)에게 흡수 강화 제형(BioFisetin) 2mg/kg/일을 3일씩, 2주 간격으로 두 번 투여했습니다. 상완동맥 혈류매개확장(FMD)이 3.9%→5.5%로 41% 개선됐고, 말초혈액 단핵세포의 노화 표지자 p21(CDKN1A) 발현은 12% 감소했습니다(Lamin B1은 16% 증가, P=0.06). 다만 표본이 작은 파일럿이고, 학회 초록(Physiology 41(S1), 2026년 5월)으로 학술지 정식 논문이 아니어서 추가 검증이 필요합니다.",
      source: "Darvish et al., Physiology 2026;41(S1) 초록 (American Physiology Summit 2026) · NCT06133634",
      links: [
        { label: "DOI 10.1152/physiol.2026.41.s1.2277288", url: "https://doi.org/10.1152/physiol.2026.41.s1.2277288" },
        { label: "NCT06133634", url: "https://clinicaltrials.gov/study/NCT06133634" },
      ],
    },
  ],
  protocol: {
    title: "고용량 요법(세놀리틱 ‘Hit-and-Run’) — 연구 프로토콜 정보",
    badge: "의료 권고 아님 · 연구 프로토콜",
    principle:
      "노화세포는 제거된 뒤 다시 쌓이는 데 수 주가 걸린다는 가설에 기반한 방식입니다. 매일 같은 양을 먹는 대신, 단기간 고용량으로 노화세포를 한 번에 겨냥한 뒤 수 주간 쉬는 ‘hit-and-run’ 전략으로, 메이요 클리닉 노화 연구진의 리뷰(Kirkland & Tchkonia, J Intern Med 2020)에서 제안돼 임상시험에 쓰이고 있습니다. 피세틴의 혈중 반감기는 약 1.1시간으로 짧지만, 세포에 대한 작용은 더 오래 남습니다.",
    doseTitle: "메이요 클리닉 표준 연구 용량",
    doseLines: [
      "체중 1kg당 하루 20mg × 연속 2일 복용",
      "이후 최소 2~4주, 보통 1달(28일) 휴약 — 메이요 클리닉 임상시험은 28일 간격으로 다시 2일 복용",
    ],
    examples: [
      { weight: "55kg", perDay: "1,100mg" },
      { weight: "60kg", perDay: "1,200mg" },
      { weight: "70kg", perDay: "1,400mg" },
    ],
    tipsTitle: "임상 기준 복용 방법",
    tips: [
      "피세틴은 지용성이라 물에 거의 녹지 않고, 빈속에서 흡수가 극히 낮습니다.",
      "임상시험에서는 100mg 캡슐을 열어 가루를 요거트·푸딩·애플소스 같은 식품에 섞거나, 지방이 포함된 식사 직후 나눠 먹도록 했고, 그날 몫은 30분 안에 다 먹도록 안내했습니다.",
      "시판 제품 중 ‘한 달에 5일, 하루 1,500mg’처럼 간헐 고용량을 라벨 권장량으로 적은 제품이 있지만, 이는 제품 라벨이지 임상시험에서 효능이 확인된 용량이 아닙니다.",
    ],
    formulationTitle: "흡수 강화 제형은 더 낮은 용량으로 시험",
    formulation:
      "리포좀·갈락토만난 코팅 등 흡수율을 높인 제형(예: 라이프익스텐션 Bio-Fisetin)은 같은 피세틴 양에서도 혈중 노출이 일반 피세틴보다 크게 높은 것으로 보고됐습니다. 미국 콜로라도대 혈관 기능 시험(NCT06133634)도 일반 피세틴의 20mg/kg이 아니라 BioFisetin 2mg/kg/일을 3일씩 2주 간격으로 두 번 투여하는 낮은 용량을 썼습니다. 제형이 다르면 같은 mg을 1:1로 비교할 수 없습니다.",
    safetyTitle: "고용량 주의사항 · 안전성",
    safetyLines: [
      "20mg/kg 같은 고용량을 장기간 먹었을 때의 안전성과 다른 약과의 상호작용 데이터는 아직 부족합니다. 2026년 Nutrients 리뷰도 장기 안전성 프로필이 확립되지 않았다고 밝혔습니다.",
      "임상시험 프로토콜에 적힌 잠재 부작용은 식욕 감소·메스꺼움·구토·설사·입 마름·피로 등이고, 소규모 초기 자료에서는 일시적인 신장 기능 저하 1건이 피세틴 또는 위약과 ‘관련 가능’으로 보고됐습니다.",
      "피세틴은 간 효소 CYP2C9·CYP3A4를 억제해 와파린 같은 항응고제, 아스피린 등 항혈소판제, 혈당강하제의 작용을 강화할 수 있습니다. 메이요 클리닉 시험들은 항응고제나 좁은 치료 범위 약물, 유의한 간·신장 질환자를 제외 기준으로 두고 있습니다.",
      "간·신장 질환자, 임신·수유 중인 사람, 항응고제·항혈소판제·혈당강하제 복용자는 임의로 고용량을 복용하면 안 되고, 의사·약사와 먼저 상의해야 합니다.",
      "국내 식약처는 피세틴을 건강기능식품 기능성 원료로 인정하지 않았습니다. 시판 제품은 대부분 일반식품·직구 보충제입니다.",
    ],
    note:
      "이 섹션은 임상시험 등록 기록과 논문에 적힌 연구 프로토콜을 옮긴 정보이며, 복용을 권하는 의료 조언이 아닙니다.",
    links: [
      { label: "Kirkland & Tchkonia, J Intern Med 2020 (PMC7405395)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7405395/" },
      { label: "NCT04210986 프로토콜 요약", url: "https://clinicaltrials.gov/study/NCT04210986" },
    ],
  },
  bottomTitle: "그래도 검토한다면 — ‘순수 피세틴’ mg으로 비교하고, 연구 용량을 임의로 따라 하지 마세요",
  bottomLines: [
    "아래 13종은 효능 순위가 아니라, 라벨에 적힌 순수 피세틴 mg을 기준으로 계산한 배송비 포함 피세틴 100mg당 가격 순위입니다.",
    "‘피세틴 500mg’이 2캡슐 합계이거나 98% 추출물 총량인 제품, 복합물 44.5mg 중 피세틴이 8mg뿐인 제품도 같은 기준으로 다시 계산했습니다.",
    "노화 역전·수명 연장 목적이라면 현재 인체 근거로는 구매를 권하지 않습니다. 복용 중인 약(항응고제·항혈소판제·혈당강하제 등)이 있으면 의사·약사와 먼저 상의하세요.",
  ],
  disclaimer:
    "이 안내는 의료 진단·치료·예방을 대신하지 않으며, 원문 논문과 임상시험 등록 기록에 적힌 수치와 결론만 옮겼습니다. 출처를 누르면 원문으로 이동합니다.",
};
