import type { Metadata } from "next";
import ContactSection from "../components/ContactSection";
import MobileCta from "../components/MobileCta";
import ScreenFigure from "../components/ScreenFigure";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import TrackedLink from "../components/TrackedLink";
import { KKUMDDARA_URL, pageMetadata } from "../lib/site";

/*
 * 공개 범위 주의: 이 페이지에는 꿈따라.kr에 이미 공개된 내용과 사업 방향만 쓴다.
 * 직업별 콘텐츠, 사용 기기·기술, 개발 일정, 기관 협의 현황, 운영 규모, 가격은 대표 승인 전까지 넣지 않는다.
 */
export const metadata: Metadata = pageMetadata({
  title: "꿈따라 XR 직업체험, 교육기관 제휴 문의",
  description:
    "꿈따라 XR 직업체험은 OZ.K Lab의 XR·교육 사업입니다. 학교, 진로교육기관, 교육 파트너의 체험과 제휴 문의를 받습니다.",
  path: "/xr-education",
});

const partners = [
  { title: "학교와 진로교육 담당자", desc: "진로 수업이나 체험 활동에 활용할 방법을 찾고 계신 분" },
  { title: "교육·체험 기관", desc: "학생을 위한 새로운 직업체험 프로그램을 검토하는 기관" },
  { title: "교육 콘텐츠 파트너", desc: "진로교육 콘텐츠를 함께 기획하고 알릴 협력사" },
];

const kkumddaraPoints = [
  "관심사와 좋아하는 분야에서 관련 직업을 찾습니다.",
  "선택한 직업을 위해 해볼 만한 활동을 확인합니다.",
  "부모와 아이가 함께 나눌 대화 주제를 제안합니다.",
];

export default function XrEducationPage() {
  return (
    <>
      <SiteHeader />

      <main id="main">
        <section className="bg-mist">
          <div className="wrap py-14 sm:py-20 lg:py-24">
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="text-lg font-bold text-brand-ink">
                <span lang="en">XR &amp; Education</span>
              </p>
              <span className="tag">사업 준비 중</span>
            </div>
            <h1
              className="mt-3 max-w-3xl text-[2.125rem] font-extrabold text-ink sm:text-5xl"
              style={{ lineHeight: 1.26, letterSpacing: "-0.035em" }}
            >
              꿈따라 XR 직업체험,
              <br />
              직접 해보며 만나는 직업
            </h1>
            <p className="lead mt-5 max-w-2xl">
              관심사에서 직업을 찾는 꿈따라를 바탕으로, 학교와 교육기관이 함께 활용할 수 있는 XR 직업체험을 준비하고
              있습니다.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <TrackedLink
                href="#contact"
                event="consultation_click"
                params={{ segment: "education", service: "xr_education", location: "xr_hero" }}
                className="btn btn-primary min-h-13 px-7"
              >
                교육기관 문의하기
              </TrackedLink>
              <TrackedLink
                href="#kkumddara"
                event="demo_click"
                params={{ segment: "education", service: "kkumddara", location: "xr_hero" }}
                className="btn btn-line min-h-13 px-6"
              >
                지금 이용할 수 있는 꿈따라 보기
              </TrackedLink>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 sm:py-24">
          <div className="wrap grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h2 className="h-section">이런 분들과 함께 만들고 싶습니다.</h2>
              <p className="lead mt-4">
                콘텐츠 구성, 일정, 운영 조건은 확정된 뒤 안내해 드립니다. 지금은 기관의 상황과 필요한 점을 먼저 듣고
                있습니다.
              </p>
            </div>
            <dl className="border-t border-line">
              {partners.map((p) => (
                <div key={p.title} className="border-b border-line py-5">
                  <dt className="text-lg font-bold text-ink sm:text-xl">{p.title}</dt>
                  <dd className="mt-1 text-base leading-[1.7] text-body">{p.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="kkumddara" className="bg-mist py-16 sm:py-24">
          <div className="wrap grid items-center gap-10 md:grid-cols-[1.3fr_1fr] lg:gap-16">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="text-lg font-bold text-brand-ink">꿈따라</p>
                <span className="tag">웹서비스 베타 운영 중</span>
              </div>
              <h2 className="h-section mt-3">좋아하는 것에서 직업을 찾는 진로탐색 서비스</h2>
              <p className="lead mt-4">
                초등학생부터 고등학생까지, 아이의 관심사에서 출발해 관련 직업을 살펴보고 부모와 아이가 진로 이야기를
                시작하도록 돕습니다. 진로를 정해 주기보다 대화의 출발점을 제안합니다.
              </p>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-base leading-[1.7] text-body marker:text-brand">
                {kkumddaraPoints.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <TrackedLink
                href={KKUMDDARA_URL}
                event="demo_click"
                params={{ segment: "education", service: "kkumddara", location: "xr_page" }}
                newTab
                className="btn btn-line mt-7"
              >
                꿈따라 둘러보기
              </TrackedLink>
            </div>
            <ScreenFigure
              screen={{
                src: "/images/screens/kkumddara-web.webp",
                width: 780,
                height: 1520,
                alt: "아직 꿈이 없어도 괜찮아요, 좋아하는 것에서 직업을 찾아요라고 안내하는 꿈따라 첫 화면",
                caption: "꿈따라 웹서비스 화면",
              }}
              sizes="280px"
              className="mx-auto w-full max-w-64"
            />
          </div>
        </section>

        <ContactSection
          segment="education"
          title="기관의 상황을 들려주세요."
          description="대상 학년, 활용하고 싶은 수업이나 행사, 협력하고 싶은 내용을 알려 주시면 확인 후 답변드리겠습니다."
          defaultTopic="학교·기관 체험 문의"
          service="xr_education"
        />
      </main>

      <SiteFooter />
      <MobileCta label="교육기관 문의하기" segment="education" service="xr_education" />
    </>
  );
}
