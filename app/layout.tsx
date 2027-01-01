import type { Metadata } from "next";
import GoogleAnalytics from "./components/GoogleAnalytics";
import { SITE_URL, pageMetadata } from "./lib/site";
import "./globals.css";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "중소기업·매장 업무 자동화 | 오즈케이랩 (OZ.K Lab)",
    absoluteTitle: true,
    description:
      "엑셀·구글시트 반복 업무, 고객관리와 A/S 업무관리, 매장 직원 출퇴근까지. 오즈케이랩(OZ.K Lab)이 현장에 맞는 업무 자동화 시스템을 구축합니다.",
    path: "/",
  }),
  title: {
    default: "중소기업·매장 업무 자동화 | 오즈케이랩 (OZ.K Lab)",
    template: "%s | OZ.K Lab",
  },
  metadataBase: new URL(SITE_URL),
  verification: {
    google: "6g7Khas70m8f96ZFXTxqOPpHrqkL-zQGdtte20h609g",
    other: {
      "naver-site-verification": "f088e4f23aea5e759f47529c96544b96b4573b24",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" data-scroll-behavior="smooth" className="h-full antialiased">
      <head>
        {/* 글꼴은 외부 CDN 없이 직접 제공한다. 시연 화면(public/demo)과 같은 주소를 써서 한 번만 받도록
            import로 합치지 않고 링크로 둔다. */}
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link
          rel="stylesheet"
          href="/fonts/pretendard-1.3.9/pretendardvariable-dynamic-subset.css"
        />
      </head>
      <body className="min-h-full">
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
