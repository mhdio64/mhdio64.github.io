'use client';

import React, { useEffect, useState } from 'react';
import { Maximize2, Minimize2, Minus, X } from 'lucide-react';
import { useWorkspace } from './WorkspaceProvider';

interface PaneProps {
  id: string;
  title: string;
  meta?: string;
  accent?: boolean;
  controls?: boolean;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}

export function Pane({
  id,
  title,
  meta,
  accent = false,
  controls = true,
  className = '',
  bodyClassName = 'p-5 sm:p-6 md:p-7',
  children,
}: PaneProps) {
  const { locale, panes, registerPane, setPaneStatus } = useWorkspace();
  const [expanded, setExpanded] = useState(false);
  const [confirmClose, setConfirmClose] = useState(false);

  useEffect(() => {
    registerPane(id, title);
  }, [id, title, registerPane]);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expanded]);

  const state = panes[id];
  if (state?.status === 'closed' || state?.status === 'minimized') {
    return null;
  }

  const paneContent = (
    <section
      aria-label={title}
      className={`pane ${accent ? 'pane--accent' : ''} ${
        expanded
          ? 'fixed inset-3 sm:inset-6 z-50 flex flex-col max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)]'
          : ''
      } animate-pane-in ${className}`}
    >
      <div className="pane-titlebar shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="inline-block w-2 h-2 bg-brand shrink-0"
            aria-hidden="true"
          />
          <span className="text-ink font-medium truncate ltr-token">{title}</span>
          {meta ? (
            <span className="hidden sm:inline text-dim/90 truncate ltr-token">
              {meta}
            </span>
          ) : null}
        </div>

        {controls ? (
          <div className="flex items-center gap-1 shrink-0 relative">
            <button
              type="button"
              onClick={() => {
                setExpanded(false);
                setPaneStatus(id, title, 'minimized');
              }}
              className="pane-btn"
              title={locale === 'fa' ? 'کوچک کردن به داک' : 'Minimize to Dock'}
              aria-label={locale === 'fa' ? 'کوچک کردن' : 'Minimize'}
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="pane-btn"
              title={
                expanded
                  ? locale === 'fa'
                    ? 'خروج از تمام‌صفحه'
                    : 'Exit fullscreen'
                  : locale === 'fa'
                    ? 'تمام‌صفحه'
                    : 'Expand'
              }
              aria-label={expanded ? 'Exit fullscreen' : 'Expand'}
            >
              {expanded ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setConfirmClose((v) => !v)}
              className="pane-btn pane-btn--close"
              title={locale === 'fa' ? 'بستن پنجره' : 'Close pane'}
              aria-label={locale === 'fa' ? 'بستن' : 'Close'}
            >
              <X className="w-3.5 h-3.5" />
            </button>

            {confirmClose ? (
              <div
                className="absolute top-9 end-0 z-50 w-56 bg-panel-raised border border-hairline-strong p-3"
                style={{ boxShadow: 'var(--pane-shadow)' }}
              >
                <p className="text-xs text-ink font-sans leading-relaxed mb-2.5">
                  {locale === 'fa'
                    ? 'این پنجره به Dock منتقل شود؟'
                    : 'Dock this pane? You can restore it anytime below.'}
                </p>
                <div className="flex items-center justify-end gap-2 font-sans">
                  <button
                    type="button"
                    onClick={() => setConfirmClose(false)}
                    className="px-2.5 py-1 text-xs border border-hairline text-ink-secondary hover:text-ink hover:border-hairline-strong transition-colors cursor-pointer"
                  >
                    {locale === 'fa' ? 'لغو' : 'Cancel'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmClose(false);
                      setExpanded(false);
                      setPaneStatus(id, title, 'closed');
                    }}
                    className="px-2.5 py-1 text-xs bg-brand text-brand-ink font-semibold hover:bg-[var(--brand-hover)] transition-colors cursor-pointer"
                  >
                    {locale === 'fa' ? 'بستن' : 'Dock'}
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className={`${bodyClassName} ${expanded ? 'flex-1 overflow-y-auto' : ''}`}>
        {children}
      </div>
    </section>
  );

  if (expanded) {
    return (
      <>
        <div
          className="fixed inset-0 z-40 bg-black/75 backdrop-blur-[2px]"
          onClick={() => setExpanded(false)}
          aria-hidden="true"
        />
        {paneContent}
      </>
    );
  }

  return paneContent;
}
