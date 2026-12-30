type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

export type Segment = "business" | "education";

/* 허용한 이름과 항목만 보낸다. 상담 본문·연락처 같은 입력값은 이벤트에 넣지 않는다. */
export type TrackEvent =
  | "service_view"
  | "demo_view"
  | "diagnosis_start"
  | "diagnosis_complete"
  | "consultation_click"
  | "kakao_consultation_click"
  | "email_consultation_click";

export type TrackParams = {
  segment?: Segment;
  service?: string;
  location?: string;
};

/* GA4가 설정된 운영 환경에서만 전송된다. gtag 로드 전 호출은 잠시 재시도하고, 없으면 버린다. */
export function track(event: TrackEvent, params: TrackParams = {}, retries = 6) {
  if (typeof window === "undefined") return;
  const { gtag } = window as GtagWindow;
  if (gtag) {
    gtag("event", event, params);
  } else if (retries > 0) {
    window.setTimeout(() => track(event, params, retries - 1), 500);
  }
}
