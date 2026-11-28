import type { AchievementItem } from '../types/portfolio';

export const ACHIEVEMENTS: AchievementItem[] = [
  // A. Technical Achievements
  {
    id: 'nst-automation-leaderboard',
    category: 'technical',
    title: 'Automation Challenge — 1st Place (19/20) & Best Workflow',
    organization: 'Newton School of Technology (with Shyamli Bakale)',
    badge: '1st Place · Best Workflow',
    tier: 'gold',
    description:
      'Ranked 1st Place on the Top Performers Leaderboard with a score of 19/20 and awarded Best Workflow alongside Shyamli Bakale for building real-world automation solutions.',
    projectRef: 'Weekend n8n Challenge',
    certificateAsset: '/assets/certificates/nst-automation-leaderboard.jpg',
    certificateCaption:
      'Official NST Automation Leaderboard — 1st Place (19/20) & Best Workflow (Anuradha Gaur & Shyamli Bakale)',
  },
  {
    id: 'nst-vanguards',
    category: 'technical',
    title: 'NST Vanguards — Third Position',
    organization: 'Newton School of Technology (Team Syndicate IX)',
    badge: '3rd Place Winner',
    tier: 'ether',
    description:
      'Secured Third Position alongside Team Syndicate IX for SURAAG AI, an AI-assisted forensic intelligence and relationship-graph system.',
    projectRef: 'SURAAG AI',
    verificationUrl: 'https://github.com/anuradhaagaur/SuraagSIH',
    certificateAsset: '/assets/certificates/nst-vanguards.jpg',
    certificateCaption: 'Official NST Vanguards Winners Announcement — 3rd Place: SYNDICATE IX',
  },
  {
    id: 'serpapi-feature',
    category: 'technical',
    title: '#BuiltWithSerpApi Showcase Feature',
    organization: 'SerpApi',
    badge: 'Featured Build',
    tier: 'ether',
    description:
      'TravelMind.AI—an automated travel itinerary generator powered by n8n and SerpApi search pipelines—was featured in the #BuiltWithSerpApi community showcase.',
    projectRef: 'TravelMind.AI',
    verificationUrl: 'https://github.com/anuradhaagaur/TravelMind-AI',
    certificateAsset: '/assets/certificates/serpapi-feature.jpg',
    certificateCaption: 'Official #BuiltWithSerpApi Showcase Feature — TravelMind.AI',
  },
  {
    id: 'sih-internal',
    category: 'technical',
    title: 'Smart India Hackathon — Internal Hackathon Selection',
    organization: 'Newton School of Technology, ADYPU (SIH Internal Round)',
    badge: 'Internal Selection',
    tier: 'violet',
    description:
      'SURAAG AI (Team Syndicate IX) was selected during the campus internal hackathon round for Smart India Hackathon. Presented accurately as internal campus selection.',
    projectRef: 'SURAAG AI',
    verificationUrl: 'https://suraag-sih.vercel.app/',
  },
  {
    id: 'hacktoberfest-org',
    category: 'technical',
    title: 'Hacktoberfest Campus Event Organizer',
    organization: "NST Developer's Club · Newton School of Technology",
    badge: 'Event Organizer',
    tier: 'violet',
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
    tier: 'violet',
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
    tier: 'gold',
    description:
      'Participated in VESTRA: The Last Market, a live financial trading simulation organized by Shark Sphere. Recognized for sharp decision-making, strategic market analysis, and teamwork.',
    certificateAsset: '/assets/certificates/vestra-certificate.jpg',
    certificateCaption: 'Original Certificate — VESTRA: The Last Market (Team MARKET BULLS)',
  },
  {
    id: 'worldquant-gold',
    category: 'competition',
    title: 'WorldQuant BRAIN Challenge — Gold Level',
    organization: 'WorldQuant BRAIN',
    badge: 'Gold Level',
    tier: 'gold',
    collectionGroup: 'worldquant',
    description:
      'Certificate of Accomplishment for reaching Gold Level in the WorldQuant Challenge, authorized by Chief Strategy Officer Nitish Maini.',
    certificateAsset: '/assets/certificates/worldquant-gold.jpg',
    certificateCaption: 'WorldQuant BRAIN — Gold Level Certificate of Accomplishment',
  },
  {
    id: 'worldquant-silver',
    category: 'competition',
    title: 'WorldQuant BRAIN Challenge — Silver Level',
    organization: 'WorldQuant BRAIN',
    badge: 'Silver Level',
    tier: 'silver',
    collectionGroup: 'worldquant',
    description:
      'Certificate of Accomplishment for reaching Silver Level in the WorldQuant Challenge.',
    certificateAsset: '/assets/certificates/worldquant-silver.jpg',
    certificateCaption: 'WorldQuant BRAIN — Silver Level Certificate of Accomplishment',
  },
  {
    id: 'worldquant-bronze',
    category: 'competition',
    title: 'WorldQuant BRAIN Challenge — Bronze Level',
    organization: 'WorldQuant BRAIN',
    badge: 'Bronze Level',
    tier: 'bronze',
    collectionGroup: 'worldquant',
    description:
      'Certificate of Accomplishment for reaching Bronze Level in the WorldQuant Challenge.',
    certificateAsset: '/assets/certificates/worldquant-bronze.jpg',
    certificateCaption: 'WorldQuant BRAIN — Bronze Level Certificate of Accomplishment',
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
