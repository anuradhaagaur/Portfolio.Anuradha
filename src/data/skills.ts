import type { SkillCategoryId, TechnicalSkill } from '../types/portfolio';

export const SKILL_CATEGORIES: { id: SkillCategoryId; code: string; label: string }[] = [
  { id: 'languages', code: 'A', label: 'Programming Languages' },
  { id: 'frontend', code: 'B', label: 'Frontend Development' },
  { id: 'backend', code: 'C', label: 'Backend & Databases' },
  { id: 'ai', code: 'D', label: 'AI & Intelligent Systems' },
  { id: 'automation', code: 'E', label: 'Automation & APIs' },
  { id: 'tools', code: 'F', label: 'Developer & Verification Tools' },
  { id: 'vcs', code: 'G', label: 'Version Control & Collaboration' },
];

export const TECHNICAL_SKILLS: TechnicalSkill[] = [
  // A. Programming Languages
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'languages',
    categoryLabel: 'Programming Languages',
    application:
      'Primary language for type-safe React web applications, scoring engines, LLM playground telemetry, and full-stack modules.',
    linkedProjectIds: ['aavran-ai', 'suraag-ai', 'groq-lab', 'matrix-of-language'],
    evidence: [
      {
        label: 'packwise-ai (AAVRAN AI)',
        repoOrPr: 'anuradhaagaur/packwise-ai',
        url: 'https://github.com/anuradhaagaur/packwise-ai/blob/main/src/services/recommendationEngine.ts',
        detail: 'Typed multi-factor packaging scoring engine & 13-polymer model',
      },
      {
        label: 'GROQ LAB',
        repoOrPr: 'anuradhaagaur/groq-lab',
        url: 'https://github.com/anuradhaagaur/groq-lab',
        detail: 'Strict TypeScript LLM inference studio & prompt analyzer',
      },
      {
        label: 'The Matrix of Language',
        repoOrPr: 'anuradhaagaur/Matrix-of-language',
        url: 'https://github.com/anuradhaagaur/Matrix-of-language',
        detail: 'DistilGPT-2 tokenization & perplexity math explorer',
      },
    ],
  },
  {
    id: 'javascript',
    name: 'JavaScript (ES2022+)',
    category: 'languages',
    categoryLabel: 'Programming Languages',
    application:
      'Algorithmic reference implementations, Exercism track maintenance, Three.js interactive visualizations, and web interfaces.',
    linkedProjectIds: ['travelmind-ai', 'tokenverse', 'exercism'],
    evidence: [
      {
        label: 'PR #64 — Armstrong Numbers',
        repoOrPr: 'S-AI-Projects/exercism-javascript#64',
        url: 'https://github.com/S-AI-Projects/exercism-javascript/pull/64',
        detail: 'Refactored isArmstrongNumber in .meta/proof.ci.js across 11 tests',
      },
      {
        label: "PR #66 — Eliud's Eggs",
        repoOrPr: 'S-AI-Projects/exercism-javascript#66',
        url: 'https://github.com/S-AI-Projects/exercism-javascript/pull/66',
        detail: 'Implemented alternative JS bit-counting strategy & complexity comparison',
      },
      {
        label: 'TravelMind-AI',
        repoOrPr: 'anuradhaagaur/TravelMind-AI',
        url: 'https://github.com/anuradhaagaur/TravelMind-AI',
        detail: 'Interactive travel planner frontend logic',
      },
    ],
  },
  {
    id: 'python',
    name: 'Python',
    category: 'languages',
    categoryLabel: 'Programming Languages',
    application:
      'Automated open-source verification runners, subprocess test isolation, TOML/JSON evidence tooling, and log-analysis scripting.',
    linkedProjectIds: ['exercism', 'machiene-logs'],
    evidence: [
      {
        label: 'PR #69 — Protein Translation Runner',
        repoOrPr: 'S-AI-Projects/exercism-javascript#69',
        url: 'https://github.com/S-AI-Projects/exercism-javascript/pull/69',
        detail: 'Isolated temp-dir test runner with SHA256 integrity checks in Python',
      },
      {
        label: 'PR #68 — Poker Metadata Validator',
        repoOrPr: 'S-AI-Projects/exercism-javascript#68',
        url: 'https://github.com/S-AI-Projects/exercism-javascript/pull/68',
        detail: 'tools/course_checks/r53-t048.py path & reference verification',
      },
      {
        label: 'Machiene-logs',
        repoOrPr: 'anuradhaagaur/Machiene-logs',
        url: 'https://github.com/anuradhaagaur/Machiene-logs/blob/main/summary.py',
        detail: 'CLI log-parsing and frequency aggregation script',
      },
    ],
  },
  {
    id: 'html-css',
    name: 'HTML5 & CSS3',
    category: 'languages',
    categoryLabel: 'Programming Languages',
    application:
      'Semantic multi-page layouts, single-file WebGL experiences, responsive styling, and editorial UI craft.',
    linkedProjectIds: ['tokenverse', 'noir', 'travelmind-ai'],
    evidence: [
      {
        label: 'TOKENVERSE',
        repoOrPr: 'anuradhaagaur/tokenverse',
        url: 'https://github.com/anuradhaagaur/tokenverse',
        detail: 'Single-file 8-stage 3D embedding & token visualizer',
      },
      {
        label: 'NOIR Streetwear',
        repoOrPr: 'anuradhaagaur/NOIR',
        url: 'https://github.com/anuradhaagaur/NOIR',
        detail: 'Responsive multi-section storefront with video hero',
      },
    ],
  },

  // B. Frontend Development
  {
    id: 'react',
    name: 'React 18 / 19',
    category: 'frontend',
    categoryLabel: 'Frontend Development',
    application:
      'Component-driven SPAs with interactive wizards, state hooks, live streaming responses, and data-dense analytical dashboards.',
    linkedProjectIds: ['aavran-ai', 'suraag-ai', 'groq-lab', 'matrix-of-language'],
    evidence: [
      {
        label: 'packwise-ai (AAVRAN AI)',
        repoOrPr: 'anuradhaagaur/packwise-ai',
        url: 'https://github.com/anuradhaagaur/packwise-ai',
        detail: '4-step packaging wizard, comparison dock, and history views',
      },
      {
        label: 'SuraagSIH',
        repoOrPr: 'anuradhaagaur/SuraagSIH',
        url: 'https://github.com/anuradhaagaur/SuraagSIH',
        detail: 'Forensic mission control, case management, and timeline pages',
      },
    ],
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'frontend',
    categoryLabel: 'Frontend Development',
    application:
      'Custom design systems with atmospheric dark themes, glassmorphism, responsive grids, and architectural typography tokens.',
    linkedProjectIds: ['aavran-ai', 'suraag-ai', 'groq-lab', 'matrix-of-language'],
    evidence: [
      {
        label: 'packwise-ai (Tailwind CSS 4)',
        repoOrPr: 'anuradhaagaur/packwise-ai',
        url: 'https://github.com/anuradhaagaur/packwise-ai',
        detail: 'Dual dark/light UI theme and multi-view analytical layouts',
      },
      {
        label: 'GROQ LAB',
        repoOrPr: 'anuradhaagaur/groq-lab',
        url: 'https://github.com/anuradhaagaur/groq-lab',
        detail: 'Command console & model arena interface',
      },
    ],
  },
  {
    id: 'threejs',
    name: 'Three.js / WebGL',
    category: 'frontend',
    categoryLabel: 'Frontend Development',
    application:
      'Procedural stone geometry, articulated folding chambers, particle fields, and 3D vector-space visualizations.',
    linkedProjectIds: ['tokenverse', 'suraag-ai'],
    evidence: [
      {
        label: 'TOKENVERSE (Three.js r128)',
        repoOrPr: 'anuradhaagaur/tokenverse',
        url: 'https://github.com/anuradhaagaur/tokenverse',
        detail: 'Interactive 3D embedding droplet & similarity space',
      },
      {
        label: 'Portfolio (The Impossible Space)',
        repoOrPr: 'anuradhaagaur/Portfolio',
        url: 'https://github.com/anuradhaagaur/Portfolio',
        detail: 'Articulated origami tesseract & monumental 3D portal canvas',
      },
    ],
  },
  {
    id: 'motion-viz',
    name: 'Framer Motion, GSAP & Recharts',
    category: 'frontend',
    categoryLabel: 'Frontend Development',
    application:
      'Choreographed intro sequences, scroll-linked animations, and interactive bar/radar/trajectory visualizations.',
    linkedProjectIds: ['aavran-ai', 'groq-lab', 'matrix-of-language', 'suraag-ai'],
    evidence: [
      {
        label: 'Matrix of Language',
        repoOrPr: 'anuradhaagaur/Matrix-of-language',
        url: 'https://github.com/anuradhaagaur/Matrix-of-language',
        detail: 'Framer Motion 5-phase sentence disintegration & probability curves',
      },
      {
        label: 'packwise-ai (Recharts)',
        repoOrPr: 'anuradhaagaur/packwise-ai',
        url: 'https://github.com/anuradhaagaur/packwise-ai',
        detail: 'Barrier factor breakdowns and LCA sustainability scoring visuals',
      },
    ],
  },

  // C. Backend & Databases
  {
    id: 'supabase-sql',
    name: 'Supabase & PostgreSQL (RLS)',
    category: 'backend',
    categoryLabel: 'Backend & Databases',
    application:
      'Relational schema design, Row-Level Security policies, and hybrid localStorage-to-PostgreSQL persistence bridges.',
    linkedProjectIds: ['aavran-ai'],
    evidence: [
      {
        label: 'packwise-ai Supabase Migration',
        repoOrPr: 'anuradhaagaur/packwise-ai',
        url: 'https://github.com/anuradhaagaur/packwise-ai/tree/main/supabase/migrations',
        detail: 'PLpgSQL migration schema with Row Level Security policies',
      },
    ],
  },
  {
    id: 'express-prisma',
    name: 'Express.js & Prisma ORM',
    category: 'backend',
    categoryLabel: 'Backend & Databases',
    application:
      'Team integration of REST API routes, structured investigation context builders, and multi-provider LLM chat handlers.',
    linkedProjectIds: ['suraag-ai'],
    evidence: [
      {
        label: 'SuraagSIH Backend Integration',
        repoOrPr: 'anuradhaagaur/SuraagSIH',
        url: 'https://github.com/anuradhaagaur/SuraagSIH/blob/main/server/services/aiAgentService.ts',
        detail: 'PR merges integrating server/index.ts, Prisma seed, and AI co-pilot routes',
      },
    ],
  },

  // D. AI & Intelligent Systems
  {
    id: 'llm-inference',
    name: 'LLM Inference & Prompt Engineering',
    category: 'ai',
    categoryLabel: 'AI & Intelligent Systems',
    application:
      'Groq SDK LPU streaming, Gemini API integration, persona system prompts, and structural zero/one/few-shot prompt classification.',
    linkedProjectIds: ['groq-lab', 'suraag-ai'],
    evidence: [
      {
        label: 'GROQ LAB (groq-sdk)',
        repoOrPr: 'anuradhaagaur/groq-lab',
        url: 'https://github.com/anuradhaagaur/groq-lab',
        detail: 'BYOK streaming playground, arena benchmarking & Prompt Type Analyzer',
      },
      {
        label: 'SuraagSIH Prompt Builder',
        repoOrPr: 'anuradhaagaur/SuraagSIH',
        url: 'https://github.com/anuradhaagaur/SuraagSIH/blob/main/server/services/promptBuilder.ts',
        detail: 'Structured forensic evidence prompt engineering & model fallback',
      },
    ],
  },
  {
    id: 'in-browser-ml',
    name: 'Transformers.js & Tokenization Mechanics',
    category: 'ai',
    categoryLabel: 'AI & Intelligent Systems',
    application:
      'In-browser DistilGPT-2 causal forward passes via ONNX WebAssembly, BPE token decomposition, and perplexity calculation.',
    linkedProjectIds: ['matrix-of-language', 'tokenverse'],
    evidence: [
      {
        label: 'The Matrix of Language (@xenova/transformers)',
        repoOrPr: 'anuradhaagaur/Matrix-of-language',
        url: 'https://github.com/anuradhaagaur/Matrix-of-language',
        detail: 'Real browser DistilGPT-2 log-probability & perplexity explorer',
      },
      {
        label: 'TOKENVERSE',
        repoOrPr: 'anuradhaagaur/tokenverse',
        url: 'https://github.com/anuradhaagaur/tokenverse',
        detail: 'Interactive vocabulary, token ID, and 16D embedding visualization',
      },
    ],
  },
  {
    id: 'mcda',
    name: 'Multi-Criteria Decision Systems',
    category: 'ai',
    categoryLabel: 'AI & Intelligent Systems',
    application:
      'Rule-based weighted scoring engines translating domain inputs (food properties, charger reliability) into explainable rankings.',
    linkedProjectIds: ['aavran-ai', 'pitstop-ev'],
    evidence: [
      {
        label: 'packwise-ai Scoring Engine',
        repoOrPr: 'anuradhaagaur/packwise-ai',
        url: 'https://github.com/anuradhaagaur/packwise-ai/blob/main/src/services/recommendationEngine.ts',
        detail: '9-factor weighted barrier & sustainability engine with point breakdowns',
      },
    ],
  },

  // E. Automation & APIs
  {
    id: 'n8n-serpapi',
    name: 'n8n & SerpApi',
    category: 'automation',
    categoryLabel: 'Automation & APIs',
    application:
      'Visual workflow automation orchestrating live search queries (hotels, weather, attractions) for automated travel itinerary synthesis.',
    linkedProjectIds: ['travelmind-ai'],
    evidence: [
      {
        label: 'TravelMind.AI (#BuiltWithSerpApi)',
        repoOrPr: '#BuiltWithSerpApi Showcase',
        url: 'https://github.com/anuradhaagaur/TravelMind-AI',
        detail: 'Featured n8n + SerpApi travel workflow paired with TravelMind-AI UI',
      },
    ],
  },
  {
    id: 'github-rest-actions',
    name: 'GitHub REST API & Actions',
    category: 'automation',
    categoryLabel: 'Automation & APIs',
    application:
      'Dynamic public repository discovery, language telemetry aggregation, rate-limit-safe caching, and scheduled workflow synchronization.',
    linkedProjectIds: ['portfolio-sync'],
    evidence: [
      {
        label: 'Portfolio.Anuradha Auto-Sync',
        repoOrPr: 'anuradhaagaur/Portfolio.Anuradha',
        url: 'https://github.com/anuradhaagaur/Portfolio.Anuradha',
        detail: 'Live GitHub REST API integration + scheduled GitHub Actions workflow',
      },
    ],
  },

  // F. Developer & Verification Tools
  {
    id: 'vite-testing',
    name: 'Vite, Jest & Automated Verification',
    category: 'tools',
    categoryLabel: 'Developer & Verification Tools',
    application:
      'Modern Vite bundling, isolated Jest execution via Python subprocesses, mutation testing, and PDF generation (jsPDF).',
    linkedProjectIds: ['exercism', 'aavran-ai', 'groq-lab'],
    evidence: [
      {
        label: 'PR #54 — Meetup Spec Round-Trip',
        repoOrPr: 'S-AI-Projects/exercism-javascript#54',
        url: 'https://github.com/S-AI-Projects/exercism-javascript/pull/54',
        detail: '95/95 Jest case verification & deterministic spec comparison',
      },
      {
        label: 'PR #55 — Word Search Mutation Check',
        repoOrPr: 'S-AI-Projects/exercism-javascript#55',
        url: 'https://github.com/S-AI-Projects/exercism-javascript/pull/55',
        detail: 'Automated mutation-driven regression verification',
      },
    ],
  },

  // G. Version Control & Collaboration
  {
    id: 'git-prs',
    name: 'Git, Branching & Open-Source PR Workflows',
    category: 'vcs',
    categoryLabel: 'Version Control & Collaboration',
    application:
      'Structured feature-branch workflows (student/e26b07f0632/[TASK-ID]), upstream PR reviews, conflict resolution, and team merges.',
    linkedProjectIds: ['exercism', 'suraag-ai'],
    evidence: [
      {
        label: '10 Verified PRs in S-AI-Projects',
        repoOrPr: 'S-AI-Projects/exercism-javascript',
        url: 'https://github.com/S-AI-Projects/exercism-javascript/pulls?q=is%3Apr+author%3Aanuradhaagaur',
        detail: 'PRs #51, #54, #55, #64–#70 across 10 Exercism JavaScript tasks',
      },
      {
        label: 'SuraagSIH Team Collaboration',
        repoOrPr: 'anuradhaagaur/SuraagSIH',
        url: 'https://github.com/anuradhaagaur/SuraagSIH',
        detail: 'Multi-contributor PR merges and branch integration with Team Syndicate IX',
      },
    ],
  },
];
