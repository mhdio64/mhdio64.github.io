import { STATIC_GITHUB_SNAPSHOT } from '@/data/portfolio';
import type { GitHubRepoSummary, GitHubSnapshot } from '@/lib/types';

interface RawGitHubUser {
  followers: number;
  public_repos: number;
}

interface RawGitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  html_url: string;
  fork: boolean;
}

export async function getGitHubSnapshot(): Promise<GitHubSnapshot> {
  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'mhdio64-portfolio',
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const [userRes, reposRes] = await Promise.all([
      fetch('https://api.github.com/users/mhdio64', { headers }),
      fetch('https://api.github.com/users/mhdio64/repos?per_page=100&sort=pushed', { headers }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return STATIC_GITHUB_SNAPSHOT;
    }

    const user = (await userRes.json()) as RawGitHubUser;
    const rawRepos = (await reposRes.json()) as RawGitHubRepo[];

    if (!Array.isArray(rawRepos)) {
      return STATIC_GITHUB_SNAPSHOT;
    }

    const repos: GitHubRepoSummary[] = rawRepos
      .filter((r) => r.name !== 'mhdio64')
      .map((r) => ({
        name: r.name,
        description: r.description,
        language: r.language,
        stars: r.stargazers_count,
        forks: r.forks_count,
        pushedAt: r.pushed_at,
        url: r.html_url,
        fork: r.fork,
      }));

    const original = repos.filter((r) => !r.fork);
    const totalStars = original.reduce((sum, r) => sum + r.stars, 0);

    return {
      username: 'mhdio64',
      followers: user.followers,
      publicRepos: user.public_repos,
      originalRepos: original.length,
      totalStars,
      fetchedAt: new Date().toISOString(),
      source: 'live',
      repos,
    };
  } catch {
    return STATIC_GITHUB_SNAPSHOT;
  }
}
