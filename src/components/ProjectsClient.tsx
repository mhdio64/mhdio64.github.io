'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Search } from 'lucide-react';
import { FLAGSHIP_PROJECTS } from '@/data/portfolio';
import type { ProjectCategory } from '@/lib/types';
import { useWorkspace } from './WorkspaceProvider';
import { Pane } from './Pane';
import { ProjectDiagram } from './ProjectDiagram';

const CATEGORIES: { key: 'all' | ProjectCategory; label: { en: string; fa: string } }[] = [
  { key: 'all', label: { en: 'All', fa: 'همه' } },
  { key: 'infra', label: { en: 'Infrastructure', fa: 'زیرساخت' } },
  { key: 'systems', label: { en: 'Systems & CLI', fa: 'سیستم و CLI' } },
  { key: 'desktop', label: { en: 'Web & Desktop', fa: 'وب و دسکتاپ' } },
];

export function ProjectsClient() {
  const { locale } = useWorkspace();
  const [category, setCategory] = useState<'all' | ProjectCategory>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FLAGSHIP_PROJECTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.tagline.en.toLowerCase().includes(q) ||
        p.tagline.fa.includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q)) ||
        p.language.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div className="space-y-6">
      <Pane id="projects-index" title="~/projects" meta={`${filtered.length} / ${FLAGSHIP_PROJECTS.length}`} accent>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-6">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink">
              {locale === 'fa' ? 'پروژه‌ها و مطالعات موردی' : 'Flagship Projects'}
            </h1>
            <p className="text-sm sm:text-base text-ink-secondary mt-2 max-w-[60ch]">
              {locale === 'fa'
                ? 'هر پروژه شامل تشریح مسئله، راه‌حل، دیاگرام معماری و مستندات تصمیم‌گیری (ADR) استخراج‌شده از ریپوهای واقعی است.'
                : 'Each case study covers the problem, architecture, stack trade-offs, and ADRs sourced directly from the repositories.'}
            </p>
          </div>
        </div>

        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pb-6 mb-6 border-b border-hairline">
          <div className="inline-flex flex-wrap border border-hairline bg-void p-0.5" role="group">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setCategory(cat.key)}
                className={`px-3 py-1.5 text-xs sm:text-sm transition-colors cursor-pointer ${
                  category === cat.key
                    ? 'bg-brand text-brand-ink font-semibold'
                    : 'text-dim hover:text-ink'
                }`}
              >
                {cat.label[locale]}
              </button>
            ))}
          </div>

          <label className="relative flex items-center min-w-[220px]">
            <Search className="w-4 h-4 text-dim absolute start-3 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={locale === 'fa' ? 'جستجو در پروژه‌ها یا استک...' : 'Filter by name or stack...'}
              className="w-full ps-9 pe-3 py-2 text-sm bg-void border border-hairline text-ink placeholder:text-dim focus:border-signal outline-none"
            />
          </label>
        </div>

        {/* Projects grid */}
        {filtered.length === 0 ? (
          <div className="py-12 text-center text-dim text-sm">
            {locale === 'fa' ? 'پروژه‌ای با این فیلتر پیدا نشد.' : 'No projects match this filter.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group flex flex-col bg-void border border-hairline p-4 hover:border-signal/70 transition-colors"
              >
                <div className="mb-4 overflow-hidden">
                  <ProjectDiagram type={project.diagramType} compact />
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {project.icon ? (
                      <img
                        src={project.icon}
                        alt=""
                        width={28}
                        height={28}
                        className="w-7 h-7 object-contain shrink-0"
                      />
                    ) : null}
                    <h2 className="font-display text-xl font-bold text-ink group-hover:text-signal transition-colors truncate ltr-token">
                      {project.name}
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-signal shrink-0 ltr-token">
                    {project.language}
                  </span>
                </div>

                <p className="text-sm text-ink-secondary leading-relaxed mt-2.5 flex-1">
                  {project.tagline[locale]}
                </p>

                <div className="mt-4 text-xs font-mono text-dim ltr-token truncate">
                  {project.stack.join(' · ')}
                </div>

                <div className="mt-3 pt-3 border-t border-hairline flex items-center justify-between text-xs text-dim">
                  <span className="font-mono ltr-token">
                    {project.adrs.length > 0
                      ? `${project.adrs.length} documented ADRs`
                      : project.gallery
                        ? `${project.gallery.length} screenshots`
                        : project.license ?? 'Open source'}
                  </span>
                  <span className="text-ink group-hover:text-signal inline-flex items-center gap-1 transition-colors">
                    <span>{locale === 'fa' ? 'مشاهده جزئیات' : 'Open case study'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Pane>
    </div>
  );
}
