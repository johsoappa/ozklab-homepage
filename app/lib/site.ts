import type { Metadata } from "next";

export const SITE_URL = "https://ozklab.kr";
export const KAKAO_CHANNEL_URL = "https://pf.kakao.com/_AxdxexhX";
export const KKUMDDARA_URL = "https://꿈따라.kr";

/* 문의 창구는 사업 영역별로 분리한다. 교육 메일은 꿈따라.kr에 이미 공개된 주소다. */
export const BUSINESS_EMAIL = "contact@ozklab.com";
export const EDUCATION_EMAIL = "kkumddara@ozklab.com";

/* 카카오채널에 적용된 상담 시간과 같은 값. 답변 소요시간은 약속하지 않는다. */
export const CONSULT_HOURS = "평일 09:30~16:30 (점심 12:00~13:30)";

const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "OZ.K Lab 업무 자동화 시스템 시연 화면",
};

/* 하위 페이지의 openGraph는 상위 값을 통째로 덮어쓰므로 항상 전체 필드를 만든다. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  image = OG_IMAGE,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  /** 공유 미리보기 이미지. 따로 주지 않으면 공용 이미지를 쓴다 */
  image?: typeof OG_IMAGE;
}): Metadata {
  const shareTitle = absoluteTitle ? title : `${title} | OZ.K Lab`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle,
      description,
      url: path,
      siteName: "OZ.K Lab",
      locale: "ko_KR",
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [image.url],
    },
  };
}

export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
