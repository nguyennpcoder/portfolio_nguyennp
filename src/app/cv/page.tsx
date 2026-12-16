import type { Metadata } from "next";
import { profile } from "@/data/cv";
import { CvViewer } from "@/components/sections/CvViewer";

export const metadata: Metadata = {
  title: `CV — ${profile.name}`,
  description: `Curriculum Vitae of ${profile.name}, ${profile.role}. View the full resume inline.`,
  openGraph: {
    title: `CV — ${profile.name}`,
    description: `${profile.role} — Java / Spring Boot, React & Next.js.`,
    type: "website",
  },
};

/**
 * Dedicated CV viewer — content-first, minimal chrome, predictable back.
 * Renders a high-res page raster so the document is readable on every device
 * (native PDF iframes are unreliable on mobile Safari / Chromium embeds).
 * Translated chrome lives in the client component so the page follows the
 * site-wide locale switch.
 */
export default function CvPage() {
  return <CvViewer />;
}
