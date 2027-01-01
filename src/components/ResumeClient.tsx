'use client';

import React from 'react';
import { Printer } from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCE,
  FLAGSHIP_PROJECTS,
  PROFILE,
  STACK_DOMAINS,
} from '@/data/portfolio';
import { useWorkspace } from './WorkspaceProvider';
import { Pane } from './Pane';

export function ResumeClient() {
  const { locale } = useWorkspace();

  return (
    <div className="space-y-5">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-dim">
          {locale === 'fa'
            ? 'این صفحه برای چاپ تمیز یا ذخیره به‌صورت PDF بهینه شده است.'
            : 'Formatted for clean printing and Save-as-PDF in your active Locale Mode.'}
        </p>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-4 py-2 bg-brand text-brand-ink text-sm font-semibold hover:bg-[var(--brand-hover)] transition-colors cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>{locale === 'fa' ? 'چاپ / ذخیره PDF' : 'Print / Save PDF'}</span>
        </button>
      </div>

      <Pane
        id="resume-sheet"
        title="mahdi-mohammadi-resume.pdf"
        controls={false}
        className="print-sheet"
        bodyClassName="p-6 sm:p-10 space-y-8"
      >
        <header className="border-b border-hairline pb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink">
              {PROFILE.name[locale]}
            </h1>
            <p className="text-base text-signal print-accent font-medium mt-1">
              {PROFILE.role[locale]}
            </p>
          </div>
          <div className="text-xs font-mono text-dim sm:text-end space-y-1 ltr-token">
            <div>{PROFILE.email}</div>
            <div>github.com/mhdio64</div>
            <div>linkedin.com/in/mahdi-mohammdi-72b72049</div>
          </div>
        </header>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-ink">
            {locale === 'fa' ? 'خلاصه' : 'Summary'}
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed max-w-[74ch]">
            {PROFILE.bio[locale]}
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-lg font-bold text-ink border-b border-hairline pb-1.5">
            {locale === 'fa' ? 'سوابق کاری' : 'Experience'}
          </h2>
          {EXPERIENCE.map((item) => (
            <div key={item.id} className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold text-sm sm:text-base text-ink">
                  {item.role[locale]} · <span className="ltr-token">{item.company}</span>
                </h3>
                <span className="font-mono text-xs text-dim">
                  {item.period[locale]}
                </span>
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {item.summary[locale]}
              </p>
            </div>
          ))}
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-lg font-bold text-ink border-b border-hairline pb-1.5">
            {locale === 'fa' ? 'پروژه‌های شاخص متن‌باز' : 'Selected Open-Source Projects'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FLAGSHIP_PROJECTS.map((p) => (
              <div key={p.slug} className="space-y-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-sm font-semibold text-ink ltr-token">
                    {p.name}
                  </span>
                  <span className="font-mono text-xs text-dim ltr-token">{p.language}</span>
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  {p.tagline[locale]}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-ink border-b border-hairline pb-1.5">
              {locale === 'fa' ? 'تحصیلات' : 'Education'}
            </h2>
            {EDUCATION.map((edu) => (
              <div key={edu.degree.en} className="text-sm">
                <div className="font-semibold text-ink">{edu.degree[locale]}</div>
                <div className="text-xs text-dim">{edu.institution[locale]}</div>
              </div>
            ))}
          </div>

          <div className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-ink border-b border-hairline pb-1.5">
              {locale === 'fa' ? 'مهارت‌های کلیدی' : 'Core Skills'}
            </h2>
            <div className="space-y-2 text-xs text-ink-secondary leading-relaxed">
              {STACK_DOMAINS.map((d) => (
                <div key={d.id}>
                  <span className="font-semibold text-ink">{d.title[locale]}: </span>
                  <span className="ltr-token">{d.items.map((i) => i.name).join(', ')}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Pane>
    </div>
  );
}
