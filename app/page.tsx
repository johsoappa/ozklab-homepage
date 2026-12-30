import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ContactSection from "./components/ContactSection";
import FaqList, { type FaqItem } from "./components/FaqList";
import MobileCta from "./components/MobileCta";
import ScreenFigure from "./components/ScreenFigure";
import SheetDemo from "./components/SheetDemo";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import TrackedLink from "./components/TrackedLink";
import { BUSINESS_EMAIL, KAKAO_CHANNEL_URL, SITE_URL, jsonLd } from "./lib/site";
import { SCREENS, SOLUTIONS, getSolution, type SolutionSlug } from "./lib/solutions";

const problems: { text: string; slug: SolutionSlug }[] = [
  { text: "매일 반복하는 엑셀 입력과 자료 취합", slug: "spreadsheet" },
  { text: "담당자마다 달라지는 업무 처리 방식", slug: "workflow" },
  { text: "진행 상황을 확인하려고 되풀이하는 연락", slug: "workflow" },
  { text: "월말마다 정리하는 출퇴근과 근무시간", slug: "store" },
  { text: "매주 처음부터 다시 만드는 보고서", slug: "spreadsheet" },
];

const beforeAfter = [
  ["수기로 적고 나중에 다시 입력", "필요한 항목을 한 번 입력해 함께 사용"],
  ["담당자별 파일에 흩어진 자료", "고객, 작업, 근무 기록을 한곳에서 조회"],
  ["복사와 붙여넣기로 만드는 집계표", "입력한 데이터로 집계표와 보고서 생성"],
  ["전화와 메신저로 진행 상황 확인", "화면에서 상태와 담당자를 바로 확인"],
];

const improvementCases = [
  {
    title: "A/S·리퍼 업무일지 자동화",
    problem: "서비스 처리 대장을 매일 손으로 분류해 업무일지를 작성해야 했습니다.",
    approach:
      "원본 데이터를 붙여넣으면 리퍼와 A/S를 분류하고, 시리얼번호 기준 집계와 담당자별 업무일지를 만들도록 구성했습니다.",
    result: "반복 집계를 줄이고 팀원이 같은 기준으로 오늘의 업무를 공유합니다.",
  },
  {
    title: "A/S·QC 통합 운영관리 구조 설계",
    problem: "접수, 작업, 부품, 비용 안내, 장비 이력이 여러 자료와 담당자에게 나뉘어 있었습니다.",
    approach: "시리얼번호로 이전 이력을 조회하고 접수부터 보고까지 하나로 잇는 운영 구조를 설계했습니다.",
    result: "담당자가 바뀌어도 누적 이력을 보고 같은 기준으로 업무를 이어가도록 했습니다.",
  },
];

const strengths = [
  { title: "업무 흐름부터 봅니다", desc: "기능 목록보다 지금 일이 어떤 순서로 움직이는지 먼저 확인합니다." },
  { title: "쓰던 환경에서 시작합니다", desc: "엑셀과 구글시트를 살펴보고, 그대로 둘 것과 바꿀 것을 나눕니다." },
  { title: "필요한 기능부터 적용합니다", desc: "가장 번거로운 업무 하나를 먼저 개선하고 범위를 넓혀 갑니다." },
  { title: "실제로 쓰는 사람에게 맞춥니다", desc: "입력하는 직원과 확인하는 관리자가 모두 쓰기 편한지 점검합니다." },
  { title: "범위를 분명히 안내합니다", desc: "무엇을 만들고 무엇이 별도인지 시작하기 전에 정리해 드립니다." },
];

const processSteps = [
  { title: "업무 상담", desc: "현재 사용하는 방식과 가장 불편한 업무를 확인합니다." },
  { title: "개선 방향 제안", desc: "적용할 수 있는 솔루션과 예상 작업 범위를 안내합니다." },
  { title: "견적 및 구축", desc: "합의한 범위를 기준으로 견적을 확정하고 시스템을 구축합니다." },
  { title: "도입 및 사용 안내", desc: "정상 작동을 함께 확인하고 사용 방법을 안내합니다." },
];

const costFactors = [
  "개선할 업무의 수와 복잡한 정도",
  "사용하는 인원과 권한 구분",
  "기존 자료를 옮겨야 하는지 여부",
  "다른 프로그램과의 연동 여부",
];

const preparations = [
  "지금 쓰는 엑셀, 시트, 종이 양식 (고객 정보는 지운 것)",
  "반복해서 처리하는 업무 목록",
  "함께 사용할 인원과 현재 쓰는 프로그램",
];

const faqItems: FaqItem[] = [
  {
    q: "기존 엑셀이나 구글시트를 계속 사용할 수 있나요?",
    a: "대부분 현재 자료를 출발점으로 삼습니다. 기존 시트의 항목과 입력 방식을 확인한 뒤, 그대로 둘 부분과 새로 만들 부분을 상담에서 함께 정합니다.",
  },
  {
    q: "작은 매장이나 1인 사업장도 도입할 수 있나요?",
    a: "가능합니다. 가장 번거로운 업무 하나부터 시작할 수 있습니다. 다만 자동화보다 간단한 양식 정리로 충분한 경우에는 그렇게 안내해 드립니다.",
  },
  {
    q: "개발 지식이 없어도 사용할 수 있나요?",
    a: "네. 직원이 직접 입력하고 확인하는 화면을 기준으로 만들고, 도입할 때 사용 방법을 안내합니다.",
  },
  {
    q: "우리 회사 업무 방식에 맞게 수정할 수 있나요?",
    a: "기업 업무 자동화와 엑셀·보고서 자동화는 업무 방식에 맞춰 만듭니다. 수정할 수 있는 범위와 횟수는 견적 단계에서 함께 정합니다.",
  },
  {
    q: "구축 비용은 어떻게 결정되나요?",
    a: "업무의 수, 사용 인원, 기존 자료 이전, 외부 연동 여부에 따라 달라집니다. 상담에서 범위를 확인한 뒤 견적과 일정을 안내해 드립니다.",
  },
  {
    q: "구축 이후 사용 방법도 안내받을 수 있나요?",
    a: "도입 단계에서 정상 작동을 확인하고 사용 방법을 안내합니다. 이후의 기능 추가와 운영 지원은 범위를 따로 정해 진행합니다.",
  },
  {
    q: "기존 업무 자료는 어떻게 관리하나요?",
    a: "상담 단계에서는 고객 명단이나 원본 파일을 보내지 않으셔도 됩니다. 구축에 필요한 자료의 범위와 보관, 삭제 방법은 계약 전에 협의합니다.",
  },
  {
    q: "상담을 신청하면 바로 계약해야 하나요?",
    a: "아닙니다. 상담은 현재 업무를 점검하는 단계이며, 상담 신청만으로 계약이 진행되지 않습니다. 범위와 조건은 견적서와 계약서로 확인하실 수 있습니다.",
  },
];

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "오즈케이랩",
  alternateName: "OZ.K Lab",
  url: `${SITE_URL}/`,
  email: BUSINESS_EMAIL,
  description: "중소기업과 소규모 사업장의 반복 업무를 실제로 쓰는 시스템으로 개선하는 업무 자동화 기업",
  sameAs: [KAKAO_CHANNEL_URL],
};

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

function SolutionVisual({ slug }: { slug: SolutionSlug }) {
  if (slug === "workflow") {
    return <ScreenFigure screen={SCREENS.flowIntake} sizes="(min-width: 1024px) 620px, 100vw" />;
  }
  if (slug === "store") {
    return (
      <div className="grid grid-cols-[1fr_2fr] items-end gap-3 sm:gap-4">
        <ScreenFigure screen={SCREENS.albaWorker} sizes="(min-width: 1024px) 200px, 33vw" showCaption={false} />
        <ScreenFigure screen={SCREENS.albaOwner} sizes="(min-width: 1024px) 400px, 66vw" showCaption={false} />
        <p className="col-span-2 text-sm text-body">알바노트 직원 화면과 사장님 화면, 가상 데이터</p>
      </div>
    );
  }
  return <SheetDemo />;
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ORGANIZATION_JSON_LD)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(FAQ_JSON_LD)} />
      <SiteHeader />

      <main id="main">
        {/* Hero */}
        <section id="hero" className="overflow-hidden bg-mist">
          <div className="wrap grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:py-24">
            <div>
              <h1
                className="text-[2.125rem] font-extrabold text-ink sm:text-5xl lg:text-[2.875rem] xl:text-[3.25rem]"
                style={{ lineHeight: 1.24, letterSpacing: "-0.035em" }}
              >
                반복되는 업무는 줄이고,
                <br />
                <span className="text-brand">사업에 집중하세요.</span>
              </h1>
              <p className="lead mt-5 max-w-lg">
                엑셀·구글시트부터 고객관리, 업무관리, 매장 운영까지. OZ.K Lab이 현장에 맞는 업무 자동화 시스템을
                구축합니다.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <TrackedLink
                  href="#contact"
                  event="consultation_click"
                  params={{ segment: "business", location: "hero" }}
                  className="btn btn-primary min-h-13 px-7"
                >
                  업무 자동화 상담
                </TrackedLink>
                <a href="#cases" className="btn btn-line min-h-13 px-6">
                  실제 작동 예시 보기
                </a>
              </div>
              <p className="mt-5 text-[15px] text-body">
                무엇부터 바꿀지 막막하다면{" "}
                <Link
                  href="/flow-check"
                  className="inline-flex min-h-11 items-center font-semibold text-brand-ink underline underline-offset-4"
                >
                  3분 업무 자가진단
                </Link>
              </p>
            </div>

            <div className="relative pb-6 lg:-mr-24 xl:-mr-32">
              <ScreenFigure
                screen={SCREENS.flowDashboard}
                sizes="(min-width: 1024px) 760px, 100vw"
                eager
                showCaption={false}
                className="overflow-hidden rounded-lg shadow-[0_24px_60px_-24px_rgba(17,24,39,0.35)]"
              />
              <ScreenFigure
                screen={SCREENS.albaWorker}
                sizes="180px"
                showCaption={false}
                className="absolute bottom-0 left-3 w-[27%] max-w-44 overflow-hidden rounded-lg shadow-[0_18px_40px_-12px_rgba(17,24,39,0.45)] sm:left-5 lg:-left-8"
              />
              <p className="mt-3 pl-[33%] text-sm text-body lg:pl-44">OZ.K Lab 솔루션 시연 화면, 가상 데이터</p>
            </div>
          </div>
        </section>

        {/* 고객 문제 */}
        <section id="problems" className="bg-white py-16 sm:py-24">
          <div className="wrap grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h2 className="h-section">혹시 이런 업무 때문에 시간을 쓰고 계신가요?</h2>
              <p className="lead mt-4">가까운 상황을 누르면 해결 방법으로 이동합니다.</p>
            </div>
            <ul className="border-t border-line">
              {problems.map((p) => (
                <li key={p.text} className="border-b border-line">
                  <Link
                    href={`/solutions/${p.slug}`}
                    className="group flex min-h-20 items-center justify-between gap-4 py-4 hover:bg-mist sm:px-3"
                  >
                    <span>
                      <span className="block text-lg font-bold text-ink sm:text-xl">{p.text}</span>
                      <span className="mt-1 block text-[15px] font-medium text-brand-ink">
                        {getSolution(p.slug)?.name}
                      </span>
                    </span>
                    <ArrowRight
                      size={20}
                      aria-hidden="true"
                      className="shrink-0 text-gray-400 transition-transform group-hover:translate-x-1 group-hover:text-brand-ink"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 개선 전후 */}
        <section id="before-after" className="bg-mist py-16 sm:py-24">
          <div className="wrap">
            <h2 className="h-section">지금 하는 업무를 더 편하게 바꿉니다.</h2>
            <table className="mt-8 w-full table-fixed overflow-hidden rounded-xl bg-white text-left sm:mt-10">
              <thead>
                <tr className="text-[15px] sm:text-base">
                  <th scope="col" className="w-[45%] border-b border-line px-4 py-4 font-semibold text-body sm:px-7">
                    지금
                  </th>
                  <th scope="col" className="bg-ink px-4 py-4 font-semibold text-white sm:px-7">
                    바뀐 뒤
                  </th>
                </tr>
              </thead>
              <tbody>
                {beforeAfter.map(([before, after]) => (
                  <tr key={before} className="align-top">
                    <td className="border-b border-line px-4 py-5 text-[15px] leading-relaxed text-body sm:px-7 sm:text-lg">
                      {before}
                    </td>
                    <td className="border-b border-line bg-brand-soft px-4 py-5 text-[15px] font-bold leading-relaxed text-ink sm:px-7 sm:text-lg">
                      {after}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-[15px] text-body">적용되는 항목은 현재 업무 방식과 구축 범위에 따라 달라집니다.</p>
          </div>
        </section>

        {/* 대표 솔루션 */}
        <section id="solutions" className="bg-white py-16 sm:py-24">
          <div className="wrap">
            <h2 className="h-section max-w-2xl">우리 업무에 맞는 솔루션을 확인하세요.</h2>
            <div className="mt-12 space-y-20 sm:mt-16 sm:space-y-28">
              {SOLUTIONS.map((s, i) => (
                <article key={s.slug} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                  <div className={i % 2 === 1 ? "lg:order-last" : undefined}>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-lg font-bold text-brand-ink">{s.name}</h3>
                      <span className="tag">{s.stage}</span>
                    </div>
                    <p
                      className="mt-3 text-2xl font-extrabold text-ink sm:text-[1.75rem]"
                      style={{ lineHeight: 1.36, letterSpacing: "-0.025em" }}
                    >
                      {s.headline}
                    </p>
                    <dl className="mt-6 space-y-5 text-base leading-[1.7]">
                      <div>
                        <dt className="font-semibold text-ink">이런 곳에 맞습니다</dt>
                        <dd className="mt-1 text-body">{s.fit.slice(0, 2).join(", ")}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-ink">제공 기능</dt>
                        <dd className="mt-1 text-body">{s.features.map((f) => f.title).join(", ")}</dd>
                      </div>
                    </dl>
                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                      <Link href={`/solutions/${s.slug}`} className="btn btn-line">
                        {s.name} 자세히 보기
                      </Link>
                      <TrackedLink
                        href={`/solutions/${s.slug}#contact`}
                        event="consultation_click"
                        params={{ segment: "business", service: s.slug, location: "home_solution" }}
                        className="btn font-semibold text-brand-ink underline underline-offset-4 hover:text-ink"
                      >
                        이 서비스 상담하기
                      </TrackedLink>
                    </div>
                  </div>
                  <SolutionVisual slug={s.slug} />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 작동 예시와 구축 경험 (#cases: 카카오채널 메뉴에서 연결 중인 주소) */}
        <section id="cases" className="bg-mist py-16 sm:py-24">
          <div className="wrap">
            <h2 className="h-section">실제 작동 예시와 업무 개선 경험</h2>
            <p className="lead mt-4 max-w-2xl">
              회원가입이나 개인정보 입력 없이 볼 수 있습니다. 시연 화면, 시범 운영 제품, 업무 개선 경험을 구분해
              표시했습니다.
            </p>

            <div className="mt-10 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
              <article className="flex flex-col rounded-xl bg-white p-5 sm:p-7">
                <span className="tag self-start">시연 화면 · 가상 데이터</span>
                <h3 className="mt-3 text-xl font-bold text-ink sm:text-2xl">접수부터 주간 마감까지, 직접 눌러 보세요</h3>
                <p className="mt-2 text-base leading-[1.7] text-body">
                  접수 현황, 시리얼번호 이력, 고객 안내, 주간 마감이 이어지는 흐름을 예시 데이터로 확인할 수 있습니다.
                </p>
                <ScreenFigure
                  screen={SCREENS.flowDashboard}
                  sizes="(min-width: 1024px) 600px, 100vw"
                  showCaption={false}
                  className="mt-5 lg:mb-6"
                />
                <TrackedLink
                  href="/demo/service-flow.html"
                  event="demo_view"
                  params={{ segment: "business", service: "workflow", location: "home_cases" }}
                  className="btn btn-primary mt-5 self-stretch sm:self-start lg:mt-auto"
                >
                  시연 화면 열기
                </TrackedLink>
              </article>

              <article className="flex flex-col rounded-xl bg-white p-5 sm:p-7">
                <span className="tag self-start">시범 운영 제품 · 가상 데이터</span>
                <h3 className="mt-3 text-xl font-bold text-ink sm:text-2xl">알바노트 출퇴근 화면</h3>
                <p className="mt-2 text-base leading-[1.7] text-body">
                  직원은 QR을 찍고 버튼을 누르면 됩니다. 사장님 화면은 서비스 소개에서 볼 수 있습니다.
                </p>
                <ScreenFigure
                  screen={SCREENS.albaWorker}
                  sizes="260px"
                  showCaption={false}
                  className="mx-auto mt-5 w-full max-w-60 lg:mb-6 lg:max-w-56"
                />
                <TrackedLink
                  href="/solutions/store#screens"
                  event="demo_view"
                  params={{ segment: "business", service: "store", location: "home_cases" }}
                  className="btn btn-line mt-5 lg:mt-auto"
                >
                  사장님 화면까지 보기
                </TrackedLink>
              </article>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              {improvementCases.map((c) => (
                <article key={c.title} className="rounded-xl bg-white p-5 sm:p-7">
                  <span className="tag">업무 개선 경험</span>
                  <h3 className="mt-3 text-xl font-bold text-ink">{c.title}</h3>
                  <dl className="mt-4 space-y-3 text-base leading-[1.7] text-body">
                    <div>
                      <dt className="font-semibold text-ink">문제</dt>
                      <dd>{c.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-ink">개선 방법</dt>
                      <dd>{c.approach}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-ink">달라진 점</dt>
                      <dd>{c.result}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
            <p className="mt-5 text-[15px] text-body">고객사 도입 사례는 공개 동의를 받은 경우에만 소개합니다.</p>
          </div>
        </section>

        {/* 차별점 */}
        <section id="why" className="bg-white py-16 sm:py-24">
          <div className="wrap grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <h2 className="h-section">실제 업무를 이해하고, 현장에 맞게 개선합니다.</h2>
            <dl className="border-t border-line">
              {strengths.map((s) => (
                <div key={s.title} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                  <dt className="text-lg font-bold text-ink">{s.title}</dt>
                  <dd className="text-base leading-[1.7] text-body">{s.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 도입 과정과 비용 (#process: 카카오채널 메뉴의 대체 연결 주소) */}
        <section id="process" className="bg-mist py-16 sm:py-24">
          <div className="wrap">
            <h2 className="h-section">상담부터 사용 안내까지 네 단계로 진행합니다.</h2>
            <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((s, i) => (
                <li key={s.title} className="border-t-2 border-ink pt-4">
                  <span className="text-[15px] font-semibold text-brand-ink">{i + 1}단계</span>
                  <h3 className="mt-1 text-xl font-bold text-ink">{s.title}</h3>
                  <p className="mt-2 text-base leading-[1.7] text-body">{s.desc}</p>
                </li>
              ))}
            </ol>

            <div id="pricing" className="mt-14 rounded-xl bg-white p-6 sm:mt-20 sm:p-10">
              <h2 className="text-2xl font-extrabold text-ink sm:text-3xl" style={{ letterSpacing: "-0.03em" }}>
                비용은 업무 범위를 확인한 뒤 안내합니다.
              </h2>
              <p className="lead mt-3 max-w-2xl">
                같은 업무라도 인원과 자료에 따라 작업량이 달라집니다. 상담에서 범위를 먼저 정리하고, 견적에 포함되는
                것과 별도인 것을 나눠 알려 드립니다.
              </p>
              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-lg font-bold text-ink">견적을 정하는 기준</h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-[1.7] text-body marker:text-brand">
                    {costFactors.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-ink">상담 전에 있으면 좋은 자료</h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-[1.7] text-body marker:text-brand">
                    {preparations.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 회사 소개와 두 사업 영역 */}
        <section id="about" className="bg-white py-16 sm:py-24">
          <div className="wrap">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div>
                <p className="text-lg font-bold text-brand-ink">허황된 꿈도 꿈이다.</p>
                <h2 className="h-section mt-2">OZ.K Lab은 이런 회사입니다.</h2>
              </div>
              <div className="lead space-y-4">
                <p>
                  오즈케이랩(OZ.K Lab)은 중소기업과 소규모 사업장의 불편한 반복 업무를 실제 사용할 수 있는 시스템으로
                  개선하는 업무 자동화 전문기업입니다.
                </p>
                <p>
                  현장에서 “이것만 되면 좋겠다”고 말하던 일을 작은 것부터 만들어 갑니다. 같은 마음으로 아이들이 꿈을
                  찾아가는 교육 사업도 함께 운영합니다.
                </p>
              </div>
            </div>

            <div className="mt-12 grid overflow-hidden rounded-xl border border-line md:grid-cols-2">
              <div className="p-6 sm:p-8">
                <h3 className="text-xl font-bold text-ink">
                  <span lang="en">Business Solutions</span>
                </h3>
                <p className="mt-2 text-base leading-[1.7] text-body">
                  기업과 매장의 업무 자동화. 고객관리, 업무관리, 직원 출퇴근, 보고서 작성을 개선합니다.
                </p>
                <a href="#solutions" className="btn btn-line mt-5">
                  업무 자동화 솔루션 보기
                </a>
              </div>
              <div id="services" className="border-t border-line bg-mist p-6 sm:p-8 md:border-l md:border-t-0">
                <h3 className="text-xl font-bold text-ink">
                  <span lang="en">XR &amp; Education</span>
                </h3>
                <p className="mt-2 text-base leading-[1.7] text-body">
                  꿈따라 XR 직업체험. 학교와 교육기관을 위한 사업 영역이며, 문의 창구를 따로 운영합니다.
                </p>
                <Link href="/xr-education" className="btn btn-line mt-5">
                  꿈따라 XR 알아보기
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-line bg-white py-16 sm:py-24">
          <div className="wrap grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <h2 className="h-section">상담 전에 자주 묻는 질문</h2>
            <FaqList items={faqItems} />
          </div>
        </section>

        <ContactSection
          segment="business"
          title="지금 가장 번거로운 업무가 무엇인가요?"
          description="사용하고 계신 업무 방식과 불편한 부분을 알려주세요. 어떤 부분부터 개선할 수 있는지 함께 확인하겠습니다."
        />
      </main>

      <SiteFooter />
      <MobileCta label="업무 자동화 상담" segment="business" />
    </>
  );
}
