import "server-only";
import type { AnalyticsConsentProps } from "../components/AnalyticsConsent";
import { POLICY_PHASE, REVISION, analyticsTransfer } from "./privacy-policy";

/* G-XXXXXXXXXX 형식만 허용해 태그 주소에 임의 문자열이 들어가지 않게 한다. */
const GA_ID_PATTERN = /^G-[A-Z0-9]{4,20}$/;

/*
 * 방문 통계를 켤 수 있는 빌드인지 판단한다. 기본은 꺼짐이고, 조건이 하나라도 빠지면 null이다.
 * 빌드할 때 정해지므로 설정을 바꾸면 다시 배포해야 한다.
 * 운영 주소인지는 AnalyticsLoader가, 방문자가 허용했는지는 AnalyticsConsent가 브라우저에서 확인한다.
 */
function resolveAnalytics(): AnalyticsConsentProps | null {
  if (process.env.NEXT_PUBLIC_GA_ENABLED !== "true") return null;

  const gaId = process.env.NEXT_PUBLIC_GA_ID ?? "";
  const deployment = process.env.VERCEL_ENV ?? process.env.NEXT_PUBLIC_VERCEL_ENV;
  const disclosure = POLICY_PHASE === "revised" ? REVISION?.analytics : null;

  const missing = [
    process.env.NODE_ENV !== "production" && "운영 빌드가 아님",
    deployment !== "production" && "운영 배포 환경이 아님",
    !GA_ID_PATTERN.test(gaId) && "측정 ID가 없거나 형식이 다름",
    !disclosure && "방문 통계를 반영한 개인정보 처리방침이 시행되지 않음",
  ].filter(Boolean);

  if (missing.length > 0 || !disclosure || !REVISION) {
    console.warn(`[analytics] 방문 통계를 켜지 않습니다: ${missing.join(", ")}`);
    return null;
  }

  return {
    gaId,
    policyVersion: REVISION.effectiveOn,
    transfer: disclosure.separateTransferConsent ? analyticsTransfer(disclosure) : null,
  };
}

export const ANALYTICS = resolveAnalytics();
