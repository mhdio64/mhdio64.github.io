'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Terminal,
} from 'lucide-react';
import { FLAGSHIP_PROJECTS, PROFILE } from '@/data/portfolio';
import type { GitHubSnapshot } from '@/lib/types';
import { useWorkspace } from './WorkspaceProvider';
import { Pane } from './Pane';
import { ProjectDiagram } from './ProjectDiagram';

interface Props {
  github: GitHubSnapshot;
}

export function OverviewClient({ github }: Props) {
  const { locale, openShell, notify } = useWorkspace();
  const [activeCmd, setActiveCmd] = useState<'whoami' | 'motd' | 'stack'>('whoami');
  const [copied, setCopied] = useState(false);

  const featured = FLAGSHIP_PROJECTS.filter((p) => p.featured).slice(0, 4);
  const totalAdrs = FLAGSHIP_PROJECTS.reduce((n, p) => n + p.adrs.length, 0);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      notify(locale === 'fa' ? 'ایمیل کپی شد' : 'Email copied to clipboard');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      notify(PROFILE.email);
    }
  };

  return (
    <div className="space-y-6">
      {/* Primary Hero Terminal Pane */}
      <Pane
        id="home-hero"
        title="mahdi@ops: ~"
        meta={github.source === 'live' ? 'ssh · synced' : 'ssh · snapshot'}
        accent
        bodyClassName="p-0"
      >
        {/* PCB theme circuit-chip banner strip */}
        <div className="pcb-hero-art relative w-full h-36 sm:h-44 overflow-hidden border-b border-hairline bg-[#182123]">
          <img
            src="/brand/pcb-hero.jpg"
            alt="Mahdi M >_ etched copper microchip PCB artwork"
            className="w-full h-full object-cover object-right opacity-95"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, rgba(22,30,32,0.88) 0%, rgba(22,30,32,0.42) 38%, rgba(22,30,32,0.08) 72%, rgba(22,30,32,0.35) 100%)',
            }}
          />
          <div className="absolute bottom-3 start-4 sm:start-5 font-mono text-[0.7rem] text-signal ltr-token bg-[#141a1c]/75 backdrop-blur-[2px] border border-[#c89068]/35 px-2.5 py-0.5">
            IC-M01 · REV 2.0
            <span className="hidden sm:inline"> · matte-slate / brushed-copper</span>
          </div>
        </div>

        <div className="p-6 sm:p-8 md:p-10">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
          <div className="space-y-5 max-w-2xl">
            <div className="flex items-center gap-4">
              <div className="brand-mark-crimson shrink-0">
                <img
                  src="/brand/logo.jpg"
                  alt="Mahdi Mohammadi brand mark"
                  width={56}
                  height={56}
                  className="w-14 h-14 object-cover border border-brand"
                  style={{ boxShadow: '4px 4px 0 0 rgba(208, 2, 2, 0.35)' }}
                />
              </div>
              <div
                className="brand-mark-pcb shrink-0 w-14 h-14 bg-[#141a1c] border border-brand grid place-items-center"
                style={{ boxShadow: '4px 4px 0 0 rgba(200, 144, 104, 0.28)' }}
                aria-hidden="true"
              >
                <svg viewBox="0 0 48 48" className="w-10 h-10">
                  <path d="M9 36V12h6l9 13 9-13h6v24h-6V22l-9 12-9-12v14H9z" fill="#c89068" />
                  <path d="M18 32l4 3-4 3M24 38h6" fill="none" stroke="#dfa982" strokeWidth="2" strokeLinecap="square" />
                </svg>
              </div>
              <div>
                <h1 className="font-display text-3xl sm:text-[2.1rem] lg:text-5xl font-bold tracking-[-0.03em] text-ink leading-[1.08]">
                  {(() => {
                    const parts = PROFILE.name[locale].split(' ');
                    const last = parts.pop() ?? '';
                    const rest = parts.join(' ');
                    return (
                      <>
                        {rest ? `${rest} ` : null}
                        <span className="whitespace-nowrap">
                          {last}
                          <span className="term-cursor ms-2" aria-hidden="true" />
                        </span>
                      </>
                    );
                  })()}
                </h1>
                <p className="text-sm sm:text-base text-signal font-medium mt-1.5">
                  {PROFILE.role[locale]}
                </p>
              </div>
            </div>

            <p className="text-base sm:text-[1.05rem] text-ink-secondary leading-relaxed max-w-[60ch]">
              {PROFILE.bio[locale]}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand text-brand-ink font-semibold text-sm hover:bg-[var(--brand-hover)] transition-colors"
                style={{ boxShadow: '3px 3px 0 0 var(--signal-glow)' }}
              >
                <span>{locale === 'fa' ? 'مشاهده پروژه‌ها' : 'Explore projects'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={openShell}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-hairline-strong bg-void text-ink text-sm hover:border-signal transition-colors cursor-pointer"
              >
                <Terminal className="w-4 h-4 text-signal" />
                <span>{locale === 'fa' ? 'اجرای Command Shell' : 'Open Command Shell'}</span>
                <kbd className="font-mono text-xs text-dim ltr-token">~</kbd>
              </button>
            </div>
          </div>

          {/* Interactive mini terminal output inside hero */}
          <div className="w-full lg:w-[340px] shrink-0 border border-hairline bg-void ltr-token">
            <div className="flex border-b border-hairline bg-panel-raised text-xs font-mono">
              {(['whoami', 'motd', 'stack'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveCmd(tab)}
                  className={`flex-1 py-2 transition-colors cursor-pointer ${
                    activeCmd === tab
                      ? 'text-ink bg-void border-b-2 border-b-brand'
                      : 'text-dim hover:text-ink'
                  }`}
                >
                  {tab === 'whoami' ? './whoami' : tab === 'motd' ? '/etc/motd' : '/opt/stack'}
                </button>
              ))}
            </div>
            <div className="p-4 font-mono text-[0.78rem] leading-relaxed text-ink-secondary min-h-[154px]">
              {activeCmd === 'whoami' ? (
                <div className="space-y-1">
                  <div className="text-dim">mahdi@ops:~$ ./whoami.sh</div>
                  <div className="text-ok">&gt; Enforcing KISS principles...</div>
                  <div className="text-ok">&gt; Applying Zero Trust policies...</div>
                  <div className="text-ink">&gt; Role: SysAdmin @ Webuto Agency</div>
                  <div className="text-dim">&gt; Degree: M.Sc. Computer Architecture</div>
                </div>
              ) : null}
              {activeCmd === 'motd' ? (
                <div className="space-y-1.5">
                  <div className="text-dim">mahdi@ops:~$ cat /etc/motd</div>
                  <div className="text-ink">Systems that scale, simply.</div>
                  <div>Unnecessary complexity is the enemy of stability.</div>
                  <div className="text-signal">Clean Code · Atomic I/O · First-class BiDi</div>
                </div>
              ) : null}
              {activeCmd === 'stack' ? (
                <div className="space-y-1">
                  <div className="text-dim">mahdi@ops:~$ ls -1 /opt/stack/</div>
                  <div className="text-ink">ansible</div>
                  <div className="text-ink">docker</div>
                  <div className="text-ink">gitlab</div>
                  <div className="text-signal">rust · tauri · typescript · c++</div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
        </div>
      </Pane>

      {/* Real Metrics Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: { en: 'Original GitHub repos', fa: 'ریپوهای اصلی گیتهاب' },
            value: String(github.originalRepos),
            sub: { en: `${github.publicRepos} total public`, fa: `${github.publicRepos} ریپو عمومی` },
          },
          {
            label: { en: 'Curated ADRs', fa: 'مستندات ADR پروژه‌ها' },
            value: `${totalAdrs}+`,
            sub: { en: 'Across 4 flagship repos', fa: 'در ۴ پروژه شاخص' },
          },
          {
            label: { en: 'Lynis hardening', fa: 'امتیاز امنیتی Lynis' },
            value: '87+',
            sub: { en: 'Debian 12 & Ubuntu LTS', fa: 'دبیان ۱۲ و اوبونتو LTS' },
          },
          {
            label: { en: 'Ops & Linux', fa: 'سابقه لینوکس و Ops' },
            value: '4+ yrs',
            sub: { en: 'Webuto Agency (current)', fa: 'Webuto Agency (فعلی)' },
          },
        ].map((metric) => (
          <div
            key={metric.label.en}
            className="bg-panel border border-hairline px-5 py-4"
            style={{ boxShadow: 'var(--pane-shadow-neutral)' }}
          >
            <div className="font-mono text-2xl sm:text-3xl font-bold text-ink tabular-nums ltr-token">
              {metric.value}
            </div>
            <div className="text-sm text-ink-secondary mt-1">{metric.label[locale]}</div>
            <div className="text-xs text-dim mt-0.5">{metric.sub[locale]}</div>
          </div>
        ))}
      </div>

      {/* Featured Flagship Projects */}
      <Pane
        id="home-projects"
        title="ls -la ~/projects --featured"
        meta={`${FLAGSHIP_PROJECTS.length} flagship`}
      >
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">
              {locale === 'fa' ? 'پروژه‌های شاخص' : 'Flagship Projects'}
            </h2>
            <p className="text-sm text-dim mt-1">
              {locale === 'fa'
                ? 'ابزارهای متن‌باز و زیرساختی با تصمیم‌های معماری واقعی (ADR).'
                : 'Open-source systems, hardened baselines, and local-first apps with documented ADRs.'}
            </p>
          </div>
          <Link
            href="/projects"
            className="text-sm text-signal hover:text-ink transition-colors inline-flex items-center gap-1"
          >
            <span>
              {locale === 'fa'
                ? `همه ${FLAGSHIP_PROJECTS.length} پروژه`
                : `View all ${FLAGSHIP_PROJECTS.length}`}
            </span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {featured.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group block bg-void border border-hairline p-4 hover:border-signal/70 transition-colors"
            >
              <div className="mb-3.5 overflow-hidden">
                <ProjectDiagram type={project.diagramType} compact />
              </div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  {project.icon ? (
                    <img
                      src={project.icon}
                      alt=""
                      width={26}
                      height={26}
                      className="w-6.5 h-6.5 object-contain shrink-0"
                    />
                  ) : null}
                  <h3 className="font-display text-lg font-semibold text-ink group-hover:text-signal transition-colors truncate ltr-token">
                    {project.name}
                  </h3>
                </div>
                <span className="font-mono text-xs text-dim shrink-0 ltr-token">
                  {project.language}
                </span>
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed mt-2 line-clamp-2">
                {project.tagline[locale]}
              </p>
              <div className="mt-3 pt-3 border-t border-hairline flex items-center justify-between text-xs text-dim">
                <span className="font-mono ltr-token">
                  {project.adrs.length > 0
                    ? `${project.adrs.length} ADRs`
                    : project.gallery
                      ? `${project.gallery.length} screens`
                      : 'Case study'}
                </span>
                <span className="text-signal inline-flex items-center gap-1">
                  {locale === 'fa' ? 'بررسی معماری' : 'Read case study'}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Pane>

      {/* Contact Pane */}
      <Pane id="home-contact" title="contact.sh" meta={PROFILE.location.en}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="font-display text-2xl font-bold text-ink">
              {locale === 'fa' ? 'آماده همکاری و گفت‌وگوی فنی' : 'Direct contact'}
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              {locale === 'fa'
                ? 'برای همکاری در پروژه‌های لینوکس، DevOps، امن‌سازی سرور یا ابزارهای محلی می‌توانید مستقیم ایمیل بزنید یا از طریق لینکدین و گیتهاب ارتباط بگیرید.'
                : 'Reach out directly for Linux infrastructure, DevOps automation, hardening audits, or local-first engineering work.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-panel-raised border border-hairline-strong text-sm text-ink hover:border-signal transition-colors cursor-pointer ltr-token"
            >
              {copied ? (
                <Check className="w-4 h-4 text-ok" />
              ) : (
                <Copy className="w-4 h-4 text-signal" />
              )}
              <span>{PROFILE.email}</span>
            </button>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 border border-hairline text-sm text-ink-secondary hover:text-ink hover:border-hairline-strong transition-colors"
              aria-label="Send email"
            >
              <Mail className="w-4 h-4" />
              <span>{locale === 'fa' ? 'ایمیل' : 'Mail'}</span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2.5 border border-hairline text-sm text-ink-secondary hover:text-ink hover:border-hairline-strong transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2.5 border border-hairline text-sm text-ink-secondary hover:text-ink hover:border-hairline-strong transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </Pane>
    </div>
  );
}
