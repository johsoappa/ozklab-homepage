"use client";

import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { SITE_URL } from "../lib/site";
import type { AnalyticsConsentProps } from "./AnalyticsConsent";

/* 분석 코드를 내려받지 못해도 화면은 그대로 두고 분석만 건너뛴다. */
const AnalyticsConsent = dynamic<AnalyticsConsentProps>(
  () => import("./AnalyticsConsent").then((m) => m.default).catch(() => () => null),
  { ssr: false },
);

const neverChanges = () => () => {};
const isSiteHost = () => window.location.hostname.replace(/^www\./, "") === new URL(SITE_URL).hostname;

/* 운영 빌드라도 vercel.app 등 다른 주소로 열면 분석 코드를 내려받지 않는다. */
export default function AnalyticsLoader(props: AnalyticsConsentProps) {
  const onSite = useSyncExternalStore(neverChanges, isSiteHost, () => false);
  return onSite ? <AnalyticsConsent {...props} /> : null;
}
