import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/site";
import { SOLUTIONS } from "./lib/solutions";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/` },
    ...SOLUTIONS.map((s) => ({ url: `${SITE_URL}/solutions/${s.slug}` })),
    { url: `${SITE_URL}/worknote` },
    { url: `${SITE_URL}/xr-education` },
    { url: `${SITE_URL}/flow-check` },
    { url: `${SITE_URL}/terms` },
    { url: `${SITE_URL}/privacy` },
  ];
}
