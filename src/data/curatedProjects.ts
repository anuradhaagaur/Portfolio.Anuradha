import type { CuratedProject } from '../types/portfolio';

export const CURATED_PROJECTS: CuratedProject[] = [
  {
    id: 'suraag-ai',
    chamberNumber: '01',
    title: 'SURAAG AI',
    subtitle: 'AI-Powered Criminal Network Analysis & Forensic Intelligence Platform',
    category: 'Artificial Intelligence / Criminal Network Analysis',
    status: 'Team Hackathon Prototype',
    statusNote:
      'Built collaboratively by Team Syndicate IX for NST Vanguards (Third Position) and selected in the Smart India Hackathon internal hackathon. Prototype hosted on Vercel; not deployed by law enforcement.',
    problem:
      'Investigative evidence is scattered across FIR narratives, witness statements, call detail logs, CCTV timelines, and financial records, making cross-entity relationship tracing slow and prone to oversight.',
    solution:
      'SURAAG AI ingests multi-source investigative dossiers, applies NLP entity extraction and contradiction checks, models entity connections as an interactive graph, and renders source-linked briefings to support human investigator review.',
    architecture: [
      'Ingestion Core: Parses case text, CSV/XLSX telecom logs, and structured exhibit records into unified case context.',
      'NLP & Entity Layer: Extracts persons, exhibits, locations, and timeline events with alias and contradiction detection.',
      'Graph & 3D Scene Engine: Visualizes relationship topology (D3) alongside 3D scene reconstruction views (Three.js / R3F).',
      'AI Co-Pilot Service: Express + Prisma backend routing structured context prompts to Gemini / Groq / OpenAI-compatible models.',
    ],
    individualContribution:
      'Within Team Syndicate IX, contributed to the core idea, research, concept framing, system design, prompt engineering, and 13 repository commits/PR merges across timeline engine, case management, profile, mission control, and AI service integration in SuraagSIH.',
    techStack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Express',
      'Prisma',
      'Google Gemini API',
      'Three.js / R3F',
      'D3.js',
      'Recharts',
      'Framer Motion',
      'GSAP',
    ],
    repoUrl: 'https://github.com/anuradhaagaur/SuraagSIH',
    liveUrl: 'https://suraag-sih.vercel.app/',
    recognition: [
      'NST Vanguards — Third Position (Team Syndicate IX)',
      'Smart India Hackathon — Internal Hackathon Selection',
    ],
    visualKind: 'network-graph',
    accentHex: '#C8B89A',
    secondaryHex: '#8F826A',
    posterImage: '/assets/projects/suraag-ai.jpg',
    evidenceImage: '/assets/certificates/nst-vanguards.jpg',
    evidenceCaption: 'NST Vanguards Winners Graphic — 3rd Place: Team SYNDICATE IX',
  },
  {
    id: 'aavran-ai',
    chamberNumber: '02',
    title: 'AAVRAN AI',
    subtitle: 'Packwise AI 2.0 — Explainable Food Packaging Material Recommendation System',
    category: 'AI / Food Technology / Sustainable Packaging',
    status: 'Deployed Application',
    statusNote:
      'Implemented and deployed under repository packwise-ai as an interactive decision-support platform with 13+ packaging materials, 4-step biochemical wizard, Supabase schema, and PDF export. Engineering weights are rule-based heuristics, not lab-certified validation.',
    problem:
      'Food technologists and small producers must balance oxygen and moisture barriers, shelf-life targets, fresh-produce respiration, cost, and sustainability—often relying on fragmented polymer datasheets.',
    solution:
      'Evaluates food biochemical parameters (moisture %, oil/fat %, pH, sensitivities, respiration rate) and storage/cold-chain conditions against 13+ packaging polymers (LDPE, HDPE, PET, BOPP, Metallized PET, EVOH, PLA, Cellulose, etc.) to produce explainable material rankings and 3-way comparisons.',
    architecture: [
      '4-Step Biochemical Wizard: Captures product form, moisture/lipid/pH profile, storage humidity/temperature, and logistics.',
      'Rule-Based Scoring Engine (recommendationEngine.ts): Computes barrier requirement profiles (1–5 scale) including EMAP micro-perforation logic for respiring fresh produce.',
      'Comparison & LCA Analytics: Side-by-side OTR, WVTR, thickness, sealability, cost, and circularity charts via Recharts.',
      'Persistence & Dossier Export: Supabase PostgreSQL + RLS migration with automatic localStorage bridge and jsPDF technical report generation.',
    ],
    individualContribution:
      'Sole author of the packwise-ai repository: designed the recommendation scoring engine, 13-polymer dataset, EMAP fresh-produce logic, Supabase migration schema, Recharts analytics views, and PDF export.',
    techStack: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS 4',
      'Supabase (PostgreSQL / RLS)',
      'Recharts',
      'jsPDF',
      'html2canvas',
    ],
    repoUrl: 'https://github.com/anuradhaagaur/packwise-ai',
    liveUrl: 'https://packwise-ai-hazel.vercel.app',
    visualKind: 'packaging-matrix',
    accentHex: '#A5A19A',
    secondaryHex: '#C8B89A',
    posterImage: '/assets/projects/aavran-ai.jpg',
    scoringNote: {
      conceptual: [
        { label: 'Technical Suitability', value: 50 },
        { label: 'Cost', value: 20 },
        { label: 'Sustainability', value: 20 },
        { label: 'Storage Compatibility', value: 10 },
      ],
      implemented: [
        { label: 'Moisture Protection', value: 24 },
        { label: 'Oxygen Barrier (OTR)', value: 22 },
        { label: 'Temperature Compatibility', value: 14 },
        { label: 'Mechanical Protection', value: 13 },
        { label: 'Shelf-Life Target', value: 10 },
        { label: 'Sealability & Integrity', value: 6 },
        { label: 'Light Protection', value: 5 },
        { label: 'Cost Efficiency', value: 3 },
        { label: 'Sustainability Profile', value: 3 },
      ],
    },
  },
  {
    id: 'pitstop-ev',
    chamberNumber: '03',
    title: 'PITSTOP.EV',
    subtitle: 'Confidence-Aware EV Charging Decision Support Concept',
    category: 'EV Infrastructure / Decision Support',
    status: 'Concept Prototype',
    statusNote:
      'Conceptual architecture and decision-modeling study. No public repository or live charger telemetry integration has been published yet; station confidence feeds are modeled conceptually.',
    problem:
      'EV charging maps typically show stations as binary markers even when connector status, queue length, and uptime data are stale or conflicting—creating detour risk at low state-of-charge.',
    solution:
      'Instead of presenting unranked pins, PITSTOP.EV models station reliability as an explicit confidence score combining data recency, historical availability consistency, connector match, and route detour penalty.',
    architecture: [
      'Signal Ingestion Model: Aggregates charger status reports, timestamp freshness, and connector specs.',
      'Confidence Scoring Heuristic: Penalizes stale feeds and conflicting reports into an interpretable reliability band.',
      'Route-Aware Ranking: Balances remaining battery margin against detour distance and expected wait risk.',
      'Decision Brief UI: Surfaces uncertainty factors transparently before driver commit.',
    ],
    individualContribution:
      'Conceived the confidence-aware framing, reliability scoring factors, and user decision flow to mitigate EV range anxiety.',
    techStack: ['Decision Modeling', 'Confidence Heuristics', 'Geospatial UX Concept', 'TypeScript Architecture'],
    visualKind: 'ev-confidence',
    accentHex: '#DFD2BA',
    secondaryHex: '#8F826A',
    posterImage: '/assets/projects/pitstop-ev.jpg',
  },
  {
    id: 'kwiko',
    chamberNumber: '04',
    title: 'KWIKO',
    subtitle: 'Vision-AI Hyperlocal Storefront & Catalogue Concept',
    category: 'AI / Hyperlocal Marketplace',
    status: 'Concept Prototype',
    statusNote:
      'Early product and pipeline concept exploring how Vision AI can digitize local shop inventories. No public codebase or live vendor deployment exists yet.',
    problem:
      'Neighborhood stores lack barcode scanners, POS hardware, and time to manually enter hundreds of SKUs and handwritten price lists into online catalogues.',
    solution:
      'A conceptual Vision-AI onboarding pipeline that converts smartphone photos of physical shelves, product packaging, and price boards into structured, searchable hyperlocal product listings.',
    architecture: [
      'Image Capture Stage: Merchant uploads shelf photographs or handwritten rate cards.',
      'Vision & OCR Extraction: Identifies product names, pack sizes, and visible pricing tokens.',
      'Catalogue Normalization: Groups detected items into categories for quick merchant verification.',
      'Hyperlocal Discovery Layer: Exposes verified neighborhood inventory to nearby buyers.',
    ],
    individualContribution:
      'Developed the hyperlocal product concept, merchant-friction analysis, and Vision-to-SKU digitization workflow.',
    techStack: ['Vision AI Concepts', 'OCR Pipeline Design', 'Hyperlocal Commerce UX', 'Product Strategy'],
    visualKind: 'vision-catalogue',
    accentHex: '#C8B89A',
    secondaryHex: '#A5A19A',
    posterImage: '/assets/projects/kwiko.jpg',
  },
  {
    id: 'travelmind-ai',
    chamberNumber: '05',
    title: 'TravelMind.AI',
    subtitle: 'Automated Travel Itinerary Workflow (#BuiltWithSerpApi) & Web Interface',
    category: 'AI Automation / Travel',
    status: 'Automation Showcase + Frontend Prototype',
    statusNote:
      'Automation workflow built with n8n and SerpApi was featured in the #BuiltWithSerpApi showcase. The linked GitHub repository (TravelMind-AI) is the co-authored frontend prototype UI (HTML/CSS/JS/Vite) with local demo generation.',
    problem:
      'Planning multi-day trips requires cross-referencing live search results for flights/hotels, local weather, attractions, and pacing across dozens of tabs.',
    solution:
      'Combines an n8n orchestration workflow powered by SerpApi search queries (hotels, weather, attractions) with a responsive dark-themed web planner interface for structured itinerary generation.',
    architecture: [
      'Trigger & Preferences Node (n8n): Captures destination, dates, budget, and travel style.',
      'SerpApi Enrichment Nodes: Retrieves structured search data for accommodations, weather forecasts, and attractions.',
      'Itinerary Synthesis Layer: Organizes day-by-day schedules from live search context.',
      'Frontend Planner UI (TravelMind-AI repo): Responsive Vite + HTML/CSS/JavaScript web interface hosted on Vercel.',
    ],
    individualContribution:
      'Designed and built the n8n + SerpApi travel automation workflow (featured in #BuiltWithSerpApi) and co-authored the TravelMind-AI frontend repository alongside Shyamli Bakale.',
    techStack: ['n8n', 'SerpApi', 'JavaScript', 'HTML5', 'CSS3', 'Vite'],
    repoUrl: 'https://github.com/anuradhaagaur/TravelMind-AI',
    liveUrl: 'https://travel-mind-ai-orcin.vercel.app',
    recognition: ['Featured in #BuiltWithSerpApi Showcase'],
    visualKind: 'n8n-workflow',
    accentHex: '#C8B89A',
    secondaryHex: '#EAE3D5',
    posterImage: '/assets/projects/travelmind-ai.jpg',
    evidenceImage: '/assets/certificates/serpapi-feature.jpg',
    evidenceCaption: 'SerpApi Official Feature Graphic — #BuiltWithSerpApi Showcase',
  },
  {
    id: 'project-archon',
    chamberNumber: '06',
    title: 'PROJECT ARCHON & N8N CHALLENGE',
    subtitle: 'Workflow Automation Recognition · 1st Place (19/20) & Best Workflow',
    category: 'Workflow Automation / Challenge Build',
    status: 'Automation Challenge Recognition',
    statusNote:
      'Recognized at Newton School of Technology with 1st Place (19/20) and Best Workflow alongside Shyamli Bakale in the automation challenge; also participated in the Weekend n8n Automation Challenge under Project ARCHON. Note: Public repository Project-_Archon on GitHub is a forked HTML/CSS trading UI prototype, and internal n8n workflow JSONs are not hosted publicly.',
    problem:
      'Manual multi-step operational workflows require repetitive cross-tool triggers, data formatting, and conditional routing that slow down student and developer productivity.',
    solution:
      'Designed structured node-based n8n automation pipelines evaluated on real-world applicability, reliability, and workflow clarity—earning top leaderboard placement (19/20) and Best Workflow distinction.',
    architecture: [
      'Event Trigger Layer: Captures incoming user or schedule events cleanly.',
      'Conditional Routing & Transformation: Filters, enriches, and structures payloads across nodes.',
      'External Action Dispatch: Delivers clean outputs without manual intervention.',
      'Evaluation Evidence: Verified 1st Place (19/20) and Best Workflow on official NST leaderboard.',
    ],
    individualContribution:
      'Co-designed and built the winning automation workflow with Shyamli Bakale (1st Place 19/20 & Best Workflow) and participated in the Weekend n8n Automation Challenge (Project ARCHON).',
    techStack: ['n8n', 'Workflow Automation', 'API Orchestration', 'HTML5', 'CSS3'],
    repoUrl: 'https://github.com/anuradhaagaur/Project-_Archon',
    liveUrl: 'https://project-archon-jet.vercel.app',
    recognition: [
      '1st Place on Top Performers Leaderboard (19/20) — with Shyamli Bakale',
      'Best Workflow Award — with Shyamli Bakale',
      'Weekend n8n Automation Challenge — Project ARCHON',
    ],
    visualKind: 'archon-automation',
    accentHex: '#DFD2BA',
    secondaryHex: '#C8B89A',
    posterImage: '/assets/projects/project-archon.jpg',
    evidenceImage: '/assets/certificates/nst-automation-leaderboard.jpg',
    evidenceCaption: 'Official NST Automation Leaderboard — 1st Place (19/20) & Best Workflow',
  },
];
