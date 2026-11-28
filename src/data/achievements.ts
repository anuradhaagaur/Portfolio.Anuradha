import type { AchievementItem } from '../types/portfolio';

export const ACHIEVEMENTS: AchievementItem[] = [
  // A. Technical Achievements
  {
    id: 'nst-vanguards',
    category: 'technical',
    title: 'NST Vanguards — Third Position',
    organization: 'Newton School of Technology (Team Syndicate IX)',
    badge: '3rd Place Winner',
    description:
      'Secured Third Position alongside Team Syndicate IX for SURAAG AI, an AI-assisted forensic intelligence and relationship-graph system.',
    projectRef: 'SURAAG AI',
    verificationUrl: 'https://github.com/anuradhaagaur/SuraagSIH',
    certificateAsset: '/assets/certificates/nst-vanguards.png',
    certificateCaption: 'Official NST Vanguards Winners Graphic — Team Syndicate IX (3rd Position)',
  },
  {
    id: 'serpapi-feature',
    category: 'technical',
    title: '#BuiltWithSerpApi Showcase Feature',
    organization: 'SerpApi',
    badge: 'Featured Build',
    description:
      'TravelMind.AI—an automated travel itinerary generator powered by n8n and SerpApi search pipelines—was featured in the #BuiltWithSerpApi community showcase.',
    projectRef: 'TravelMind.AI',
    verificationUrl: 'https://github.com/anuradhaagaur/TravelMind-AI',
    certificateAsset: '/assets/certificates/serpapi-feature.png',
    certificateCaption: 'SerpApi #BuiltWithSerpApi Official Feature Graphic — TravelMind.AI',
  },
  {
    id: 'sih-internal',
    category: 'technical',
    title: 'Smart India Hackathon — Internal Hackathon Selection',
    organization: 'Newton School of Technology, ADYPU (SIH Internal Round)',
    badge: 'Internal Selection',
    description:
      'SURAAG AI (Team Syndicate IX) was selected during the campus internal hackathon round for Smart India Hackathon. Note: Presented strictly as internal campus selection.',
    projectRef: 'SURAAG AI',
    verificationUrl: 'https://suraag-sih.vercel.app/',
  },
  {
    id: 'hacktoberfest-org',
    category: 'technical',
    title: 'Hacktoberfest Campus Event Organizer',
    organization: "NST Developer's Club · Newton School of Technology",
    badge: 'Event Organizer',
    description:
      'Participated in organizing Hacktoberfest at Newton School of Technology, helping introduce peers to open-source workflows, Git branching, and pull request etiquette.',
    verificationUrl: 'https://github.com/S-AI-Projects/exercism-javascript',
  },
  {
    id: 'project-archon',
    category: 'technical',
    title: 'Weekend n8n Automation Challenge — Project ARCHON',
    organization: 'n8n Automation Challenge',
    badge: 'Challenge Participant',
    description:
      'Participated in the Weekend n8n Automation Challenge under Project ARCHON, exploring node-based workflow orchestration.',
  },

  // B. Competitions & Finance-Related Activities
  {
    id: 'vestra-last-market',
    category: 'competition',
    title: 'VESTRA: The Last Market — Certificate of Participation',
    organization: 'Shark Sphere (Entrepreneurship Cell, NST Pune)',
    badge: 'Team: MARKET BULLS',
    description:
      'Participated in VESTRA: The Last Market, a live financial trading simulation organized by Shark Sphere. Recognized for decision-making, strategic market analysis, and teamwork.',
    certificateAsset: '/assets/certificates/vestra-certificate.png',
    certificateCaption: 'Certificate of Participation — VESTRA: The Last Market (Team MARKET BULLS)',
  },
  {
    id: 'worldquant-gold',
    category: 'competition',
    title: 'WorldQuant BRAIN Challenge — Gold Level Recognition',
    organization: 'WorldQuant BRAIN',
    badge: 'Gold Level',
    description:
      'Earned Gold Level recognition certificate in the WorldQuant BRAIN Challenge exploring quantitative alpha research and signal modeling.',
    certificateAsset: '/assets/certificates/worldquant-gold.png',
    certificateCaption: 'WorldQuant BRAIN — Gold Level Certificate',
  },
  {
    id: 'worldquant-silver',
    category: 'competition',
    title: 'WorldQuant BRAIN Challenge — Silver Level Recognition',
    organization: 'WorldQuant BRAIN',
    badge: 'Silver Level',
    description:
      'Earned Silver Level recognition certificate in the WorldQuant BRAIN Challenge.',
    certificateAsset: '/assets/certificates/worldquant-silver.png',
    certificateCaption: 'WorldQuant BRAIN — Silver Level Certificate',
  },
  {
    id: 'worldquant-bronze',
    category: 'competition',
    title: 'WorldQuant BRAIN Challenge — Bronze Level Recognition',
    organization: 'WorldQuant BRAIN',
    badge: 'Bronze Level',
    description:
      'Earned Bronze Level recognition certificate in the WorldQuant BRAIN Challenge.',
    certificateAsset: '/assets/certificates/worldquant-bronze.png',
    certificateCaption: 'WorldQuant BRAIN — Bronze Level Certificate',
  },

  // C. School & Academic Achievements
  {
    id: 'academic-excellence-x',
    category: 'academic',
    title: 'Academic Excellence Award — Grade X',
    organization: 'School Recognition',
    badge: 'Grade X',
    description: 'Awarded the Academic Excellence Award in Grade X for sustained scholastic performance.',
  },
  {
    id: 'class-topper-ix',
    category: 'academic',
    title: 'Class Topper & Third School Topper — Grade IX',
    organization: 'School Academic Honors',
    badge: 'Grade IX',
    description: 'Ranked Class Topper in Grade IX and Third School Topper across the cohort.',
  },
  {
    id: 'school-prefect-ix',
    category: 'academic',
    title: 'School Prefect — Grade IX',
    organization: 'Student Council',
    badge: 'Grade IX',
    description: 'Served as School Prefect in Grade IX, supporting student coordination and campus discipline.',
  },
  {
    id: 'science-exhibition',
    category: 'academic',
    title: 'Science Exhibition — Accident Prevention on Mountain Roads',
    organization: 'School Science Exhibition',
    badge: 'Innovation Model',
    description:
      'Designed and presented a working conceptual model on Accident Prevention on Mountain Roads.',
  },
  {
    id: 'silverzone-olympiad',
    category: 'academic',
    title: 'Third Position — SilverZone Science Olympiad',
    organization: 'SilverZone Foundation',
    badge: '3rd Position',
    description: 'Secured Third Position in the SilverZone Science Olympiad.',
  },
  {
    id: 'ieo-excellence',
    category: 'academic',
    title: 'Excellence Medal — International English Olympiad (IEO)',
    organization: 'Science Olympiad Foundation (IEO)',
    badge: 'Excellence Medal',
    description: 'Awarded the Excellence Medal in the International English Olympiad (IEO).',
  },
  {
    id: 'presidential-meet',
    category: 'academic',
    title: 'National Recognition Program — Meet with Former President Pranab Mukherjee & Kirti Azad',
    organization: 'School Recognition Program',
    badge: 'Special Selection',
    description:
      'Selected as part of a school recognition program to meet the Honorable Former President of India, Pranab Mukherjee, and cricketer-politician Kirti Azad.',
  },
];
