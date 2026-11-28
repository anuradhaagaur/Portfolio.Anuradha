#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';

const USERNAME = process.env.GITHUB_USERNAME || 'anuradhaagaur';
const TOKEN = process.env.GITHUB_TOKEN || '';
const OUTPUT_PATH = path.resolve(process.cwd(), 'public/data/github-sync.json');

function classifyRepository({ description, language, topics = [], readmeExcerpt = '' }) {
  const corpus = `${description || ''} ${topics.join(' ')} ${readmeExcerpt}`.toLowerCase();
  const lang = (language || '').toLowerCase();
  const hasAny = (kws) => kws.some((k) => corpus.includes(k));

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

async function fetchReadme(fullName, branch) {
  for (const name of ['README.md', 'readme.md']) {
    try {
      const res = await fetch(`https://raw.githubusercontent.com/${fullName}/${branch}/${name}`);
      if (res.ok) {
        const text = await res.text();
        return text
          .replace(/!\[.*?\]\(.*?\)/g, '')
          .replace(/\[!\[.*?\]\(.*?\)\]\(.*?\)/g, '')
          .replace(/^#+\s+/gm, '')
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 320);
      }
    } catch {
      // ignore
    }
  }
  return undefined;
}

async function main() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'Portfolio.Anuradha-Sync-Bot',
  };
  if (TOKEN) {
    headers.Authorization = `Bearer ${TOKEN}`;
  }

  const allRepos = [];
  for (let page = 1; page <= 5; page += 1) {
    const url = `https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated&page=${page}`;
    const res = await fetch(url, { headers });
    if (!res.ok) {
      throw new Error(`GitHub API error (${res.status}): ${await res.text()}`);
    }
    const batch = await res.json();
    if (!Array.isArray(batch) || batch.length === 0) break;
    allRepos.push(...batch);
    if (batch.length < 100) break;
  }

  const repos = await Promise.all(
    allRepos.map(async (r) => {
      const readmeExcerpt = !r.fork && r.size > 0 ? await fetchReadme(r.full_name, r.default_branch) : undefined;
      const item = {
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
        ...item,
        category: classifyRepository(item),
      };
    })
  );

  const languageTotals = {};
  for (const r of repos) {
    if (r.language) {
      languageTotals[r.language] = (languageTotals[r.language] || 0) + 1;
    }
  }

  const payload = {
    username: USERNAME,
    syncedAt: new Date().toISOString(),
    source: 'static-snapshot',
    rateLimited: false,
    totalPublicRepos: repos.length,
    repos,
    languageTotals,
  };

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.writeFile(OUTPUT_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`Synchronized ${repos.length} repositories for ${USERNAME} -> ${OUTPUT_PATH}`);
}

main().catch((err) => {
  console.error('GitHub sync failed:', err);
  process.exit(1);
});
