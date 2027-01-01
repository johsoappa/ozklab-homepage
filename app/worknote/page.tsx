import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import ConsultTopicLink from "../components/ConsultTopicLink";
import ContactSection from "../components/ContactSection";
import MobileCta from "../components/MobileCta";
import ScreenFigure from "../components/ScreenFigure";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import TrackedLink from "../components/TrackedLink";
import WorknoteDemoLink from "../components/WorknoteDemoLink";
import { WORKNOTE_TOPICS } from "../lib/consult-topics";
import { SITE_URL, jsonLd, pageMetadata } from "../lib/site";
import { SCREENS } from "../lib/solutions";

const PAGE_URL = `${SITE_URL}/worknote`;
const DESCRIPTION = "고객·장비 접수부터 수리, 검사성적서, 정산, 출고와 월 마감까지 가상 장비로 체험해 보세요.";

export const metadata: Metadata = pageMetadata({
  title: "오즈 작업노트 2.0 | 기업 통합 업무관리·월 마감",
  description: DESCRIPTION,
  path: "/worknote",
  image: {
    url: "/og-worknote.png",
    width: 1200,
    height: 630,
    alt: "오즈 작업노트 2.0 기업 통합 업무관리 시연 화면",
  },
});

const SERVICE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "오즈 작업노트 2.0",
  description: DESCRIPTION,
  url: PAGE_URL,
  areaServed: "KR",
  provider: { "@type": "Organization", name: "오즈케이랩", alternateName: "OZ.K Lab", url: `${SITE_URL}/` },
};

const BREADCRUMB_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "홈", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "기업 업무 자동화", item: `${SITE_URL}/solutions/workflow` },
    { "@type": "ListItem", position: 3, name: "오즈 작업노트 2.0", item: PAGE_URL },
  ],
};

const fit = [
  "납품한 장비의 A/S까지 맡는 장비 제조·유통사",
  "여러 고객사의 장비를 고치는 수리·유지보수 업체",
  "접수, 작업, 품질, 정산 담당자가 나뉘어 있는 팀",
];

const questions = [
  {
    q: "이 장비는 전에 어떤 수리를 받았나요?",
    a: "고객사와 장비 S/N으로 접수, 납품, 수리 이력을 찾습니다. 상담 메모와 담당 팀, 입고 구성품도 같은 접수 건에서 확인합니다.",
  },
  {
    q: "수리가 왜 멈췄나요?",
    a: "견적 승인을 기다리는 건과 부품이 부족한 건을 구분합니다. 부품을 입고하고 사용하면 재고에서 차감되고, 수리를 마친 건은 검사로 넘어갑니다.",
  },
  {
    q: "검사에 합격했는데 왜 출고할 수 없나요?",
    a: "모델별 기준과 측정값, 최신 성적서 13개 항목, 결재, 정산 조건, 구성품과 송장, 실물 S/N 순서로 확인합니다. 보류 사유와 다음 담당자를 함께 보여 줍니다.",
  },
  {
    q: "이번 달 매출 중 아직 못 받은 금액은 얼마인가요?",
    a: "주간에는 처리 현황과 보류 사유를 보고, 월말에는 고객사별 출고 매출과 입금을 대조합니다. 미수금, 선수금, 미출고 건과 부품 사용액을 구분합니다.",
  },
];

/* 버튼 이름은 시연본 화면과 같게 적는다. */
const releaseSteps = [
  {
    title: "성적서 확인",
    summary:
      "최신 성적서의 13개 항목을 대조합니다. 확인을 마치면 출고 가능이 1건에서 2건으로 바뀌고, 출고 확정은 아직 0건입니다.",
    actions: [
      "첫 화면에서 ‘A-102 성적서 확인’을 누릅니다.",
      "‘예시 PDF 대조’를 누르면 13/13 일치가 표시됩니다.",
      "‘성적서 확인 완료’를 누릅니다.",
    ],
  },
  {
    title: "결재·정산",
    summary:
      "승인자가 출고를 승인하고 수리비 78,000원의 입금을 확인합니다. 승인만으로는 출고되지 않으며, 출고 전에 받은 돈은 선수금입니다.",
    actions: [
      "‘결재·출고 보기’에서 ‘결재 요청’을 누릅니다.",
      "‘승인자로 전환’한 뒤 ‘출고 승인’을 누릅니다. 반려하면 사유를 확인하고 다시 검사해야 합니다.",
      "‘영업·정산으로 전환’한 뒤 ‘비용 안내 기록’, ‘예시 금액 입력’, ‘입금 확인’을 차례로 누릅니다.",
    ],
  },
  {
    title: "장비 확인·출고",
    summary: "구성품과 송장을 등록하고 포장한 장비의 S/N을 검증합니다. 번호가 다르면 출고가 차단됩니다.",
    actions: [
      "‘작업자로 전환’한 뒤 구성품 포장 확인에 표시합니다.",
      "‘예시 송장 입력’과 ‘포장·송장 등록’을 누릅니다.",
      "‘다른 장비 예시’를 넣고 ‘S/N 검증’을 누르면 출고할 수 없습니다.",
      "‘일치 예시’로 다시 검증하면 ‘출고 확정’을 누를 수 있습니다.",
    ],
  },
  {
    title: "월 마감",
    summary: "출고한 금액이 매출로 잡힙니다. A-102의 매출과 입금은 각각 78,000원, 미수금과 선수금은 각각 0원입니다.",
    actions: ["메뉴에서 ‘월 마감’을 엽니다.", "다른 접수를 건드리지 않았다면 미출고는 3건으로 표시됩니다."],
  },
];

/* 시연본에서 접수 한 건씩 따로 진행해 확인한 금액이다. 같은 접수의 다른 시점이므로 행끼리 더하지 않는다. */
const closeRows = [
  { state: "A-102 · 선입금 후 출고 전", amounts: [0, 78_000, 0, 78_000] },
  { state: "A-102 · 출고 확정 후", amounts: [78_000, 78_000, 0, 0] },
  { state: "A-101 · 월말 정산 출고 후", amounts: [170_000, 0, 170_000, 0] },
  { state: "A-101 · 월말 수금 후", amounts: [170_000, 170_000, 0, 0] },
];
const closeColumns = ["출고 매출", "입금 누계", "미수금", "선수금"];
const won = (amount: number) => `${amount.toLocaleString("ko-KR")}원`;

/* 다음 달에 다시 확인할 금액(미수금, 선수금)만 강조한다. */
const amountClass = (amount: number, column: number) =>
  amount === 0 ? "text-gray-500" : column >= 2 ? "font-bold text-brand-ink" : "font-semibold text-ink";

const closeFeatures = [
  { title: "월 마감 요약", desc: "출고 매출, 입금, 미수금, 선수금과 미출고 건수를 맨 위에서 확인합니다." },
  { title: "고객사별 대조표", desc: "고객사마다 출고 매출과 입금, 미수금, 선수금을 나란히 비교합니다." },
  { title: "미출고·미수 이월 목록", desc: "아직 출고하지 않은 장비와 받지 못한 금액을 다음 달에 확인할 목록으로 모읍니다." },
  { title: "부품 사용 수량·금액", desc: "한 달 동안 쓴 부품의 수량과 금액을 매출과 따로 집계합니다." },
  { title: "CSV 저장과 인쇄", desc: "마감표를 CSV 파일로 저장하거나 인쇄합니다." },
  {
    title: "마감 잠금과 재마감",
    desc: "승인자가 금액과 이월 내역을 확인하고 마감하면 수정이 잠깁니다. 사유를 기록한 뒤 해제하고 다시 마감할 수 있습니다.",
  },
];

const demoScope = [
  "가상 장비 네 대의 접수, 수리, 검사, 정산, 출고와 월 마감",
  "로그인 없이 작업자, 검사자, 승인자, 영업·정산 역할을 바꿔 보는 가상 체험",
  "지정 양식의 5MB·5쪽 이하 텍스트 PDF를 브라우저에서 대조",
];

const setupScope = [
  "실제 사용자 계정과 권한",
  "업무 기록의 영구 보관",
  "은행, 택배, 회계 등 외부 시스템 연결",
];

const textLinkClass =
  "inline-flex min-h-11 items-center font-semibold text-brand-ink underline underline-offset-4 hover:text-ink";

export default function WorknotePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(SERVICE_JSON_LD)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(BREADCRUMB_JSON_LD)} />
      <SiteHeader />

      <main id="main">
        <section className="bg-mist">
          <div className="wrap grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:py-20">
            <div>
              <p className="text-lg font-bold text-brand-ink">오즈 작업노트 2.0 · 기업 통합 업무관리</p>
              <h1
                className="mt-3 text-balance text-[2rem] font-extrabold text-ink sm:text-[2.75rem]"
                style={{ lineHeight: 1.28, letterSpacing: "-0.035em" }}
              >
                고객 접수부터 출고와 <span className="whitespace-nowrap">월 마감까지,</span>{" "}
                <span className="whitespace-nowrap">한 건의</span> 기록으로 관리하세요.
              </h1>
              <p className="lead mt-5">
                고객이 맡긴 장비의 수리 이력과 검사 결과를 확인하세요. 출고가 멈춘 이유와 다음 담당자를 찾고, 출고한
                건의 매출과 미수금까지 대조할 수 있습니다.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <WorknoteDemoLink location="worknote_hero" className="btn btn-primary min-h-13 px-7">
                  로그인 없이 시연하기
                </WorknoteDemoLink>
                <TrackedLink
                  href="#contact"
                  event="consultation_click"
                  params={{ segment: "business", service: "worknote", location: "worknote_hero" }}
                  className="btn btn-line min-h-13 px-6"
                >
                  우리 회사 업무로 상담하기
                </TrackedLink>
              </div>
              <p className="mt-3 flex flex-wrap gap-x-6">
                <a href="#release" className={textLinkClass}>
                  출고가 보류된 이유 보기
                </a>
                <a href="#monthly-close" className={textLinkClass}>
                  월 마감 예시 보기
                </a>
              </p>
              <div className="mt-3 space-y-1.5 text-sm leading-relaxed text-body">
                <p>
                  가상 데이터로 체험합니다. 새로고침하면 작업과 마감 상태가 초기화됩니다. 실제 고객 정보나 문서는
                  입력하지 마세요.
                </p>
                <p>
                  시연에서는 링크별 방문, 성적서 확인 완료, 상담창 열기, 카카오톡 이동과 상담 요청을 집계합니다.
                </p>
              </div>
            </div>
            <ScreenFigure screen={SCREENS.worknoteDashboard} sizes="(min-width: 1024px) 620px, 100vw" eager />
          </div>
        </section>

        <section className="bg-white py-16 sm:py-24">
          <div className="wrap grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <h2 className="h-section">이런 곳에 맞습니다.</h2>
            <ul className="border-t border-line">
              {fit.map((t) => (
                <li key={t} className="border-b border-line py-5 text-lg font-bold text-ink sm:text-xl">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-mist py-16 sm:py-24">
          <div className="wrap">
            <h2 className="h-section max-w-3xl">담당자가 묻는 질문에 기록으로 답합니다.</h2>
            <div className="mt-8 grid gap-6 sm:mt-10 md:grid-cols-2">
              {questions.map((item) => (
                <article key={item.q} className="rounded-xl bg-white p-6 sm:p-8">
                  <h3 className="text-xl font-bold leading-snug text-ink">{item.q}</h3>
                  <p className="mt-3 text-base leading-[1.7] text-body">{item.a}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="release" className="bg-white py-16 sm:py-24">
          <div className="wrap">
            <h2 className="h-section max-w-3xl">A-102 장비로 출고 과정을 체험해 보세요.</h2>
            <p className="lead mt-4 max-w-3xl">
              A-102는 검사를 통과했지만 성적서 확인이 남았습니다. 최신 성적서를 대조한 뒤 결재와 입금, 포장한
              장비번호까지 확인해 보세요.
            </p>

            <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
              <div className="lg:order-last">
                <ScreenFigure screen={SCREENS.worknoteHold} sizes="(min-width: 1024px) 460px, 100vw" />
                <p className="mt-2 text-[15px] leading-relaxed text-body">
                  수리와 검사는 마쳤고 <strong className="font-semibold text-ink">성적서 확인과 결재</strong>가 남아
                  출고가 차단된 상태입니다. 다음 담당자는 검사자입니다.
                </p>
              </div>
              <ol className="border-t border-line">
                {releaseSteps.map((step, i) => (
                  <li key={step.title} className="border-b border-line py-5">
                    <span className="text-[15px] font-semibold text-brand-ink">{i + 1}단계</span>
                    <h3 className="mt-0.5 text-xl font-bold text-ink">{step.title}</h3>
                    <p className="mt-2 text-base leading-[1.7] text-body">{step.summary}</p>
                    <details className="group mt-1">
                      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-[15px] font-semibold text-brand-ink [&::-webkit-details-marker]:hidden">
                        <span>
                          <span className="sr-only">{step.title} </span>조작 순서 보기
                        </span>
                        <ChevronDown
                          size={18}
                          aria-hidden="true"
                          className="shrink-0 transition-transform group-open:rotate-180"
                        />
                      </summary>
                      <ol className="list-decimal space-y-1.5 pb-2 pl-5 text-base leading-[1.7] text-body marker:text-brand-ink">
                        {step.actions.map((action) => (
                          <li key={action}>{action}</li>
                        ))}
                      </ol>
                    </details>
                  </li>
                ))}
              </ol>
            </div>

            <p className="mt-8 max-w-3xl text-base leading-[1.75] text-body">
              로그인 없이 역할을 바꾸는 것은 시연을 위한 가상 체험입니다. 일반 유상은 전액 입금을 확인한 뒤, 월말 정산과
              보증 무상은 비용 안내를 기록한 뒤 포장할 수 있습니다. 어느 경우든 품질과 출고 확인이 모두 필요합니다.
            </p>
          </div>
        </section>

        <section id="monthly-close" className="bg-mist py-16 sm:py-24">
          <div className="wrap">
            <h2 className="h-section max-w-3xl">출고한 금액과 실제 받은 금액을 나란히 확인하세요.</h2>
            <p className="lead mt-4 max-w-3xl">
              출고한 장비는 매출로, 출고 전에 받은 돈은 선수금으로 구분합니다. 아직 받지 못한 금액과 출고하지 않은
              장비는 다음 달에 확인할 목록으로 모읍니다.
            </p>

            <p id="close-note" className="mt-8 text-[15px] font-semibold text-ink sm:mt-10">
              시연용 가상 거래 · 각 행은 해당 접수 한 건의 상태
            </p>
            <table
              aria-labelledby="close-note"
              className="mt-3 hidden w-full table-fixed overflow-hidden rounded-xl bg-white text-left sm:table"
            >
              <thead>
                <tr className="text-[15px] lg:text-base">
                  <th scope="col" className="w-[36%] border-b border-line px-5 py-4 font-semibold text-body lg:px-7">
                    가상 접수와 시점
                  </th>
                  {closeColumns.map((column) => (
                    <th
                      key={column}
                      scope="col"
                      className="border-b border-line px-3 py-4 text-right font-semibold text-body last:pr-5 lg:px-5 lg:last:pr-7"
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {closeRows.map((row) => (
                  <tr key={row.state}>
                    <th scope="row" className="border-b border-line px-5 py-5 font-bold text-ink lg:px-7 lg:text-lg">
                      {row.state}
                    </th>
                    {row.amounts.map((amount, i) => (
                      <td
                        key={closeColumns[i]}
                        className={`whitespace-nowrap border-b border-line px-3 py-5 text-right tabular-nums last:pr-5 lg:px-5 lg:text-lg lg:last:pr-7 ${amountClass(amount, i)}`}
                      >
                        {won(amount)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <ul aria-labelledby="close-note" className="mt-3 space-y-3 sm:hidden">
              {closeRows.map((row) => (
                <li key={row.state} className="rounded-xl bg-white p-5">
                  <p className="text-base font-bold text-ink">{row.state}</p>
                  <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
                    {row.amounts.map((amount, i) => (
                      <div key={closeColumns[i]}>
                        <dt className="text-sm text-body">{closeColumns[i]}</dt>
                        <dd className={`mt-0.5 text-base tabular-nums ${amountClass(amount, i)}`}>{won(amount)}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ul>

            <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
              <ScreenFigure screen={SCREENS.worknoteMonthClose} sizes="(min-width: 1024px) 620px, 100vw" />
              <div>
                <h3 className="text-xl font-bold text-ink">마감표부터 보고 싶다면</h3>
                <p className="mt-3 text-base leading-[1.75] text-body">
                  시연 화면에서 월 마감 → 마감 기간 → 2026년 12월 확정 예시를 선택하면 마감표를 바로 확인할 수 있습니다.
                </p>
                <p className="mt-3 text-base leading-[1.75] text-body">
                  이 예시의 매출과 입금은 각각 232,000원입니다. 1월 시연을 새로 시작하면 출고 확정은 0건입니다.
                </p>
              </div>
            </div>

            <div className="mt-12 rounded-xl bg-white p-6 sm:p-10">
              <h3 className="text-xl font-bold text-ink sm:text-2xl">월 마감에서 확인하는 내용</h3>
              <dl className="mt-6 grid gap-x-10 border-t border-line sm:grid-cols-2">
                {closeFeatures.map((f) => (
                  <div key={f.title} className="border-b border-line py-5">
                    <dt className="text-lg font-bold text-ink">{f.title}</dt>
                    <dd className="mt-1 text-base leading-[1.7] text-body">{f.desc}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-[15px] leading-relaxed text-body">
                위 금액은 시연용 관리 기준입니다. 출고 매출과 선수금의 합이 입금과 미수금의 합과 맞는지 대조하는
                방식이며, 일반 회계 규칙을 뜻하지 않습니다. 다음 달 장부 자동 생성, 세금계산서 발급, 은행·택배·회계 시스템
                연동, 세무 신고는 시연에 포함되지 않습니다.
              </p>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <WorknoteDemoLink location="worknote_bottom" className="btn btn-primary min-h-13 px-7">
                월 마감까지 직접 체험하기
              </WorknoteDemoLink>
              <ConsultTopicLink
                topic={WORKNOTE_TOPICS.monthClose}
                params={{ segment: "business", service: "worknote", location: "worknote_bottom" }}
                className="btn btn-line min-h-13 px-6"
              >
                우리 회사 정산 방식 상담하기
              </ConsultTopicLink>
            </div>
            <p className="mt-4 text-[15px] text-body">시연은 첫 화면에서 시작합니다. 메뉴에서 ‘월 마감’을 선택해 주세요.</p>
          </div>
        </section>

        <section id="scope" className="bg-white py-16 sm:py-24">
          <div className="wrap">
            <h2 className="h-section">시연 범위와 도입 범위</h2>
            <div className="mt-8 grid gap-8 sm:mt-10 md:grid-cols-2 md:gap-10">
              <div className="border-t-2 border-ink pt-4">
                <h3 className="text-lg font-bold text-ink">시연에서 볼 수 있는 것</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-[1.7] text-body marker:text-brand">
                  {demoScope.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div className="border-t-2 border-ink pt-4">
                <h3 className="text-lg font-bold text-ink">도입할 때 따로 설계하는 것</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-[1.7] text-body marker:text-gray-400">
                  {setupScope.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-8 max-w-3xl text-base leading-[1.75] text-body">
              PDF 대조는 모든 양식의 자동 인식, 스캔본 판독, 전자서명 검증이나 실제 품질 인증을 뜻하지 않습니다. 시연
              화면은 업무 흐름을 보여 드리기 위한 예시이며, 실제 화면과 기능은 상담에서 범위를 정한 뒤 맞춤으로
              구축합니다.
            </p>
            <p className="mt-2">
              <Link href="/solutions/workflow" className={textLinkClass}>
                기업 업무 자동화 서비스 보기
              </Link>
            </p>
          </div>
        </section>

        <ContactSection
          segment="business"
          title="우리 회사에서는 어느 단계가 막히나요?"
          description="접수, 수리, 검사, 정산, 출고 중 확인을 되풀이하는 단계를 알려주세요. 어떤 부분부터 적용할 수 있는지 함께 확인하겠습니다."
          defaultTopic={WORKNOTE_TOPICS.intro}
          service="worknote"
        />
      </main>

      <SiteFooter />
      <MobileCta label="우리 회사 업무로 상담하기" segment="business" service="worknote" />
    </>
  );
}
