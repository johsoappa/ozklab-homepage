/*
 * GA4 실행부. 수집 조건을 모두 갖춘 운영 빌드에서 AnalyticsConsent만 불러온다.
 * 방문자가 허용하기 전에는 태그, 요청, 쿠키를 만들지 않는다 (Google 기본 동의 모드).
 */
import { SITE_URL } from "./site";
import { allowedParams, connectTracking, type Segment, type ServiceName, type TrackParams } from "./track";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/* 허용·거부 선택과 분석 쿠키를 보관하는 기간. 개인정보 처리방침에도 같은 값을 표시한다. */
export const CONSENT_DAYS = 180;

const DAY = 24 * 60 * 60 * 1000;
const CONSENT_KEY = "ozk_analytics_consent";
const SOURCE_KEY = "ozk_entry_source";
const ENTRY_SOURCES = ["daangn", "school"];

/* 측정하는 화면. 주소와 제목을 고정해 쿼리나 바뀐 제목이 섞이지 않게 한다. 없는 주소는 보내지 않는다. */
const PAGES: Record<string, { title: string; view?: { segment: Segment; service: ServiceName } }> = {
  "/": { title: "홈" },
  "/solutions/workflow": { title: "기업 업무 자동화", view: { segment: "business", service: "workflow" } },
  "/worknote": { title: "오즈 작업노트 2.0", view: { segment: "business", service: "worknote" } },
  "/solutions/store": { title: "매장 운영 자동화", view: { segment: "business", service: "store" } },
  "/solutions/spreadsheet": { title: "엑셀·보고서 자동화", view: { segment: "business", service: "spreadsheet" } },
  "/xr-education": { title: "XR·교육", view: { segment: "education", service: "xr_education" } },
  "/flow-check": { title: "업무자동화 자가진단" },
  "/privacy": { title: "개인정보 처리방침" },
  "/terms": { title: "이용약관" },
};

// ─── 동의 저장 ───

export type Consent = "granted" | "denied" | "unset";

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

/* 저장이 막힌 브라우저에서는 이 화면에서만 거부로 둔다. */
let storageBlocked = false;

export function readConsent(policyVersion: string): Consent {
  if (storageBlocked) return "denied";
  let raw: string | null;
  try {
    raw = localStorage.getItem(CONSENT_KEY);
  } catch {
    /* 저장소를 쓸 수 없으면 선택을 기억할 수 없으므로 묻지 않고 거부로 둔다. */
    return "denied";
  }
  try {
    const saved = JSON.parse(raw ?? "{}");
    const left = saved.expires - Date.now();
    const valid = saved.policy === policyVersion && left > 0 && left <= CONSENT_DAYS * DAY;
    if (valid && (saved.choice === "granted" || saved.choice === "denied")) return saved.choice;
  } catch {
    /* 읽을 수 없는 값은 선택하지 않은 것으로 본다. */
  }
  return "unset";
}

/* 저장했는지 다시 읽어 확인한다. 저장하지 못하면 거부로 되돌리고 false를 돌려준다. */
export function saveConsent(choice: "granted" | "denied", policyVersion: string): boolean {
  storageBlocked = false;
  try {
    /* 새 값을 쓰지 못하더라도 이전의 허용이 남지 않도록 먼저 지운다. */
    localStorage.removeItem(CONSENT_KEY);
    const expires = Date.now() + CONSENT_DAYS * DAY;
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ choice, policy: policyVersion, expires }));
  } catch {
    /* 아래에서 다시 읽어 판단한다. */
  }
  const saved = readConsent(policyVersion) === choice;
  storageBlocked = !saved;
  notify();
  return saved;
}

/* 이 탭의 선택, 다른 탭의 선택, 뒤로 가기로 되살아난 화면을 모두 따라간다. */
export function subscribeConsent(listener: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === CONSENT_KEY || e.key === null) listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  window.addEventListener("pageshow", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("pageshow", listener);
  };
}

// ─── 태그 실행과 중단 ───

export type AnalyticsConfig = { gaId: string; policyVersion: string };

/* 자동 이벤트에도 적용되는 공통 설정. 쿠키는 이 주소에만 두고, 선택값과 함께 만료시킨다. */
const TAG_SETTINGS = {
  send_page_view: false,
  allow_google_signals: false,
  allow_ad_personalization_signals: false,
  cookie_domain: "none",
  cookie_expires: (CONSENT_DAYS * DAY) / 1000,
  cookie_update: false,
};

let state: "idle" | "running" | "stopped" = "idle";
let page: string | null = null;
let previousPage: string | null = null;
let entrySource: string | undefined;

/* gtag.js는 배열이 아니라 arguments 객체만 명령으로 읽는다. */
const gtag: (...command: unknown[]) => void = function () {
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer?.push(arguments);
};

function pageFields(path: string) {
  return {
    page_location: `${SITE_URL}${path}`,
    page_title: PAGES[path].title,
    page_referrer: previousPage ? `${SITE_URL}${previousPage}` : "",
  };
}

/*
 * 정해 둔 두 값만 남기고, 주소의 쿼리는 저장하거나 전송하지 않는다.
 * 주소에 유입 표시가 없으면 같은 탭의 값을 잇고, 모르는 표시가 있으면 비운다.
 */
function resolveEntrySource() {
  const tags = new URLSearchParams(window.location.search).getAll("utm_source");
  const fromUrl = tags.length === 1 && ENTRY_SOURCES.includes(tags[0]) ? tags[0] : undefined;
  try {
    if (fromUrl) sessionStorage.setItem(SOURCE_KEY, fromUrl);
    else if (tags.length > 0) sessionStorage.removeItem(SOURCE_KEY);
    const saved = sessionStorage.getItem(SOURCE_KEY) ?? "";
    return ENTRY_SOURCES.includes(saved) ? saved : undefined;
  } catch {
    return fromUrl;
  }
}

function start(config: AnalyticsConfig, path: string) {
  const { gaId } = config;
  state = "running";
  entrySource = resolveEntrySource();

  /* 태그가 빈 page_referrer를 document.referrer로 대신 채우더라도 유입 주소가 나가지 않게 한다. */
  Object.defineProperty(document, "referrer", { configurable: true, get: () => "" });

  window.dataLayer = window.dataLayer ?? [];
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
  });
  gtag("consent", "update", { analytics_storage: "granted" });
  /* Google은 set을 권장하고 config도 계속 지원한다. 어느 쪽을 읽어도 같은 설정이 되도록 함께 둔다. */
  gtag("set", { ...TAG_SETTINGS, ...pageFields(path) });
  gtag("js", new Date());
  gtag("config", gaId, TAG_SETTINGS);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
  /* 광고 차단 등으로 태그를 못 불러오면 다시 시도하지 않는다. */
  script.onerror = () => haltTag(gaId);
  document.head.appendChild(script);

  connectTracking((event, params) => stillGranted(config) && sendEvent(event, params));
}

/* 보낼 때마다 저장된 선택을 다시 확인한다. 만료됐거나 바뀌었으면 바로 멈추고 화면에도 알린다. */
function stillGranted({ gaId, policyVersion }: AnalyticsConfig) {
  if (readConsent(policyVersion) === "granted") return true;
  withdraw(gaId);
  notify();
  return false;
}

function sendEvent(event: string, params: TrackParams = {}) {
  if (state !== "running" || !page || page !== window.location.pathname) return false;
  gtag("event", event, {
    ...pageFields(page),
    ...allowedParams(params),
    ...(entrySource ? { entry_source: entrySource } : {}),
  });
  return true;
}

/* 전송부터 막고 대기 중인 명령을 비운다. 한 번 멈춘 문서에서는 태그를 다시 켜지 않는다. */
function haltTag(gaId: string) {
  connectTracking(null);
  if (state !== "running") return;
  state = "stopped";
  (window as unknown as Record<string, unknown>)[`ga-disable-${gaId}`] = true;
  if (window.dataLayer) window.dataLayer.length = 0;
}

/* 거부·철회·만료. 태그를 멈추고 이 브라우저에 남은 분석 쿠키와 유입 기록을 지운다. */
export function withdraw(gaId: string) {
  haltTag(gaId);
  try {
    for (const pair of document.cookie.split("; ")) {
      const name = pair.split("=")[0];
      if (!/^_ga(_|$)/.test(name)) continue;
      for (const domain of ["", `; domain=${new URL(SITE_URL).hostname}`]) {
        document.cookie = `${name}=; path=/; max-age=0${domain}`;
      }
    }
    sessionStorage.removeItem(SOURCE_KEY);
  } catch {
    /* 저장소가 막혀 있으면 지울 값도 없다. */
  }
}

export const isStopped = () => state === "stopped";

/* 화면이 실제로 보일 때 한 번만 센다. 해시나 쿼리만 바뀌거나 다시 그려져도 중복되지 않는다. */
export function recordPage(config: AnalyticsConfig, path: string) {
  if (state === "stopped" || document.visibilityState === "hidden" || path === page) return;
  if (!stillGranted(config)) return;

  previousPage = page;
  page = PAGES[path] ? path : null;
  if (!page) return;

  try {
    if (state === "idle") start(config, page);
    else gtag("set", pageFields(page));

    sendEvent("page_view");
    const { view } = PAGES[page];
    if (view) sendEvent("service_view", view);
  } catch {
    /* 분석 오류가 화면 오류로 번지지 않게 태그만 멈춘다. */
    haltTag(config.gaId);
  }
}

/* 뒤로 가기로 되살아난 화면은 다시 한 번 센다. */
export function resetPage() {
  page = null;
}
