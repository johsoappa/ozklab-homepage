/*
 * 화면 곳곳의 [분석 설정] 버튼과 동의 안내를 잇는다.
 * 방문 통계가 꺼진 빌드에서는 아무도 등록하지 않으므로 버튼도 나타나지 않는다.
 */
type OpenSettings = (trigger: HTMLElement) => void;

let openSettings: OpenSettings | null = null;
const listeners = new Set<() => void>();

export function provideSettings(next: OpenSettings | null) {
  openSettings = next;
  listeners.forEach((listener) => listener());
}

export function subscribeSettings(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const getSettings = () => openSettings;
