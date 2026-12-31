import AnalyticsLoader from "./AnalyticsLoader";
import { ANALYTICS } from "../lib/analytics-gate";

/* 수집 조건을 모두 갖춘 운영 빌드에서만 동의 안내를 띄운다. 조건은 analytics-gate.ts에 있다. */
export default function GoogleAnalytics() {
  return ANALYTICS && <AnalyticsLoader {...ANALYTICS} />;
}
