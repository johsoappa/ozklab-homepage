import type { Metadata } from "next";
import PrivacyPolicy from "../_versions/PrivacyPolicy";
import { CURRENT_POLICY_DATE, POLICY_PHASE, REVISION, formatDate } from "../../lib/privacy-policy";

/* 개정을 공지한 뒤부터 이전 방침과 개정 방침을 시행일 주소(/privacy/2026-11-03)로 함께 제공한다. */
export const dynamicParams = false;

export function generateStaticParams() {
  if (POLICY_PHASE === "current" || !REVISION) return [];
  return [{ version: CURRENT_POLICY_DATE }, { version: REVISION.effectiveOn }];
}

export async function generateMetadata({ params }: PageProps<"/privacy/[version]">): Promise<Metadata> {
  const { version } = await params;
  return { title: `개인정보 처리방침 (${formatDate(version)} 시행)`, robots: { index: false } };
}

export default async function PrivacyVersionPage({ params }: PageProps<"/privacy/[version]">) {
  const { version } = await params;
  return <PrivacyPolicy version={version} archive />;
}
