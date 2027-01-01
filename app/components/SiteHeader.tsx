"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import TrackedLink from "./TrackedLink";

const NAV = [
  { href: "/solutions/workflow", label: "업무 자동화" },
  { href: "/solutions/store", label: "매장 운영 솔루션" },
  { href: "/#cases", label: "작동 예시" },
  { href: "/#process", label: "도입 안내" },
  { href: "/#about", label: "회사 소개" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const isEducation = pathname.startsWith("/xr-education");
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const cta = isEducation
    ? { href: "/xr-education#contact", label: "교육기관 문의", segment: "education" as const }
    : {
        href: pathname.startsWith("/solutions/") || pathname === "/worknote" ? `${pathname}#contact` : "/#contact",
        label: "상담 신청",
        segment: "business" as const,
      };

  const areaClass = (active: boolean) =>
    `inline-flex min-h-11 items-center border-b-2 text-[13px] sm:text-sm ${
      active ? "border-brand font-semibold text-white" : "border-transparent text-gray-300 hover:text-white"
    }`;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-ink"
      >
        본문 바로가기
      </a>

      {/* 사업 영역 구분: 기업·매장 고객과 교육기관 고객의 입구를 나눈다 */}
      <nav aria-label="사업 영역" className="bg-ink">
        <div className="wrap flex gap-5 sm:gap-7">
          <Link href="/" aria-current={!isEducation ? "true" : undefined} className={areaClass(!isEducation)}>
            기업·매장 업무 자동화
          </Link>
          <Link
            href="/xr-education"
            aria-current={isEducation ? "true" : undefined}
            className={areaClass(isEducation)}
          >
            XR·교육 (꿈따라)
          </Link>
        </div>
      </nav>

      <header className="sticky top-0 z-50 border-b border-line bg-white">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <Link href="/" className="inline-flex min-h-11 items-center whitespace-nowrap text-xl font-bold text-ink">
            OZ.K&nbsp;<span className="text-brand">Lab</span>
          </Link>

          <nav aria-label="주 메뉴" className="hidden items-center gap-6 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="inline-flex min-h-11 items-center whitespace-nowrap text-[15px] font-medium text-gray-700 hover:text-ink aria-[current=page]:font-semibold aria-[current=page]:text-brand-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <TrackedLink
              href={cta.href}
              event="consultation_click"
              params={{ segment: cta.segment, location: "header" }}
              className="btn btn-primary min-h-11 whitespace-nowrap px-4 text-[15px]"
            >
              {cta.label}
            </TrackedLink>
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-gray-700 lg:hidden"
            >
              {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <nav
          id="mobile-menu"
          aria-label="모바일 메뉴"
          hidden={!open}
          className="absolute inset-x-0 top-full border-b border-line bg-white pb-3 shadow-lg lg:hidden"
        >
          <ul className="wrap">
            {[
              ...NAV.slice(0, 2),
              { href: "/solutions/spreadsheet", label: "엑셀·보고서 자동화" },
              ...NAV.slice(2),
              { href: "/xr-education", label: "XR·교육 (꿈따라)" },
            ].map((item) => (
              <li key={item.href} className="border-b border-line last:border-0">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center text-base font-medium text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
