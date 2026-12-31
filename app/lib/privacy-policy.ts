import { PRIVACY_REVISION, type AnalyticsDisclosure, type PrivacyRevision } from "./privacy-revision";

/* 현행 방침의 시행일 */
export const CURRENT_POLICY_DATE = "2026-11-03";

const DAY = 24 * 60 * 60 * 1000;
const startOf = (date: string) => new Date(`${date}T00:00:00+09:00`).getTime();

export function formatDate(date: string, offsetDays = 0) {
  return new Intl.DateTimeFormat("ko-KR", { dateStyle: "long", timeZone: "Asia/Seoul" }).format(
    startOf(date) + offsetDays * DAY,
  );
}

/* 약속한 공지 기간보다 짧거나 날짜를 잘못 적으면 배포되지 않도록 빌드를 멈춘다. */
function checkNotice(revision: PrivacyRevision | null) {
  if (!revision) return null;
  const { announcedOn, effectiveOn, noticeDays } = revision;
  const days = (startOf(effectiveOn) - startOf(announcedOn)) / DAY;
  if (!(days >= noticeDays)) {
    throw new Error(`개인정보 처리방침은 시행 ${noticeDays}일 전부터 공지해야 합니다: ${announcedOn} → ${effectiveOn}`);
  }
  return revision;
}

export const REVISION = checkNotice(PRIVACY_REVISION);

/*
 * current: 현행 방침만 공개, notice: 현행 방침과 개정 방침을 함께 공개, revised: 개정 방침 시행.
 * 빌드할 때 정해지므로 공지일과 시행일에 각각 다시 배포한다.
 */
export type PolicyPhase = "current" | "notice" | "revised";

function phaseAt(now: number): PolicyPhase {
  if (!REVISION || now < startOf(REVISION.announcedOn)) return "current";
  return now < startOf(REVISION.effectiveOn) ? "notice" : "revised";
}

export const POLICY_PHASE = phaseAt(Date.now());

export type TransferRows = [label: string, text: string][];

export const ANALYTICS_ITEMS =
  "방문한 페이지, 상담·시연·자가진단 버튼 이용 여부, 유입 구분(당근·학교), 방문 시각과 머문 시간, 무작위 쿠키 식별자, 브라우저·기기 정보, IP 주소(대략적인 지역 확인 등에 쓴 뒤 Google이 삭제)";

/* 방문 통계의 국외 이전 고지 항목. 방침과 동의 안내에 같은 내용을 쓴다. */
export function analyticsTransfer({ retentionMonths }: AnalyticsDisclosure): TransferRows {
  return [
    ["이전받는 자", "Google LLC (googlekrsupport@google.com)"],
    ["이전 항목", ANALYTICS_ITEMS],
    ["이전 국가", "미국 등 Google과 재위탁사가 시설을 운영하는 국가"],
    ["이전 시기와 방법", "허용한 뒤 페이지를 열거나 버튼을 누를 때 암호화된 통신으로 전송"],
    ["이용 목적과 보유 기간", `방문 통계 분석, ${retentionMonths}개월`],
    [
      "거부 방법과 효과",
      "동의하지 않거나 화면 아래 [분석 설정]에서 거부로 바꿀 수 있습니다. 거부해도 상담과 자가진단을 이용할 수 있습니다.",
    ],
  ];
}
