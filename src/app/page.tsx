import { getGitHubSnapshot } from '@/lib/github';
import { OverviewClient } from '@/components/OverviewClient';

export default async function HomePage() {
  const github = await getGitHubSnapshot();
  return <OverviewClient github={github} />;
}
