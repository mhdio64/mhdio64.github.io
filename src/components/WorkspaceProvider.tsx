'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { Locale, PaneState, ThemeId } from '@/lib/types';

interface WorkspaceContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
  gridEnabled: boolean;
  setGridEnabled: (on: boolean) => void;
  rainEnabled: boolean;
  setRainEnabled: (on: boolean) => void;
  shellOpen: boolean;
  openShell: () => void;
  closeShell: () => void;
  panes: Record<string, PaneState>;
  registerPane: (id: string, title: string) => void;
  setPaneStatus: (id: string, title: string, status: PaneState['status']) => void;
  restoreAllPanes: () => void;
  toast: string | null;
  notify: (message: string) => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');
  const [theme, setThemeState] = useState<ThemeId>('pcb');
  const [gridEnabled, setGridEnabled] = useState(true);
  const [rainEnabled, setRainEnabled] = useState(true);
  const [shellOpen, setShellOpen] = useState(false);
  const [panes, setPanes] = useState<Record<string, PaneState>>({});
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlTheme = params.get('theme');
      if (urlTheme === 'crimson' || urlTheme === 'pcb') {
        setThemeState(urlTheme);
      } else {
        const savedTheme = window.localStorage.getItem('mhdio-theme');
        if (savedTheme === 'crimson' || savedTheme === 'pcb') {
          setThemeState(savedTheme);
        }
      }
      const urlLang = params.get('lang');
      if (urlLang === 'en' || urlLang === 'fa') {
        setLocaleState(urlLang);
      } else {
        const saved = window.localStorage.getItem('mhdio-locale');
        if (saved === 'en' || saved === 'fa') {
          setLocaleState(saved);
        }
      }
      const savedGrid = window.localStorage.getItem('mhdio-grid');
      if (savedGrid === '0') setGridEnabled(false);
      const savedRain = window.localStorage.getItem('mhdio-rain');
      if (savedRain === '0') setRainEnabled(false);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'fa' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem('mhdio-locale', locale);
    } catch {
      // Ignore
    }
  }, [locale]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('mhdio-theme', theme);
    } catch {
      // Ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem('mhdio-grid', gridEnabled ? '1' : '0');
    } catch {
      // Ignore
    }
  }, [gridEnabled]);

  useEffect(() => {
    try {
      window.localStorage.setItem('mhdio-rain', rainEnabled ? '1' : '0');
    } catch {
      // Ignore
    }
  }, [rainEnabled]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShellOpen((prev) => !prev);
        return;
      }

      if (!inEditable && (e.key === '`' || e.key === '~')) {
        e.preventDefault();
        setShellOpen((prev) => !prev);
        return;
      }

      if (e.key === 'Escape' && shellOpen) {
        setShellOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [shellOpen]);

  const notify = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 2400);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const setTheme = useCallback((next: ThemeId) => {
    setThemeState(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => (prev === 'en' ? 'fa' : 'en'));
  }, []);

  const registerPane = useCallback((id: string, title: string) => {
    setPanes((prev) => {
      if (prev[id]) {
        if (prev[id].title === title) return prev;
        return { ...prev, [id]: { ...prev[id], title } };
      }
      return { ...prev, [id]: { id, title, status: 'open' } };
    });
  }, []);

  const setPaneStatus = useCallback((id: string, title: string, status: PaneState['status']) => {
    setPanes((prev) => ({
      ...prev,
      [id]: { id, title, status },
    }));
  }, []);

  const restoreAllPanes = useCallback(() => {
    setPanes((prev) => {
      const next: Record<string, PaneState> = {};
      for (const [k, v] of Object.entries(prev)) {
        next[k] = { ...v, status: 'open' };
      }
      return next;
    });
  }, []);

  return (
    <WorkspaceContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        theme,
        setTheme,
        gridEnabled,
        setGridEnabled,
        rainEnabled,
        setRainEnabled,
        shellOpen,
        openShell: () => setShellOpen(true),
        closeShell: () => setShellOpen(false),
        panes,
        registerPane,
        setPaneStatus,
        restoreAllPanes,
        toast,
        notify,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error('useWorkspace must be used inside WorkspaceProvider');
  }
  return ctx;
}
