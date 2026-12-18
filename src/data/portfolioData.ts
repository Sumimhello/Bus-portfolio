export type ExperienceTrack = 'all' | 'industry' | 'leadership';

export type ProjectCategory = 'all' | 'engineering' | 'sustainability' | 'logistics' | 'tech';

export interface ImpactMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
  inverted?: boolean;
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  period: string;
  track: Exclude<ExperienceTrack, 'all'>;
  trackLabel: string;
  summary: string;
  highlights: string[];
  outcome: string;
  image?: string;
  imageAlt?: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  metricBadge?: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  challenge: string;
  approach: string;
  impact: string;
  tools: string[];
  image: string;
  imageAlt: string;
  externalUrl?: string;
  externalLabel?: string;
}

export interface EducationMilestone {
  id: string;
  index: string;
  period: string;
  institution: string;
  location: string;
  program: string;
  detail: string;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  summary: string;
  tools: string[];
}

export interface PrizeItem {
  id: string;
  index: string;
  year: string;
  title: string;
  issuer: string;
  context: string;
}

export const PROFILE = {
  fullName: 'Nguyen Thi Nha Truc',
  brandWordmark: 'Truc.Nguyen',
  kicker: 'Supply Chain & Logistics · Global Business · Mechanical Engineering',
  headlineTop: 'Nguyen Thi Nha Truc',
  headlineAccent: 'Bridging global supply chains with smart logistics technology',
  bioLead:
    'Final-year Bachelor of Business student specializing in Supply Chain & Logistics at RMIT University, enriched by Mechanical Engineering exchange studies at the University of Guelph.',
  bioSub:
    'Passionate about entrepreneurship, sustainable industrial systems, and building technology-driven products from CAD prototypes to real-world operations.',
  email: 'truc.nguyen.30062004@gmail.com',
  academicEmail: 's3980826@rmit.edu.vn',
  phone: '+84 975 537 220',
  phoneRaw: '+84975537220',
  location: 'District 10, Ho Chi Minh City, Vietnam',
  dateOfBirth: '30/06/2004',
  linkedin: 'https://www.linkedin.com/in/truc-nguyen-10a2962a5/',
  cvPdfPath: '/assets/aistudio/CV_db2957d4.pdf',
  portfolioPdfPath: '/assets/aistudio/Portfolio_e0c9b009.pdf',
  portraitImage: '/images/truc-portrait-cutout.png',
  warehouseImage: '/images/logistics-agv.jpg',
};

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'campuses',
    value: '3 Continents',
    label: 'RMIT VN · RMIT AU · Guelph',
    detail: 'Multidisciplinary foundation across Vietnam, Australia, and Canada in Business, Logistics, and Mechanical Engineering.',
    inverted: true,
  },
  {
    id: 'honors',
    value: '3 Honors',
    label: 'National & International Recognition',
    detail: 'Top 19 ASEAN-China-India Youth Leadership Summit, Smart Logistics Datathon & Accessibility Design Finalist.',
  },
  {
    id: 'leadership',
    value: '60+ Members',
    label: 'Club & Program Leadership',
    detail: 'Led operations, inter-university tournaments, and modern equipment provisioning at RMIT Tennis Club.',
  },
  {
    id: 'builds',
    value: '3 Flagship Projects',
    label: 'CAD, Computer Vision & CPG',
    detail: 'Delivered physical SolidWorks prototypes, browser computer-vision controllers, and circular CPG models.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'neo-culture-club',
    index: '01',
    role: 'Project Leader',
    organization: 'Neo Culture Club',
    period: '07/2026 – 09/2026',
    track: 'industry',
    trackLabel: 'Technology Department',
    summary:
      'Led technical product delivery for an interactive computer-vision accessibility and control interface powered by live browser video processing',
    highlights: [
      'Architected and trained a hand-gesture recognition workflow tailored for low-latency interaction',
      'Engineered real-time webcam video frame processing directly in the web client',
      'Mapped recognized hand gestures cleanly to responsive browser navigation and control actions',
    ],
    outcome: 'Demonstrated touch-free human-computer interaction running natively inside standard web browsers',
  },
  {
    id: 'konica-minolta',
    index: '02',
    role: 'Service Admin Intern',
    organization: 'Konica Minolta Business Solutions Vietnam',
    period: '04/2026 – 07/2026',
    track: 'industry',
    trackLabel: 'Enterprise Operations',
    summary:
      'Supported commercial service administration and structured client quotation workflows',
    highlights: [
      'Managed and systematically organized customer contracts, technical service forms, and operational reports',
      'Prepared accurate commercial quotations tailored to client requirements using standardized pricing templates',
      'Monitored end-to-end quotation status and maintained verifiable audit records across service cycles',
    ],
    outcome: 'Honored with the 2026 Professional Award in recognition of outstanding contributions and value',
  },
  {
    id: 'rmit-tennis-club',
    index: '03',
    role: 'Vice President',
    organization: 'RMIT Tennis Club',
    period: '07/2024 – 05/2025',
    track: 'leadership',
    trackLabel: 'Club Governance',
    summary:
      'Directed member growth, inter-university engagement, sponsorships, and infrastructure upgrades for a 60+ member student sports club',
    highlights: [
      'Managed operations for 60+ active members and partnered with Fulbright University to host inter-campus friendly matches',
      'Strengthened club brand identity and sourced modern training equipment to elevate weekly practice quality',
      'Identified sponsorship and partnership opportunities while coordinating internal and external event logistics',
    ],
    outcome: 'Recognized for Outstanding Contributions to the Success of the RMIT Club Program (2024)',
  },
  {
    id: 'golden-flames',
    index: '04',
    role: 'HR & Support Department',
    organization: 'Golden Flames Competition Club',
    period: '09/2023 – 05/2024',
    track: 'leadership',
    trackLabel: 'Competition Operations',
    summary:
      'Managed competitor experience, stakeholder coordination, and member onboarding',
    highlights: [
      'HR Department: Ideated team-building programming, aligned with external stakeholders, secured partnerships, and executed event logistics',
      'Support Department: Hosted counter-pitching coaching sessions and served as liaison between competition judges and finalist candidates',
      'Refined participant onboarding workflows and elevated service quality throughout multi-round competition stages',
    ],
    outcome: 'Strengthened judge-to-candidate clarity and streamlined high-pressure competition day execution',
  },
  {
    id: 'global-leadership',
    index: '05',
    role: 'Representative',
    organization: 'Global Leadership Program',
    period: '10/2023 – 10/2024',
    track: 'leadership',
    trackLabel: 'Cross-Cultural Leadership',
    summary:
      'Collaborated with international peers to analyze cross-border sustainability and socio-economic challenges through structured dialogue',
    highlights: [
      'Facilitated alignment across multicultural working groups holding contrasting perspectives',
      'Co-authored actionable solutions targeting real-world global challenges through consensus-driven problem solving',
    ],
    outcome: 'Formulated actionable solutions to key business challenges and successfully pitched recommendations to clients',
  },
  {
    id: 'red-phoenix-flower',
    index: '06',
    role: 'Campaign Volunteer',
    organization: 'Red Phoenix Flower Campaign',
    period: '07/2022 – 10/2022',
    track: 'leadership',
    trackLabel: 'Community Impact',
    summary:
      'Supported grassroots youth fundraising and direct material distribution initiatives for underserved communities',
    highlights: [
      'Executed community fundraising drives and coordinated educational play activities for local children',
      'Organized collection, sorting, and direct delivery of books and essential clothing to disadvantaged households',
    ],
    outcome: 'Developed early hands-on coordination experience across volunteer logistics and community outreach',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tbwc-prototype',
    index: '01',
    title: 'Teddy Bear Wheelchair',
    shortTitle: 'Teddy Bear Wheelchair',
    category: 'engineering',
    categoryLabel: 'Mechanical Engineering & Accessibility',
    role: 'Aesthetic & Launching Mechanism Design',
    period: '2025 – 2026',
    summary:
      'Engineered an inclusive prototype robot and launching mechanism centered on sustainability and stigma-free everyday mobility',
    highlights: [
      'Led aesthetic industrial styling alongside mechanical Launching Mechanism Design and Construction',
      'Anchored the chassis visual language around "The future in sustainability" using botanical contrast elements',
      'Deliberately removed isolating priority symbols so mobility equipment blends naturally into everyday spaces',
    ],
    challenge:
      'Conventional assistive prototypes frequently emphasize clinical utility or conspicuous priority markings that socially separate users',
    approach:
      'Combined structural CAD iteration and hands-on physical assembly to pair an integrated launching mechanism with an affirming, everyday silhouette',
    impact:
      'The wheelchair system successfully traveled in a straight line, stopped upon encountering an obstacle, and automatically reversed. The mechanism also successfully deployed once it reached the designated location with dignified inclusive design',
    tools: ['SolidWorks', 'Mechanical Prototyping', 'Inclusive Industrial Design', 'Sensors & Actuators'],
    image: '/images/tbwc-prototype.jpg',
    imageAlt: 'Four-angle prototype views of the Teddy Bear Wheelchair mechanical build and launching mechanism',
    externalUrl: 'https://canva.link/teddybear-wheelchair',
    externalLabel: 'Open Prototype Folder',
  },
  {
    id: 'sustainotrio',
    index: '02',
    title: 'Sustainotrio',
    shortTitle: 'Sustainotrio',
    category: 'sustainability',
    categoryLabel: 'Circular Economy Strategy',
    role: 'Business Model',
    period: '2025',
    summary:
      'Pitched a commercially viable circular-economy beverage model crafting 0% alcohol beer from upcycled food waste',
    highlights: [
      'Established partnerships between restaurant chains and schools to redirect surplus ingredients into production, creating an integrated and sustainable ecosystem',
      'Designed an upcycled input pipeline valorizing surplus rice, yeast, and flour',
      'Structured unique economics, sustainable packaging identity, and regional waste-reduction impact metrics',
    ],
    challenge:
      'Agricultural and bakery supply chains generate high volumes of starch-rich food waste while regional demand grows for non-alcoholic social beverages',
    approach:
      'Developed an end-to-end circular venture blueprint connecting food processors with brewing fermentation partners, paired with distinctive swan-emblem retail packaging',
    impact:
      'Earned Top 19 recognition across ASEAN, China, and India cohorts at the 2025 Youth Leadership Summit',
    tools: ['Circular Supply Chains', 'Go-To-Market Modeling', 'Canva Packaging Concept', 'Cross-Regional Pitch'],
    image: '/images/sustainotrio-cans.jpg',
    imageAlt: 'Sustainotrio 0% alcohol circular beverage aluminum can packaging concept',
    externalUrl: 'https://www.canva.com/design/DAGsqaO4AWM/a6xvCyxC6zhHmSdRJGaqSg/view?utm_content=DAGsqaO4AWM&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h6e0273b114',
    externalLabel: 'View Pitch Deck',
  },
  {
    id: 'lobot-platform',
    index: '03',
    title: 'LoBot',
    shortTitle: 'LoBot',
    category: 'logistics',
    categoryLabel: 'Predictive Energy & Freight Procurement',
    role: 'Research & Development',
    period: '2025 – 2026',
    summary:
      'Predictive analytics platform optimizing freight procurement, fuel surcharge hedging, and TMS routing amid energy price volatility',
    highlights: [
      'Delivered 1–10-year Brent crude oil and global electricity tariff forecasts across three scenarios, driven by eight dynamic price factors',
      'Combines normalized benchmark pipelines and Fuel Levy modeling with LSTM, Temporal Fusion Transformers, XGBoost, and Bayesian Neural Networks',
      'Triggers proactive 3PL and shipper recommendations on projected 10–15% fuel surges to calibrate surcharges, lock freight rates, pre-purchase fuel',
    ],
    challenge:
      'Energy inputs are the largest operating cost in logistics, directly driving volatile road Fuel Surcharges (FSC) and maritime Bunker Adjustment Factors (BAF) that erode carrier margins and cause severe budget variances',
    approach:
      'Paired structural data analytics with an autonomous predictive AI loop: web search → analyze → conclude → recommendation',
    impact:
      'Commercialized as an Energy-as-a-Service (EaaS) decision engine featuring interactive time-horizon controls, scenario stress-testing, dynamic charts, and CSV/PNG exports so logistics leaders act ahead of energy shocks',
    tools: ['LSTM & TFT', 'XGBoost & Bayesian NN', 'Fuel Levy & BAF Modeling', 'TMS / EaaS Integration'],
    image: '/images/logistics-agv.jpg',
    imageAlt: 'LoBot predictive energy trajectory and freight fuel levy forecast dashboard schematic',
    externalUrl:
      'https://tecnoindicator.lobotllc.workers.dev/?fbclid=IwY2xjawWRr5BleHRuA2FlbQIxMABwZG9mBWJyaWQRMGg4aElRM1I1OHVpQmRGdW9zcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEfZjtebtwbtpswQ7DBEg05WnqQ3Y0mUvtg07rEGG7DJNrEBT2SyGyYlfr9Bcw_aem_oZLEF9te9gxBONLThClkqw',
    externalLabel: 'Open LoBot Platform',
  },
  {
    id: 'gesture-browser-controller',
    index: '04',
    title: 'HandNav',
    shortTitle: 'Gesture Browser Control',
    category: 'tech',
    categoryLabel: 'Computer Vision & Hand-Free',
    role: 'Project Leader, Neo Culture Club',
    period: '07/2026 – 09/2026',
    summary:
      'Built and shipped an accessible hand-gesture recognition pipeline translating live webcam input into direct browser commands',
    highlights: [
      'Designed gesture classification states calibrated for stable real-time recognition',
      'Processed live webcam frames with low-overhead frame sampling directly in browser sessions',
      'Executed mapped gestures cleanly as interactive browser control triggers',
    ],
    challenge:
      'Touchless web navigation demands consistent gesture detection without specialized depth hardware or sluggish response lag',
    approach:
      'Led a student project team from recognition logic through live webcam stream integration and browser event dispatch',
    impact:
      'Delivered a working browser-native prototype expanding hands-free interaction workflows for student tech showcases',
    tools: ['Computer Vision', 'Real-Time Video Stream', 'Browser APIs'],
    image: '/assets/aistudio/Screenshot_2026-12-12_164029_a885a190.png',
    imageAlt: 'NEO HandNav live webcam hand-landmark tracking and browser gesture control interface',
    externalUrl: 'https://github.com/rmit-nct/NeoHandNav',
    externalLabel: 'Open GitHub',
  },
];

export const EDUCATION: EducationMilestone[] = [
  {
    id: 'rmit-double-major',
    index: '01',
    period: '2023 – Present',
    institution: 'RMIT University Vietnam',
    location: 'Ho Chi Minh City',
    program: 'Bachelor of Business - Supply Chain & Logistics',
    detail:
      'Synthesizing operational network engineering with international market strategy and enterprise decision-making',
  },
  {
    id: 'guelph-exchange',
    index: '02',
    period: '07/2025 – 12/2025',
    institution: 'University of Guelph',
    location: 'Toronto, Canada',
    program: 'Exchange Program in Mechanical Engineering',
    detail:
      'Completed hands-on mechanical design coursework, CAD fabrication, and collaborative robotics prototyping',
  },
  {
    id: 'rmit-australia',
    index: '03',
    period: '03/2025 – 06/2025',
    institution: 'RMIT University Australia',
    location: 'Melbourne, Australia',
    program: 'Supply Chain & Logistics Exchange',
    detail:
      'Expanded technical fluency across data analytics, global freight networks, and enterprise logistics technology systems.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'cad-design',
    index: '01',
    title: 'Software & CAD Design',
    summary:
      'Conceptualizing and modeling mechanical assemblies, layouts, and visual communication assets aligned with user-centric functionality.',
    tools: ['SolidWorks', 'AutoCAD', 'MATLAB', 'VSCode'],
  },
  {
    id: 'data-analysis',
    index: '02',
    title: 'Data & Supply Analytics',
    summary:
      'Gathering, structuring, and analyzing operational and logistics datasets to uncover bottlenecks and support cost-rationalized decisions.',
    tools: ['Excel', 'Data Analysis', 'Python'],
  },
  {
    id: 'enterprise-systems',
    index: '03',
    title: 'Enterprise',
    summary:
      'Executing cloud-based CRM workflows, commercial quotation governance, and cross-functional documentation across enterprise tools.',
    tools: ['SAP C4C', 'Microsoft Office (365)', 'Multi-tasking', 'Communication'],
  },
  {
    id: 'languages-soft',
    index: '04',
    title: 'Languages',
    summary:
      'Communicating clearly across multicultural engineering and administrative teams',
    tools: ['Vietnamese (Native)', 'English (IELTS 6.5)', 'French (Beginner)'],
  },
];

export const PRIZES: PrizeItem[] = [
  {
    id: 'datathon-2026',
    index: '01',
    year: '2026',
    title: 'Finalist — Smart Logistics Datathon',
    issuer: 'Logistics & Supply Chain Competition in HongKong',
    context: 'Recognized for identifying bottlenecks within AIS datasets and operational optimization strategy',
  },
  {
    id: 'accessibility-2026',
    index: '02',
    year: '2026',
    title: 'Finalist — Accessibility Design Competition',
    issuer: 'RMIT ADC Competition',
    context: 'Awarded for the design of an automated wheelchair for people with disabilities',
  },
  {
    id: 'konica-2026',
    index: '03',
    year: '2026',
    title: 'Professionalism Contributions',
    issuer: 'Konica Minolta Business Solutions Vietnam',
    context: 'Honored during Service Admin Internship for proposing valuable process improvements',
  },
  {
    id: 'aciy-2025',
    index: '04',
    year: '2025',
    title: 'Top 19 — ASEAN-China-India Youth Leadership Summit',
    issuer: 'ACI Youth Leadership Summit',
    context: 'Recognized for the 0% alcoholic beverage circular-economy beverage model crafted from upcycled food waste',
  },
  {
    id: 'rmit-club-2024',
    index: '05',
    year: '2024',
    title: 'Outstanding Contributions',
    issuer: 'RMIT University Student Life',
    context: 'Recognized for growing student engagement, equipment provisioning, and inter-university partnerships',
  },
];
