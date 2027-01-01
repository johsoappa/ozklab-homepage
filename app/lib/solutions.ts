export type SolutionSlug = "workflow" | "store" | "spreadsheet";

export type Screen = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type Solution = {
  slug: SolutionSlug;
  /** 상담 양식과 메뉴에 쓰는 이름 */
  name: string;
  stage: string;
  headline: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  fit: string[];
  changes: { problem: string; change: string }[];
  features: { title: string; desc: string }[];
  scopeIncluded: string[];
  scopeSeparate: string[];
  notice: string;
};

export const SCREENS = {
  worknoteDashboard: {
    src: "/images/screens/worknote-dashboard.webp",
    width: 1920,
    height: 1200,
    alt: "전체 접수, 수리 완료, 출고 가능, 출고 보류 건수와 장비별 진행 현황을 모은 오즈 작업노트 대시보드",
    caption: "오즈 작업노트 2.0 시연 화면, 가상 데이터",
  },
  worknoteIntake: {
    src: "/images/screens/worknote-intake.webp",
    width: 1920,
    height: 1140,
    alt: "접수한 장비마다 수리 상태, 최종 검사, 검사성적서, 출고 판단과 다음 담당자가 정리된 표",
    caption: "접수·작업 현황 시연 화면, 가상 데이터",
  },
  worknoteHistory: {
    src: "/images/screens/worknote-history.webp",
    width: 1428,
    height: 1216,
    alt: "장비 S/N 하나에 묶인 현재 접수와 지난 수리 세 건의 증상, 조치 내용",
    caption: "장비 S/N 기준 수리 이력 시연 화면, 가상 데이터",
  },
  worknoteHold: {
    src: "/images/screens/worknote-release-hold.webp",
    width: 1428,
    height: 1512,
    alt: "A-102 검사 합격 후 성적서 미확인으로 출고가 보류된 화면",
    caption: "A-102 출고 보류 시연 화면, 가상 데이터",
  },
  worknoteMonthClose: {
    src: "/images/screens/worknote-month-close.webp",
    width: 1920,
    height: 1164,
    alt: "2026년 12월 확정 예시에서 출고 매출과 입금이 각각 232,000원으로 일치하는 고객사별 마감표",
    caption: "월 마감 시연 화면, 2026년 12월 가상 데이터",
  },
  albaWorker: {
    src: "/images/screens/albanote-worker.webp",
    width: 780,
    height: 1280,
    alt: "직원 휴대폰에서 출근하기와 퇴근하기를 누르는 알바노트 화면",
    caption: "알바노트 직원 화면, 가상 데이터",
  },
  albaOwner: {
    src: "/images/screens/albanote-owner.webp",
    width: 1650,
    height: 975,
    alt: "월 근무시간 합계와 직원별 출퇴근 기록, 참고 금액이 표시된 알바노트 사장님 화면",
    caption: "알바노트 사장님 화면, 가상 데이터",
  },
} satisfies Record<string, Screen>;

export const SOLUTIONS: Solution[] = [
  {
    slug: "workflow",
    name: "기업 업무 자동화",
    stage: "맞춤 구축",
    headline: "접수부터 완료까지, 진행 상황을 한 화면에서 봅니다.",
    summary:
      "고객 요청, 담당자, 예정일, 처리 이력을 한곳에 모읍니다. 진행 상황을 물어보려고 전화하거나 파일을 뒤지는 일을 줄입니다.",
    metaTitle: "고객관리·A/S 업무관리 시스템 맞춤 구축",
    metaDescription:
      "고객 접수, 작업 진행, 담당자, A/S 이력을 한곳에서 관리하는 맞춤형 업무관리 시스템을 구축합니다. 가상 데이터로 만든 시연 화면을 바로 확인할 수 있습니다.",
    fit: [
      "고객 문의나 A/S 요청을 여러 명이 나눠 처리하는 팀",
      "엑셀 대장과 메신저로 진행 상황을 확인하는 사업장",
      "담당자가 바뀌면 이전 처리 내용을 찾기 어려운 곳",
    ],
    changes: [
      {
        problem: "누가 어디까지 처리했는지 매번 물어봅니다.",
        change: "접수 건마다 상태, 담당자, 예정일을 화면에서 확인합니다.",
      },
      {
        problem: "같은 고객이나 장비의 과거 이력을 찾느라 시간이 걸립니다.",
        change: "고객이나 시리얼번호로 이전 접수와 조치 내용을 조회합니다.",
      },
      {
        problem: "비용 안내와 발송 안내를 매번 새로 씁니다.",
        change: "작업 상태에 맞는 기준 문구로 안내문을 준비합니다.",
      },
      {
        problem: "주간 보고를 위해 자료를 다시 모읍니다.",
        change: "처리 기록을 바탕으로 업무일지와 주간 현황을 정리합니다.",
      },
    ],
    features: [
      { title: "고객·상담 관리", desc: "고객 기본정보, 상담 내용, 요청사항과 이력을 함께 관리합니다." },
      { title: "접수·작업 현황", desc: "접수, 점검, 견적 대기, 완료 상태를 담당자별로 확인합니다." },
      { title: "이력 조회", desc: "시리얼번호나 고객 기준으로 과거 처리 내용을 찾습니다." },
      { title: "업무일지·현황 정리", desc: "입력한 처리 기록을 업무일지와 보고용 현황으로 모읍니다." },
    ],
    scopeIncluded: [
      "현재 업무 흐름과 사용 자료 확인",
      "합의한 범위의 화면과 입력 항목 구축",
      "작동 확인과 사용 방법 안내",
    ],
    scopeSeparate: ["외부 시스템 연동", "기존 자료 대량 이전", "구축 이후 기능 추가와 운영 지원"],
    notice:
      "시연 화면은 업무 흐름을 보여 드리기 위한 예시이며 완성된 범용 제품이 아닙니다. 실제 화면과 기능은 상담에서 범위를 정한 뒤 맞춤으로 구축합니다.",
  },
  {
    slug: "store",
    name: "매장 운영 자동화",
    stage: "시범 운영",
    headline: "QR로 출퇴근을 기록하고, 월말에 근무시간을 바로 확인합니다.",
    summary:
      "알바노트는 작은 매장을 위한 출퇴근·근무시간 관리 서비스입니다. 직원은 휴대폰으로 매장 QR을 찍어 기록하고, 사장님은 근무시간과 급여 예상액을 확인합니다.",
    metaTitle: "직원 QR 출퇴근·알바 근무시간 관리, 알바노트",
    metaDescription:
      "매장 QR로 직원 출퇴근을 기록하고 월 근무시간과 급여 예상액을 확인하는 알바노트를 소개합니다. 매장 환경에 맞는 초기 설정을 상담해 드립니다.",
    fit: [
      "출퇴근을 종이나 메신저로 기록하는 매장",
      "월말마다 근무시간을 손으로 더하는 사장님",
      "아르바이트 직원이 자주 바뀌는 소규모 사업장",
    ],
    changes: [
      {
        problem: "출근 시간을 직원 말이나 종이 기록으로 확인합니다.",
        change: "직원이 매장 QR을 찍고 출근, 퇴근, 휴게를 직접 기록합니다.",
      },
      {
        problem: "월말에 근무시간을 하나씩 더합니다.",
        change: "직원별 근무 기록과 월 합계를 사장님 화면에서 확인합니다.",
      },
      {
        problem: "빠진 기록을 나중에 찾기 어렵습니다.",
        change: "누락된 근무를 추가하거나 잘못된 기록을 수정합니다.",
      },
      {
        problem: "급여가 얼마쯤 나올지 미리 알기 어렵습니다.",
        change: "시급과 근무 기록을 바탕으로 급여 예상액을 확인합니다.",
      },
    ],
    features: [
      { title: "매장 QR 출퇴근", desc: "매장 기기에 표시된 QR을 직원 휴대폰으로 찍어 기록합니다. QR은 30초마다 바뀝니다." },
      { title: "월 근무 현황", desc: "직원별 출퇴근, 휴게, 근무시간을 월 단위로 조회합니다." },
      { title: "급여 예상액 확인", desc: "주휴와 가산, 공제 항목을 나눠 예상 금액을 봅니다." },
      { title: "구글시트 기반 보관", desc: "근무 기록이 구글시트에 저장되고 파일로 내려받을 수 있습니다." },
    ],
    scopeIncluded: ["매장 환경 확인과 초기 설정", "직원 등록과 매장 QR 기기 설정 안내", "사장님과 직원 사용 방법 안내"],
    scopeSeparate: ["매장별 추가 기능", "POS 등 외부 시스템 연동", "급여 지급, 세무·노무 판단"],
    notice:
      "알바노트는 현재 시범 운영 단계이며, 도입 전에 실제 매장 기기에서 작동을 함께 확인합니다. 급여 금액은 참고용 예상액이므로 지급 전에 반드시 확인해 주세요. QR 기록만으로 대리 출퇴근을 완전히 막을 수는 없습니다.",
  },
  {
    slug: "spreadsheet",
    name: "엑셀·보고서 자동화",
    stage: "맞춤 제작",
    headline: "한 번 입력하면 집계표와 보고서까지 이어집니다.",
    summary:
      "쓰고 계신 엑셀이나 구글시트에서 시작합니다. 여러 파일을 모으고, 다시 계산하고, 보고서에 옮겨 적는 과정을 줄입니다.",
    metaTitle: "엑셀·구글시트 업무 자동화, 업무보고 자동 정리",
    metaDescription:
      "반복되는 엑셀 입력, 자료 취합, 집계, 주간 보고서 작성을 자동화합니다. 기존 엑셀과 구글시트 양식을 확인한 뒤 필요한 업무 하나부터 시작할 수 있습니다.",
    fit: [
      "매주 같은 표를 복사해 합치는 담당자",
      "여러 사람이 보낸 파일을 하나로 취합하는 팀",
      "보고서 양식에 숫자를 옮겨 적는 일이 많은 곳",
    ],
    changes: [
      {
        problem: "같은 데이터를 여러 시트에 반복해서 입력합니다.",
        change: "입력 시트를 하나로 정하고 나머지는 자동으로 채웁니다.",
      },
      {
        problem: "담당자마다 양식이 달라 취합이 오래 걸립니다.",
        change: "입력 항목과 선택값을 통일해 바로 합칠 수 있게 합니다.",
      },
      {
        problem: "수식이 깨지거나 집계가 맞지 않습니다.",
        change: "계산과 분류 규칙을 정리해 같은 기준으로 집계합니다.",
      },
      {
        problem: "보고서를 매주 처음부터 만듭니다.",
        change: "기간을 고르면 요약표와 보고서 양식이 채워집니다.",
      },
    ],
    features: [
      { title: "입력 양식 정리", desc: "항목, 형식, 선택값을 맞춰 입력 실수를 줄입니다." },
      { title: "자동 계산과 분류", desc: "수식이나 매크로로 합계, 상태별 건수, 담당자별 집계를 만듭니다." },
      { title: "보고서 자동 생성", desc: "입력 데이터를 주간·월간 보고 양식으로 정리합니다." },
      { title: "사용 안내", desc: "담당자가 이어서 쓸 수 있도록 사용 방법을 안내합니다." },
    ],
    scopeIncluded: ["현재 파일과 입력 방식 확인", "합의한 입력, 계산, 출력 범위 제작", "사용 방법 안내"],
    scopeSeparate: ["ERP 등 외부 시스템 연동", "데이터 입력 대행", "합의한 범위를 넘는 업무 추가"],
    notice:
      "구글시트는 고객 계정에서 실행할 수 있는 범위를 먼저 확인합니다. 엑셀 버전과 보안 설정에 따라 적용 방법이 달라질 수 있습니다.",
  },
];

export function getSolution(slug: string) {
  return SOLUTIONS.find((s) => s.slug === slug);
}
