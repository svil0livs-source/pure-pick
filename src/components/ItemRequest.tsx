"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  ITEM_REQUEST_ENDPOINT,
  ITEM_REQUEST_LIMITS,
  ITEM_REQUEST_TIMEOUT_MS,
} from "@/data/itemRequest";

type Status = "idle" | "sending" | "done" | "error";

type RequestPayload = {
  itemName: string;
  detail: string;
  contact: string;
};

type SubmitOutcome = { ok: true } | { ok: false };

const FIELD_CLASS =
  "mt-1.5 w-full rounded-xl border border-line-strong/80 bg-paper px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink-faint/80 transition-colors focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15 sm:text-[15px]";

/**
 * FormSubmit AJAX 엔드포인트로 요청을 보낸다.
 *
 * FormSubmit은 오류여도 HTTP 200을 돌려주고 `success`를 문자열 "false"로 적기 때문에
 * `String(data.success) === "true"`를 정확히 비교해야 한다. 첫 전송(미활성 상태)에는
 * success "false"와 함께 Activation 안내가 오는데, 이때도 요청은 보관됐다가 인증 뒤
 * 전달되므로 접수 성공으로 처리한다.
 */
async function submitItemRequest(
  payload: RequestPayload,
  page: string,
): Promise<SubmitOutcome> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), ITEM_REQUEST_TIMEOUT_MS);

  try {
    const emailLike = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.contact);
    const body = {
      _subject: `[순수픽] 품목 요청 — ${payload.itemName}`,
      _template: "table",
      _captcha: "false",
      _honey: "",
      "요청 품목": payload.itemName,
      "궁금한 기준·이유": payload.detail || "(적지 않음)",
      "답변 받을 연락처": payload.contact || "(적지 않음)",
      "요청 페이지": page || "/",
      ...(emailLike ? { _replyto: payload.contact } : {}),
    };

    const response = await fetch(ITEM_REQUEST_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    const data = (await response.json().catch(() => null)) as {
      success?: unknown;
      message?: string;
    } | null;

    const accepted = data !== null && String(data.success) === "true";
    const pendingActivation =
      data !== null &&
      typeof data.message === "string" &&
      /activat/i.test(data.message);

    if (!response.ok || (!accepted && !pendingActivation)) {
      console.error("품목 요청 전송 실패", data);
      return { ok: false };
    }

    return { ok: true };
  } catch (error) {
    console.error("품목 요청 전송 오류", error);
    return { ok: false };
  } finally {
    window.clearTimeout(timer);
  }
}

export default function ItemRequest({
  className = "pt-12 sm:pt-16",
}: {
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [itemName, setItemName] = useState("");
  const [detail, setDetail] = useState("");
  const [contact, setContact] = useState("");
  const [honey, setHoney] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const triggerRef = useRef<HTMLButtonElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const sendingRef = useRef(false);

  const baseId = useId();
  const bannerTitleId = `${baseId}-banner-title`;
  const dialogTitleId = `${baseId}-dialog-title`;

  const closeModal = useCallback(() => {
    setOpen(false);
    setErrorMessage("");
    if (status === "done") {
      setStatus("idle");
      setItemName("");
      setDetail("");
      setContact("");
      setHoney("");
    }
    triggerRef.current?.focus();
  }, [status]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, closeModal]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => nameInputRef.current?.focus(), 60);
    return () => window.clearTimeout(timer);
  }, [open]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current || status === "done") return;

    const trimmedName = itemName.trim();
    if (trimmedName === "") {
      setStatus("error");
      setErrorMessage("요청하실 품목명을 적어 주세요.");
      nameInputRef.current?.focus();
      return;
    }

    // 허니팟에 글자가 채워졌으면 봇으로 보고 실제 전송 없이 조용히 넘긴다.
    if (honey.trim() !== "") {
      setStatus("done");
      return;
    }

    sendingRef.current = true;
    setStatus("sending");
    setErrorMessage("");

    const outcome = await submitItemRequest(
      {
        itemName: trimmedName,
        detail: detail.trim(),
        contact: contact.trim(),
      },
      window.location.pathname,
    );

    sendingRef.current = false;

    if (!outcome.ok) {
      setStatus("error");
      setErrorMessage("요청을 보내지 못했어요. 잠시 후 다시 시도해 주세요.");
      return;
    }

    setStatus("done");
  }

  return (
    <section aria-labelledby={bannerTitleId} className={`mx-auto max-w-6xl px-5 sm:px-8 ${className}`}>
      <div className="relative overflow-hidden rounded-3xl border border-line-strong/70 bg-gradient-to-br from-mint via-paper-card to-amber-soft/70 px-5 py-6 sm:px-9 sm:py-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-16 h-44 w-44 rounded-full bg-mint-deep/70 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 left-1/3 h-32 w-32 rounded-full bg-amber-soft blur-2xl"
        />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <div className="flex items-center gap-4 sm:gap-5">
            <Image
              src="/mascot/picky_01_magnifying_glass.png"
              width={368}
              height={325}
              alt="돋보기로 새 품목을 찾아보는 순수픽 마스코트 픽이"
              sizes="(min-width: 640px) 80px, 64px"
              className="h-16 w-auto shrink-0 rounded-2xl border border-line-strong/50 bg-paper object-cover shadow-[0_12px_24px_-18px_rgba(30,63,40,0.55)] sm:h-20"
            />
            <div>
              <p className="eyebrow">품목 요청</p>
              <h2
                id={bannerTitleId}
                className="mt-2 break-keep font-serif text-[1.2rem] leading-snug text-forest-deep sm:text-[1.55rem]"
              >
                찾으시는 품목이 없나요?
              </h2>
              <p className="mt-1.5 max-w-xl break-keep text-[12px] leading-[1.75] text-ink-soft sm:text-[14px]">
                비교했으면 하는 품목이 있으면 알려 주세요. 성분·함량·단가 기준으로 따져
                비교 목록에 차례로 추가해 갑니다.
              </p>
            </div>
          </div>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-[13px] font-medium text-paper shadow-[0_14px_26px_-16px_rgba(30,63,40,0.9)] transition-colors hover:bg-forest-deep sm:px-6 sm:text-[14.5px]"
          >
            비교 원하는 품목 요청하기
            <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5" fill="none">
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-forest-deep/45 px-0 pt-14 backdrop-blur-[3px] sm:items-center sm:px-5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={dialogTitleId}
            className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-line-strong/70 bg-paper-card px-5 pb-7 pt-6 shadow-[0_36px_70px_-34px_rgba(23,33,28,0.6)] sm:rounded-3xl sm:px-7"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="닫기"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-line bg-paper text-ink-soft transition-colors hover:border-forest hover:text-forest"
            >
              <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5" fill="none">
                <path
                  d="M4 4l8 8M12 4l-8 8"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            {status === "done" ? (
              <div className="pt-2 text-center">
                <Image
                  src="/mascot/picky_04_heart.png"
                  width={368}
                  height={325}
                  alt="하트를 안고 기뻐하는 순수픽 마스코트 픽이"
                  sizes="80px"
                  className="mx-auto h-20 w-auto rounded-2xl border border-line-strong/50 shadow-[0_12px_24px_-18px_rgba(30,63,40,0.55)]"
                />
                <h2
                  id={dialogTitleId}
                  className="mt-4 font-serif text-[1.35rem] leading-snug text-forest-deep"
                >
                  요청이 접수됐어요!
                </h2>
                <p className="mx-auto mt-3 max-w-xs break-keep text-[13px] leading-[1.8] text-ink-soft">
                  남겨 주신 품목은 직접 확인한 뒤, 성분·함량·단가 기준으로 비교 목록에
                  추가해 갑니다.
                  {contact.trim() !== "" && " 답변은 남겨 주신 연락처로 드릴게요."}
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-forest px-5 py-3 text-[13.5px] font-medium text-paper transition-colors hover:bg-forest-deep"
                >
                  닫기
                </button>
              </div>
            ) : (
              <>
                <p className="eyebrow">품목 요청</p>
                <h2
                  id={dialogTitleId}
                  className="mt-2 break-keep font-serif text-[1.35rem] leading-snug text-forest-deep sm:text-[1.5rem]"
                >
                  비교 원하는 품목 요청하기
                </h2>
                <p className="mt-1.5 break-keep text-[12px] leading-relaxed text-ink-soft sm:text-[13px]">
                  품목명만 적어 주셔도 충분해요. 나머지는 선택이에요.
                </p>

                <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
                  <div>
                    <label
                      htmlFor={`${baseId}-name`}
                      className="block text-[12.5px] font-medium text-forest-deep sm:text-[13.5px]"
                    >
                      요청 품목명 <span className="text-clay">(필수)</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id={`${baseId}-name`}
                      name="itemName"
                      type="text"
                      required
                      maxLength={ITEM_REQUEST_LIMITS.itemName}
                      value={itemName}
                      onChange={(event) => setItemName(event.target.value)}
                      placeholder="예: 멀티비타민, 주방세제, 무선 청소기"
                      autoComplete="off"
                      className={FIELD_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${baseId}-detail`}
                      className="block text-[12.5px] font-medium text-forest-deep sm:text-[13.5px]"
                    >
                      궁금한 기준이나 이유{" "}
                      <span className="font-normal text-ink-faint">(선택)</span>
                    </label>
                    <textarea
                      id={`${baseId}-detail`}
                      name="detail"
                      rows={3}
                      maxLength={ITEM_REQUEST_LIMITS.detail}
                      value={detail}
                      onChange={(event) => setDetail(event.target.value)}
                      placeholder="예: 비타민C 함량 기준 / 100ml당 단가 / 특정 제품이 궁금해요"
                      className={`${FIELD_CLASS} resize-none`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${baseId}-contact`}
                      className="block text-[12.5px] font-medium text-forest-deep sm:text-[13.5px]"
                    >
                      답변 받을 연락처·이메일{" "}
                      <span className="font-normal text-ink-faint">(선택)</span>
                    </label>
                    <input
                      id={`${baseId}-contact`}
                      name="contact"
                      type="text"
                      maxLength={ITEM_REQUEST_LIMITS.contact}
                      value={contact}
                      onChange={(event) => setContact(event.target.value)}
                      placeholder="예: name@example.com 또는 연락처"
                      autoComplete="email"
                      className={FIELD_CLASS}
                    />
                  </div>

                  {/* 스팸 방지 허니팟 — 사람에게는 보이지 않고, 채워지면 전송하지 않는다 */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
                  >
                    <label htmlFor={`${baseId}-honey`}>회사명</label>
                    <input
                      id={`${baseId}-honey`}
                      name="_honey"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honey}
                      onChange={(event) => setHoney(event.target.value)}
                    />
                  </div>

                  {status === "error" && errorMessage !== "" && (
                    <p
                      role="alert"
                      className="rounded-xl border border-clay/30 bg-amber-soft px-3.5 py-2.5 text-[12.5px] leading-relaxed text-clay"
                    >
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-[13.5px] font-medium text-paper transition-colors hover:bg-forest-deep disabled:cursor-not-allowed disabled:opacity-60 sm:text-[14.5px]"
                  >
                    {status === "sending" ? "보내는 중…" : "요청 보내기"}
                  </button>
                  <p className="text-center text-[11px] leading-relaxed text-ink-faint sm:text-[12px]">
                    남겨 주신 내용은 품목 요청 확인과 답변에만 사용합니다.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
