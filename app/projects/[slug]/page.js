import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProjectDetailClient from "@/components/ProjectDetailClient";
import { PROJECTS, PROJECT_LIST } from "@/lib/panoramas";

export async function generateStaticParams() {
  return PROJECT_LIST.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = PROJECTS[slug];

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.shortName} | 360° Architectural Showcase`,
    description: project.tagline,
  };
}

async function ProjectContent({ params }) {
  const { slug } = await params;
  const project = PROJECTS[slug];

  if (!project) {
    notFound();
  }

  const relatedProject = PROJECT_LIST.find((p) => p.slug !== slug) || null;

  return (
    <ProjectDetailClient project={project} relatedProject={relatedProject} />
  );
}

export default function ProjectPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-ashar-navy flex items-center justify-center text-white/75 text-xs uppercase tracking-[0.22em]">
          Loading Architectural Showcase...
        </div>
      }
    >
      <ProjectContent params={params} />
    </Suspense>
  );
}
