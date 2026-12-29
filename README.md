# 순수픽 (PURE PICK) — 진짜가성비 비교사이트 (저장소: pure-pick)

> 좋은 성분, 합리적인 선택 — 성분함량 비교 · 진짜 가성비 추천
>
> 무조건 싼 제품은 NO! 성분과 함량까지 따져보고 진짜 가치 있는 제품을 찾아드립니다.

광고성 후기에 지친 소비자를 위한 **성분·함량·가격 비교 플랫폼**입니다.
처음에는 두 품목으로 시작해, 같은 기준으로 상품군을 계속 넓혀 갑니다.

1. **무정제수 알로에 수딩젤** — 판매 단가(100ml당) · 알로에 배합 함량(%)
2. **100% 순수 비타민C 분말** — 판매 단가(10g당) · 아스코르빈산 함량(%)
3. **NMN (알약·캡슐)** — 1일 NMN mg · 10g당 단가
4. **NMN (가루)** — 1일 NMN mg · 10g당 단가
5. **크레아틴 (알약·정제)** — 순수 크레아틴 10g당 단가
6. **크레아틴 (가루)** — 순수 크레아틴 10g당 단가 · 크레아퓨어
7. **콜라겐 (가루·스틱)** — 1일 콜라겐 mg · 순수 콜라겐 10g당 단가
8. **콜라겐 (알약·캡슐)** — 1일 콜라겐 mg · 순수 콜라겐 10g당 단가

알약과 가루는 처음부터 별도 품목(03~08)으로 나누어, 알약끼리·가루끼리 각자의
1위(최저가·고함량·진짜가성비)와 순위표를 계산합니다. 영양제 품목에는
기대 효능·복용 팁·주의사항(`benefits`)이 붙어 품목 헤더 아래 접이식으로 보입니다.

카테고리 허브(건강·영양 / 뷰티·케어 / 생활용품 / 식품·분말)에서 비교할 품목을 고르며,
데이터가 준비된 품목만 열립니다.

순위 기준은 세 가지이며, 품목마다 쓰는 성분 데이터가 다릅니다.

- **최저가** — 판매 단가(100ml·10g당)가 낮은 순
- **고함량** — 유효성분 배합 함량이 높은 순 (같으면 판매 단가가 낮은 순)
- **진짜가성비** — 유효성분 기준 단가(유효성분 100ml·10g당)가 낮은 순

- Next.js 16 (App Router) · TypeScript · Tailwind CSS v4
- Vercel 배포에 바로 올릴 수 있는 정적 페이지 (서버 기능 없음)
- 가격 기준: **2026년 12월**
- 배포 주소: **https://pure-pick-seven.vercel.app**

## 로컬에서 실행

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 배포용 빌드
npm run lint    # 코드 검사
```

## 상품 데이터 고치기 — `src/data/products.ts`

상품·가격·쿠팡 링크는 이 파일 한 곳에서만 관리합니다. 컴포넌트는 건드릴 필요가 없습니다.

### 쿠팡 파트너스 링크만 바꾸기

파일 위쪽의 기본 링크를 바꾸면 링크를 따로 지정하지 않은 상품에 모두 적용됩니다.

```ts
export const AFFILIATE_URL = "https://coupa.ng/bH13h7";
```

상품마다 다른 링크를 쓰려면 그 상품의 `buyUrl`만 바꿉니다.

```ts
{
  id: "aromatica-aloe",
  // …
  buyUrl: "https://coupa.ng/새-링크",
}
```

모든 구매 링크는 `target="_blank" rel="noopener noreferrer"`로 열립니다.

### 새 상품 추가하기

`products` 배열에 같은 모양의 객체를 하나 더 넣으면 목록·순위·단가가 자동으로 계산됩니다.
**순위는 직접 적지 않습니다.** 지금 선택된 필터 안에서 단가가 낮은 순서로 자동 정렬됩니다.

```ts
{
  id: "new-product",              // 겹치지 않는 식별자
  category: "aloe",               // "aloe" | "vitamin-c"
  name: "제품 이름",
  maker: "브랜드",
  claims: ["정제수 0%"],          // 카드에 붙는 짧은 표기
  ingredients: { waterFree: true, fragranceFree: true, ethanolFree: true },
  offers: [                       // 첫 번째 구성이 대표 가격입니다
    { label: "리필 500ml × 2개", price: 18500, size: 1000, primary: true },
    { label: "본품 500ml", price: 10700, size: 500 },
  ],
  note: "한 줄 설명",
  tags: ["water-free", "clean"],  // 필터에 쓰이는 태그
  buyUrl: AFFILIATE_URL,
}
```

- `size`는 ml(액체·젤) 또는 g(분말)입니다. 카테고리의 단위와 같아야 합니다.
- 단가는 `가격 ÷ 총 용량 × 100ml(또는 10g)`으로 계산해 원 단위로 반올림합니다.
- 경고가 필요한 상품은 `tone: "caution"`을 넣으면 목록 맨 아래에 별도 카드로 표시되고 순위에서 빠집니다.
  이 카드들 위에는 “참고 · 무조건 최저가 선택 시” 안내 상자가 붙고, 구매 버튼은 주황색(`bg-clay`)으로 바뀝니다.
- 필터는 각 카테고리의 `filters`에 있고, 상품의 `tags`와 맞춰 보여 줍니다. 처음 열 때는 `defaultFilter`로 시작합니다.
  - 알로에: `water-free`(정제수 0%) · `clean`(무향료·무에탄올) · `all` — 기본은 `water-free`
  - 크레아틴 가루: `creapure`(크레아퓨어) · `all`
  - 비타민C: `powder`(분말) · `all`(스틱 포함)
  - 기본 필터에서 가려진 제품이 있으면 “N종 더 비교하기” 버튼 아래에, 그중 저가 참고 상품이 몇 종인지 함께 적습니다.

### 가격 기준일 바꾸기

```ts
export const PRICE_AS_OF = "2026년 12월";
```

## 구조

```
src/
  app/
    layout.tsx        # SEO 메타데이터(제목·설명·Open Graph), 글꼴
    page.tsx          # 섹션 조립, 구조화 데이터(JSON-LD)
    globals.css       # 디자인 토큰(아이보리·에메랄드), 공통 스타일
    icon.svg          # 파비콘
  components/
    SiteHeader.tsx    # 상단 메뉴
    Hero.tsx          # 첫 화면 (3기준 요약 + 1위 카드)
    CategorySelection.tsx  # 품목·기준·필터 선택 상태 (허브·목록·요약 공유)
    CategoryHub.tsx   # “어떤 제품을 비교할까요?” 4대 카테고리 허브
    WinnerCard.tsx    # 세 기준 1위 자동 계산 카드 (상단·목록 공용)
    Method.tsx        # 비교 원칙 3단계
    ProductExplorer.tsx  # 품목 탭 · 필터 · 순위 목록 (클라이언트)
    UnitPriceCalculator.tsx  # 단가 계산기 (클라이언트)
    Basis.tsx         # 가격 기준과 한계
    ItemRequest.tsx   # ‘찾으시는 품목이 없나요?’ 요청 배너·모달 (클라이언트)
    SiteFooter.tsx
  data/
    products.ts       # 상품·카테고리 데이터와 단가·순위 계산 함수
    catalog.ts        # 4대 카테고리 허브 구성
    site.ts           # 사이트 이름·슬로건·메타 문구
    itemRequest.ts    # 품목 요청 폼 수신 주소(FlowForm)·글자 수 제한
public/
  og.png              # 공유 썸네일(1200×630)
```

## 금융·생활 코너 (`/cards` · `/telecom`)

성분·단가 비교 품목과 분리해 운영하는 별도 코너입니다. 홈 탐색 바·카테고리 영역의 파랑(price) 바로가기와 헤더·푸터·사이트맵으로 연결됩니다.

- **`/cards` — 금융·카드 피킹률**: 데이터 `src/data/cards.ts`, 컴포넌트 `CardExplorer.tsx`·`CardPickingCalculator.tsx`, 페이지 `src/app/cards/page.tsx`.
- **`/telecom` — 통신비 제휴할인**: 데이터 `src/data/telecom.ts`, 컴포넌트 `TelecomExplorer.tsx`(제휴카드·알뜰폰 탭)·`TelecomSimulator.tsx`(절약 시뮬레이터), 페이지 `src/app/telecom/page.tsx`.
  - 카드: 진짜 월 체감 할인액 = 월 할인 − 연회비 ÷ 12, 피킹률 = (월 할인 − 연회비 ÷ 12) ÷ 전월 실적 × 100.
  - 알뜰폰: 12·24개월 월평균 실부담 = (프로모션 요금 × 프로모션 개월 + 정상 요금 × 남은 개월) ÷ 기간.
  - 기준 시점은 `TELECOM_AS_OF`(2026-12-29) — 프로모션·요금이 바뀌면 `TELECOM_CARDS`·`MVNO_PLANS` 숫자만 갈아끼우면 됩니다.

## 배포 (Vercel)

현재 배포 주소는 https://pure-pick-seven.vercel.app 이고, `main` 브랜치에 푸시하면 Vercel이 자동으로 다시 배포합니다.

1. GitHub 저장소(`pure-pick`)를 Vercel에서 **Import**
2. Framework는 Next.js로 자동 인식됩니다. 환경 변수는 없습니다.
3. 빌드 명령 `npm run build`, 출력은 기본값 그대로 두면 됩니다.

주소가 바뀌면 `src/app/layout.tsx`의 `siteUrl`도 새 주소로 고쳐 주세요. canonical·Open Graph 주소가
그 값에서 함께 만들어집니다.

### 품목 요청 기능 (FlowForm)

홈·카테고리 페이지 맨 아래 ‘비교 원하는 품목 요청하기’ 폼은 별도 DB 없이
[FlowForm](https://flowform.to) 무료 엔드포인트(`src/data/itemRequest.ts`)로
`vsil0lisv@naver.com` 메일함에 전송됩니다. 가입·API 키·첫 인증 절차 없이
바로 도착하며, 메일은 `forms@flowform.to` 발신으로 옵니다. 받는 주소를 바꾸려면
`ITEM_REQUEST_EMAIL` 값만 고치면 됩니다. (처음 쓴 FormSubmit은 POST가 Cloudflare에
막혀 전송되지 않아 FlowForm으로 바꿨습니다.)

## 고지

이 페이지의 구매 링크는 쿠팡 파트너스, 링크프라이스, 애드픽 쇼핑메이트 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.
가격은 2026년 12월 확인 기준이며 판매처 사정에 따라 바뀝니다. 성분 표기는 각 브랜드의 공식 표기를
따랐습니다.
