import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Filter,
  GitBranch,
  GitFork,
  RefreshCw,
  Search,
  Star,
} from 'lucide-react';
import {
  DEFAULT_SYNC_FILTER,
  filterRepositories,
  GITHUB_USERNAME,
  syncGitHubRepositories,
} from '../../services/githubSync';
import type { AutoRepoCategory, GitHubSyncPayload } from '../../types/portfolio';

const PAGE_SIZE = 6;

const CATEGORY_OPTIONS: ('All' | AutoRepoCategory)[] = [
  'All',
  'AI / ML',
  'Web Development',
  'Automation',
  'Python',
  'JavaScript / TypeScript',
  'Open Source',
  'Tools',
  'Experiments',
  'Other Projects',
];

export const GitHubSyncSection: React.FC = () => {
  const [payload, setPayload] = useState<GitHubSyncPayload | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | AutoRepoCategory>('All');
  const [includeForks, setIncludeForks] = useState<boolean>(false);
  const [includePractice, setIncludePractice] = useState<boolean>(false);
  const [page, setPage] = useState<number>(1);

  const loadRepos = async (force = false) => {
    if (force) setRefreshing(true);
    else setLoading(true);
    const result = await syncGitHubRepositories({ forceRefresh: force });
    setPayload(result);
    setLoading(false);
    setRefreshing(false);
  };

  useEffect(() => {
    loadRepos(false);
    const interval = setInterval(() => loadRepos(false), 15 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const filteredRepos = useMemo(() => {
    if (!payload) return [];
    const base = filterRepositories(payload.repos, {
      ...DEFAULT_SYNC_FILTER,
      excludeForks: !includeForks,
      practiceKeywords: includePractice ? [] : DEFAULT_SYNC_FILTER.practiceKeywords,
    });

    return base.filter((repo) => {
      if (selectedCategory !== 'All' && repo.category !== selectedCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${repo.name} ${repo.description ?? ''} ${repo.language ?? ''} ${repo.topics.join(' ')} ${repo.readmeExcerpt ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [payload, includeForks, includePractice, selectedCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredRepos.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageRepos = filteredRepos.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  useEffect(() => {
    setPage(1);
  }, [searchQuery, selectedCategory, includeForks, includePractice]);

  const languageBars = useMemo(() => {
    if (!payload) return [];
    const entries = Object.entries(payload.languageTotals).sort((a, b) => b[1] - a[1]);
    const total = entries.reduce((acc, [, count]) => acc + count, 0) || 1;
    return entries.map(([lang, count]) => ({
      lang,
      count,
      pct: Math.round((count / total) * 100),
    }));
  }, [payload]);

  const formattedSyncTime = payload?.syncedAt
    ? new Date(payload.syncedAt).toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short',
      })
    : 'Pending';

  return (
    <section id="github-sync" className="relative w-full px-6 py-24 md:px-16">
      <div className="max-w-7xl w-full mx-auto">
        {/* Header & Live Sync Indicator */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs tracking-[0.25em] text-ether-muted">
                CHAMBER 04 // LAYER 2 · AUTOMATIC GITHUB DISCOVERY
              </span>
              <div className="h-px w-20 bg-ether/50" />
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-ivory uppercase tracking-tight">
              LIVE REPOSITORY{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-ether-muted via-portal-electric to-gold">
                SYNCHRONIZATION
              </span>
            </h2>
            <p className="mt-3 max-w-2xl font-sans text-sm sm:text-base text-ivory-muted font-light">
              Connected directly to{' '}
              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ether-muted hover:underline font-mono text-xs sm:text-sm"
              >
                github.com/{GITHUB_USERNAME}
              </a>
              . Any new public repository pushed to GitHub is automatically discovered, classified from its README/topics, and displayed here without modifying curated Layer 1 case studies.
            </p>
          </div>

          {/* Synchronization Status Pill */}
          <div className="p-4 rounded-sm arch-glass border border-ether/30 flex flex-col sm:flex-row sm:items-center gap-3 self-start">
            <div className="flex items-center gap-2.5">
              {payload?.rateLimited ? (
                <AlertCircle className="w-4 h-4 text-gold shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              )}
              <div className="font-mono text-xs">
                <div className={payload?.rateLimited ? 'text-gold-light' : 'text-emerald-400'}>
                  {payload?.rateLimited
                    ? 'Showing last available GitHub data.'
                    : 'GitHub synchronized'}
                </div>
                <div className="text-[10px] text-silver-dim">
                  Last sync: {formattedSyncTime} · {payload?.source ?? 'loading'}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => loadRepos(true)}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-ether/40 bg-ether/10 hover:bg-ether/20 font-mono text-[10px] tracking-wider text-ether-muted transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              <span>{refreshing ? 'SYNCING...' : 'SYNC NOW'}</span>
            </button>
          </div>
        </div>

        {/* Real GitHub Telemetry Bar (Language Distribution & Repo Counts) */}
        {payload && payload.repos.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-8">
            <div className="lg:col-span-8 p-5 rounded-sm arch-glass border border-lavender/15">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-portal-electric" />
                  <span className="font-mono text-xs tracking-widest text-ivory uppercase">
                    DISCOVERED LANGUAGE DISTRIBUTION ({payload.totalPublicRepos} PUBLIC REPOS)
                  </span>
                </div>
                <span className="font-mono text-[10px] text-silver-dim">LIVE METADATA</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {languageBars.map((item) => (
                  <div key={item.lang} className="p-2.5 rounded bg-void/60 border border-lavender/10">
                    <div className="flex justify-between font-mono text-[11px] text-ivory mb-1">
                      <span>{item.lang}</span>
                      <span className="text-portal-electric">{item.count}</span>
                    </div>
                    <div className="h-1 bg-graphite rounded overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-ether to-portal"
                        style={{ width: `${Math.max(12, item.pct)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 p-5 rounded-sm arch-glass border border-lavender/15 flex flex-col justify-between">
              <div className="flex items-center gap-2 mb-2">
                <Filter className="w-4 h-4 text-gold" />
                <span className="font-mono text-xs tracking-widest text-ivory uppercase">
                  CONFIGURABLE DISCOVERY FILTER
                </span>
              </div>
              <div className="space-y-2.5 font-mono text-xs text-silver-muted">
                <label className="flex items-center justify-between cursor-pointer">
                  <span>Include Forked Repositories</span>
                  <input
                    type="checkbox"
                    checked={includeForks}
                    onChange={(e) => setIncludeForks(e.target.checked)}
                    className="accent-purple-500 w-4 h-4"
                  />
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span>Include Practice / Demo Repos</span>
                  <input
                    type="checkbox"
                    checked={includePractice}
                    onChange={(e) => setIncludePractice(e.target.checked)}
                    className="accent-purple-500 w-4 h-4"
                  />
                </label>
              </div>
              <div className="font-mono text-[10px] text-silver-dim mt-3">
                Showing {filteredRepos.length} matching repositories · Sorted by latest update
              </div>
            </div>
          </div>
        )}

        {/* Search & Category Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-7">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-silver-dim absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search repositories by name, language, topic, or README..."
              aria-label="Search synced GitHub repositories"
              className="w-full pl-10 pr-4 py-2.5 rounded-sm arch-glass text-sm text-ivory placeholder:text-silver-dim focus:outline-none focus:border-portal"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORY_OPTIONS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-sm font-mono text-[10px] tracking-wider border transition-colors ${
                  selectedCategory === cat
                    ? 'border-portal bg-portal/20 text-portal-core'
                    : 'border-lavender/15 bg-void/50 text-silver-muted hover:text-ivory'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Loading / Empty / Repository Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-56 rounded-sm arch-glass animate-pulse p-6" />
            ))}
          </div>
        ) : pageRepos.length === 0 ? (
          <div className="p-10 rounded-sm arch-glass text-center">
            <p className="font-mono text-sm text-silver-muted">
              No repositories matched your current filters. Try clearing the search or toggling forks.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pageRepos.map((repo) => (
              <article
                key={repo.id}
                className="rounded-sm arch-glass arch-glass-hover p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2 py-0.5 rounded bg-ether/10 border border-ether/30 font-mono text-[10px] text-ether-muted">
                      {repo.category}
                    </span>
                    <div className="flex items-center gap-2 font-mono text-[10px] text-silver-dim">
                      {repo.fork && (
                        <span className="inline-flex items-center gap-1 text-lavender">
                          <GitFork className="w-3 h-3" /> FORK
                        </span>
                      )}
                      <span>{new Date(repo.updatedAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-ivory tracking-tight mb-1.5">
                    {repo.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-ivory-muted font-light leading-relaxed mb-4 line-clamp-3">
                    {repo.description || repo.readmeExcerpt || 'Public GitHub repository discovered via REST API.'}
                  </p>

                  {repo.topics.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {repo.topics.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-void/70 border border-lavender/15 font-mono text-[10px] text-silver"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-lavender/15 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 font-mono text-[11px] text-silver-muted">
                    {repo.language && (
                      <span className="inline-flex items-center gap-1.5 text-ivory">
                        <span className="w-2 h-2 rounded-full bg-portal-electric" />
                        {repo.language}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3 h-3 text-gold" /> {repo.stars}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitBranch className="w-3 h-3" /> {repo.defaultBranch}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    {repo.homepage && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[10px] text-gold-light hover:underline inline-flex items-center gap-1"
                      >
                        DEMO <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    <a
                      href={repo.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[10px] text-portal-electric hover:underline inline-flex items-center gap-1"
                    >
                      REPO <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination for 10 / 50 / 100+ Repositories */}
        {totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-4 font-mono text-xs">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded arch-glass text-silver hover:text-ivory disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" /> PREV
            </button>
            <span className="text-silver-muted">
              PAGE {safePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded arch-glass text-silver hover:text-ivory disabled:opacity-40"
            >
              NEXT <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
