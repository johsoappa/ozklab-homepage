"use client";

import Link from "next/link";
import { track, type TrackEvent, type TrackParams } from "../lib/track";

/* 클릭 이벤트만 남기는 링크. 새 창 링크와 정적 파일(/demo/*.html)은 일반 a 태그로 연다. */
export default function TrackedLink({
  href,
  event,
  params,
  newTab = false,
  className,
  children,
}: {
  href: string;
  event: TrackEvent;
  params?: TrackParams;
  newTab?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const onClick = () => track(event, params);

  if (newTab || !href.startsWith("/") || href.endsWith(".html")) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={className}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
        {newTab && <span className="sr-only"> (새 창 열림)</span>}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}
