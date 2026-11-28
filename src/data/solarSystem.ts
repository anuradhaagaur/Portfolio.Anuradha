import type { ChamberId } from '../types/portfolio';
import type { PlanetTextureKind } from '../utils/threeUtils';

export interface SolarBodyConfig {
  id: string;
  name: string;
  roleLabel: string;
  description: string;
  targetSection: ChamberId;
  projectId?: string;
  orbitRadius: number;
  radius: number;
  orbitSpeed: number;
  spinSpeed: number;
  initialAngle: number;
  inclination: number;
  textureKind: PlanetTextureKind;
  colors: [string, string, string];
  atmosphereColor: string;
  hasRings?: boolean;
  ringColors?: [string, string];
  moon?: {
    id: string;
    name: string;
    roleLabel: string;
    targetSection: ChamberId;
    radius: number;
    orbitRadius: number;
    orbitSpeed: number;
    color: string;
  };
}

export const SOLAR_BODIES: SolarBodyConfig[] = [
  {
    id: 'about',
    name: 'TERRANE ORIGIN',
    roleLabel: 'CHAPTER 01 · ABOUT ANURADHA',
    description: 'First Year B.Tech CSE · Newton School of Technology, ADYPU',
    targetSection: 'about',
    orbitRadius: 6.0,
    radius: 0.62,
    orbitSpeed: 0.16,
    spinSpeed: 0.35,
    initialAngle: 0.6,
    inclination: 0.04,
    textureKind: 'rocky',
    colors: ['#7c5840', '#3d2b22', '#C8B89A'],
    atmosphereColor: '#C8B89A',
  },
  {
    id: 'suraag-ai',
    name: 'SURAAG AI',
    roleLabel: 'PRODUCTION 01 · FORENSIC GRAPH AI',
    description: 'Criminal network analysis & multi-source intelligence platform',
    targetSection: 'projects',
    projectId: 'suraag-ai',
    orbitRadius: 9.2,
    radius: 0.92,
    orbitSpeed: 0.115,
    spinSpeed: 0.28,
    initialAngle: 1.9,
    inclination: -0.05,
    textureKind: 'obsidian',
    colors: ['#241c24', '#100c14', '#b45353'],
    atmosphereColor: '#c97b63',
    hasRings: true,
    ringColors: ['#C8B89A', '#6b4c4c'],
  },
  {
    id: 'aavran-ai',
    name: 'AAVRAN AI',
    roleLabel: 'PRODUCTION 02 · SUSTAINABLE PACKAGING',
    description: 'Packwise AI 2.0 · 13+ polymer biochemical recommendation engine',
    targetSection: 'projects',
    projectId: 'aavran-ai',
    orbitRadius: 12.6,
    radius: 0.98,
    orbitSpeed: 0.088,
    spinSpeed: 0.32,
    initialAngle: 3.3,
    inclination: 0.06,
    textureKind: 'biosphere',
    colors: ['#1e4d45', '#0f292b', '#7fb69e'],
    atmosphereColor: '#86c5b0',
  },
  {
    id: 'pitstop-ev',
    name: 'PITSTOP.EV',
    roleLabel: 'PRODUCTION 03 · EV CHARGING CONFIDENCE',
    description: 'Confidence-aware EV charging decision support concept',
    targetSection: 'projects',
    projectId: 'pitstop-ev',
    orbitRadius: 16.2,
    radius: 1.12,
    orbitSpeed: 0.068,
    spinSpeed: 0.42,
    initialAngle: 4.8,
    inclination: -0.03,
    textureKind: 'gasband',
    colors: ['#8c6239', '#422c1b', '#e0bc89'],
    atmosphereColor: '#e0bc89',
    hasRings: true,
    ringColors: ['#C8B89A', '#8c6239'],
  },
  {
    id: 'kwiko',
    name: 'KWIKO',
    roleLabel: 'PRODUCTION 04 · VISION COMMERCE',
    description: 'Vision-AI hyperlocal catalogue & storefront digitization concept',
    targetSection: 'projects',
    projectId: 'kwiko',
    orbitRadius: 19.6,
    radius: 0.86,
    orbitSpeed: 0.054,
    spinSpeed: 0.29,
    initialAngle: 0.15,
    inclination: 0.07,
    textureKind: 'crystalline',
    colors: ['#4a3f55', '#211c29', '#d6c4b0'],
    atmosphereColor: '#d6c4b0',
  },
  {
    id: 'skills',
    name: 'ARSENAL PRIME',
    roleLabel: 'CHAPTER 03 · BEHIND THE SCENES',
    description: 'TypeScript, React, Python, AI & Open-Source Tooling',
    targetSection: 'skills',
    orbitRadius: 23.4,
    radius: 1.05,
    orbitSpeed: 0.042,
    spinSpeed: 0.25,
    initialAngle: 2.55,
    inclination: -0.04,
    textureKind: 'oceanic',
    colors: ['#1c355e', '#0c1830', '#7ea6d6'],
    atmosphereColor: '#8ab4e6',
    moon: {
      id: 'opensource-moon',
      name: 'S&AI-PROJECTS MOON',
      roleLabel: '10 VERIFIED PRs · OPEN SOURCE',
      targetSection: 'opensource',
      radius: 0.28,
      orbitRadius: 2.0,
      orbitSpeed: 0.85,
      color: '#C8B89A',
    },
  },
  {
    id: 'achievements',
    name: 'CROWN SATURN',
    roleLabel: 'CHAPTER 04 · THE HIGHLIGHTS',
    description: 'NST Vanguards, WorldQuant BRAIN, VESTRA & #BuiltWithSerpApi',
    targetSection: 'achievements',
    orbitRadius: 27.8,
    radius: 1.24,
    orbitSpeed: 0.032,
    spinSpeed: 0.22,
    initialAngle: 4.1,
    inclination: 0.05,
    textureKind: 'saturnian',
    colors: ['#9e8763', '#473a28', '#f0dec0'],
    atmosphereColor: '#C8B89A',
    hasRings: true,
    ringColors: ['#DFD2BA', '#75644a'],
    moon: {
      id: 'education-moon',
      name: 'ACADEMY MOON',
      roleLabel: 'EDUCATION TIMELINE · NST ADYPU',
      targetSection: 'education',
      radius: 0.3,
      orbitRadius: 2.5,
      orbitSpeed: 0.65,
      color: '#F4F0E8',
    },
  },
  {
    id: 'contact',
    name: 'HORIZON BEACON',
    roleLabel: 'CHAPTER 05 · THE NEXT STORY?',
    description: 'Every great story starts with a conversation',
    targetSection: 'contact',
    orbitRadius: 32.0,
    radius: 0.78,
    orbitSpeed: 0.024,
    spinSpeed: 0.2,
    initialAngle: 5.5,
    inclination: -0.06,
    textureKind: 'ice',
    colors: ['#8a95a8', '#2a3347', '#F4F0E8'],
    atmosphereColor: '#F4F0E8',
  },
];
