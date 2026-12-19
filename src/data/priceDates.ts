import { products, type Product } from "./products";

/**
 * 상품별 실제 가격 확인일(YYYY-MM-DD).
 *
 * 근거:
 * - 2026-12-16 이전 품목은 `git log -p src/data/products.ts`에서 각 상품의
 *   offers/shops 가격 숫자가 마지막으로 추가·갱신된 커밋 날짜를 적었다.
 * - MTS 롤러는 각 상품 `mts.priceCheckedOn`(2026-12-14)을 그대로 쓴다.
 * - 소독용 에탄올은 상품별 `active.source`에 적힌 ‘2026-12-16 확인’을 쓴다.
 * - 화장지는 각 상품 근거 문구의 가격 갱신일(2026.12.11·2026.12.12)을 쓴다.
 * 확인하지 않은 날짜를 임의로 오늘 날짜로 채우지 않는다.
 */
export const PRICE_CHECKED_ON: Record<string, string> = {
  "aromatica-aloe": "2026-12-07",
  "sidmool-aloe-96": "2026-12-05",
  "bringgreen-99": "2026-12-07",
  "bringgreen-97": "2026-12-07",
  "holika-holika-99": "2026-12-07",
  "lowcost-purity-100": "2026-12-07",
  "koriwon-vitc": "2026-12-09",
  "nowfoods-vitc": "2026-12-09",
  "puresfood-vitc-stick": "2026-12-07",
  "dsm-vitc": "2026-12-07",
  "nutricost-nmn-capsule": "2026-12-09",
  "cgn-nmn-capsule": "2026-12-07",
  "prohealth-nmn-1000": "2026-12-07",
  "rokit-nmn-ptero": "2026-12-07",
  "denps-nmn-250": "2026-12-07",
  "neurogan-nmn-powder": "2026-12-07",
  "cgn-nmn-powder": "2026-12-07",
  "prohealth-nmn-powder": "2026-12-07",
  "justglow-nmn-powder": "2026-12-07",
  "ckd-nmn-1000": "2026-12-07",
  "celluvita-nmn-stick": "2026-12-07",
  "nutricost-creatine-capsule": "2026-12-07",
  "samdae500-creatine-tablet": "2026-12-07",
  "optimum-creatine-200": "2026-12-07",
  "musclekingkong-creatine": "2026-12-07",
  "jambaekee-creatine-1200": "2026-12-07",
  "forcefactor-creatine-1000": "2026-12-07",
  "nowfoods-creatine-1000": "2026-12-07",
  "healthorigins-creatine-creapure-600": "2026-12-07",
  "jambaekee-creatine-creapure-300": "2026-12-07",
  "evercollagen-time-biotin": "2026-12-07",
  "bblab-collagen-s": "2026-12-07",
  "ckd-allatme-collagen-3270": "2026-12-07",
  "gnm-collagen-300da": "2026-12-07",
  "cgn-collagenup-464": "2026-12-07",
  "lifill-derma-signature-rn": "2026-12-07",
  "paleo-collagen-biotin-elastin": "2026-12-07",
  "nutridday-signature-collagen": "2026-12-07",
  "doctors-best-collagen-1-3": "2026-12-07",
  "celltrion-11st-1plus1": "2026-12-08",
  "coupang-2pack": "2026-12-08",
  "musinsa-single": "2026-12-08",
  "ssf-single": "2026-12-08",
  "lotteon-1plus1": "2026-12-08",
  "gmarket-2pack": "2026-12-08",
  "lotteimall-single": "2026-12-08",
  "kurly-single": "2026-12-08",
  "jinhae-royal-jelly-4": "2026-12-09",
  "haechan-royal-jelly-2": "2026-12-09",
  "kkulbarun-royal-jelly-1": "2026-12-09",
  "hampyeong-royal-jelly-5": "2026-12-09",
  "hoabee-royal-jelly-1kg": "2026-12-09",
  "agblue-royal-jelly-powder": "2026-12-09",
  "duson-royal-jelly-powder": "2026-12-09",
  "envital-royal-jelly-30": "2026-12-09",
  "agblue-royal-jelly-60": "2026-12-09",
  "agblue-royal-jelly-premium": "2026-12-09",
  "now-royal-jelly-500": "2026-12-09",
  "vitatree-royal-jelly-1600": "2026-12-09",
  "broki-mts-540": "2026-12-14",
  "stk-titanium-roller": "2026-12-14",
  "neria-face-mts-025": "2026-12-14",
  "bellrose-mts-4set": "2026-12-14",
  "tramicell-titanium-600": "2026-12-14",
  "mts600-cmr025": "2026-12-14",
  "kleenex-deco-white-38": "2026-12-11",
  "kirkland-premium-40": "2026-12-11",
  "kleenex-cleancare-25": "2026-12-11",
  "zalzip-natural-30": "2026-12-11",
  "kodi-soonsoo-30": "2026-12-11",
  "soom-premium-black-30": "2026-12-11",
  "nobrand-3ply-33": "2026-12-11",
  "kleenex-deco-white-25": "2026-12-11",
  "kleenex-deco-soothing-25": "2026-12-11",
  "paseo-4ply-wide-107": "2026-12-11",
  "paseo-4ply-98": "2026-12-12",
  "kleannara-4ply-first-25": "2026-12-12",
  "soom-signature-4ply-30": "2026-12-12",
  "monalisa-botanic-prestige-40": "2026-12-12",
  "kleannara-first-3ply-30-wide": "2026-12-12",
  "renova-blacklabel-6": "2026-12-12",
  "dana-ethanol-18": "2026-12-16",
  "duwon-ethanol-18": "2026-12-16",
  "green-ethanol-4": "2026-12-16",
  "duwon-ethanol-4": "2026-12-16",
  "dana-ethanol-1": "2026-12-16",
  "joeun-ethanol-spray-500": "2026-12-16",
  "ethanol-70-450": "2026-12-16",
  "crova-anhydrous-19": "2026-12-16",
  "dana-ethanol-4": "2026-12-16",
  "duwon-ethanol-1": "2026-12-16",
  "lanewave-spine": "2026-12-17",
  "mdbuddy-md1489": "2026-12-17",
  "spoholic-arc-barrel": "2026-12-17",
  "sportler-spt-rc2": "2026-12-17",
  "bodymap-spine": "2026-12-17",
  "wsleports-arif-arc": "2026-12-17",
  "motioncare-two-way-wood": "2026-12-17",
  "wadu-baro-spine-premium": "2026-12-17",
  "iwanner-epp-spine": "2026-12-17",
  "allthehere-spine": "2026-12-17",
  "elrosell-ircpm100": "2026-12-19",
  "mayhope-ma0100": "2026-12-19",
  "icha-istick-1000": "2026-12-19",
  "vanav-hotcool-skinfit": "2026-12-19",
  "clo-beaulorang-cx8070": "2026-12-19",
  "cellmini-5in1": "2026-12-19",
  "dalba-allthera-double-shot": "2026-12-19",
  "smartcool-cryocell": "2026-12-19",
  "medicool-cryo-station": "2026-12-19",
  "vanav-supercool-spc1000": "2026-12-19",
  "dailyogu-ionic-cryo-stick": "2026-12-19",
  "icelinker-elathera": "2026-12-19",
  "cojima-iomax": "2026-12-19",
  "jaekin-cooling": "2026-12-19",
  "uiq-cryo-cooling": "2026-12-19",
  "fillimilli-cooling": "2026-12-19",
  "haraz-argan-serum": "2026-12-19",
  "kundal-macadamia-serum": "2026-12-19",
  "mise-en-scene-perfect-original": "2026-12-19",
  "atomy-hair-essential-oil": "2026-12-19",
  "mataba-jojoba-100": "2026-12-19",
  "loreal-extraordinary-oil": "2026-12-19",
  "now-argan-oil-118": "2026-12-19",
  "tsubaki-oil-force-m": "2026-12-19",
  "amos-repair-cica-bonding-oil": "2026-12-19",
  "moroccanoil-treatment-original": "2026-12-19",
  "hennaking-pure-argan": "2026-12-19",
  "kerastase-elixir-ultime-original-75": "2026-12-19",
  "amos-repair-cmc-oil": "2026-12-19",
  "headspa7-nourishing-dual-ampoule-oil": "2026-12-19",
  "makdam-camellia-oil-100": "2026-12-19",
};

/** 상품 카드에 보여 줄 가격 확인일 — MTS는 데이터의 priceCheckedOn을 우선한다 */
export function priceCheckedOn(product: Product): string {
  return product.mts?.priceCheckedOn ?? PRICE_CHECKED_ON[product.id] ?? "";
}

/** "2026-12-16" → "2026-12-16 확인" (값이 없으면 빈 문자열) */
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
