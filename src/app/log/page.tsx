import type { Metadata } from 'next';
import { getGitHubSnapshot } from '@/lib/github';
import { LogClient } from '@/components/LogClient';

export const metadata: Metadata = {
  title: 'Build Log',
  description: 'Recent GitHub repository activity and releases for mhdio64.',
};

export default async function LogPage() {
  const github = await getGitHubSnapshot();
  return <LogClient github={github} />;
}
