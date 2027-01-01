/*
 * 상담 주제. 선택지, 기본값, 버튼이 제안하는 주제가 어긋나지 않게 여기서만 고친다.
 * 서비스 상세 페이지의 기본값은 lib/solutions.ts의 name이므로 기업 주제와 같은 문구여야 한다.
 */
export const BUSINESS_TOPICS = ["기업 업무 자동화", "매장 운영 자동화", "엑셀·보고서 자동화", "아직 잘 모르겠어요"];

export const EDUCATION_TOPICS = ["학교·기관 체험 문의", "제휴·협력 제안", "기타 문의"];

/* 오즈 작업노트 페이지에서 기업 주제 앞에 보여 주는 제품 주제 */
export const WORKNOTE_TOPICS = {
  intro: "오즈 작업노트 도입",
  records: "고객·장비 통합 관리",
  release: "검사성적서와 출고",
  monthClose: "월 마감·정산",
} as const;

type ReceiveTopic = (topic: string) => void;

let receiveTopic: ReceiveTopic | null = null;

/* 화면에 있는 상담 양식이 자신을 연결하고, 돌려받은 함수로 연결을 끊는다. */
export function connectTopic(receive: ReceiveTopic) {
  receiveTopic = receive;
  return () => {
    if (receiveTopic === receive) receiveTopic = null;
  };
}

/* 버튼이 상담 주제를 제안한다. 받아들일지는 양식이 정하므로 방문자가 고른 주제는 바뀌지 않는다. */
export function suggestTopic(topic: string) {
  receiveTopic?.(topic);
}
