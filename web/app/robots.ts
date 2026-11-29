// robots.txt: every page may be crawled; points search engines to the sitemap
export const dynamic = "force-static";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: "https://rbi-sebi-regulation-copilot.vercel.app/sitemap.xml" };
}
