import { products, type Product } from "./products";

/**
 * 상품별 실제 가격 확인일(YYYY-MM-DD).
 *
 * 2026-12-20 전 품목(18개 품목·132종) 가격을 에누리닷컴 카탈로그·다나와·각 공식몰·
 * 아이허브·마켓컬리·SSF샵·11번가 등에서 다시 확인해 모두 2026-12-20으로 갱신했다.
 * (쿠팡·네이버는 원격 접속이 차단돼 있어 에누리·다나와와 공식몰 페이지로 대체 확인)
 * 2026-12-21에는 17번 크라이오 쿨러만 유선형(신규 3종 포함)·무선형으로 다시 확인해 날짜를 갱신했다.
 * 2026-12-22에는 19번 감자칩(오리지널·솔트 14종)을 에누리·다나와·코스트코·G마켓·크로켓·공식몰에서 확인해 추가했다.
 * 2026-12-24에는 13번 MTS 롤러 6종의 가격·재고를 에누리·다나와·G마켓·네이버 브랜드스토어·자사몰에서 다시 확인하고, 루치온 더마부스트 540(0.25mm)을 새로 추가했다.
 * 같은 날 20번 올리브유(생식용·엑스트라버진 9종)와 21번 올리브유(튀김·고열 조리용 10종)를 코스트코·다나와·에누리·마켓컬리·G마켓·공식몰에서 확인해 추가했다.
 * 2026-12-25에는 다나와·에누리·아이허브·마켓컬리·코스트코·11번가 등에서 다시 확인한 상품의 날짜를 2026-12-25로 갱신하고,
 * 가격이 바뀐 상품(코리원 비타민C·아로마티카 알로에·뉴트리코스트/프로헬스/로킷/종근당 NMN, CGN 콜라겐업, 옵티멈 크레아틴,
 * 크리넥스 데코앤소프트·모나리자·숨 화장지, 하라즈 헤어 세럼, 커클랜드 칩, 다나 에탄올 1L 등)은 새 실측가로 고쳤다.
 * 오늘 실측하지 못했거나 가격 근거가 엇갈린 상품은 이전 확인일을 그대로 둔다.
 * 확인하지 않은 날짜를 임의로 오늘 날짜로 채우지 않는다.
 */
export const PRICE_CHECKED_ON: Record<string, string> = {
  "aromatica-aloe": "2026-12-25",
  "sidmool-aloe-96": "2026-12-20",
  "bringgreen-99": "2026-12-25",
  "bringgreen-97": "2026-12-20",
  "holika-holika-99": "2026-12-25",
  "lowcost-purity-100": "2026-12-20",
  "koriwon-vitc": "2026-12-25",
  "nowfoods-vitc": "2026-12-20",
  "puresfood-vitc-stick": "2026-12-20",
  "dsm-vitc": "2026-12-20",
  "nutricost-nmn-capsule": "2026-12-20",
  "cgn-nmn-capsule": "2026-12-20",
  "prohealth-nmn-1000": "2026-12-25",
  "rokit-nmn-ptero": "2026-12-25",
  "denps-nmn-250": "2026-12-20",
  "neurogan-nmn-powder": "2026-12-20",
  "cgn-nmn-powder": "2026-12-20",
  "prohealth-nmn-powder": "2026-12-20",
  "justglow-nmn-powder": "2026-12-20",
  "ckd-nmn-1000": "2026-12-25",
  "celluvita-nmn-stick": "2026-12-20",
  "nutricost-creatine-capsule": "2026-12-25",
  "samdae500-creatine-tablet": "2026-12-25",
  "optimum-creatine-200": "2026-12-25",
  "musclekingkong-creatine": "2026-12-20",
  "jambaekee-creatine-1200": "2026-12-20",
  "forcefactor-creatine-1000": "2026-12-20",
  "nowfoods-creatine-1000": "2026-12-20",
  "healthorigins-creatine-creapure-600": "2026-12-20",
  "jambaekee-creatine-creapure-300": "2026-12-20",
  "evercollagen-time-biotin": "2026-12-20",
  "bblab-collagen-s": "2026-12-20",
  "ckd-allatme-collagen-3270": "2026-12-20",
  "gnm-collagen-300da": "2026-12-20",
  "cgn-collagenup-464": "2026-12-25",
  "lifill-derma-signature-rn": "2026-12-20",
  "paleo-collagen-biotin-elastin": "2026-12-20",
  "nutridday-signature-collagen": "2026-12-20",
  "doctors-best-collagen-1-3": "2026-12-25",
  "celltrion-11st-1plus1": "2026-12-25",
  "coupang-2pack": "2026-12-20",
  "musinsa-single": "2026-12-20",
  "ssf-single": "2026-12-20",
  "lotteon-1plus1": "2026-12-20",
  "gmarket-2pack": "2026-12-20",
  "lotteimall-single": "2026-12-20",
  "kurly-single": "2026-12-20",
  "jinhae-royal-jelly-4": "2026-12-20",
  "haechan-royal-jelly-2": "2026-12-20",
  "kkulbarun-royal-jelly-1": "2026-12-20",
  "hampyeong-royal-jelly-5": "2026-12-20",
  "hoabee-royal-jelly-1kg": "2026-12-20",
  "agblue-royal-jelly-powder": "2026-12-20",
  "duson-royal-jelly-powder": "2026-12-20",
  "envital-royal-jelly-30": "2026-12-20",
  "agblue-royal-jelly-60": "2026-12-20",
  "agblue-royal-jelly-premium": "2026-12-20",
  "now-royal-jelly-500": "2026-12-20",
  "vitatree-royal-jelly-1600": "2026-12-20",
  "broki-mts-540": "2026-12-24",
  "stk-titanium-roller": "2026-12-24",
  "neria-face-mts-025": "2026-12-24",
  "bellrose-mts-4set": "2026-12-24",
  "tramicell-titanium-600": "2026-12-24",
  "mts600-cmr025": "2026-12-24",
  "luthione-dermaboost-540": "2026-12-24",
  "kleenex-deco-white-38": "2026-12-25",
  "kleenex-deco-white-25": "2026-12-25",
  "kleenex-deco-soothing-25": "2026-12-20",
  "kirkland-premium-40": "2026-12-25",
  "kleenex-cleancare-25": "2026-12-20",
  "zalzip-natural-30": "2026-12-20",
  "kodi-soonsoo-30": "2026-12-20",
  "soom-premium-black-30": "2026-12-25",
  "nobrand-3ply-33": "2026-12-20",
  "paseo-4ply-wide-107": "2026-12-20",
  "paseo-4ply-98": "2026-12-20",
  "kleannara-4ply-first-25": "2026-12-20",
  "soom-signature-4ply-30": "2026-12-20",
  "monalisa-botanic-prestige-40": "2026-12-25",
  "kleannara-first-3ply-30-wide": "2026-12-20",
  "renova-blacklabel-6": "2026-12-20",
  "dana-ethanol-18": "2026-12-20",
  "duwon-ethanol-18": "2026-12-20",
  "green-ethanol-4": "2026-12-20",
  "duwon-ethanol-4": "2026-12-20",
  "dana-ethanol-4": "2026-12-25",
  "dana-ethanol-1": "2026-12-25",
  "duwon-ethanol-1": "2026-12-20",
  "joeun-ethanol-spray-500": "2026-12-20",
  "ethanol-70-450": "2026-12-20",
  "crova-anhydrous-19": "2026-12-20",
  "lanewave-spine": "2026-12-20",
  "mdbuddy-md1489": "2026-12-25",
  "spoholic-arc-barrel": "2026-12-20",
  "sportler-spt-rc2": "2026-12-20",
  "bodymap-spine": "2026-12-20",
  "wsleports-arif-arc": "2026-12-20",
  "motioncare-two-way-wood": "2026-12-20",
  "wadu-baro-spine-premium": "2026-12-20",
  "iwanner-epp-spine": "2026-12-20",
  "allthehere-spine": "2026-12-20",
  "elrosell-ircpm100": "2026-12-21",
  "mayhope-ma0100": "2026-12-21",
  "icha-istick-1000": "2026-12-21",
  "vanav-hotcool-skinfit": "2026-12-21",
  "clo-beaulorang-cx8070": "2026-12-21",
  "cellmini-5in1": "2026-12-21",
  "dalba-allthera-double-shot": "2026-12-21",
  "smartcool-cryocell": "2026-12-21",
  "medicool-cryo-station": "2026-12-21",
  "vanav-supercool-spc1000": "2026-12-21",
  "dailyogu-ionic-cryo-stick": "2026-12-21",
  "icelinker-elathera": "2026-12-21",
  "cojima-iomax": "2026-12-21",
  "thermachera-facetune": "2026-12-21",
  "jlu-icool-cryo": "2026-12-21",
  "cryod-hrs720": "2026-12-21",
  "haraz-argan-serum": "2026-12-25",
  "kundal-macadamia-serum": "2026-12-20",
  "mise-en-scene-perfect-original": "2026-12-20",
  "atomy-hair-essential-oil": "2026-12-20",
  "mataba-jojoba-100": "2026-12-20",
  "loreal-extraordinary-oil": "2026-12-20",
  "now-argan-oil-118": "2026-12-20",
  "tsubaki-oil-force-m": "2026-12-20",
  "amos-repair-cica-bonding-oil": "2026-12-20",
  "moroccanoil-treatment-original": "2026-12-20",
  "hennaking-pure-argan": "2026-12-20",
  "kerastase-elixir-ultime-original-75": "2026-12-20",
  "amos-repair-cmc-oil": "2026-12-20",
  "headspa7-nourishing-dual-ampoule-oil": "2026-12-20",
  "makdam-camellia-oil-100": "2026-12-20",
  "orion-pocachip-original-66x20": "2026-12-22",
  "nongshim-sumichip-original-85x10": "2026-12-22",
  "nongshim-potatochip-original-390": "2026-12-22",
  "nobrand-saengsaeng-guerande-salt-110": "2026-12-22",
  "kirkland-pink-salt-kettle-907": "2026-12-25",
  "lays-classic-184": "2026-12-22",
  "torres-selecta-evoo-125": "2026-12-22",
  "lachinata-olive-oil-100": "2026-12-22",
  "boulder-canyon-avocado-148": "2026-12-22",
  "pringles-original-110x12": "2026-12-22",
  "nobrand-potatochip-original-110x6": "2026-12-22",
  "good-crisp-classic-original-160": "2026-12-22",
  "kettle-brand-sea-salt-141": "2026-12-22",
  "siete-sea-salt-156": "2026-12-22",
  "kirkland-siurana-evoo-1l": "2026-12-24",
  "kirkland-terra-di-bari-evoo-1l": "2026-12-24",
  "dececco-evoo-1l": "2026-12-24",
  "olitalia-evoo-1l": "2026-12-24",
  "fontana-evoo-500ml": "2026-12-24",
  "garpea-organic-evoo-500ml": "2026-12-24",
  "miosol-evoo-500ml": "2026-12-24",
  "allegro-evoo-500ml": "2026-12-24",
  "ottogi-evoo-500ml": "2026-12-24",
  "monini-anfora-pure-1l": "2026-12-24",
  "pepebruno-pure-1l": "2026-12-24",
  "olitalia-pure-1l": "2026-12-24",
  "lari-pure-1l": "2026-12-24",
  "dececco-pure-1l": "2026-12-24",
  "olitalia-pure-5l-can": "2026-12-24",
  "amoliva-pomace-1l": "2026-12-24",
  "pepebruno-pomace-1l": "2026-12-24",
  "ruggiero-pomace-1l": "2026-12-24",
  "haeppo-evoo-900ml": "2026-12-24",
};

/** 상품 카드에 보여 줄 가격 확인일 — MTS는 데이터의 priceCheckedOn을 우선한다 */
export function priceCheckedOn(product: Product): string {
  return product.mts?.priceCheckedOn ?? PRICE_CHECKED_ON[product.id] ?? "";
}

/** "2026-12-20" → "2026-12-20 확인" (값이 없으면 빈 문자열) */
export function priceCheckedLabel(product: Product): string {
  const date = priceCheckedOn(product);
  return date ? `${date} 확인` : "";
}

/** 품목 안 상품들의 가격 확인일 범위 (모두 같으면 하루만) */
export function priceCheckedRange(categoryId: string): string {
  const dates = products
    .filter((product) => product.category === categoryId)
    .map(priceCheckedOn)
    .filter(Boolean)
    .sort();
  if (dates.length === 0) return "";
  const first = dates[0];
  const last = dates[dates.length - 1];
  return first === last ? first : `${first} ~ ${last}`;
}
