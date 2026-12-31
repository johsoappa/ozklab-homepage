import Link from "next/link";
import AnalyticsSettingsButton from "./AnalyticsSettingsButton";
import TrackedLink from "./TrackedLink";
import { POLICY_PHASE, REVISION, formatDate } from "../lib/privacy-policy";
import { BUSINESS_EMAIL, CONSULT_HOURS, EDUCATION_EMAIL, KAKAO_CHANNEL_URL, KKUMDDARA_URL } from "../lib/site";
import { SOLUTIONS } from "../lib/solutions";

const linkClass = "inline-flex min-h-11 items-center text-[15px] text-gray-700 hover:text-ink hover:underline";
const headClass = "mb-1 text-sm font-semibold text-ink";

export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white pb-28 pt-12 md:pb-12">
      <div className="wrap">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="text-xl font-bold text-ink">
              OZ.K <span className="text-brand">Lab</span>
            </p>
            <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-body">
              중소기업과 소규모 사업장의 반복 업무를 실제로 쓰는 시스템으로 개선합니다.
            </p>
            <p className="mt-4 text-sm text-body">상담 시간 {CONSULT_HOURS}</p>
          </div>

          <div>
            <p className={headClass}>기업·매장 업무 자동화</p>
            <ul>
              {SOLUTIONS.map((s) => (
                <li key={s.slug}>
                  <Link href={`/solutions/${s.slug}`} className={linkClass}>
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/flow-check" className={linkClass}>
                  3분 업무 자가진단
                </Link>
              </li>
              <li>
                <TrackedLink
                  href={KAKAO_CHANNEL_URL}
                  event="kakao_consultation_click"
                  params={{ segment: "business", location: "footer" }}
                  newTab
                  className={linkClass}
                >
                  카카오톡 상담
                </TrackedLink>
              </li>
              <li>
                <TrackedLink
                  href={`mailto:${BUSINESS_EMAIL}`}
                  event="email_consultation_click"
                  params={{ segment: "business", location: "footer" }}
                  className={linkClass}
                >
                  {BUSINESS_EMAIL}
                </TrackedLink>
              </li>
            </ul>
          </div>

          <div>
            <p className={headClass}>XR·교육</p>
            <ul>
              <li>
                <Link href="/xr-education" className={linkClass}>
                  꿈따라 XR 직업체험
                </Link>
              </li>
              <li>
                <TrackedLink
                  href={KKUMDDARA_URL}
                  event="demo_click"
                  params={{ segment: "education", service: "kkumddara", location: "footer" }}
                  newTab
                  className={linkClass}
                >
                  꿈따라 진로탐색 서비스
                </TrackedLink>
              </li>
              <li>
                <TrackedLink
                  href={`mailto:${EDUCATION_EMAIL}`}
                  event="email_consultation_click"
                  params={{ segment: "education", location: "footer" }}
                  className={linkClass}
                >
                  {EDUCATION_EMAIL}
                </TrackedLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-5 text-sm text-body sm:flex-row sm:items-center sm:justify-between">
          <p>
            오즈케이랩(OZ.K Lab) · 대표 OZ.Kim · <span className="whitespace-nowrap">사업자등록번호 337-23-02160</span>
            <br />© 오즈케이랩. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-5">
            {POLICY_PHASE === "notice" && REVISION && (
              <Link
                href={`/privacy/${REVISION.effectiveOn}`}
                className="inline-flex min-h-11 items-center font-semibold text-brand-ink hover:underline"
              >
                개인정보 처리방침 개정 안내 ({formatDate(REVISION.effectiveOn)} 시행)
              </Link>
            )}
            <Link href="/terms" className="inline-flex min-h-11 items-center hover:underline">
              이용약관
            </Link>
            <Link href="/privacy" className="inline-flex min-h-11 items-center font-semibold text-ink hover:underline">
              개인정보 처리방침
            </Link>
            <AnalyticsSettingsButton className="inline-flex min-h-11 items-center hover:underline" />
          </div>
        </div>
      </div>
    </footer>
  );
}
