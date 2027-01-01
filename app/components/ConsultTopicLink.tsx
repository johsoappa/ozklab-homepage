"use client";

import { suggestTopic } from "../lib/consult-topics";
import { track, type TrackParams } from "../lib/track";

/* 상담 주제를 제안하면서 같은 페이지의 상담 양식으로 이동하는 링크 */
export default function ConsultTopicLink({
  topic,
  params,
  className,
  children,
}: {
  topic: string;
  params?: TrackParams;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href="#contact"
      onClick={() => {
        suggestTopic(topic);
        track("consultation_click", params);
      }}
      className={className}
    >
      {children}
    </a>
  );
}
