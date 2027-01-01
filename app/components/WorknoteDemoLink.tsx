import TrackedLink from "./TrackedLink";
import type { ButtonLocation } from "../lib/track";
import { WORKNOTE_DEMO_HREF } from "../lib/worknote";

/* 오즈 작업노트 공개 시연본을 새 창으로 여는 버튼. 주소는 lib/worknote.ts에서만 정한다. */
export default function WorknoteDemoLink({
  location,
  className,
  children,
}: {
  location: Extract<ButtonLocation, "home_cases" | "solution_hero" | "worknote_hero" | "worknote_bottom">;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <TrackedLink
      href={WORKNOTE_DEMO_HREF}
      event="demo_click"
      params={{ segment: "business", service: "worknote", location }}
      newTab
      className={className}
    >
      {children}
    </TrackedLink>
  );
}
