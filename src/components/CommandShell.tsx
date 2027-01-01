'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CornerDownLeft, Terminal, X } from 'lucide-react';
import { FLAGSHIP_PROJECTS, NAV_ITEMS, PROFILE, STACK_DOMAINS } from '@/data/portfolio';
import { useWorkspace } from './WorkspaceProvider';

interface HistoryEntry {
  id: number;
  command: string;
  lines: string[];
  tone?: 'normal' | 'error' | 'accent';
}

const KNOWN_COMMANDS = [
  'help',
  'whoami',
  'ls projects',
  'cat stack',
  'goto overview',
  'goto projects',
  'goto systems',
  'goto about',
  'goto log',
  'goto resume',
  'goto contact',
  'open zeno',
  'open zap',
  'open marko',
  'open ubuntu-debian-bootstrap',
  'open socialize',
  'open antigravity-manager',
  'open bigblue-downloader',
  'lang en',
  'lang fa',
  'grid on',
  'grid off',
  'rain on',
  'rain off',
  'theme crimson',
  'theme pcb',
  'contact',
  'copy email',
  'neofetch',
  'clear',
  'exit',
];

export function CommandShell() {
  const router = useRouter();
  const {
    locale,
    setLocale,
    theme,
    setTheme,
    gridEnabled,
    setGridEnabled,
    rainEnabled,
    setRainEnabled,
    shellOpen,
    closeShell,
    notify,
  } = useWorkspace();

  const [input, setInput] = useState('');
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const idRef = useRef(1);

  useEffect(() => {
    if (shellOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [shellOpen]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [entries]);

  const suggestions = useMemo(() => {
    const q = input.trim().toLowerCase();
    if (!q) {
      return ['whoami', 'ls projects', 'neofetch', 'open zeno', 'lang fa', 'grid off'];
    }
    return KNOWN_COMMANDS.filter((c) => c.includes(q)).slice(0, 6);
  }, [input]);

  const push = (command: string, lines: string[], tone: HistoryEntry['tone'] = 'normal') => {
    setEntries((prev) => [...prev, { id: idRef.current++, command, lines, tone }]);
  };

  const runCommand = async (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    setCmdHistory((prev) => [cmd, ...prev.filter((c) => c !== cmd)].slice(0, 30));
    setHistIdx(-1);
    setInput('');

    const lower = cmd.toLowerCase();

    if (lower === 'clear') {
      setEntries([]);
      return;
    }

    if (lower === 'exit' || lower === 'quit') {
      closeShell();
      return;
    }

    if (lower === 'help' || lower === '?') {
      push(cmd, [
        'Available commands:',
        '  whoami                  Show identity & philosophy',
        '  ls projects             List all Flagship Projects',
        '  open <slug>             Open project case study',
        '  goto <page>             overview | about | systems | projects | log | resume | contact',
        '  cat stack               Show core tech domains',
        '  lang en | fa            Switch Locale Mode (LTR / RTL)',
        '  grid on | off           Toggle background terminal grid',
        '  rain on | off           Toggle matrix glyph rain',
        '  theme crimson | pcb     Switch between Crimson & PCB themes',
        '  contact | copy email    Show or copy email address',
        '  neofetch                System summary',
        '  clear | exit            Clear output or close shell',
      ]);
      return;
    }

    if (lower === 'whoami') {
      push(
        cmd,
        [
          `${PROFILE.name.en} (${PROFILE.handle})`,
          `${PROFILE.role.en} at Webuto Agency`,
          PROFILE.motto.en,
          `Location: ${PROFILE.location.en}`,
        ],
        'accent'
      );
      return;
    }

    if (lower === 'neofetch') {
      push(
        cmd,
        [
          '   ███╗   ███╗   mahdi@ops',
          '   ████╗ ████║   -------------------------',
          '   ██╔████╔██║   OS:      Debian 12 / Ubuntu LTS',
          '   ██║╚██╔╝██║   Role:    Linux SysAdmin & AI Engineer',
          '   ██║ ╚═╝ ██║   Stack:   Ansible · Docker · GitLab',
          '   ╚═╝  >_ ╚═╝   Tools:   Rust · Tauri · TypeScript · C++',
          `                 Theme:   ${theme} | Locale: ${locale === 'fa' ? 'FA (RTL)' : 'EN (LTR)'} | Rain: ${rainEnabled ? 'on' : 'off'}`,
        ],
        'accent'
      );
      return;
    }

    if (lower === 'ls projects' || lower === 'ls') {
      push(
        cmd,
        FLAGSHIP_PROJECTS.map(
          (p) => `  ${p.slug.padEnd(25)} ${p.language.padEnd(16)} [${p.category}]`
        )
      );
      return;
    }

    if (lower === 'cat stack' || lower === 'stack') {
      push(
        cmd,
        STACK_DOMAINS.map((d) => `  ${d.title.en}: ${d.items.map((i) => i.name).join(', ')}`)
      );
      return;
    }

    if (lower === 'contact') {
      push(cmd, [
        `Email:    ${PROFILE.email}`,
        `GitHub:   ${PROFILE.githubUrl}`,
        `LinkedIn: ${PROFILE.linkedinUrl}`,
        'Tip: run "goto contact" to open the full contact page.',
      ]);
      return;
    }

    if (lower === 'copy email') {
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        notify(locale === 'fa' ? 'ایمیل کپی شد' : 'Email copied');
        push(cmd, [`Copied ${PROFILE.email} to clipboard.`], 'accent');
      } catch {
        push(cmd, [`Email: ${PROFILE.email}`]);
      }
      return;
    }

    if (lower === 'lang fa' || lower === 'fa') {
      setLocale('fa');
      push(cmd, ['Locale Mode switched to fa (RTL).'], 'accent');
      return;
    }

    if (lower === 'lang en' || lower === 'en') {
      setLocale('en');
      push(cmd, ['Locale Mode switched to en (LTR).'], 'accent');
      return;
    }

    if (lower === 'grid off') {
      setGridEnabled(false);
      push(cmd, ['Terminal grid hidden.']);
      return;
    }

    if (lower === 'grid on') {
      setGridEnabled(true);
      push(cmd, ['Terminal grid enabled.'], 'accent');
      return;
    }

    if (lower === 'rain off') {
      setRainEnabled(false);
      push(cmd, ['Matrix glyph rain paused.']);
      return;
    }

    if (lower === 'rain on') {
      setRainEnabled(true);
      push(cmd, ['Matrix glyph rain enabled.'], 'accent');
      return;
    }

    if (lower === 'theme pcb' || lower === 'pcb') {
      setTheme('pcb');
      push(cmd, ['Theme switched to PCB (matte slate & brushed copper).'], 'accent');
      return;
    }

    if (lower === 'theme crimson' || lower === 'crimson') {
      setTheme('crimson');
      push(cmd, ['Theme switched to Crimson (obsidian & #d00202).'], 'accent');
      return;
    }

    if (lower.startsWith('open ')) {
      const slug = lower.slice(5).trim();
      const match = FLAGSHIP_PROJECTS.find(
        (p) => p.slug === slug || p.name.toLowerCase() === slug
      );
      if (match) {
        router.push(`/projects/${match.slug}`);
        closeShell();
        return;
      }
      push(cmd, [`project not found: ${slug}`, 'Try: ls projects'], 'error');
      return;
    }

    if (lower.startsWith('goto ') || lower.startsWith('cd ')) {
      const target = lower.replace(/^(goto|cd)\s+/, '').replace(/^~\/?/, '').trim();
      if (!target || target === 'overview' || target === 'home' || target === '/') {
        router.push('/');
        closeShell();
        return;
      }
      const nav = NAV_ITEMS.find(
        (n) =>
          n.key === target ||
          n.href === `/${target}` ||
          (target === 'skills' && n.key === 'systems')
      );
      if (nav) {
        router.push(nav.href);
        closeShell();
        return;
      }
      push(cmd, [`unknown route: ${target}`, 'Try: overview, about, skills, projects, log, resume, contact'], 'error');
      return;
    }

    // Fallback: direct project/route match
    const directProject = FLAGSHIP_PROJECTS.find((p) => p.slug === lower);
    if (directProject) {
      router.push(`/projects/${directProject.slug}`);
      closeShell();
      return;
    }

    push(cmd, [`command not found: ${cmd}`, 'Type "help" for available commands.'], 'error');
  };

  if (!shellOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center p-4 sm:p-8 pt-[10vh] bg-black/75 backdrop-blur-sm"
      onClick={closeShell}
      role="dialog"
      aria-modal="true"
      aria-label="Command Shell"
    >
      <div
        className="w-full max-w-2xl bg-panel border border-hairline-strong flex flex-col max-h-[76dvh] ltr-token"
        style={{ boxShadow: 'var(--pane-shadow-strong)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pane-titlebar">
          <div className="flex items-center gap-2 text-ink">
            <Terminal className="w-3.5 h-3.5 text-signal" />
            <span>command-shell</span>
            <span className="text-dim hidden sm:inline">Tab to autocomplete · Esc to close</span>
          </div>
          <button
            type="button"
            onClick={closeShell}
            className="pane-btn pane-btn--close"
            aria-label="Close Command Shell"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 font-mono text-[0.8125rem] space-y-3 min-h-[200px]">
          {entries.length === 0 ? (
            <div className="text-dim space-y-1.5">
              <p className="text-ink-secondary">
                mahdi@ops interactive shell ready. Type <span className="text-signal">help</span> or pick a shortcut below.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => void runCommand(s)}
                    className="px-2 py-1 text-xs border border-hairline bg-void text-ink-secondary hover:border-signal hover:text-ink transition-colors cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {entries.map((entry) => (
            <div key={entry.id} className="space-y-1">
              <div className="flex items-center gap-2 text-ink">
                <span className="text-signal">❯</span>
                <span>{entry.command}</span>
              </div>
              <pre
                className={`whitespace-pre-wrap break-words ps-4 leading-relaxed ${
                  entry.tone === 'error'
                    ? 'text-signal'
                    : entry.tone === 'accent'
                      ? 'text-ink'
                      : 'text-ink-secondary'
                }`}
              >
                {entry.lines.join('\n')}
              </pre>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void runCommand(input);
          }}
          className="border-t border-hairline bg-void px-4 py-3 flex items-center gap-2.5"
        >
          <span className="font-mono text-signal text-sm select-none">mahdi@ops:~$</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Tab') {
                e.preventDefault();
                const hit = KNOWN_COMMANDS.find((c) => c.startsWith(input.trim().toLowerCase()));
                if (hit) setInput(hit);
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (cmdHistory.length === 0) return;
                const nextIdx = Math.min(histIdx + 1, cmdHistory.length - 1);
                setHistIdx(nextIdx);
                setInput(cmdHistory[nextIdx]);
              } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (histIdx <= 0) {
                  setHistIdx(-1);
                  setInput('');
                } else {
                  const nextIdx = histIdx - 1;
                  setHistIdx(nextIdx);
                  setInput(cmdHistory[nextIdx]);
                }
              }
            }}
            placeholder="help, open zeno, lang fa..."
            className="flex-1 bg-transparent text-ink font-mono text-sm placeholder:text-dim/60 outline-none min-w-0"
            autoComplete="off"
            spellCheck={false}
          />
          <button
            type="submit"
            className="p-1.5 text-dim hover:text-signal transition-colors cursor-pointer"
            aria-label="Run command"
          >
            <CornerDownLeft className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
