import ConsultForm from "./ConsultForm";
import TrackedLink from "./TrackedLink";
import { BUSINESS_EMAIL, CONSULT_HOURS, EDUCATION_EMAIL } from "../lib/site";
import type { Segment, ServiceName } from "../lib/track";

export default function ContactSection({
  segment,
  title,
  description,
  defaultTopic,
  service,
}: {
  segment: Segment;
  title: string;
  description: string;
  defaultTopic?: string;
  service?: ServiceName;
}) {
  const email = segment === "business" ? BUSINESS_EMAIL : EDUCATION_EMAIL;
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-ink py-16 sm:py-24">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <h2 id="contact-title" className="h-section text-white!">
            {title}
          </h2>
          <p className="mt-5 max-w-md text-base leading-[1.75] text-gray-300 sm:text-lg">{description}</p>
          <dl className="mt-8 space-y-4 border-t border-white/15 pt-6 text-[15px] text-gray-300">
            {segment === "business" && (
              <div>
                <dt className="font-semibold text-white">상담 시간</dt>
                <dd className="mt-1">
                  {CONSULT_HOURS}
                  <br />그 외 시간에 남기신 내용은 상담 시간에 확인합니다.
                </dd>
              </div>
            )}
            <div>
              <dt className="font-semibold text-white">이메일</dt>
              <dd>
                <TrackedLink
                  href={`mailto:${email}`}
                  event="email_consultation_click"
                  params={{ segment, service, location: "contact_section" }}
                  className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white"
                >
                  {email}
                </TrackedLink>
              </dd>
            </div>
          </dl>
        </div>
        <ConsultForm segment={segment} defaultTopic={defaultTopic} service={service} />
      </div>
    </section>
  );
}
