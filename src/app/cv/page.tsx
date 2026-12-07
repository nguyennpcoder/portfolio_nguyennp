import type { Metadata } from "next";
import { CvDocument } from "@/components/cv/CvDocument";
import { profile } from "@/data/cv";

export const metadata: Metadata = {
  title: `CV — ${profile.name}`,
  description: `${profile.role} curriculum vitae. ${profile.about.slice(0, 140)}…`,
  openGraph: {
    title: `CV — ${profile.name}`,
    description: `${profile.role} · Java 17 / Spring Boot 3 · React & Next.js · Kafka & Redis`,
    type: "profile",
  },
};

export default function CvPage() {
  return (
    <main className="relative min-h-svh">
      <CvDocument />
    </main>
  );
}
