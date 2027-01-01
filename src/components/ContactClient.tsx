'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { useWorkspace } from './WorkspaceProvider';
import { Pane } from './Pane';

export function ContactClient() {
  const { locale, notify } = useWorkspace();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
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
      <Pane id="contact-main" title="~/contact" meta={PROFILE.location.en} accent>
        <div className="space-y-4 max-w-[62ch] mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink">
            {locale === 'fa' ? 'تماس و شبکه‌های حرفه‌ای' : 'Contact'}
          </h1>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            {locale === 'fa'
              ? 'برای همکاری، پروژه‌های لینوکس و زیرساخت، هوش مصنوعی یا گفت‌وگوی فنی می‌توانید مستقیماً از طریق ایمیل، گیتهاب یا لینکدین در ارتباط باشید.'
              : 'Reach out directly by email, GitHub, or LinkedIn for Linux infrastructure, AI engineering, or technical collaboration.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Email card */}
          <div className="border border-hairline bg-void p-5 space-y-3">
            <div className="flex items-center gap-2 text-signal text-sm font-medium">
              <Mail className="w-4 h-4 shrink-0" />
              <span>{locale === 'fa' ? 'ایمیل مستقیم' : 'Direct Email'}</span>
            </div>
            <div className="font-mono text-sm sm:text-base text-ink break-all ltr-token">
              {PROFILE.email}
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-brand text-brand-ink text-xs font-semibold hover:bg-[var(--brand-hover)] transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>
                  {copied
                    ? locale === 'fa'
                      ? 'کپی شد'
                      : 'Copied'
                    : locale === 'fa'
                      ? 'کپی ایمیل'
                      : 'Copy email'}
                </span>
              </button>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-hairline-strong text-xs text-ink-secondary hover:text-ink hover:border-signal transition-colors"
              >
                <span>{locale === 'fa' ? 'ارسال ایمیل' : 'Send mail'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Location card */}
          <div className="border border-hairline bg-void p-5 space-y-3">
            <div className="flex items-center gap-2 text-signal text-sm font-medium">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{locale === 'fa' ? 'موقعیت و منطقه زمانی' : 'Location & Timezone'}</span>
            </div>
            <div className="text-base text-ink font-medium">{PROFILE.location[locale]}</div>
            <p className="text-xs text-dim leading-relaxed">
              {locale === 'fa'
                ? 'آماده همکاری ریموت و گفت‌وگوی فنی در ساعات کاری ایران (UTC+3:30).'
                : 'Available for remote collaboration and technical discussions in UTC+3:30.'}
            </p>
          </div>

          {/* GitHub */}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="group border border-hairline bg-void p-5 flex items-center justify-between gap-4 hover:border-signal/70 transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <Github className="w-5 h-5 text-signal shrink-0" />
              <div className="min-w-0">
                <div className="font-display text-lg font-semibold text-ink">GitHub</div>
                <div className="font-mono text-xs text-dim truncate ltr-token">
                  github.com/mhdio64
                </div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-dim group-hover:text-signal shrink-0 transition-colors" />
          </a>

          {/* LinkedIn */}
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="group border border-hairline bg-void p-5 flex items-center justify-between gap-4 hover:border-signal/70 transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <Linkedin className="w-5 h-5 text-signal shrink-0" />
              <div className="min-w-0">
                <div className="font-display text-lg font-semibold text-ink">LinkedIn</div>
                <div className="font-mono text-xs text-dim truncate ltr-token">
                  in/mahdi-mohammdi-72b72049
                </div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-dim group-hover:text-signal shrink-0 transition-colors" />
          </a>
        </div>
      </Pane>
    </div>
  );
}
