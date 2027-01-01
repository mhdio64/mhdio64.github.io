import type { Metadata } from 'next';
import { ProjectsClient } from '@/components/ProjectsClient';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Curated open-source projects by Mahdi Mohammadi with architecture notes and ADRs.',
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
