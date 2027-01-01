import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import ContactSection from "../../components/ContactSection";
import MobileCta from "../../components/MobileCta";
import ScreenFigure from "../../components/ScreenFigure";
import SheetDemo from "../../components/SheetDemo";
import SiteFooter from "../../components/SiteFooter";
import SiteHeader from "../../components/SiteHeader";
import TrackedLink from "../../components/TrackedLink";
import WorknoteDemoLink from "../../components/WorknoteDemoLink";
import { SITE_URL, jsonLd, pageMetadata } from "../../lib/site";
import { SCREENS, SOLUTIONS, getSolution, type SolutionSlug } from "../../lib/solutions";

export const dynamicParams = false;

export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  return pageMetadata({
    title: solution.metaTitle,
    description: solution.metaDescription,
    path: `/solutions/${solution.slug}`,
  });
}

function HeroVisual({ slug }: { slug: SolutionSlug }) {
  const sizes = "(min-width: 1024px) 620px, 100vw";
  if (slug === "workflow") return <ScreenFigure screen={SCREENS.worknoteDashboard} sizes={sizes} eager />;
  if (slug === "store") {
    return <ScreenFigure screen={SCREENS.albaWorker} sizes="320px" eager className="mx-auto w-full max-w-72" />;
  }
  return <SheetDemo />;
}

export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  const others = SOLUTIONS.filter((s) => s.slug !== solution.slug);
  const url = `${SITE_URL}/solutions/${solution.slug}`;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: solution.name,
    description: solution.metaDescription,
    url,
    areaServed: "KR",
    provider: { "@type": "Organization", name: "오즈케이랩", alternateName: "OZ.K Lab", url: `${SITE_URL}/` },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "홈", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: solution.name, item: url },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(serviceJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbJsonLd)} />
      <SiteHeader />

      <main id="main">
        <section className="bg-mist">
          <div className="wrap grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:py-20">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="text-lg font-bold text-brand-ink">{solution.name}</p>
                <span className="tag">{solution.stage}</span>
              </div>
              <h1
                className="mt-3 text-[2rem] font-extrabold text-ink sm:text-[2.75rem]"
                style={{ lineHeight: 1.28, letterSpacing: "-0.035em" }}
              >
                {solution.headline}
              </h1>
              <p className="lead mt-5">{solution.summary}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <TrackedLink
                  href="#contact"
                  event="consultation_click"
                  params={{ segment: "business", service: solution.slug, location: "solution_hero" }}
                  className="btn btn-primary min-h-13 px-7"
                >
                  이 서비스 상담하기
                </TrackedLink>
                {solution.slug === "workflow" && (
                  <WorknoteDemoLink location="solution_hero" className="btn btn-line min-h-13 px-6">
                    통합 업무관리 시연하기
                  </WorknoteDemoLink>
                )}
                {solution.slug === "store" && (
                  <TrackedLink
                    href="#screens"
                    event="demo_click"
                    params={{ segment: "business", service: "store", location: "solution_hero" }}
                    className="btn btn-line min-h-13 px-6"
                  >
                    사장님 화면 보기
                  </TrackedLink>
                )}
              </div>
            </div>
            <HeroVisual slug={solution.slug} />
          </div>
        </section>

        <section className="bg-white py-16 sm:py-24">
          <div className="wrap grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <h2 className="h-section">이런 곳에 맞습니다.</h2>
            <ul className="border-t border-line">
              {solution.fit.map((t) => (
                <li key={t} className="border-b border-line py-5 text-lg font-bold text-ink sm:text-xl">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-mist py-16 sm:py-24">
          <div className="wrap">
            <h2 className="h-section">무엇이 달라지나요?</h2>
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
                {solution.changes.map((c) => (
                  <tr key={c.problem} className="align-top">
                    <td className="border-b border-line px-4 py-5 text-[15px] leading-relaxed text-body sm:px-7 sm:text-lg">
                      {c.problem}
                    </td>
                    <td className="border-b border-line bg-brand-soft px-4 py-5 text-[15px] font-bold leading-relaxed text-ink sm:px-7 sm:text-lg">
                      {c.change}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="screens" className="bg-white py-16 sm:py-24">
          <div className="wrap">
            <h2 className="h-section">제공 기능</h2>
            <dl className="mt-8 grid gap-x-10 border-t border-line sm:grid-cols-2">
              {solution.features.map((f) => (
                <div key={f.title} className="border-b border-line py-5">
                  <dt className="text-lg font-bold text-ink">{f.title}</dt>
                  <dd className="mt-1 text-base leading-[1.7] text-body">{f.desc}</dd>
                </div>
              ))}
            </dl>

            {solution.slug === "workflow" && (
              <>
                <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
                  <ScreenFigure screen={SCREENS.worknoteIntake} sizes="(min-width: 1024px) 640px, 100vw" />
                  <ScreenFigure screen={SCREENS.worknoteHistory} sizes="(min-width: 1024px) 400px, 100vw" />
                </div>
                <Link
                  href="/worknote"
                  className="mt-4 inline-flex min-h-11 items-center font-semibold text-brand-ink underline underline-offset-4 hover:text-ink"
                >
                  접수부터 월 마감까지 보기
                </Link>
              </>
            )}
            {solution.slug === "store" && (
              <ScreenFigure
                screen={SCREENS.albaOwner}
                sizes="(min-width: 1152px) 1088px, 100vw"
                className="mt-12"
              />
            )}
          </div>
        </section>

        <section id="scope" className="bg-mist py-16 sm:py-24">
          <div className="wrap">
            <h2 className="h-section">적용 범위와 비용</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-xl bg-white p-6 sm:p-8">
                <h3 className="text-lg font-bold text-ink">기본으로 진행하는 일</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-[1.7] text-body marker:text-brand">
                  {solution.scopeIncluded.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-white p-6 sm:p-8">
                <h3 className="text-lg font-bold text-ink">별도로 협의하는 일</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-[1.7] text-body marker:text-gray-400">
                  {solution.scopeSeparate.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-6 max-w-3xl text-base leading-[1.75] text-body">{solution.notice}</p>
            <p className="mt-3 max-w-3xl text-base leading-[1.75] text-body">
              비용은 상담에서 업무 범위를 확인한 뒤 견적으로 안내합니다.{" "}
              <Link href="/#pricing" className="font-semibold text-brand-ink underline underline-offset-4">
                견적 기준 보기
              </Link>
            </p>
          </div>
        </section>

        <section className="bg-white py-14 sm:py-20">
          <div className="wrap">
            <h2 className="text-xl font-bold text-ink">다른 업무도 고민이신가요?</h2>
            <ul className="mt-4 border-t border-line">
              {others.map((o) => (
                <li key={o.slug} className="border-b border-line">
                  <Link
                    href={`/solutions/${o.slug}`}
                    className="group flex min-h-18 items-center justify-between gap-4 py-4 hover:bg-mist sm:px-3"
                  >
                    <span>
                      <span className="block text-lg font-bold text-ink">{o.name}</span>
                      <span className="mt-0.5 block text-base text-body">{o.headline}</span>
                    </span>
                    <ArrowRight size={20} aria-hidden="true" className="shrink-0 text-gray-400 group-hover:text-brand-ink" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ContactSection
          segment="business"
          title="지금 가장 번거로운 업무가 무엇인가요?"
          description="사용하고 계신 업무 방식과 불편한 부분을 알려주세요. 어떤 부분부터 개선할 수 있는지 함께 확인하겠습니다."
          defaultTopic={solution.name}
          service={solution.slug}
        />
      </main>

      <SiteFooter />
      <MobileCta label="이 서비스 상담하기" segment="business" service={solution.slug} />
    </>
  );
}
