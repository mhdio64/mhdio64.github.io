'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Package } from 'lucide-react';
import type { FlagshipProject } from '@/lib/types';
import { useWorkspace } from './WorkspaceProvider';
import { Pane } from './Pane';
import { ProjectDiagram } from './ProjectDiagram';

interface Props {
  project: FlagshipProject;
  prev?: FlagshipProject;
  next?: FlagshipProject;
}

export function ProjectDetailClient({ project, prev, next }: Props) {
  const { locale } = useWorkspace();
  const [tab, setTab] = useState<'overview' | 'adrs'>('overview');
  const [activeShot, setActiveShot] = useState(0);

  const BackIcon = locale === 'fa' ? ArrowRight : ArrowLeft;
  const currentGalleryItem = project.gallery?.[activeShot];

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-ink-secondary hover:text-signal transition-colors"
        >
          <BackIcon className="w-4 h-4" />
          <span>{locale === 'fa' ? 'بازگشت به پروژه‌ها' : 'Back to projects'}</span>
        </Link>
      </div>

      <Pane
        id={`project-${project.slug}`}
        title={`~/projects/${project.slug}`}
        meta={project.repo ?? project.language}
        accent
      >
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5 mb-6">
          <div className="flex items-start gap-4 min-w-0">
            {project.icon ? (
              <img
                src={project.icon}
                alt={`${project.name} icon`}
                width={52}
                height={52}
                className="w-13 h-13 object-contain shrink-0 border border-hairline bg-void p-1"
              />
            ) : (
              <div className="w-13 h-13 bg-brand text-brand-ink font-mono font-bold text-lg grid place-items-center shrink-0">
                &gt;_
              </div>
            )}
            <div className="min-w-0">
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink ltr-token">
                {project.name}
              </h1>
              <p className="text-sm sm:text-base text-ink-secondary mt-2 max-w-[62ch]">
                {project.tagline[locale]}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-brand text-brand-ink text-sm font-semibold hover:bg-[var(--brand-hover)] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 px-3.5 py-2 border border-hairline-strong bg-void text-dim font-mono text-xs ltr-token">
                Private / Custom Build
              </span>
            )}
            {project.releaseUrl ? (
              <a
                href={project.releaseUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 border border-hairline-strong bg-void text-ink text-sm hover:border-signal transition-colors"
              >
                <Package className="w-4 h-4 text-signal" />
                <span>{locale === 'fa' ? 'نسخه‌ها' : 'Releases'}</span>
              </a>
            ) : null}
          </div>
        </div>

        {/* Visual showcase */}
        <div className="mb-7 space-y-4">
          {project.gallery && project.gallery.length > 0 && currentGalleryItem ? (
            <div className="border border-hairline bg-void">
              <div className="p-3 bg-[#0c0c10] flex items-center justify-center">
                <img
                  src={currentGalleryItem.src}
                  alt={currentGalleryItem.caption[locale]}
                  className="max-w-full max-h-[460px] w-auto h-auto object-contain block border border-hairline/60"
                />
              </div>
              <div className="px-4 py-3 border-t border-hairline bg-panel-raised flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-ink-secondary">
                  {currentGalleryItem.caption[locale]}
                </p>
                <div className="flex items-center gap-1.5 shrink-0">
                  {project.gallery.map((item, idx) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => setActiveShot(idx)}
                      className={`px-2.5 py-1 text-xs font-mono border transition-colors cursor-pointer ltr-token ${
                        idx === activeShot
                          ? 'bg-brand border-brand text-brand-ink font-semibold'
                          : 'bg-void border-hairline text-dim hover:text-ink hover:border-hairline-strong'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
          {project.screenshot ? (
            <div className="border border-hairline bg-void p-2">
              <img
                src={project.screenshot}
                alt={`${project.name} real application screenshot`}
                className="w-full h-auto block"
              />
            </div>
          ) : null}
          <ProjectDiagram type={project.diagramType} />
        </div>

        {/* Tabs when project has real ADRs */}
        {project.adrs.length > 0 ? (
          <div className="flex border-b border-hairline mb-6" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'overview'}
              onClick={() => setTab('overview')}
              className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
                tab === 'overview'
                  ? 'border-brand text-ink'
                  : 'border-transparent text-dim hover:text-ink'
              }`}
            >
              {locale === 'fa' ? 'معماری و مسئله' : 'Overview & Architecture'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'adrs'}
              onClick={() => setTab('adrs')}
              className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
                tab === 'adrs'
                  ? 'border-brand text-ink'
                  : 'border-transparent text-dim hover:text-ink'
              }`}
            >
              {locale === 'fa'
                ? `تصمیم‌های معماری (${project.adrs.length} ADR)`
                : `Decision Log (${project.adrs.length} ADRs)`}
            </button>
          </div>
        ) : null}

        {tab === 'overview' ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border-s-2 border-s-hairline-strong ps-4 space-y-2">
                <h2 className="font-display text-lg font-bold text-ink">
                  {locale === 'fa' ? 'مسئله' : 'Problem'}
                </h2>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {project.problem[locale]}
                </p>
              </div>
              <div className="border-s-2 border-s-brand ps-4 space-y-2">
                <h2 className="font-display text-lg font-bold text-ink">
                  {locale === 'fa' ? 'راه‌حل' : 'Solution'}
                </h2>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {project.solution[locale]}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-hairline">
              <h2 className="font-display text-lg font-bold text-ink mb-3">
                {locale === 'fa' ? 'نکات کلیدی معماری' : 'Key engineering decisions'}
              </h2>
              <ul className="space-y-2.5 text-sm text-ink-secondary leading-relaxed">
                {project.architectureHighlights[locale].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-signal font-mono mt-0.5 shrink-0">›</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-hairline flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <div className="text-xs text-dim mb-1">
                  {locale === 'fa' ? 'تکنولوژی‌ها' : 'Stack'}
                </div>
                <div className="font-mono text-sm text-ink ltr-token">
                  {project.stack.join(' · ')}
                </div>
              </div>
              {project.license ? (
                <div>
                  <div className="text-xs text-dim mb-1">
                    {locale === 'fa' ? 'مجوز' : 'License'}
                  </div>
                  <div className="font-mono text-sm text-ink ltr-token">{project.license}</div>
                </div>
              ) : null}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-dim">
              {locale === 'fa'
                ? 'خلاصه تصمیم‌های واقعی ثبت‌شده در پوشه docs/adr این مخزن:'
                : 'Selected trade-offs recorded in this repository’s docs/adr directory:'}
            </p>
            <div className="divide-y divide-hairline border border-hairline bg-void">
              {project.adrs.map((adr) => (
                <div key={adr.id} className="p-4 sm:p-5">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-mono text-xs text-signal ltr-token">{adr.id}</span>
                    <h3 className="font-display text-base font-semibold text-ink">
                      {adr.title[locale]}
                    </h3>
                  </div>
                  <p className="text-sm text-ink-secondary leading-relaxed mt-2">
                    {adr.summary[locale]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </Pane>

      {/* Prev / Next navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {prev ? (
          <Link
            href={`/projects/${prev.slug}`}
            className="bg-panel border border-hairline px-5 py-4 hover:border-signal/60 transition-colors"
          >
            <div className="text-xs text-dim">
              {locale === 'fa' ? 'پروژه قبلی' : 'Previous'}
            </div>
            <div className="font-display font-semibold text-ink mt-1 ltr-token">
              {prev.name}
            </div>
          </Link>
        ) : (
          <div />
        )}
        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className="bg-panel border border-hairline px-5 py-4 hover:border-signal/60 transition-colors sm:text-end"
          >
            <div className="text-xs text-dim">
              {locale === 'fa' ? 'پروژه بعدی' : 'Next'}
            </div>
            <div className="font-display font-semibold text-ink mt-1 ltr-token">
              {next.name}
            </div>
          </Link>
        ) : null}
      </div>
    </div>
  );
}
