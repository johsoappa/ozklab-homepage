"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { BUSINESS_TOPICS, EDUCATION_TOPICS, WORKNOTE_TOPICS, connectTopic } from "../lib/consult-topics";
import { track, type Segment, type ServiceName } from "../lib/track";
import { BUSINESS_EMAIL, EDUCATION_EMAIL, KAKAO_CHANNEL_URL } from "../lib/site";

type Copy = {
  heading: string;
  topicLabel: string;
  topics: string[];
  detailLabel: string;
  detailPlaceholder: string;
  contactLabel: string;
  contactPlaceholder: string;
  email: string;
  channels: string;
  inputNote: string;
};

const COPY: Record<Segment, Copy> = {
  business: {
    heading: "[OZ.K Lab 업무 자동화 상담]",
    topicLabel: "관심 서비스",
    topics: BUSINESS_TOPICS,
    detailLabel: "지금 가장 불편한 업무",
    detailPlaceholder: "예: 매주 담당자 5명의 엑셀 파일을 모아 보고서를 만듭니다.",
    contactLabel: "연락받을 방법 (선택)",
    contactPlaceholder: "이메일 또는 전화번호",
    email: BUSINESS_EMAIL,
    channels: "카카오톡이나 메일",
    inputNote: "고객 명단이나 원본 파일은 보내지 않으셔도 됩니다.",
  },
  education: {
    heading: "[꿈따라 XR 교육기관 문의]",
    topicLabel: "문의 종류",
    topics: EDUCATION_TOPICS,
    detailLabel: "문의 내용",
    detailPlaceholder: "예: 중학교 진로 수업에서 활용할 수 있는지 궁금합니다.",
    contactLabel: "기관명과 연락받을 방법 (선택)",
    contactPlaceholder: "예: ○○중학교 진로부, 이메일 주소",
    email: EDUCATION_EMAIL,
    channels: "메일",
    inputNote: "학생 이름이나 명단 등 개인정보는 입력하지 마세요.",
  },
};

const WORKNOTE_PLACEHOLDER =
  "예: 출고 내역과 입금 내역을 매달 대조합니다. 미수금과 미출고 건을 고객사별로 정리하고 싶습니다.";

/* 새 창으로 이동하기 전에 끝나야 하므로 동기 복사를 먼저 쓰고, 막히면 Clipboard API로 시도한다. */
async function copyText(text: string) {
  const el = document.createElement("textarea");
  el.value = text;
  el.setAttribute("readonly", "");
  el.style.position = "fixed";
  el.style.opacity = "0";
  document.body.appendChild(el);
  el.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  el.remove();
  if (!ok) await navigator.clipboard.writeText(text);
}

type Status = { tone: "ok" | "warn"; text: string } | null;

export default function ConsultForm({
  segment,
  defaultTopic,
  service,
}: {
  segment: Segment;
  defaultTopic?: string;
  service?: ServiceName;
}) {
  const copy = COPY[segment];
  const worknote = service === "worknote";
  const id = useId();
  const [topic, setTopic] = useState(defaultTopic ?? "");
  const [detail, setDetail] = useState("");
  const [contact, setContact] = useState("");
  const [status, setStatus] = useState<Status>(null);

  /* 버튼이 제안한 주제는 방문자가 직접 고르기 전까지만 받는다. */
  const chosen = useRef(false);
  useEffect(
    () =>
      connectTopic((suggested) => {
        if (!chosen.current) setTopic(suggested);
      }),
    [],
  );

  const message = [
    copy.heading,
    `${copy.topicLabel}: ${topic || "미선택"}`,
    `${copy.detailLabel}: ${detail.trim() || "상담에서 말씀드리겠습니다."}`,
    ...(contact.trim() ? [`연락받을 방법: ${contact.trim()}`] : []),
  ].join("\n");

  const mailto = `mailto:${copy.email}?subject=${encodeURIComponent(copy.heading)}&body=${encodeURIComponent(message)}`;

  function runCopy(done: string) {
    copyText(message).then(
      () => setStatus({ tone: "ok", text: done }),
      () => setStatus({ tone: "warn", text: "자동으로 복사하지 못했습니다. 아래 내용을 직접 복사해 주세요." }),
    );
  }

  const fieldClass =
    "w-full rounded-lg border border-gray-400 bg-white px-4 py-3 text-base text-ink placeholder:text-gray-500";

  /* 이미 선택된 기본값을 다시 눌러도 직접 고른 것으로 보려면 onChange가 아니라 onClick이 필요하다. */
  const topicChips = (topics: string[]) => (
    <div className="flex flex-wrap gap-2">
      {topics.map((t) => (
        <label key={t} className="relative cursor-pointer">
          <input
            type="radio"
            name={`${id}-topic`}
            value={t}
            checked={topic === t}
            onChange={() => setTopic(t)}
            onClick={() => {
              chosen.current = true;
            }}
            className="peer sr-only"
          />
          <span className="inline-flex min-h-11 items-center rounded-lg border border-gray-400 px-3.5 text-[15px] text-gray-700 peer-checked:border-brand-ink peer-checked:bg-brand-soft peer-checked:font-semibold peer-checked:text-brand-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-ink">
            {t}
          </span>
        </label>
      ))}
    </div>
  );

  return (
    <div className="rounded-xl bg-white p-5 text-ink sm:p-7">
      <fieldset>
        <legend className="mb-2.5 text-[15px] font-semibold">{copy.topicLabel}</legend>
        {worknote && (
          <>
            {topicChips(Object.values(WORKNOTE_TOPICS))}
            <p className="mb-2 mt-4 text-sm text-body">다른 업무도 상담할 수 있습니다.</p>
          </>
        )}
        {topicChips(copy.topics)}
      </fieldset>

      <label htmlFor={`${id}-detail`} className="mb-2 mt-5 block text-[15px] font-semibold">
        {copy.detailLabel}
      </label>
      <textarea
        id={`${id}-detail`}
        aria-describedby={`${id}-note`}
        rows={worknote ? 4 : 3}
        maxLength={600}
        value={detail}
        onChange={(e) => setDetail(e.target.value)}
        placeholder={worknote ? WORKNOTE_PLACEHOLDER : copy.detailPlaceholder}
        className={fieldClass}
      />
      <p id={`${id}-note`} className="mt-1.5 text-sm leading-relaxed text-body">
        {copy.inputNote}
      </p>

      <label htmlFor={`${id}-contact`} className="mb-2 mt-4 block text-[15px] font-semibold">
        {copy.contactLabel}
      </label>
      <input
        id={`${id}-contact`}
        type="text"
        maxLength={120}
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        placeholder={copy.contactPlaceholder}
        className={fieldClass}
      />

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {segment === "business" ? (
          <>
            <a
              href={KAKAO_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                runCopy("상담 내용을 복사했습니다. 열린 카카오톡 대화창에 붙여넣어 보내 주세요. 보내셔야 접수됩니다.");
                track("kakao_consultation_click", { segment, service, location: "form" });
              }}
              className="btn btn-primary"
            >
              카카오톡으로 상담하기<span className="sr-only"> (새 창 열림)</span>
            </a>
            <a
              href={mailto}
              onClick={() => {
                setStatus({
                  tone: "ok",
                  text: `메일 앱에 상담 내용을 채웠습니다. 보내기를 누르셔야 접수됩니다. 앱이 열리지 않으면 ${copy.email}으로 보내 주세요.`,
                });
                track("email_consultation_click", { segment, service, location: "form" });
              }}
              className="btn btn-line"
            >
              이메일로 상담 신청
            </a>
          </>
        ) : (
          <>
            <a
              href={mailto}
              onClick={() => {
                setStatus({
                  tone: "ok",
                  text: `메일 앱에 문의 내용을 채웠습니다. 보내기를 누르셔야 접수됩니다. 앱이 열리지 않으면 ${copy.email}으로 보내 주세요.`,
                });
                track("email_consultation_click", { segment, service, location: "form" });
              }}
              className="btn btn-primary"
            >
              교육기관 문의 메일 쓰기
            </a>
            <button
              type="button"
              onClick={() => runCopy(`문의 내용을 복사했습니다. ${copy.email}으로 보내는 메일에 붙여넣어 주세요. 보내셔야 접수됩니다.`)}
              className="btn btn-line"
            >
              문의 내용 복사
            </button>
          </>
        )}
      </div>

      <div role="status" aria-live="polite">
        {status && (
          <div className="mt-4 rounded-lg bg-mist p-4 text-[15px] leading-relaxed">
            <p className="font-semibold">{status.text}</p>
            <pre className="mt-2 whitespace-pre-wrap font-[inherit] text-sm text-body">{message}</pre>
          </div>
        )}
      </div>

      <p className="mt-4 text-sm leading-relaxed text-body">
        작성·복사하거나 메일 앱을 여는 것만으로는 접수되지 않습니다. {copy.channels}에서 직접 보내신 내용만 전달되며,
        홈페이지에는 저장되지 않습니다.{" "}
        <Link href="/privacy" className="inline-block py-1 underline underline-offset-2 hover:text-ink">
          개인정보 처리방침
        </Link>
      </p>
    </div>
  );
}
