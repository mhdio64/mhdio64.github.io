'use client';

import React from 'react';
import { EDUCATION, EXPERIENCE, INTERESTS, LEARNING_PATH, PROFILE } from '@/data/portfolio';
import { useWorkspace } from './WorkspaceProvider';
import { Pane } from './Pane';

export function AboutClient() {
  const { locale } = useWorkspace();

  return (
    <div className="space-y-6">
      {/* Intro & Philosophy */}
      <Pane id="about-philosophy" title="~/about/manifesto.md" meta={PROFILE.motto.en} accent>
        <div className="space-y-4 max-w-[66ch]">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink">
            {locale === 'fa' ? 'درباره من و فلسفه مهندسی' : 'About & Philosophy'}
          </h1>
          <p className="text-base text-ink-secondary leading-relaxed">
            {PROFILE.bio[locale]}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8 pt-6 border-t border-hairline">
          {PROFILE.philosophy.map((item) => (
            <div key={item.key} className="space-y-1.5 border-s-2 border-s-brand ps-4">
              <h2 className="font-display text-lg font-semibold text-ink">
                {item.title[locale]}
              </h2>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {item.body[locale]}
              </p>
            </div>
          ))}
        </div>
      </Pane>

      {/* Learning Path & Interests */}
      <Pane id="about-learning" title="learning-path.log" meta="2019 → present">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-2xl font-bold text-ink">
              {locale === 'fa' ? 'مسیر یادگیری' : 'Learning Path'}
            </h2>
            <div className="space-y-3 border-s-2 border-s-hairline-strong ps-4">
              {LEARNING_PATH.map((step) => (
                <div key={step.phase.en} className="space-y-1">
                  <div className="font-mono text-xs text-signal">
                    {step.phase[locale]}
                  </div>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {step.detail[locale]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-ink">
              {locale === 'fa' ? 'علاقه‌مندی‌ها' : 'Interests'}
            </h2>
            <ul className="space-y-2.5 text-sm text-ink-secondary">
              {INTERESTS[locale].map((interest) => (
                <li key={interest} className="flex items-start gap-2">
                  <span className="text-signal font-mono shrink-0">›</span>
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Pane>

      {/* Experience Timeline */}
      <Pane id="about-experience" title="career.log" meta="3 roles">
        <h2 className="font-display text-2xl font-bold text-ink mb-6">
          {locale === 'fa' ? 'سوابق کاری' : 'Experience'}
        </h2>
        <div className="space-y-6 divide-y divide-hairline">
          {EXPERIENCE.map((item, idx) => (
            <article key={item.id} className={idx === 0 ? '' : 'pt-6'}>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <div>
                  <h3 className="font-display text-xl font-bold text-ink">
                    {item.role[locale]}
                  </h3>
                  <div className="text-sm text-signal font-medium mt-0.5 ltr-token">
                    {item.company}
                  </div>
                </div>
                <div className="text-xs font-mono text-dim sm:text-end">
                  <div>{item.period[locale]}</div>
                  <div className="mt-0.5">
                    {item.location[locale]} · {item.type[locale]}
                  </div>
                </div>
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed mt-3 max-w-[66ch]">
                {item.summary[locale]}
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-ink-secondary">
                {item.highlights[locale].map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="text-signal font-mono">›</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Pane>

      {/* Education */}
      <Pane id="about-education" title="education.txt" meta="Islamic Azad University">
        <h2 className="font-display text-2xl font-bold text-ink mb-5">
          {locale === 'fa' ? 'تحصیلات' : 'Education'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {EDUCATION.map((edu) => (
            <div key={edu.degree.en} className="border border-hairline bg-void p-5">
              <h3 className="font-display text-lg font-semibold text-ink">
                {edu.degree[locale]}
              </h3>
              <p className="text-sm text-dim mt-1.5">{edu.institution[locale]}</p>
            </div>
          ))}
        </div>
      </Pane>
    </div>
  );
}
