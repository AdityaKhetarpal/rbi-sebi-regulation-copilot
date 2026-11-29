// Shown for any address that doesn't exist: says so plainly and lists every page
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found · Regulation Copilot" };

export default function NotFound() {
  return (
    <section className="hero hero-small"><div className="wrap">
      <p className="eyebrow-chip">404</p>
      <h1>Page not found.</h1>
      <p className="lead">This address doesn&apos;t exist. The page may have moved, or the link has a typo. Every page on the site:</p>
      <ul>
          <li><Link href="/">Ask</Link>: Ask a question about RBI/SEBI rules; the answer quotes the official Master Direction with the page number, or says it could not find it</li>
          <li><Link href="/results">Results</Link>: How well retrieval and answers were tested, with the test report</li>
          <li><Link href="/how-it-works">How it works</Link>: The RAG pipeline in 8 steps: PDFs, chunking, embeddings, retrieval, grounded answers and citations</li>
      </ul>
    </div></section>
  );
}
