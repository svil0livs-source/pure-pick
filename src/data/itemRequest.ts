/**
 * '비교 원하는 품목 요청하기' 설정.
 *
 * 순수픽에는 별도 DB·KV가 없다. 그래서 방문자가 보낸 요청은 FlowForm
 * (https://flowform.to)의 무료 폼 메일 전송(generic 모드)으로
 * cherryjubilate@gmail.com 메일함에 도착한다. 가입·API 키·첫 인증 절차 없이
 * 바로 전송되며, 메일은 forms@flowform.to 주소에서 Resend를 통해 발송된다.
 *
 * (처음엔 FormSubmit을 쓰려 했으나 POST 요청이 Cloudflare 챌린지에 막혀
 *  전송이 되지 않아, 같은 방식의 무료 엔드포인트인 FlowForm으로 바꿨다.)
 */
export const ITEM_REQUEST_EMAIL = "cherryjubilate@gmail.com";
export const ITEM_REQUEST_ENDPOINT = `https://flowform.to/${ITEM_REQUEST_EMAIL}`;

/** 입력칸 최대 글자 수 — 요청은 간단하게, 전송 본문도 짧게 유지한다 */
export const ITEM_REQUEST_LIMITS = {
  itemName: 60,
  detail: 300,
  contact: 80,
} as const;

export const ITEM_REQUEST_TIMEOUT_MS = 15000;
