import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FLAGSHIP_PROJECTS } from '@/data/portfolio';
import { ProjectDetailClient } from '@/components/ProjectDetailClient';

export function generateStaticParams() {
  return FLAGSHIP_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = FLAGSHIP_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: 'Project not found' };
  return {
    title: project.name,
    description: project.tagline.en,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = FLAGSHIP_PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = FLAGSHIP_PROJECTS[index];
  const prev = index > 0 ? FLAGSHIP_PROJECTS[index - 1] : undefined;
  const next = index < FLAGSHIP_PROJECTS.length - 1 ? FLAGSHIP_PROJECTS[index + 1] : undefined;

  return <ProjectDetailClient project={project} prev={prev} next={next} />;
}
