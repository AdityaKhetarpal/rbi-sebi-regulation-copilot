export const dynamic = "force-static";
import { ImageResponse } from "next/og";
// The picture shown when a link to the site is shared (1200x630)
export const alt = "RBI/SEBI Regulation Copilot: Answers from the official rulebook, with the page number.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
        background: "#ffffff", color: "#0e1424", borderTop: "14px solid #5b4bdb", padding: "64px 72px", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 34, fontWeight: 600, color: "#5b4bdb" }}>RBI/SEBI Regulation Copilot</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5 }}>Answers from the official rulebook, with the page number.</div>
          <div style={{ fontSize: 30, color: "#4a5468", lineHeight: 1.35 }}>Ask about RBI and SEBI rules. It quotes the Master Direction, or says it couldn’t find it.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#4a5468" }}>
          <span>Built by Aditya Khetarpal</span>
          <span>rbi-sebi-regulation-copilot.vercel.app</span>
        </div>
      </div>
    ),
    size,
  );
}
