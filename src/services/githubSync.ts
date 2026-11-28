import type { AutoRepoCategory, GitHubRepoItem, GitHubSyncPayload } from '../types/portfolio';

export const GITHUB_USERNAME = 'anuradhaagaur';
export const GITHUB_REPOS_ENDPOINT = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`;
export const STATIC_SNAPSHOT_PATH = '/data/github-sync.json';
const CACHE_KEY = `impossible_space_gh_sync_v2_${GITHUB_USERNAME}`;
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

export interface RepoFilterConfig {
  excludeForks: boolean;
  excludeArchived: boolean;
  excludeEmpty: boolean;
  excludedNames: string[];
  practiceKeywords: string[];
}

export const DEFAULT_SYNC_FILTER: RepoFilterConfig = {
  excludeForks: true,
  excludeArchived: true,
  excludeEmpty: true,
  // Exclude the portfolio repos themselves or empty placeholders from Layer 2 gallery by default
  excludedNames: ['Portfolio.Anuradha', 'Portfolio'],
  practiceKeywords: ['batchdemo', 'temp-', 'sandbox', 'test-repo'],
};

interface RawGitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  size: number;
  default_branch: string;
  created_at: string;
  updated_at: string;
  pushed_at: string;
}

/**
 * Classifies a GitHub repository conservatively based solely on observed
 * metadata (topics, description, language, and README excerpt).
 * Falls back to "Other Projects" when evidence is insufficient.
 */
export function classifyRepository(repo: {
  name: string;
  description: string | null;
  language: string | null;
  topics: string[];
  readmeExcerpt?: string;
}): AutoRepoCategory {
  const corpus = [
    repo.description ?? '',
    repo.topics.join(' '),
    repo.readmeExcerpt ?? '',
  ]
    .join(' ')
    .toLowerCase();

  const lang = (repo.language ?? '').toLowerCase();

  const hasAny = (keywords: string[]) => keywords.some((kw) => corpus.includes(kw));

  if (
    hasAny([
      'llm',
      'gpt',
      'perplexity',
      'transformers',
      'neural',
      'machine learning',
      'artificial intelligence',
      'forensic intelligence',
      'recommendation',
      'groq',
      'embedding',
      'tokenization',
      'nlp',
    ])
  ) {
    return 'AI / ML';
  }

  if (hasAny(['n8n', 'serpapi', 'workflow', 'automation', 'webhook', 'pipeline'])) {
    return 'Automation';
  }

  if (hasAny(['open source', 'open-source', 'exercism', 'contributor', 'pull request'])) {
    return 'Open Source';
  }

  if (
    hasAny(['cli', 'parser', 'log', 'utility', 'analyzer', 'playground', 'explorer']) &&
    !hasAny(['streetwear', 'landing page', 'website'])
  ) {
    return 'Tools';
  }

  if (
    hasAny(['react', 'vite', 'tailwind', 'frontend', 'web app', 'website', 'streetwear', 'ui']) ||
    lang === 'html' ||
    lang === 'css'
  ) {
    return 'Web Development';
  }

  if (hasAny(['experiment', 'prototype', 'demo', '3d', 'webgl', 'three.js'])) {
    return 'Experiments';
  }

  if (lang === 'python') return 'Python';
  if (lang === 'typescript' || lang === 'javascript') return 'JavaScript / TypeScript';

  return 'Other Projects';
}

export function filterRepositories(
  repos: GitHubRepoItem[],
  config: RepoFilterConfig = DEFAULT_SYNC_FILTER
): GitHubRepoItem[] {
  return repos
    .filter((repo) => {
      if (config.excludeForks && repo.fork) return false;
      if (config.excludeArchived && repo.archived) return false;
      if (config.excludeEmpty && repo.size === 0) return false;
      if (config.excludedNames.includes(repo.name)) return false;
      const lower = repo.name.toLowerCase();
      if (config.practiceKeywords.some((kw) => lower.includes(kw))) return false;
      return true;
    })
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
}

function computeLanguageTotals(repos: GitHubRepoItem[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const r of repos) {
    if (r.language) {
      counts[r.language] = (counts[r.language] ?? 0) + 1;
    }
  }
  return counts;
}

async function fetchReadmeExcerpt(
  fullName: string,
  branch: string
): Promise<string | undefined> {
  const candidates = ['README.md', 'readme.md'];
  for (const filename of candidates) {
    try {
      const res = await fetch(
        `https://raw.githubusercontent.com/${fullName}/${branch}/${filename}`,
        { cache: 'default' }
      );
      if (res.ok) {
        const text = await res.text();
        // Clean markdown badges/headings for concise excerpt
        const cleaned = text
          .replace(/!\[.*?\]\(.*?\)/g, '')
          .replace(/\[!\[.*?\]\(.*?\)\]\(.*?\)/g, '')
          .replace(/^#+\s+/gm, '')
          .replace(/\s+/g, ' ')
          .trim();
        return cleaned.slice(0, 320);
      }
    } catch {
      // Ignore individual README fetch failures
    }
  }
  return undefined;
}

function readCachedPayload(): GitHubSyncPayload | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GitHubSyncPayload;
    if (!parsed || !Array.isArray(parsed.repos) || parsed.repos.length === 0) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCachedPayload(payload: GitHubSyncPayload): void {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Storage quota exceeded or private browsing mode
  }
}

export async function fetchStaticSnapshot(): Promise<GitHubSyncPayload | null> {
  try {
    const res = await fetch(STATIC_SNAPSHOT_PATH, { cache: 'no-cache' });
    if (!res.ok) return null;
    const data = (await res.json()) as GitHubSyncPayload;
    if (!data || !Array.isArray(data.repos)) return null;
    return { ...data, source: 'static-snapshot' };
  } catch {
    return null;
  }
}

/**
 * Synchronizes public repositories from GitHub REST API with:
 * - LocalStorage TTL cache to protect unauthenticated rate limits
 * - README.md inspection via raw.githubusercontent.com (no REST quota cost)
 * - Graceful fallback to last valid cache or static snapshot on failure
 */
export async function syncGitHubRepositories(options?: {
  forceRefresh?: boolean;
}): Promise<GitHubSyncPayload> {
  const cached = readCachedPayload();
  const now = Date.now();

  if (
    !options?.forceRefresh &&
    cached &&
    now - new Date(cached.syncedAt).getTime() < CACHE_TTL_MS
  ) {
    return { ...cached, source: 'cached-storage' };
  }

  try {
    const response = await fetch(GITHUB_REPOS_ENDPOINT, {
      headers: {
        Accept: 'application/vnd.github+json',
      },
    });

    if (!response.ok) {
      throw new Error(`GitHub API responded with status ${response.status}`);
    }

    const rawRepos = (await response.json()) as RawGitHubRepo[];
    if (!Array.isArray(rawRepos)) {
      throw new Error('Unexpected GitHub API payload shape');
    }

    // Fetch README excerpts in parallel for non-empty, non-fork repos (zero REST rate-limit impact)
    const enriched: GitHubRepoItem[] = await Promise.all(
      rawRepos.map(async (r) => {
        const shouldFetchReadme = !r.fork && r.size > 0;
        const readmeExcerpt = shouldFetchReadme
          ? await fetchReadmeExcerpt(r.full_name, r.default_branch)
          : undefined;

        const baseItem = {
          id: r.id,
          name: r.name,
          fullName: r.full_name,
          description: r.description,
          htmlUrl: r.html_url,
          homepage: r.homepage || null,
          language: r.language,
          topics: Array.isArray(r.topics) ? r.topics : [],
          stars: r.stargazers_count ?? 0,
          forks: r.forks_count ?? 0,
          fork: Boolean(r.fork),
          archived: Boolean(r.archived),
          size: r.size ?? 0,
          defaultBranch: r.default_branch || 'main',
          createdAt: r.created_at,
          updatedAt: r.updated_at,
          pushedAt: r.pushed_at,
          readmeExcerpt,
        };

        return {
          ...baseItem,
          category: classifyRepository(baseItem),
        };
      })
    );

    const payload: GitHubSyncPayload = {
      username: GITHUB_USERNAME,
      syncedAt: new Date().toISOString(),
      source: 'live-api',
      rateLimited: false,
      totalPublicRepos: enriched.length,
      repos: enriched,
      languageTotals: computeLanguageTotals(enriched),
    };

    writeCachedPayload(payload);
    return payload;
  } catch {
    // Never overwrite valid cached data with an empty list on error
    if (cached) {
      return {
        ...cached,
        source: 'cached-storage',
        rateLimited: true,
      };
    }

    const snapshot = await fetchStaticSnapshot();
    if (snapshot) {
      return {
        ...snapshot,
        rateLimited: true,
      };
    }

    return {
      username: GITHUB_USERNAME,
      syncedAt: new Date().toISOString(),
      source: 'static-snapshot',
      rateLimited: true,
      totalPublicRepos: 0,
      repos: [],
      languageTotals: {},
    };
  }
}
