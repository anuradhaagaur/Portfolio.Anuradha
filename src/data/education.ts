import type { CommunityInvolvement, EducationStage } from '../types/portfolio';

export const EDUCATION_TIMELINE: EducationStage[] = [
  {
    id: 'sapphire',
    stageOrder: 'STAGE 01',
    institution: 'Sapphire International School',
    degreeOrLevel: 'Foundational Schooling',
    status: 'Completed',
    highlights: [
      'Early academic foundation in science, mathematics, and student leadership activities.',
    ],
    linkedAchievementTitles: [
      'Science Exhibition — Accident Prevention on Mountain Roads',
      'Third Position — SilverZone Science Olympiad',
      'Excellence Medal — International English Olympiad (IEO)',
    ],
  },
  {
    id: 'gaurs',
    stageOrder: 'STAGE 02',
    institution: 'Gaurs International School',
    degreeOrLevel: 'Secondary & Senior Secondary Schooling',
    status: 'Completed',
    highlights: [
      'Combined top-ranked academics with prefectship and national recognition opportunities.',
    ],
    linkedAchievementTitles: [
      'School Prefect — Grade IX',
      'Class Topper & Third School Topper — Grade IX',
      'Academic Excellence Award — Grade X',
      'National Recognition Program — Meet with Former President Pranab Mukherjee & Kirti Azad',
    ],
  },
  {
    id: 'nst-adypu',
    stageOrder: 'STAGE 03',
    institution: 'Newton School of Technology, ADYPU',
    degreeOrLevel: 'B.Tech — Computer Science and Engineering',
    location: 'Pune, India',
    status: 'First Year Undergraduate (Current)',
    periodNote: 'Academic Year 2026–27 · Graduation year omitted until officially confirmed',
    highlights: [
      'Building applied AI, full-stack, and automation systems across hackathons and open-source sprints.',
      'Active member of NST Developer’s Club, Shark Sphere (E-Cell), and IRIS Robotics Club.',
    ],
    linkedAchievementTitles: [
      'Automation Challenge — 1st Place (19/20) & Best Workflow (with Shyamli Bakale)',
      'NST Vanguards — Third Position (Team Syndicate IX · SURAAG AI)',
      'Smart India Hackathon — Internal Hackathon Selection',
      'Hacktoberfest Campus Event Organizer',
      'VESTRA: The Last Market (Team MARKET BULLS)',
      'WorldQuant BRAIN (Gold, Silver & Bronze Levels)',
      '#BuiltWithSerpApi Showcase Feature (TravelMind.AI)',
    ],
  },
];

export const COMMUNITY_INVOLVEMENTS: CommunityInvolvement[] = [
  {
    id: 'nst-dev-club',
    club: "NST Developer's Club",
    role: 'Community Member & Event Organizer',
    domain: 'Software & Open Source',
    description:
      'Active member of the technical development community at Newton School of Technology, collaborating with peers on software engineering craft and open-source tooling.',
    highlights: [
      'Participated in organizing Hacktoberfest at Newton School of Technology',
      'Contributes to open-source maintenance workflows in S-AI-Projects/exercism-javascript',
      'Explores AI systems, TypeScript tooling, and full-stack prototyping',
    ],
  },
  {
    id: 'shark-sphere',
    club: 'Shark Sphere',
    role: 'Club Member · Entrepreneurship Cell',
    domain: 'Entrepreneurship & Markets',
    description:
      'Member of the Entrepreneurship Club at Newton School of Technology, Pune, connecting product ideation with market strategy and quantitative decision-making.',
    highlights: [
      'Competed in VESTRA: The Last Market live trading simulation (Team MARKET BULLS)',
      'Applies product thinking to concepts like KWIKO and AAVRAN AI (Packwise AI)',
      'Explores venture viability alongside engineering feasibility',
    ],
  },
  {
    id: 'iris-robotics',
    club: 'IRIS',
    role: 'Club Member · Robotics Club',
    domain: 'Robotics & Hardware',
    description:
      'Member of the Robotics Club at Newton School of Technology, exploring how intelligent software intersects with physical sensors, autonomy, and embedded systems.',
    highlights: [
      'Extends early interest in physical-world safety systems (mountain-road accident prevention model)',
      'Bridges real-time sensor logic and decision systems with software engineering',
    ],
  },
];
