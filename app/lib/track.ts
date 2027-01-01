/*
 * 분석 이벤트 명세. 여기 적힌 이름과 값만 전송된다.
 * 이름, 연락처, 문의 내용, 진단 답변·점수·결과, 복사 내용, 주소의 쿼리는 이벤트에 넣지 않는다.
 * page_view와 service_view는 화면 전환을 보고 analytics.ts가 보낸다.
 */
const SEGMENTS = ["business", "education"] as const;
const SERVICES = ["workflow", "worknote", "store", "spreadsheet", "xr_education", "kkumddara"] as const;
/* 화면 안의 버튼 위치. 방문자의 지리적 위치가 아니다. */
const LOCATIONS = [
  "header",
  "footer",
  "hero",
  "home_solution",
  "home_cases",
  "solution_hero",
  "worknote_hero",
  "worknote_bottom",
  "sheet_demo",
  "xr_hero",
  "xr_page",
  "mobile_sticky",
  "contact_section",
  "form",
  "diagnosis_result",
] as const;

export type Segment = (typeof SEGMENTS)[number];
export type ServiceName = (typeof SERVICES)[number];
export type ButtonLocation = (typeof LOCATIONS)[number];

export type TrackEvent =
  | "demo_click"
  | "diagnosis_start"
  | "diagnosis_complete"
  | "consultation_click"
  | "kakao_consultation_click"
  | "email_consultation_click";

export type TrackParams = {
  segment?: Segment;
  service?: ServiceName;
  location?: ButtonLocation;
};

function pick<T extends string>(list: readonly T[], value: unknown): T | undefined {
  return list.find((item) => item === value);
}

/* 명세에 없는 항목과 값은 버린다. */
export function allowedParams({ segment, service, location }: TrackParams): TrackParams {
  const params: TrackParams = {
    segment: pick(SEGMENTS, segment),
    service: pick(SERVICES, service),
    location: pick(LOCATIONS, location),
  };
  return Object.fromEntries(Object.entries(params).filter(([, value]) => value));
}

type Send = (event: TrackEvent, params: TrackParams) => boolean;

let send: Send | null = null;

/* 방문자가 허용한 동안에만 analytics.ts가 전송 함수를 연결한다. */
export function connectTracking(next: Send | null) {
  send = next;
}

/*
 * 버튼에서 부르는 함수. 허용하지 않은 상태의 클릭은 보관하지 않고 버린다.
 * 분석이 실패해도 상담 링크, 복사, 메일, 진단은 그대로 동작해야 하므로 오류를 밖으로 내보내지 않는다.
 */
export function track(event: TrackEvent, params: TrackParams = {}): boolean {
  try {
    return send?.(event, params) ?? false;
  } catch {
    return false;
  }
}
