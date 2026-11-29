// The frame around every page: font, header with menu, footer with name and links
import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono"; // numbers, labels and code
import "./globals.css";
import Nav from "@/components/Nav";
import SiteMark from "@/components/SiteMark";
import meta from "@/public/data/meta.json";
import { SpeedInsights } from "@vercel/speed-insights/next";

const SITE = "https://rbi-sebi-regulation-copilot.vercel.app";
const ONE_LINER = "Ask questions about RBI and SEBI rules and get answers from the official documents, with page citations.";

// Title, description and preview used in search results and when the link is shared.
// The preview image is app/opengraph-image.tsx (and twitter-image.tsx); Next.js adds those tags itself.
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "RBI/SEBI Regulation Copilot",
  description: ONE_LINER,
  openGraph: { type: "website", url: SITE, siteName: "RBI/SEBI Regulation Copilot", title: "RBI/SEBI Regulation Copilot: answers from the official circulars, with citations", description: ONE_LINER, locale: "en_IN" },
  twitter: { card: "summary_large_image", title: "RBI/SEBI Regulation Copilot", description: ONE_LINER },
};

// Structured data (JSON-LD) so search engines and AI assistants know what this site is and who built it
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "RBI/SEBI Regulation Copilot",
  url: "https://rbi-sebi-regulation-copilot.vercel.app",
  description: ONE_LINER,
  author: {
    "@type": "Person",
    name: "Aditya Khetarpal",
    url: "https://adityakhetarpal.vercel.app",
    sameAs: ["https://github.com/AdityaKhetarpal", "https://www.linkedin.com/in/adityakhetarpal"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
        <header className="site-header">
          <div className="wrap">
            <Link href="/" className="site-name"><SiteMark />Regulation<span className="name-accent">Copilot</span></Link>
            <Nav />
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-row">
            <p className="footer-by">Built by <strong>Aditya Khetarpal</strong></p>
            <nav className="footer-links" aria-label="Aditya Khetarpal elsewhere">
              <a href="https://github.com/AdityaKhetarpal" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/adityakhetarpal" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="https://github.com/AdityaKhetarpal/rbi-sebi-regulation-copilot" target="_blank" rel="noreferrer">Source code</a>
            </nav>
          </div>
          <div className="wrap">
            <p className="footer-note">
              Answers come only from official RBI/SEBI documents{meta.built_on ? `, indexed on ${meta.built_on}` : ""}. Information, not legal advice. Always check the original circular.
            </p>
          </div>
        </footer>
        <SpeedInsights />
      </body>
    </html>
  );
}
