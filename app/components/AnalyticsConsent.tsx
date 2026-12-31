"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CONSENT_DAYS,
  isStopped,
  readConsent,
  recordPage,
  resetPage,
  saveConsent,
  subscribeConsent,
  withdraw,
  type AnalyticsConfig,
} from "../lib/analytics";
import { provideSettings } from "../lib/analytics-settings";
import type { TransferRows } from "../lib/privacy-policy";

export type AnalyticsConsentProps = AnalyticsConfig & {
  /** 국외 이전 동의를 따로 받을 때 보여 줄 고지 항목. null이면 분석 동의만 받는다 */
  transfer: TransferRows | null;
};

/* 방문 통계 허용 여부를 묻고, 허용한 동안에만 화면 전환을 기록한다. */
export default function AnalyticsConsent({ gaId, policyVersion, transfer }: AnalyticsConsentProps) {
  const pathname = usePathname();
  const consent = useSyncExternalStore(
    subscribeConsent,
    () => readConsent(policyVersion),
    () => "denied" as const,
  );
  const [view, setView] = useState<"choice" | "transfer" | "done">("choice");
  const [reopened, setReopened] = useState(false);
  const [message, setMessage] = useState("");
  const panelRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const triggerRef = useRef<HTMLElement>(null);
  const transferShownAt = useRef(0);

  const open = consent === "unset" || reopened;

  /* 허용한 동안에만 화면 전환을 기록하고, 그 밖에는 전송을 막고 남은 흔적을 지운다. */
  useEffect(() => {
    if (consent !== "granted") {
      withdraw(gaId);
      return;
    }
    const record = () => recordPage({ gaId, policyVersion }, pathname);
    const onPageShow = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      resetPage();
      record();
    };
    record();
    document.addEventListener("visibilitychange", record);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      document.removeEventListener("visibilitychange", record);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [consent, pathname, gaId, policyVersion]);

  useEffect(() => {
    provideSettings((trigger) => {
      triggerRef.current = trigger;
      setView("choice");
      setReopened(true);
      titleRef.current?.focus();
    });
    return () => provideSettings(null);
  }, []);

  /* 처음 뜨는 안내는 초점을 옮기지 않고, 사용자가 열거나 단계를 넘긴 때만 제목으로 옮긴다. */
  useEffect(() => {
    if (reopened || view !== "choice") titleRef.current?.focus();
  }, [reopened, view]);

  /* 안내 높이만큼 하단 상담 버튼과 페이지 끝을 밀어 서로 가리지 않게 한다. 높이는 내림해 둘 사이가 벌어지지 않게 한다. */
  useEffect(() => {
    const panel = panelRef.current;
    if (!open || !panel) return;
    const root = document.documentElement;
    const observer = new ResizeObserver(() =>
      root.style.setProperty("--consent-h", `${Math.floor(panel.getBoundingClientRect().height)}px`),
    );
    observer.observe(panel);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--consent-h");
    };
  }, [open]);

  if (!open) return null;

  function close() {
    setReopened(false);
    setView("choice");
    triggerRef.current?.focus();
  }

  function choose(choice: "granted" | "denied") {
    const hadConsent = consent === "granted";
    if (choice === "denied") withdraw(gaId);
    const saved = saveConsent(choice, policyVersion);

    if (saved && !reopened) {
      setView("choice");
      return;
    }
    if (!saved) {
      setMessage("브라우저 설정 때문에 선택을 저장하지 못했습니다. 이 화면에서는 방문 통계를 수집하지 않습니다.");
    } else if (choice === "granted") {
      setMessage(
        isStopped()
          ? "허용으로 저장했습니다. 이 화면을 새로고침한 뒤부터 적용됩니다."
          : `허용으로 저장했습니다. ${CONSENT_DAYS}일 뒤에 다시 여쭙겠습니다.`,
      );
    } else {
      setMessage(
        hadConsent
          ? "수집을 중단하고 이 브라우저의 분석 쿠키와 유입 기록을 지웠습니다. 이미 수집된 통계는 이 선택으로 삭제되지 않습니다. 보관 기간과 삭제 요청 방법은 개인정보 처리방침에서 확인할 수 있습니다."
          : "거부로 저장했습니다. 방문 통계를 수집하지 않습니다.",
      );
    }
    setReopened(true);
    setView("done");
  }

  function allow(at: number) {
    if (!transfer) return choose("granted");
    transferShownAt.current = at;
    setView("transfer");
  }

  /* 허용을 두 번 누른 것이 국외 이전 동의로 이어지지 않게 잠깐 동안의 클릭은 무시한다. */
  function agreeTransfer(at: number) {
    if (at - transferShownAt.current > 600) choose("granted");
  }

  return (
    <section
      ref={panelRef}
      aria-labelledby="consent-title"
      onKeyDown={(e) => {
        if (e.key === "Escape" && consent !== "unset") close();
      }}
      className="fixed inset-x-0 bottom-0 z-45 max-h-[75dvh] overflow-y-auto border-t border-line bg-white shadow-[0_-6px_24px_rgb(17_24_39/0.12)]"
    >
      <div
        className="wrap flex flex-col gap-3 pt-4 md:flex-row md:items-end md:justify-between md:gap-10"
        style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
      >
        <div className="max-w-3xl text-[15px] leading-relaxed text-body">
          <h2 id="consent-title" ref={titleRef} tabIndex={-1} className="text-base font-semibold text-ink outline-none!">
            {view === "transfer" ? "국외 이전 동의 (선택)" : reopened ? "분석 설정" : "방문 통계 수집 선택"}
          </h2>

          {view === "choice" && (
            <p className="mt-1">
              방문한 페이지와 상담 버튼 이용 현황을 Google Analytics로 분석해 사이트를 개선합니다. 거부해도 상담과
              자가진단을 이용할 수 있습니다.{" "}
              <Link href="/privacy#analytics" className="font-semibold text-ink underline underline-offset-2">
                자세히 보기
              </Link>
            </p>
          )}
          {view === "choice" && consent !== "unset" && (
            <p className="mt-1 font-semibold text-ink">현재 선택: {consent === "granted" ? "허용" : "거부"}</p>
          )}

          {view === "transfer" && transfer && (
            <>
              <p className="mt-1">방문 통계는 해외 사업자인 Google로 전송됩니다. 동의해야 수집을 시작합니다.</p>
              <dl className="mt-2 space-y-1 text-sm">
                {transfer.map(([label, text]) => (
                  <div key={label}>
                    <dt className="inline font-semibold text-ink">{label}: </dt>
                    <dd className="inline">{text}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}

          {view === "done" && (
            <p role="status" className="mt-1">
              {message}
            </p>
          )}
        </div>

        <div className="grid shrink-0 auto-cols-fr grid-flow-col gap-2 *:whitespace-nowrap md:*:min-w-32">
          {view === "choice" && (
            <>
              <button type="button" onClick={() => choose("denied")} className="btn btn-line">
                거부
              </button>
              <button type="button" onClick={(e) => allow(e.timeStamp)} className="btn btn-line">
                허용
              </button>
            </>
          )}
          {view === "transfer" && (
            <>
              <button type="button" onClick={() => choose("denied")} className="btn btn-line">
                동의하지 않음
              </button>
              <button type="button" onClick={(e) => agreeTransfer(e.timeStamp)} className="btn btn-line">
                동의
              </button>
            </>
          )}
          {consent !== "unset" && (
            <button type="button" onClick={close} className="btn text-body underline underline-offset-4">
              닫기
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
