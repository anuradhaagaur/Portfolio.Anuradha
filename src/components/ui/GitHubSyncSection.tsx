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
    <section id="github-sync" className="relative w-full px-6 py-24 md:px-14 border-t border-[#C8B89A]/15">
      <div className="max-w-7xl w-full mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-mono text-[11px] tracking-[0.28em] text-[#C8B89A] uppercase block mb-2">
              LIVE ARCHIVE // AUTOMATIC GITHUB SYNCHRONIZATION
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#F4F0E8] uppercase tracking-tight">
              REPOSITORY <span className="italic text-[#C8B89A]">DISCOVERY REEL</span>
            </h2>
            <p className="mt-3 max-w-2xl font-sans text-sm sm:text-base text-[#A5A19A] font-light">
              Connected to{' '}
              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C8B89A] hover:underline font-mono text-xs sm:text-sm"
              >
                github.com/{GITHUB_USERNAME}
              </a>
              . Any new public repository is automatically fetched, classified from its README/topics, and displayed here without altering curated productions.
            </p>
          </div>

          <div className="p-4 rounded-sm bg-[#171615] border border-[#C8B89A]/25 flex flex-col sm:flex-row sm:items-center gap-3 self-start">
            <div className="flex items-center gap-2.5">
              {payload?.rateLimited ? (
                <AlertCircle className="w-4 h-4 text-[#C8B89A] shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-[#C8B89A] shrink-0" />
              )}
              <div className="font-mono text-xs">
                <div className="text-[#F4F0E8]">
                  {payload?.rateLimited
                    ? 'Showing last available GitHub data.'
                    : 'GitHub synchronized'}
                </div>
                <div className="text-[10px] text-[#A5A19A]">
                  Last sync: {formattedSyncTime} · {payload?.source ?? 'loading'}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => loadRepos(true)}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[#C8B89A]/35 bg-[#242321] hover:border-[#F4F0E8] font-mono text-[10px] tracking-wider text-[#F4F0E8] transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              <span>{refreshing ? 'SYNCING...' : 'SYNC NOW'}</span>
            </button>
          </div>
        </div>

        {/* Language Distribution & Configurable Filter */}
        {payload && payload.repos.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-8">
            <div className="lg:col-span-8 p-5 rounded-sm bg-[#171615] border border-[#C8B89A]/15">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#C8B89A]" />
                  <span className="font-mono text-xs tracking-widest text-[#F4F0E8] uppercase">
                    DISCOVERED LANGUAGES ({payload.totalPublicRepos} PUBLIC REPOS)
                  </span>
                </div>
                <span className="font-mono text-[10px] text-[#A5A19A]">LIVE METADATA</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {languageBars.map((item) => (
                  <div key={item.lang} className="p-2.5 rounded-sm bg-[#101010] border border-[#242321]">
                    <div className="flex justify-between font-mono text-[11px] text-[#F4F0E8] mb-1">
                      <span>{item.lang}</span>
                      <span className="text-[#C8B89A]">{item.count}</span>
                    </div>
                    <div className="h-1 bg-[#242321] rounded overflow-hidden">
                      <div
                        className="h-full bg-[#C8B89A]"
                        style={{ width: `${Math.max(12, item.pct)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 p-5 rounded-sm bg-[#171615] border border-[#C8B89A]/15 flex flex-col justify-between">
              <div className="flex items-center gap-2 mb-2">
                <Filter className="w-4 h-4 text-[#C8B89A]" />
                <span className="font-mono text-xs tracking-widest text-[#F4F0E8] uppercase">
                  DISCOVERY FILTER
                </span>
              </div>
              <div className="space-y-2.5 font-mono text-xs text-[#A5A19A]">
                <label className="flex items-center justify-between cursor-pointer">
                  <span>Include Forked Repositories</span>
                  <input
                    type="checkbox"
                    checked={includeForks}
                    onChange={(e) => setIncludeForks(e.target.checked)}
                    className="accent-[#C8B89A] w-4 h-4"
                  />
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span>Include Practice / Demo Repos</span>
                  <input
                    type="checkbox"
                    checked={includePractice}
                    onChange={(e) => setIncludePractice(e.target.checked)}
                    className="accent-[#C8B89A] w-4 h-4"
                  />
                </label>
              </div>
              <div className="font-mono text-[10px] text-[#A5A19A]/75 mt-3">
                Showing {filteredRepos.length} repositories · Sorted by update
              </div>
            </div>
          </div>
        )}

        {/* Search & Categories */}
        <div className="flex flex-col md:flex-row gap-4 mb-7">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#A5A19A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search repositories by name, language, topic, or README..."
              aria-label="Search synced GitHub repositories"
              className="w-full pl-10 pr-4 py-2.5 rounded-sm bg-[#171615] border border-[#C8B89A]/20 text-sm text-[#F4F0E8] placeholder:text-[#A5A19A]/60 focus:outline-none focus:border-[#C8B89A]"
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
                    ? 'border-[#C8B89A] bg-[#242321] text-[#F4F0E8]'
                    : 'border-[#242321] bg-[#171615] text-[#A5A19A] hover:text-[#F4F0E8]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Loading / Empty / Repo Cards */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-56 rounded-sm bg-[#171615] animate-pulse p-6" />
            ))}
          </div>
        ) : pageRepos.length === 0 ? (
          <div className="p-10 rounded-sm bg-[#171615] border border-[#C8B89A]/15 text-center">
            <p className="font-mono text-sm text-[#A5A19A]">
              No repositories matched your current filters. Try clearing the search or toggling forks.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pageRepos.map((repo) => (
              <article
                key={repo.id}
                data-cursor="project"
                className="rounded-sm bg-[#171615] border border-[#C8B89A]/18 hover:border-[#C8B89A]/45 transition-colors p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2 py-0.5 rounded-sm bg-[#242321] border border-[#C8B89A]/25 font-mono text-[10px] text-[#C8B89A]">
                      {repo.category}
                    </span>
                    <div className="flex items-center gap-2 font-mono text-[10px] text-[#A5A19A]">
                      {repo.fork && (
                        <span className="inline-flex items-center gap-1 text-[#C8B89A]">
                          <GitFork className="w-3 h-3" /> FORK
                        </span>
                      )}
                      <span>{new Date(repo.updatedAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <h3 className="font-serif text-2xl font-normal text-[#F4F0E8] tracking-tight mb-1.5">
                    {repo.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#A5A19A] font-light leading-relaxed mb-4 line-clamp-3">
                    {repo.description || repo.readmeExcerpt || 'Public GitHub repository discovered via REST API.'}
                  </p>

                  {repo.topics.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {repo.topics.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-sm bg-[#101010] border border-[#242321] font-mono text-[10px] text-[#A5A19A]"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-[#242321] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 font-mono text-[11px] text-[#A5A19A]">
                    {repo.language && (
                      <span className="inline-flex items-center gap-1.5 text-[#F4F0E8]">
                        <span className="w-2 h-2 rounded-full bg-[#C8B89A]" />
                        {repo.language}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3 h-3 text-[#C8B89A]" /> {repo.stars}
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
                        className="font-mono text-[10px] text-[#C8B89A] hover:underline inline-flex items-center gap-1"
                      >
                        DEMO <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    <a
                      href={repo.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[10px] text-[#F4F0E8] hover:underline inline-flex items-center gap-1"
                    >
                      REPO <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-4 font-mono text-xs">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm bg-[#171615] border border-[#C8B89A]/20 text-[#A5A19A] hover:text-[#F4F0E8] disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" /> PREV
            </button>
            <span className="text-[#A5A19A]">
              REEL {safePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm bg-[#171615] border border-[#C8B89A]/20 text-[#A5A19A] hover:text-[#F4F0E8] disabled:opacity-40"
            >
              NEXT <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
