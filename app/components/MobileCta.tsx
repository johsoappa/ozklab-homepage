"use client";

import { useEffect, useState } from "react";
import TrackedLink from "./TrackedLink";
import type { Segment, ServiceName } from "../lib/track";

/* 첫 화면을 지나면 나타나고, 상담 영역에 닿으면 사라지는 모바일 하단 버튼 */
export default function MobileCta({
  label,
  segment,
  service,
}: {
  label: string;
  segment: Segment;
  service?: ServiceName;
}) {
  const [pastHero, setPastHero] = useState(false);
  const [reachedContact, setReachedContact] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const contact = document.getElementById("contact");
    const io = new IntersectionObserver(([entry]) =>
      setReachedContact(entry.isIntersecting || entry.boundingClientRect.top < 0),
    );
    if (contact) io.observe(contact);

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const show = pastHero && !reachedContact;

  return (
    <div
      data-mobile-cta
      inert={!show}
      className={`fixed inset-x-0 bottom-[var(--consent-h,0px)] z-40 border-t border-line bg-white px-5 pt-3 transition-transform duration-300 md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <TrackedLink
        href="#contact"
        event="consultation_click"
        params={{ segment, service, location: "mobile_sticky" }}
        className="btn btn-primary w-full"
      >
        {label}
      </TrackedLink>
    </div>
  );
}
