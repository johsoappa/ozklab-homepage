import type { Metadata } from "next";
import { pageMetadata } from "../lib/site";

export const metadata: Metadata = pageMetadata({
  title: "OZ.K Flow Check | 3분 업무자동화 자가진단 - OZ.K Lab",
  absoluteTitle: true,
  description:
    "3분 진단으로 반복 업무, 누락 위험, 현재 업무 흐름을 확인하고 OZ.K Lab의 권장 자동화 도입 방향을 무료로 받아보세요.",
  path: "/flow-check",
});

export default function FlowCheckLayout({ children }: { children: React.ReactNode }) {
  return children;
}
