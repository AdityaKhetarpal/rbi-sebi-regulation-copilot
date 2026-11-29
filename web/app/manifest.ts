// Web app manifest: name, colours and icon used when the site is saved to a phone's home screen
export const dynamic = "force-static";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "RBI/SEBI Regulation Copilot",
    short_name: "Reg Copilot",
    description: "Ask questions about RBI and SEBI rules and get answers from the official documents, with page citations.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0e1424",
    icons: [{"src": "/icon.svg", "sizes": "any", "type": "image/svg+xml"}, {"src": "/apple-icon.png", "sizes": "180x180", "type": "image/png"}],
  };
}
