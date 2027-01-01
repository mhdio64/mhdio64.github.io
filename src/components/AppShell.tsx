'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Menu,
  RotateCcw,
  Terminal,
  X,
} from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '@/data/portfolio';
import { useWorkspace } from './WorkspaceProvider';
import { CommandShell } from './CommandShell';
import { TerminalRain } from './TerminalRain';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    locale,
    setLocale,
    theme,
    setTheme,
    gridEnabled,
    setGridEnabled,
    rainEnabled,
    setRainEnabled,
    openShell,
    panes,
    setPaneStatus,
    restoreAllPanes,
    toast,
    notify,
  } = useWorkspace();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Smooth cursor-tracking spotlight without React re-renders
  useEffect(() => {
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--mx', `${e.clientX}px`);
        document.documentElement.style.setProperty('--my', `${e.clientY}px`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const hiddenPanes = Object.values(panes).filter((p) => p.status !== 'open');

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

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Brand header */}
      <Link
        href="/"
        className="flex items-center gap-3 px-5 pt-6 pb-5 border-b border-hairline hover:bg-panel-raised transition-colors"
      >
        <img
          src="/brand/logo.jpg"
          alt="Mahdi Mohammadi logo"
          width={40}
          height={40}
          className="brand-mark-crimson w-10 h-10 object-cover shrink-0 border border-brand/70"
        />
        <span
          className="brand-mark-pcb w-10 h-10 shrink-0 bg-[#141a1c] border border-brand/80 grid place-items-center"
          aria-hidden="true"
        >
          <svg viewBox="0 0 48 48" className="w-7 h-7">
            <path d="M9 36V12h6l9 13 9-13h6v24h-6V22l-9 12-9-12v14H9z" fill="#c89068" />
            <path d="M18 32l4 3-4 3M24 38h6" fill="none" stroke="#dfa982" strokeWidth="2" strokeLinecap="square" />
          </svg>
        </span>
        <div className="min-w-0 leading-tight">
          <div className="text-[0.95rem] font-semibold text-ink truncate">
            {PROFILE.name[locale]}
          </div>
          <div className="text-xs text-dim font-mono truncate mt-0.5 ltr-token">
            {PROFILE.handle}
          </div>
        </div>
      </Link>

      {/* Scrollable nav sections */}
      <div className="flex-1 min-h-0 overflow-y-auto px-3 py-5 space-y-6">
        <nav aria-label={locale === 'fa' ? 'منوی اصلی' : 'Primary navigation'}>
          <div className="sidebar-divider mb-2.5">
            <span>{locale === 'fa' ? 'مسیرها' : 'nav'}</span>
          </div>
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`flex items-center justify-between gap-2 px-3 py-2 text-sm border transition-colors ${
                      active
                        ? 'bg-panel-raised text-ink border-hairline border-s-2 border-s-brand'
                        : 'text-ink-secondary border-transparent hover:text-ink hover:bg-panel-raised/70'
                    }`}
                  >
                    <span className="truncate font-medium">{item.label[locale]}</span>
                    <span
                      className={`text-[0.7rem] font-mono ltr-token shrink-0 ${
                        active ? 'text-signal' : 'text-dim'
                      }`}
                    >
                      {item.cmd}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* System controls */}
        <div>
          <div className="sidebar-divider mb-2.5">
            <span>{locale === 'fa' ? 'سیستم' : 'system'}</span>
          </div>
          <div className="space-y-2.5 px-1">
            <button
              type="button"
              onClick={openShell}
              className="w-full flex items-center justify-between gap-2 px-3 py-2 text-xs border border-hairline bg-void/70 text-ink-secondary hover:text-ink hover:border-signal/60 transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-signal shrink-0" />
                <span>{locale === 'fa' ? 'ترمینال تعاملی' : 'Command Shell'}</span>
              </span>
              <kbd className="font-mono text-[0.6875rem] text-dim border border-hairline px-1.5 py-0.5 ltr-token">
                Ctrl+K
              </kbd>
            </button>

            {/* Locale Mode segmented toggle */}
            <div
              className="grid grid-cols-2 border border-hairline bg-void/70 p-0.5"
              role="group"
              aria-label="Locale mode"
            >
              <button
                type="button"
                onClick={() => setLocale('en')}
                className={`py-1.5 text-xs font-mono transition-colors cursor-pointer ${
                  locale === 'en'
                    ? 'bg-brand text-brand-ink font-semibold'
                    : 'text-dim hover:text-ink'
                }`}
              >
                EN · LTR
              </button>
              <button
                type="button"
                onClick={() => setLocale('fa')}
                className={`py-1.5 text-xs transition-colors cursor-pointer ${
                  locale === 'fa'
                    ? 'bg-brand text-brand-ink font-semibold'
                    : 'text-dim hover:text-ink'
                }`}
              >
                فا · RTL
              </button>
            </div>

            {/* Theme segmented toggle */}
            <div
              className="grid grid-cols-2 border border-hairline bg-void/70 p-0.5"
              role="group"
              aria-label="Theme"
            >
              <button
                type="button"
                onClick={() => setTheme('pcb')}
                aria-pressed={theme === 'pcb'}
                className={`py-1.5 text-xs font-mono transition-colors cursor-pointer ltr-token ${
                  theme === 'pcb'
                    ? 'bg-brand text-brand-ink font-semibold'
                    : 'text-dim hover:text-ink'
                }`}
              >
                PCB
              </button>
              <button
                type="button"
                onClick={() => setTheme('crimson')}
                aria-pressed={theme === 'crimson'}
                className={`py-1.5 text-xs font-mono transition-colors cursor-pointer ltr-token ${
                  theme === 'crimson'
                    ? 'bg-brand text-brand-ink font-semibold'
                    : 'text-dim hover:text-ink'
                }`}
              >
                Crimson
              </button>
            </div>

            {/* Subtle FX toggles */}
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setRainEnabled(!rainEnabled)}
                aria-pressed={rainEnabled}
                className={`py-1.5 px-2 text-xs font-mono border transition-colors cursor-pointer ltr-token ${
                  rainEnabled
                    ? 'border-signal/60 bg-panel-raised text-ink'
                    : 'border-hairline bg-void/70 text-dim hover:text-ink'
                }`}
              >
                rain:{rainEnabled ? 'on' : 'off'}
              </button>
              <button
                type="button"
                onClick={() => setGridEnabled(!gridEnabled)}
                aria-pressed={gridEnabled}
                className={`py-1.5 px-2 text-xs font-mono border transition-colors cursor-pointer ltr-token ${
                  gridEnabled
                    ? 'border-signal/60 bg-panel-raised text-ink'
                    : 'border-hairline bg-void/70 text-dim hover:text-ink'
                }`}
              >
                grid:{gridEnabled ? 'on' : 'off'}
              </button>
            </div>
          </div>
        </div>

        {/* External links */}
        <div>
          <div className="sidebar-divider mb-2.5">
            <span>{locale === 'fa' ? 'ارتباط' : 'links'}</span>
          </div>
          <div className="space-y-1">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 px-3 py-1.5 text-sm text-ink-secondary hover:text-ink hover:bg-panel-raised/70 transition-colors"
            >
              <Github className="w-4 h-4 text-dim shrink-0" />
              <span className="truncate ltr-token">github.com/mhdio64</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 px-3 py-1.5 text-sm text-ink-secondary hover:text-ink hover:bg-panel-raised/70 transition-colors"
            >
              <Linkedin className="w-4 h-4 text-dim shrink-0" />
              <span className="truncate">{locale === 'fa' ? 'لینکدین' : 'LinkedIn'}</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full flex items-center gap-2.5 px-3 py-1.5 text-sm text-ink-secondary hover:text-ink hover:bg-panel-raised/70 transition-colors cursor-pointer text-start"
            >
              {copied ? (
                <Check className="w-4 h-4 text-ok shrink-0" />
              ) : (
                <Copy className="w-4 h-4 text-dim shrink-0" />
              )}
              <span className="truncate">
                {copied
                  ? locale === 'fa'
                    ? 'کپی شد'
                    : 'Copied!'
                  : locale === 'fa'
                    ? 'کپی ایمیل'
                    : 'Copy email'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Footer note */}
      <div className="px-5 py-3.5 border-t border-hairline text-xs text-dim flex items-center justify-between gap-2">
        <span className="truncate">{PROFILE.location[locale]}</span>
        <span className="font-mono text-[0.6875rem] text-signal ltr-token">v1.0</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-dvh relative">
      <a href="#main" className="skip-link">
        {locale === 'fa' ? 'پرش به محتوای اصلی' : 'Skip to content'}
      </a>

      {/* Ambient layers */}
      <div className="bg-pcb-texture" aria-hidden="true" />
      <div
        className={`bg-grid ${gridEnabled ? '' : 'bg-grid--off'}`}
        aria-hidden="true"
      />
      <TerminalRain />
      <div className="bg-horizon" aria-hidden="true" />
      <div className="bg-spotlight" aria-hidden="true" />

      {/* Desktop fixed sidebar (automatically mirrors via logical start-0 / border-e) */}
      <aside className="hidden md:flex md:flex-col fixed top-0 start-0 h-dvh w-[var(--sidebar-w)] bg-panel/95 backdrop-blur-sm border-e border-hairline z-30">
        {sidebarContent}
      </aside>

      {/* Mobile top bar */}
      <header className="mobile-bar md:hidden sticky top-0 z-30 h-14 px-4 flex items-center justify-between bg-panel/95 backdrop-blur-sm border-b border-hairline">
        <Link href="/" className="flex items-center gap-2.5 min-w-0">
          <img
            src="/brand/logo.jpg"
            alt="Mahdi Mohammadi logo"
            width={30}
            height={30}
            className="brand-mark-crimson w-[30px] h-[30px] object-cover shrink-0 border border-brand/70"
          />
          <span
            className="brand-mark-pcb w-[30px] h-[30px] shrink-0 bg-[#141a1c] border border-brand/80 grid place-items-center"
            aria-hidden="true"
          >
            <svg viewBox="0 0 48 48" className="w-5 h-5">
              <path d="M9 36V12h6l9 13 9-13h6v24h-6V22l-9 12-9-12v14H9z" fill="#c89068" />
            </svg>
          </span>
          <span className="font-semibold text-sm text-ink truncate">
            {PROFILE.name[locale]}
          </span>
        </Link>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setLocale(locale === 'en' ? 'fa' : 'en')}
            className="px-2 py-1 text-xs border border-hairline text-ink-secondary hover:text-ink font-mono cursor-pointer"
          >
            {locale === 'en' ? 'فا' : 'EN'}
          </button>
          <button
            type="button"
            onClick={openShell}
            className="p-2 border border-hairline text-signal hover:bg-panel-raised cursor-pointer"
            aria-label={locale === 'fa' ? 'باز کردن ترمینال' : 'Open Command Shell'}
          >
            <Terminal className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="p-2 border border-hairline text-ink hover:bg-panel-raised cursor-pointer"
            aria-label={locale === 'fa' ? 'باز کردن منو' : 'Open menu'}
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/70"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[280px] max-w-[85vw] h-full bg-panel border-e border-hairline">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute top-3 end-3 p-1.5 text-dim hover:text-ink border border-hairline cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-4 h-4" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      ) : null}

      {/* Main canvas */}
      <main
        id="main"
        className="relative z-10 md:ms-[var(--sidebar-w)] min-h-dvh px-4 py-6 sm:px-7 sm:py-8 lg:px-10 lg:py-10 pb-24"
      >
        <div className="max-w-[1080px] mx-auto">{children}</div>
      </main>

      {/* Workspace Dock (only visible when panes are minimized/closed) */}
      {hiddenPanes.length > 0 ? (
        <div className="workspace-dock fixed bottom-4 inset-x-4 md:start-[calc(var(--sidebar-w)+1rem)] z-40 flex justify-center pointer-events-none">
          <div
            className="pointer-events-auto flex flex-wrap items-center gap-2 bg-panel-raised/95 backdrop-blur-sm border border-hairline-strong px-3 py-2 max-w-full"
            style={{ boxShadow: 'var(--pane-shadow)' }}
          >
            <span className="text-xs font-mono text-dim uppercase px-1 ltr-token">
              dock:
            </span>
            {hiddenPanes.map((pane) => (
              <button
                key={pane.id}
                type="button"
                onClick={() => setPaneStatus(pane.id, pane.title, 'open')}
                className="px-2.5 py-1 text-xs font-mono bg-void border border-hairline text-ink hover:border-signal transition-colors cursor-pointer ltr-token"
              >
                + {pane.title}
              </button>
            ))}
            <button
              type="button"
              onClick={restoreAllPanes}
              className="flex items-center gap-1 px-2 py-1 text-xs text-signal hover:text-brand-ink hover:bg-brand transition-colors cursor-pointer"
              title={locale === 'fa' ? 'بازگردانی همه' : 'Restore all panes'}
            >
              <RotateCcw className="w-3 h-3" />
              <span>{locale === 'fa' ? 'همه' : 'All'}</span>
            </button>
          </div>
        </div>
      ) : null}

      {/* Toast */}
      {toast ? (
        <div
          role="status"
          className="no-print fixed bottom-5 end-5 z-50 bg-panel-raised border border-signal/70 px-4 py-2.5 text-sm text-ink"
          style={{ boxShadow: 'var(--pane-shadow)' }}
        >
          {toast}
        </div>
      ) : null}

      <CommandShell />
    </div>
  );
}
