export type ChamberId =
  | 'hero'
  | 'about'
  | 'fold'
  | 'projects'
  | 'github-sync'
  | 'opensource'
  | 'skills'
  | 'achievements'
  | 'education'
  | 'beyond'
  | 'contact';

export type ProjectImplementationStatus =
  | 'Deployed Application'
  | 'Team Hackathon Prototype'
  | 'Automation Showcase + Frontend Prototype'
  | 'Automation Challenge Recognition'
  | 'Concept Prototype';

export type ProjectVisualKind =
  | 'network-graph'
  | 'packaging-matrix'
  | 'ev-confidence'
  | 'vision-catalogue'
  | 'n8n-workflow'
  | 'archon-automation';

export interface CuratedProject {
  id: string;
  chamberNumber: string;
  title: string;
  subtitle: string;
  category: string;
  status: ProjectImplementationStatus;
  statusNote: string;
  problem: string;
  solution: string;
  architecture: string[];
  individualContribution: string;
  techStack: string[];
  repoUrl?: string;
  liveUrl?: string;
  recognition?: string[];
  visualKind: ProjectVisualKind;
  accentHex: string;
  secondaryHex: string;
  posterImage: string;
  evidenceImage?: string;
  evidenceCaption?: string;
  scoringNote?: {
    conceptual?: { label: string; value: number }[];
    implemented?: { label: string; value: number }[];
  };
}

export type PRStatus = 'Open' | 'Merged' | 'Closed';

export interface OpenSourceContribution {
  taskId: string;
  exercise: string;
  prNumber: number;
  prTitle: string;
  prUrl: string;
  branch: string;
  status: PRStatus;
  createdAt: string;
  updatedAt: string;
  category:
    | 'Canonical Metadata'
    | 'Test Generation'
    | 'Mutation Testing'
    | 'Reference Refactoring'
    | 'Complexity Analysis'
    | 'Learner Guidance'
    | 'Isolation Runner';
  summary: string;
  rationale: string;
  filesModified: string[];
  concepts: string[];
  commits?: string[];
  additions: number;
  changedFiles: number;
}

export type SkillCategoryId =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'ai'
  | 'automation'
  | 'tools'
  | 'vcs';

export interface SkillEvidence {
  label: string;
  repoOrPr: string;
  url: string;
  detail: string;
}

export interface TechnicalSkill {
  id: string;
  name: string;
  category: SkillCategoryId;
  categoryLabel: string;
  application: string;
  linkedProjectIds: string[];
  evidence: SkillEvidence[];
}

export interface AchievementItem {
  id: string;
  category: 'technical' | 'competition' | 'academic' | 'community';
  title: string;
  organization: string;
  description: string;
  year?: string;
  badge?: string;
  verificationUrl?: string;
  certificateAsset?: string;
  certificateCaption?: string;
  projectRef?: string;
  collectionGroup?: 'worldquant';
  tier?: 'gold' | 'silver' | 'bronze' | 'violet' | 'ether';
}

export interface EducationStage {
  id: string;
  stageOrder: string;
  institution: string;
  degreeOrLevel: string;
  location?: string;
  status: string;
  periodNote?: string;
  highlights: string[];
  linkedAchievementTitles: string[];
}

export interface CommunityInvolvement {
  id: string;
  club: string;
  role: string;
  domain: 'Software & Open Source' | 'Entrepreneurship & Markets' | 'Robotics & Hardware';
  description: string;
  highlights: string[];
}

export interface GitHubRepoItem {
  id: number;
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stars: number;
  forks: number;
  fork: boolean;
  archived: boolean;
  size: number;
  defaultBranch: string;
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
  category: AutoRepoCategory;
  readmeExcerpt?: string;
  languagesMap?: Record<string, number>;
}

export type AutoRepoCategory =
  | 'AI / ML'
  | 'Web Development'
  | 'Automation'
  | 'Python'
  | 'JavaScript / TypeScript'
  | 'Open Source'
  | 'Tools'
  | 'Experiments'
  | 'Other Projects';

export interface GitHubSyncPayload {
  username: string;
  syncedAt: string;
  source: 'live-api' | 'cached-storage' | 'static-snapshot';
  rateLimited?: boolean;
  totalPublicRepos: number;
  repos: GitHubRepoItem[];
  languageTotals: Record<string, number>;
}
