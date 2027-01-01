import "server-only";

const PUBLIC_DEMO = "https://ozk-worknote.kim-oz.chatgpt.site/";

/* 운영 사이트에서만 공개 시연본으로 보내고, 그 밖에는 방문을 집계하지 않는 미리보기로 보낸다. */
export function worknoteDemoHref(isLiveSite: boolean): string {
  return isLiveSite ? PUBLIC_DEMO : `${PUBLIC_DEMO}?preview=1`;
}

/*
 * 운영 빌드(NODE_ENV)는 로컬과 미리보기 배포에서도 참이므로 analytics-gate.ts처럼 배포 환경 값까지 확인한다.
 * 빌드할 때 정해지며, 방문자의 주소나 쿼리는 쓰지 않는다. 환경을 알 수 없으면 미리보기로 둔다.
 */
const deployment = process.env.VERCEL_ENV ?? process.env.NEXT_PUBLIC_VERCEL_ENV;
const isLiveSite = process.env.NODE_ENV === "production" && deployment === "production";

if (!isLiveSite) {
  console.warn(`[worknote] 시연 버튼을 미집계 미리보기로 연결합니다: 배포 환경 ${deployment ?? "알 수 없음"}`);
}

export const WORKNOTE_DEMO_HREF = worknoteDemoHref(isLiveSite);
