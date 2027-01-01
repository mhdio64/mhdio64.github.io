export type Locale = 'en' | 'fa';
export type ThemeId = 'crimson' | 'pcb';

export interface LocalizedText {
  en: string;
  fa: string;
}

export interface ProjectADR {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
}

export interface ProjectGalleryItem {
  src: string;
  caption: LocalizedText;
}

export type ProjectCategory = 'systems' | 'desktop' | 'infra';

export interface FlagshipProject {
  slug: string;
  name: string;
  repo?: string;
  githubUrl?: string;
  releaseUrl?: string;
  category: ProjectCategory;
  language: string;
  license?: string;
  tagline: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  architectureHighlights: { en: string[]; fa: string[] };
  stack: string[];
  icon?: string;
  screenshot?: string;
  gallery?: ProjectGalleryItem[];
  adrs: ProjectADR[];
  featured: boolean;
  diagramType: 'zeno' | 'marko' | 'bootstrap' | 'socialize' | 'antigravity' | 'bigblue' | 'zap';
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  company: string;
  period: LocalizedText;
  location: LocalizedText;
  type: LocalizedText;
  summary: LocalizedText;
  highlights: { en: string[]; fa: string[] };
}

export interface EducationItem {
  degree: LocalizedText;
  institution: LocalizedText;
}

export interface StackDomain {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  items: { name: string; note: LocalizedText }[];
}

export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  pushedAt: string;
  url: string;
  fork: boolean;
}

export interface GitHubSnapshot {
  username: string;
  followers: number;
  publicRepos: number;
  originalRepos: number;
  totalStars: number;
  fetchedAt: string;
  source: 'live' | 'snapshot';
  repos: GitHubRepoSummary[];
}

export interface PaneState {
  id: string;
  title: string;
  status: 'open' | 'minimized' | 'closed';
}
