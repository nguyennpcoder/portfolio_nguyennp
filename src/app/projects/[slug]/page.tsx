import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, profile, projects } from "@/data/cv";
import { ProjectDetail } from "@/components/sections/ProjectDetail";

/**
 * Static per-project case study. `output: "export"` needs the slug space known
 * at build time, so every project is enumerated here. All translated copy lives
 * in the client component so the page follows the locale switch.
 */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: `Project — ${profile.name}` };

  return {
    title: `${project.name} — ${profile.name}`,
    description: project.summary,
    openGraph: {
      title: `${project.name} — ${profile.name}`,
      description: project.summary,
      type: "article",
      images: [{ url: project.image.src, alt: project.image.alt }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return <ProjectDetail slug={slug} />;
}
