'use client';

import React, { useMemo, useState } from 'react';
import { ArrowUpRight, GitFork, Star } from 'lucide-react';
import type { GitHubSnapshot } from '@/lib/types';
import { useWorkspace } from './WorkspaceProvider';
import { Pane } from './Pane';

function formatDate(iso: string, locale: 'en' | 'fa') {
  try {
    return new Intl.DateTimeFormat(locale === 'fa' ? 'fa-IR' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function LogClient({ github }: { github: GitHubSnapshot }) {
  const { locale } = useWorkspace();
  const [filter, setFilter] = useState<'original' | 'all' | 'forks'>('original');

  const items = useMemo(() => {
    if (filter === 'original') return github.repos.filter((r) => !r.fork);
    if (filter === 'forks') return github.repos.filter((r) => r.fork);
    return github.repos;
  }, [github.repos, filter]);

  return (
    <div className="space-y-6">
      <Pane
        id="log-github"
        title="git log --all --oneline"
        meta={github.source === 'live' ? 'GitHub API · daily build' : 'static snapshot'}
        accent
      >
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink">
              {locale === 'fa' ? 'گزارش فعالیت گیتهاب' : 'Build Log'}
            </h1>
            <p className="text-sm text-ink-secondary mt-2 max-w-[60ch]">
              {locale === 'fa'
                ? 'آخرین به‌روزرسانی مخازن عمومی در github.com/mhdio64.'
                : 'Recent repository pushes and open-source activity from github.com/mhdio64.'}
            </p>
          </div>

          <div className="inline-flex border border-hairline bg-void p-0.5 self-start">
            {(
              [
                ['original', { en: 'Original', fa: 'اصلی' }],
                ['all', { en: 'All', fa: 'همه' }],
                ['forks', { en: 'Forks', fa: 'فورک‌ها' }],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                  filter === key
                    ? 'bg-brand text-brand-ink font-semibold'
                    : 'text-dim hover:text-ink'
                }`}
              >
                {label[locale]}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-hairline border border-hairline bg-void">
          {items.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 hover:bg-panel-raised transition-colors"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="font-mono text-sm font-semibold text-ink group-hover:text-signal transition-colors ltr-token">
                    {repo.name}
                  </span>
                  {repo.language ? (
                    <span className="font-mono text-xs text-dim ltr-token">
                      {repo.language}
                    </span>
                  ) : null}
                  {repo.fork ? (
                    <span className="font-mono text-xs text-warn ltr-token">fork</span>
                  ) : null}
                </div>
                {repo.description ? (
                  <p className="text-xs sm:text-sm text-ink-secondary line-clamp-1">
                    {repo.description}
                  </p>
                ) : null}
              </div>

              <div className="flex items-center gap-4 text-xs font-mono text-dim shrink-0">
                <span className="inline-flex items-center gap-1 tabular-nums ltr-token">
                  <Star className="w-3.5 h-3.5" />
                  {repo.stars}
                </span>
                <span className="inline-flex items-center gap-1 tabular-nums ltr-token">
                  <GitFork className="w-3.5 h-3.5" />
                  {repo.forks}
                </span>
                <span className="tabular-nums">{formatDate(repo.pushedAt, locale)}</span>
                <ArrowUpRight className="w-4 h-4 text-signal" />
              </div>
            </a>
          ))}
        </div>

        <div className="mt-4 text-xs text-dim font-mono ltr-token">
          Source: {github.source === 'live' ? 'GitHub API (build-time, daily refresh)' : 'Static fallback snapshot'} · Synced {formatDate(github.fetchedAt, 'en')}
        </div>
      </Pane>
    </div>
  );
}
