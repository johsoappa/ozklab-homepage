"use client";

import { useEffect } from "react";
import { track, type Segment } from "../lib/track";

export default function TrackView({ service, segment }: { service: string; segment: Segment }) {
  useEffect(() => {
    track("service_view", { service, segment });
  }, [service, segment]);
  return null;
}
