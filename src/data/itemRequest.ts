/**
 * '비교 원하는 품목 요청하기' 설정.
 *
 * 순수픽에는 별도 DB·KV가 없다. 그래서 방문자가 보낸 요청은 FormSubmit
 * (https://formsubmit.co)의 무료 폼 메일 전송으로 cherryjubilate@gmail.com
 * 메일함에 도착한다. 회원가입·API 키는 필요 없지만, 처음 한 번은 그 메일함으로
 * 온 'Activate Form' 인증 메일의 링크를 눌러야 활성화된다. 그 전에 보낸 요청도
 * 인증을 마치면 전달된다.
 */
export const ITEM_REQUEST_EMAIL = "cherryjubilate@gmail.com";
export const ITEM_REQUEST_ENDPOINT = `https://formsubmit.co/ajax/${ITEM_REQUEST_EMAIL}`;

/** 입력칸 최대 글자 수 — 요청은 간단하게, 서버로 가는 본문도 짧게 유지한다 */
export const ITEM_REQUEST_LIMITS = {
  itemName: 60,
  detail: 300,
  contact: 80,
} as const;

export const ITEM_REQUEST_TIMEOUT_MS = 15000;
