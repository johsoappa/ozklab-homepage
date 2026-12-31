import type { Metadata } from "next";
import PrivacyPolicy from "./_versions/PrivacyPolicy";
import { CURRENT_POLICY_DATE, POLICY_PHASE, REVISION } from "../lib/privacy-policy";

export const metadata: Metadata = {
  title: "개인정보 처리방침",
  description:
    "오즈케이랩(OZ.K Lab)이 상담 문의와 웹사이트 이용 과정에서 처리하는 개인정보의 항목, 목적, 보유기간, 이용자의 권리를 안내합니다.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <PrivacyPolicy version={POLICY_PHASE === "revised" && REVISION ? REVISION.effectiveOn : CURRENT_POLICY_DATE} />;
}
