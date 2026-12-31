/*
 * 개인정보 처리방침 개정 설정.
 * null이면 현행 방침만 공개되고, 환경변수와 관계없이 방문 통계도 켜지지 않는다.
 * 아래 항목이 모두 확정된 뒤에 채운다. 빠진 항목이 있으면 타입 검사에서 빌드가 멈춘다.
 */
export type PrivacyRevision = {
  /** 공지를 실제로 배포하는 날 (한국 시간, YYYY-MM-DD) */
  announcedOn: string;
  /** 개정 방침 시행일 (한국 시간, YYYY-MM-DD) */
  effectiveOn: string;
  /** 방침 11항의 사전 공지 기간. 이용자 권리에 중요한 변경은 30일, 그 밖에는 7일 */
  noticeDays: 30 | 7;
  /** 접속 기록을 호스팅 관리 화면에서 볼 수 있는 기간. Vercel 요금제에 따라 다르다 */
  accessLogRetention: "1시간" | "1일" | "3일";
  /** 문의 이메일 서비스의 계약 상대, 보관 국가, 연락처 */
  mail: { recipient: string; country: string; contact: string };
  /** 국외 이전 근거 */
  transferBasis: { hosting: string; mail: string };
  /** 방문 통계를 쓰기로 확정했을 때만 채운다. null이면 개정 방침에도 수집하지 않는다고 표시한다 */
  analytics: AnalyticsDisclosure | null;
};

export type AnalyticsDisclosure = {
  /** GA 관리자 화면에 실제로 설정한 데이터 보관 기간(개월) */
  retentionMonths: 2 | 14;
  /** 국외 이전 근거 */
  transferBasis: string;
  /** 국외 이전 동의를 분석 동의와 나누어 받을지 여부 */
  separateTransferConsent: boolean;
};

export const PRIVACY_REVISION: PrivacyRevision | null = null;
