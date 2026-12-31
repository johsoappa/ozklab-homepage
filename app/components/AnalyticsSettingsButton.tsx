"use client";

import { useSyncExternalStore } from "react";
import { getSettings, subscribeSettings } from "../lib/analytics-settings";

/* 방문 통계가 꺼져 있으면 바꿀 설정이 없으므로 보이지 않는다. */
export default function AnalyticsSettingsButton({ className }: { className?: string }) {
  const openSettings = useSyncExternalStore(subscribeSettings, getSettings, () => null);
  if (!openSettings) return null;

  return (
    <button type="button" onClick={(e) => openSettings(e.currentTarget)} className={className}>
      분석 설정
    </button>
  );
}
