// sitemap.xml: every page of the site, so search engines can find them all
export const dynamic = "force-static";
import type { MetadataRoute } from "next";

const SITE = "https://rbi-sebi-regulation-copilot.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/results",
    "/how-it-works",
  ];
  return paths.map((path) => ({ url: `${SITE}${path === "/" ? "" : path}`, changeFrequency: "monthly", priority: path === "/" ? 1 : 0.7 }));
}
