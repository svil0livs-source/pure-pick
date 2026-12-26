import type { FactCheckGuide } from "./products";

/**
 * 레스베라트롤 팩트 체크 — 2026-12-26 원문 확인.
 *
 * 봄 님이 전달한 글(싱클레어 등이 알린 ‘장수·SIRT1 활성화’ 주장에 대한 반박 정리)의
 * 출처 6건을 PubMed·Nature·PMC·NCBI Bookshelf 원문에서 직접 확인해 수치와 결론을 옮겼다.
 * 과장 없이, 원문에 있는 수치와 단서(소그룹 신호·중앙값 수명 등)를 함께 적는다.
 *
 * 이 데이터는 품목 상단 팩트 체크 패널(FactCheckPanel)에만 쓰고, 순위 계산에는 쓰지 않는다.
 */
export const RESVERATROL_FACT_CHECK: FactCheckGuide = {
  id: "resveratrol",
  eyebrow: "팩트 체크 · 논문 원문으로 확인",
  title: "‘장수·노화 역전·SIRT1 활성화’는 사람 임상에서 입증되지 않았습니다",
  lead:
    "데이비드 싱클레어 박사 등으로 널리 알려진 레스베라트롤의 ‘장수 유전자 SIRT1 활성화 → 수명 연장’ 주장은 세포·동물 실험에서 출발했습니다. 사람을 대상으로 한 무작위 대조시험(RCT)과 2025~2026년 메타분석 원문을 직접 확인한 결과, 수명 연장·노화 방지·SIRT1 증가는 확인되지 않았고 일부 대사 지표에서만 작은 효과가 보고됐습니다. 구매 전에 아래 수치와 결론을 먼저 확인하세요.",
  verdictTitle: "주장별 판정",
  verdicts: [
    { claim: "수명 연장 · 장수", verdict: "입증 안 됨", tone: "no" },
    { claim: "SIRT1 직접 활성화", verdict: "근거 없음", tone: "no" },
    { claim: "체중 · 체지방 감소", verdict: "유의차 없음", tone: "no" },
    { claim: "대사 지표(허리둘레·혈압·콜레스테롤)", verdict: "일부 임상 근거", tone: "partial" },
    { claim: "항산화 · 항염증", verdict: "세포·동물 실험 위주", tone: "lab" },
    { claim: "건강한 사람의 노화 방지", verdict: "입증 안 됨", tone: "no" },
  ],
  factsTitle: "실험 결과 데이터 팩트",
  facts: [
    {
      claim: "“레스베라트롤은 SIRT1을 직접 활성화한다”",
      finding:
        "형광 표지를 붙인 인공 펩타이드(Fluor de Lys–SIRT1)에서만 SIRT1이 활성화됐고, 형광 표지를 뗀 p53 펩타이드와 세포에서 분리한 PGC-1α에는 효과가 없었습니다. 인공 기질이 만든 실험 오류라는 결론입니다. 2010년 Nature Biotechnology도 GSK·시르트리스 계열 화합물이 같은 측정 오류에 걸렸다고 보도했습니다.",
      source: "Beher et al., Chem Biol Drug Des 2009 · Schmidt, Nat Biotechnol 2010 (보도)",
      links: [
        { label: "PubMed 19843076", url: "https://pubmed.ncbi.nlm.nih.gov/19843076/" },
        { label: "Nature Biotechnology 2010", url: "https://www.nature.com/articles/nbt0310-185" },
      ],
    },
    {
      claim: "“사람의 SIRT1을 높인다”",
      finding:
        "무작위 대조시험 11개를 종합한 메타분석에서 SIRT1 유전자 발현(SMD 0.05, 95% CI −0.24~0.34, P=0.73)·단백질 발현(SMD 0.30, P=0.18)·혈중 수치(MD −0.04, P=0.70) 모두 대조군과 유의한 차이가 없었습니다. 다만 12주 미만·혈액 조직 소그룹에서 유전자 발현 증가 신호가 있었고, 용량·기간에 따라 결과가 달라질 수 있다고 밝혔습니다.",
      source: "Mansouri et al., J Acad Nutr Diet 2025 (GRADE 평가)",
      links: [{ label: "PubMed 40158656", url: "https://pubmed.ncbi.nlm.nih.gov/40158656/" }],
    },
    {
      claim: "“영장류에서도 칼로리 제한처럼 수명을 늘린다”",
      finding:
        "회색쥐여우원숭이 수컷 33마리(레스베라트롤 18마리, 200mg/kg/일)를 평생 관찰한 결과 중앙값 수명은 7.9년 대 6.4년으로 길었지만, 전체 사망률·나이 관련 사망률·최대 수명은 유의한 차이가 없었습니다. 노년기 뇌 회백질 위축은 오히려 빨라져 장기 복용에 주의를 권고했습니다.",
      source: "Pifferi et al., Communications Biology 2025 (2월 28일)",
      links: [
        { label: "Nature s42003-024-07387-9", url: "https://www.nature.com/articles/s42003-024-07387-9" },
        { label: "PMC11871233", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11871233/" },
      ],
    },
    {
      claim: "“체중·체지방을 줄여 준다”",
      finding:
        "과체중·비만 성인 1,005명, 무작위 대조시험 23개 메타분석에서 체중(−1.42kg, 95% CI −3.19~0.35, P=0.117)·체지방량(P=0.679)·체지방률(−0.88%, P=0.094)·BMI(P=0.055) 모두 유의한 감소가 없었습니다. 허리둘레만 −1.93cm(P=0.001) 줄었고, 하루 1,000mg 미만·12주 이상·여성 소그룹에서만 체중 감소가 나타났습니다.",
      source: "Setayesh et al., Int J Obes 2025 (온라인 12월 27일)",
      links: [
        { label: "Nature s41366-025-01994-0", url: "https://www.nature.com/articles/s41366-025-01994-0" },
      ],
    },
    {
      claim: "“2026년 대규모 종합분석은 대사 지표 개선을 보여 준다”",
      finding:
        "45개 메타분석·129개 연관성 중 35개가 유의했고, 높은 확실성 근거는 4개였습니다 — 허리둘레 −0.80cm, 과체중 성인의 총콜레스테롤 −0.19mmol/L, 제2형 당뇨 환자의 수축기 혈압 −7.97mmHg·이완기 혈압 −3.55mmHg. 모두 질환자·대리지표이고, 이 리뷰의 평가 대상에 수명·사망률은 없습니다.",
      source: "Sun et al., Nutrition Journal 2026 (25:63)",
      links: [{ label: "PMC13196030", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13196030/" }],
    },
    {
      claim: "“부작용은 없다”",
      finding:
        "위장 불편·메스꺼움·두통·피로가 보고됩니다. 하루 1.5~3.0g 고용량 시험에서는 ALT·AST 평균이 약간 올랐다가 중단 후 정상으로 돌아왔고, 임상적으로 뚜렷한 간 손상 사례는 없었습니다(간 손상 가능성 등급 E). 항응고제·에스트로겐 등 약물과 상호작용 가능성이 있습니다. 경구 흡수율이 낮고 혈액에서는 대부분 황산·글루쿠론산 결합체로 존재합니다.",
      source: "NIH LiverTox — Resveratrol (2024-11-30 개정)",
      links: [
        { label: "NCBI Bookshelf NBK548465", url: "https://www.ncbi.nlm.nih.gov/books/NBK548465/" },
      ],
    },
  ],
  bottomTitle: "그래도 검토한다면 — ‘트랜스-레스베라트롤’ 순수 함량으로 비교하세요",
  bottomLines: [
    "아래 12종은 효능 순위가 아니라, 라벨에 적힌 트랜스-레스베라트롤 mg을 기준으로 계산한 배송비 포함 100mg당 가격 순위입니다.",
    "‘600mg’이 호장근 추출물(복합물) 총량이거나 50% 트랜스 환산인 제품, 복합 제제(퀘르세틴·NR 등)에 트랜스-레스베라트롤이 40~150mg뿐인 제품도 같은 기준으로 다시 계산했습니다.",
    "장수·노화 방지 목적이라면 현재 인체 근거로는 구매를 권하지 않습니다. 복용 중인 약(항응고제·항혈소판제·NSAIDs 등)이 있으면 의사·약사와 먼저 상의하세요.",
  ],
  disclaimer:
    "이 안내는 의료 진단·치료·예방을 대신하지 않으며, 원문 논문에 적힌 수치와 결론만 옮겼습니다. 출처를 누르면 원문으로 이동합니다.",
};
