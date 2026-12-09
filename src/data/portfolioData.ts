export type PageRoute = 'home' | 'projects' | 'contact';

export interface ExperienceItem {
  id: string;
  badge: string;
  organization: string;
  role: string;
  period: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  detail?: string;
  period?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export type ProjectPreviewVariant =
  | 'b2c'
  | 'aivideo'
  | 'pmpml'
  | 'pribeauty'
  | 'stitch'
  | 'promptmesh';

export interface ProjectItem {
  id: string;
  name: string;
  shortName: string;
  domainLabel: string;
  description: string;
  fullSummary: string;
  role: string;
  year: string;
  tags: string[];
  searchKeywords: string;
  primaryActionLabel: string;
  secondaryActionLabel: string;
  previewVariant: ProjectPreviewVariant;
  featured: boolean;
  highlights: string[];
  stack: string[];
  liveUrl: string;
  repoUrl: string;
}

export interface PositioningDomain {
  id: 'top' | 'bottom' | 'left' | 'right';
  label: string;
  summary: string;
}

export const PROFILE = {
  initials: 'SP',
  name: 'Shubham Pawar',
  roleLine: 'Product Engineer | AI Engineer | IIT Madras',
  email: 'shubhampawariitm00@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/shubhampawar27/',
  linkedinHandle: '/in/shubhampawar27',
  behanceUrl: 'https://www.behance.net/samuiuxdesign',
  calendlyUrl: 'https://calendly.com',
  commitCount2026: '1,482 commits in 2026',
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'iitm',
    badge: 'IIT',
    organization: 'Indian Institute of Technology Madras',
    role: 'Product Development Intern · RBG Labs',
    period: 'Oct 2026 — Present',
  },
  {
    id: 'lollypop',
    badge: 'L',
    organization: 'Lollypop Design Studio',
    role: 'UX Designer Intern · Chennai, India',
    period: 'Jun 2026 — Oct 2026',
  },
  {
    id: 'freelance',
    badge: 'FL',
    organization: 'Freelance',
    role: 'UI/UX & Brand Designer · Early-stage Products',
    period: 'Jun 2026 — Oct 2026',
  },
  {
    id: 'ments',
    badge: 'M',
    organization: 'Ments',
    role: 'Business Development Intern · IIT Madras',
    period: 'Feb 2026 — Mar 2026',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Product & Design',
    items: [
      'UI/UX Design',
      'Product Design',
      'User Research',
      'Wireframing',
      'Prototyping',
      'Brand Identity',
      'Design Systems',
    ],
  },
  {
    category: 'AI & Machine Learning',
    items: [
      'Python',
      'Generative AI',
      'Large Language Models',
      'RAG Systems',
      'LangChain',
      'AI Automation',
      'Agentic Workflows',
    ],
  },
  {
    category: 'Engineering',
    items: [
      'API Integration',
      'Product Engineering',
      'Python Development',
      'Automation Workflows',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'iitm-edu',
    institution: 'Indian Institute of Technology Madras',
    period: '2025 — 2029',
  },
  {
    id: 'ctbora',
    institution:
      'Shri Chandmal Tarachand Bora Arts, Science & Commerce College, Shirur',
    detail: '12th — PCM',
  },
];

export const ACHIEVEMENTS: string[] = [
  'Won 3 hackathons',
  'Open-source contributions',
  'Notion Campus Leader',
  'Product development experience at IIT Madras',
];

export const POSITIONING_DOMAINS: PositioningDomain[] = [
  {
    id: 'top',
    label: 'Design Engineer',
    summary:
      'Translating visual systems directly into crisp, accessible, production-grade frontend interfaces.',
  },
  {
    id: 'bottom',
    label: 'Product Design & Research',
    summary:
      'Grounding product bets in user interviews, behavioral flows, and rapid wireframe validation.',
  },
  {
    id: 'left',
    label: 'Backend Architecture',
    summary:
      'Designing resilient APIs, RAG retrieval pipelines, and multi-step agentic automation workflows.',
  },
  {
    id: 'right',
    label: 'Growth & GTM',
    summary:
      'Connecting product positioning, onboarding activation, and founder-led distribution loops.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'b2c-track',
    name: 'B2C Track',
    shortName: 'B2C Track',
    domainLabel: 'b2ctrack.app',
    description:
      'Consumer tracking analytics platform with real-time conversion insights and telemetry.',
    fullSummary:
      'B2C Track streamlines funnel visibility for consumer software teams by combining lightweight event capture with real-time cohort drop-off diagnostics and clean retention reporting.',
    role: 'Product Designer & Frontend Engineer',
    year: '2026',
    tags: ['Product Design', 'Analytics', 'UI/UX'],
    searchKeywords: 'b2c track analytics ui/ux product design conversion telemetry',
    primaryActionLabel: 'Live',
    secondaryActionLabel: 'Code',
    previewVariant: 'b2c',
    featured: true,
    highlights: [
      'Designed zero-noise conversion funnels reducing time-to-insight for growth teams.',
      'Built modular dashboard primitives with strict tabular alignment and sub-second filtering.',
      'Structured session event inspection views for immediate anomaly triage.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Event Telemetry'],
    liveUrl: 'https://www.behance.net/samuiuxdesign',
    repoUrl: 'https://github.com',
  },
  {
    id: 'ai-video-portfolio',
    name: 'AI Video Portfolio',
    shortName: 'AI Video Portfolio',
    domainLabel: 'aivideo.portfolio',
    description:
      'Interactive generative AI video showcase utilizing agentic workflows and automated synthesis.',
    fullSummary:
      'An experimental generative media pipeline that pairs script segmentation with retrieval-augmented visual prompting and automated timeline assembly.',
    role: 'AI Engineer & Creator',
    year: '2026',
    tags: ['Generative AI', 'Python', 'LLMs'],
    searchKeywords: 'ai video portfolio generative llm rag python agentic workflow',
    primaryActionLabel: 'Live',
    secondaryActionLabel: 'Code',
    previewVariant: 'aivideo',
    featured: true,
    highlights: [
      'Orchestrated multi-step prompt synthesis and scene pacing with structured LLM outputs.',
      'Built a RAG-backed reference index to maintain visual continuity across generated shots.',
      'Exposed an interactive preview gallery to inspect prompts, latency, and synthesis stages.',
    ],
    stack: ['Python', 'LangChain', 'RAG Pipeline', 'Generative Video'],
    liveUrl: 'https://www.behance.net/samuiuxdesign',
    repoUrl: 'https://github.com',
  },
  {
    id: 'pmpml-redesign',
    name: 'PMPML Redesign',
    shortName: 'PMPML Redesign',
    domainLabel: 'pmpml.transit',
    description:
      'Comprehensive UX overhaul of city bus transit ticketing, route discovery, and real-time tracking.',
    fullSummary:
      'Field-researched redesign of Pune’s public bus mobile experience focused on faster QR ticket purchase, clear route transfers, and live arrival confidence for daily commuters.',
    role: 'Lead UX Researcher & Designer',
    year: '2026',
    tags: ['UI/UX Design', 'User Research', 'Transit'],
    searchKeywords: 'pmpml redesign transit ui/ux mobile app figma research bus pune',
    primaryActionLabel: 'Live',
    secondaryActionLabel: 'Case Study',
    previewVariant: 'pmpml',
    featured: false,
    highlights: [
      'Conducted commuter shadowing and usability testing across high-density bus corridors.',
      'Collapsed ticket checkout from 7 taps to 2 taps with offline pass caching.',
      'Clarified route numbers, live stop ETAs, and accessibility contrast for outdoor readability.',
    ],
    stack: ['Figma', 'User Research', 'Design System', 'Mobile UX'],
    liveUrl: 'https://www.behance.net/samuiuxdesign',
    repoUrl: 'https://www.behance.net/samuiuxdesign',
  },
  {
    id: 'pri-beauty-prd',
    name: 'Pri Beauty Studio — Product Requirements Document',
    shortName: 'Pri Beauty Studio — PRD',
    domainLabel: 'PRD: Pri Beauty',
    description:
      'Full product specifications, user stories, acceptance criteria, and system architecture for beauty studio operations.',
    fullSummary:
      'End-to-end Product Requirements Document and clickable wireframes defining dynamic slot scheduling, stylist allocation, service bundles, and checkout flows for a premium salon brand.',
    role: 'Product Manager & UX Architect',
    year: '2026',
    tags: ['Product Management', 'PRD', 'Wireframing'],
    searchKeywords: 'pri beauty studio prd product management documentation wireframing',
    primaryActionLabel: 'Doc',
    secondaryActionLabel: 'Figma',
    previewVariant: 'pribeauty',
    featured: false,
    highlights: [
      'Authored structured user stories, edge-case matrices, and acceptance criteria across 4 user roles.',
      'Defined dynamic slot reservation logic to prevent double-booking across multi-stylist services.',
      'Paired specification tables with annotated low-fidelity and high-fidelity flow wireframes.',
    ],
    stack: ['PRD Architecture', 'Wireframing', 'User Stories', 'System Specs'],
    liveUrl: 'https://www.behance.net/samuiuxdesign',
    repoUrl: 'https://www.behance.net/samuiuxdesign',
  },
  {
    id: 'stitch-studio',
    name: 'Stitch Studio',
    shortName: 'Stitch Studio',
    domainLabel: 'stitch.studio',
    description:
      'Design-to-code component workbench for rapid interface prototyping and design token synchronization.',
    fullSummary:
      'An internal product engineering workbench bridging design tokens, layout primitives, and clean component code generation for fast early-stage product sprints.',
    role: 'Product Engineer',
    year: '2026',
    tags: ['Design Systems', 'TypeScript', 'React'],
    searchKeywords: 'stitch studio design systems typescript react prototyping tokens',
    primaryActionLabel: 'Live',
    secondaryActionLabel: 'Code',
    previewVariant: 'stitch',
    featured: false,
    highlights: [
      'Standardized spacing, radius, and light/dark semantic color tokens in a live preview canvas.',
      'Reduced handoff friction between Figma specifications and production React components.',
      'Built keyboard-first navigation and instant token inspection.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Design Tokens'],
    liveUrl: 'https://www.behance.net/samuiuxdesign',
    repoUrl: 'https://github.com',
  },
  {
    id: 'promptmesh',
    name: 'PromptMesh',
    shortName: 'PromptMesh',
    domainLabel: 'promptmesh.dev',
    description:
      'Multi-agent prompt orchestration and RAG evaluation harness for production LLM workflows.',
    fullSummary:
      'Built at Eclipse Studio to test, version, and benchmark multi-step agentic workflows across retrieval precision, citation faithfulness, and end-to-end execution latency.',
    role: 'AI Systems Engineer',
    year: '2026',
    tags: ['RAG Systems', 'LangChain', 'Python'],
    searchKeywords: 'promptmesh rag systems langchain python llm evaluation agents',
    primaryActionLabel: 'Live',
    secondaryActionLabel: 'Code',
    previewVariant: 'promptmesh',
    featured: false,
    highlights: [
      'Implemented deterministic evaluation suites for chunking strategies and reranker thresholds.',
      'Added trace inspection across tool calls, retrieval scores, and prompt revisions.',
      'Designed to help small AI teams ship reliable agentic automation faster.',
    ],
    stack: ['Python', 'LangChain', 'RAG', 'Agentic Workflows'],
    liveUrl: 'https://www.behance.net/samuiuxdesign',
    repoUrl: 'https://github.com',
  },
];

export interface HeatmapCell {
  week: number;
  day: number;
  level: 0 | 1 | 2 | 3 | 4;
  contributions: number;
  dateLabel: string;
}

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
];

export function generateHeatmapWeeks(): HeatmapCell[][] {
  const weeks: HeatmapCell[][] = [];
  const startDate = new Date(2026, 0, 5); // First Monday of Jan 2026

  for (let w = 0; w < 30; w++) {
    const col: HeatmapCell[] = [];
    for (let d = 0; d < 7; d++) {
      const rand = (w * 7 + d * 13) % 17;
      let level: 0 | 1 | 2 | 3 | 4 = 0;
      if (rand > 13) level = 4;
      else if (rand > 9) level = 3;
      else if (rand > 6) level = 2;
      else if (rand > 3) level = 1;

      const cellDate = new Date(startDate);
      cellDate.setDate(startDate.getDate() + w * 7 + d);
      const monthName = MONTH_NAMES[cellDate.getMonth()] ?? 'Nov';
      const dateLabel = `${monthName} ${cellDate.getDate()}, 2026`;

      col.push({
        week: w,
        day: d,
        level,
        contributions: level * 3,
        dateLabel,
      });
    }
    weeks.push(col);
  }

  return weeks;
}

export const HEATMAP_MONTHS = MONTH_NAMES;
