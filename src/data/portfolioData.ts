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
  metricBadge: string;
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
  headlineAccent: 'Bridging global supply chains with physical & software systems.',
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
  cvPdfPath: '/assets/aistudio/CV_1aee03e4.pdf',
  portfolioPdfPath: '/assets/aistudio/Blue_Beige_Modern_creative_Portfolio_Presentation_0c4de24f.pdf',
  portraitImage: '/images/truc-portrait.jpg',
  warehouseImage: '/images/logistics-agv.jpg',
};

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'campuses',
    value: '2 Continents',
    label: 'RMIT VN · RMIT AU · Guelph',
    detail: 'Multidisciplinary foundation across Vietnam, Australia, and Canada in Business, Logistics, and Mechanical Engineering.',
    inverted: true,
  },
  {
    id: 'honors',
    value: '5 Honors',
    label: 'National & International Recognition',
    detail: 'Top 19 ASEAN-China-India Youth Leadership Summit, Smart Logistics Datathon & Accessibility Design Finalist, Konica Minolta.',
  },
  {
    id: 'leadership',
    value: '60+ Members',
    label: 'Club & Program Leadership',
    detail: 'Led operations, inter-university tournaments, sponsorships, and modern equipment provisioning at RMIT Tennis Club.',
  },
  {
    id: 'builds',
    value: '4 Flagship Projects',
    label: 'CAD, Computer Vision & Freight',
    detail: 'Delivered physical SolidWorks prototypes, browser computer-vision controllers, circular CPG models, and global freight plans.',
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
    trackLabel: 'Technology Project',
    summary:
      'Led technical product delivery for an interactive computer-vision accessibility and control interface powered by live browser video processing.',
    highlights: [
      'Architected and trained a hand-gesture recognition workflow tailored for low-latency interaction.',
      'Engineered real-time webcam video frame processing directly in the web client.',
      'Mapped recognized hand gestures cleanly to responsive browser navigation and control actions.',
    ],
    outcome: 'Demonstrated touch-free human-computer interaction running natively inside standard web browsers.',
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
      'Supported commercial service administration and structured client quotation workflows for enterprise imaging and workplace solutions.',
    highlights: [
      'Managed and systematically organized customer contracts, technical service forms, and operational reports.',
      'Prepared accurate commercial quotations tailored to client requirements using standardized pricing templates.',
      'Monitored end-to-end quotation status and maintained verifiable audit records across service cycles.',
    ],
    outcome: 'Recognized with the 2026 Professionalism Contributions honor for operational reliability and record accuracy.',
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
      'Directed member growth, inter-university engagement, sponsorships, and athletic infrastructure upgrades for a 60+ member student sports club.',
    highlights: [
      'Managed operations for 60+ active members and partnered with Fulbright University to host inter-campus friendly matches.',
      'Strengthened club brand identity and sourced modern training equipment to elevate weekly practice quality.',
      'Identified sponsorship and partnership opportunities while coordinating internal and external event logistics.',
    ],
    outcome: 'Recognized for Outstanding Contributions to the Success of the RMIT Club Program (2024).',
  },
  {
    id: 'golden-flames',
    index: '04',
    role: 'HR & Support Department Officer',
    organization: 'Golden Flames Competition Club',
    period: '09/2023 – 05/2024',
    track: 'leadership',
    trackLabel: 'Case Competition Operations',
    summary:
      'Managed competitor experience, stakeholder coordination, and member onboarding across flagship university business case competitions.',
    highlights: [
      'HR Department: Ideated team-building programming, aligned with external stakeholders, secured partnerships, and executed event logistics.',
      'Support Department: Hosted counter-pitching coaching sessions and served as liaison between competition judges and finalist candidates.',
      'Refined participant onboarding workflows and elevated service quality throughout multi-round competition stages.',
    ],
    outcome: 'Strengthened judge-to-candidate clarity and streamlined high-pressure competition day execution.',
    image: '/images/leadership-stage.jpg',
    imageAlt: 'Team showcase on stage during university leadership and competition programming',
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
      'Collaborated with international peers to analyze cross-border sustainability and socio-economic challenges through structured dialogue.',
    highlights: [
      'Facilitated alignment across multicultural working groups holding contrasting perspectives.',
      'Co-authored actionable solutions targeting real-world global challenges through consensus-driven problem solving.',
    ],
    outcome: 'Built cross-cultural facilitation discipline directly transferable to international supply chain teams.',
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
      'Supported grassroots youth fundraising and direct material distribution initiatives for underserved communities.',
    highlights: [
      'Executed community fundraising drives and coordinated educational play activities for local children.',
      'Organized collection, sorting, and direct delivery of books and essential clothing to disadvantaged households.',
    ],
    outcome: 'Developed early hands-on coordination experience across volunteer logistics and community outreach.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tbwc-prototype',
    index: '01',
    title: 'Teddy Bear Wheelchair (TBWC Prototype Design)',
    shortTitle: 'Teddy Bear Wheelchair',
    category: 'engineering',
    categoryLabel: 'Mechanical Engineering & Accessibility',
    metricBadge: '2026 Competition Finalist',
    role: 'Aesthetic & Launching Mechanism Design Lead',
    period: '2025 – 2026',
    summary:
      'Engineered an inclusive prototype robot and launching mechanism centered on sustainability and stigma-free everyday mobility.',
    highlights: [
      'Led aesthetic industrial styling alongside mechanical Launching Mechanism Design and Construction.',
      'Anchored the chassis visual language around "The future in sustainability" using botanical contrast elements.',
      'Deliberately removed isolating priority symbols so mobility equipment blends naturally into everyday spaces.',
    ],
    challenge:
      'Conventional assistive prototypes frequently emphasize clinical utility or conspicuous priority markings that socially separate users.',
    approach:
      'Combined structural CAD iteration and hands-on physical assembly during mechanical engineering exchange at the University of Guelph to pair an integrated launching mechanism with an affirming, everyday silhouette.',
    impact:
      'Selected as a Finalist in the Accessibility Design Competition 2026 for bridging mechanical reliability with dignified inclusive design.',
    tools: ['SolidWorks', 'Mechanical Prototyping', 'Inclusive Industrial Design', 'Sensors & Actuators'],
    image: '/images/tbwc-prototype.jpg',
    imageAlt: 'Four-angle prototype views of the Teddy Bear Wheelchair mechanical build and launching mechanism',
    externalUrl: 'https://rmiteduau-my.sharepoint.com/:f:/g/personal/s3980826_rmit_edu_vn/IgCYyMsdxaSbQI5h-GvvhK6CAawMO1nkUrC0jhrmDRkblIk?e=bgq39o',
    externalLabel: 'Open Prototype Folder',
  },
  {
    id: 'sustainotrio',
    index: '02',
    title: 'Sustainotrio — Circular 0% Beverage Venture',
    shortTitle: 'Sustainotrio',
    category: 'sustainability',
    categoryLabel: 'Circular Economy & Product Strategy',
    metricBadge: 'Top 19 Regional Summit',
    role: 'Business Model & Circular Supply Strategist',
    period: '2025',
    summary:
      'Pitched a commercially viable circular-economy beverage model crafting 0% alcohol beer from upcycled food waste.',
    highlights: [
      'Ranked Top 19 at the ASEAN-China-India Youth Leadership Summit 2025.',
      'Designed an upcycled input pipeline valorizing surplus rice, yeast, and flour.',
      'Structured unit economics, sustainable packaging identity, and regional waste-reduction impact metrics.',
    ],
    challenge:
      'Agricultural and bakery supply chains generate high volumes of starch-rich food waste while regional demand grows for non-alcoholic social beverages.',
    approach:
      'Developed an end-to-end circular venture blueprint connecting food processors with brewing fermentation partners, paired with distinctive swan-emblem retail packaging.',
    impact:
      'Earned Top 19 recognition across ASEAN, China, and India cohorts at the 2025 Youth Leadership Summit.',
    tools: ['Circular Supply Chains', 'Go-To-Market Modeling', 'Canva Packaging Concept', 'Cross-Regional Pitch'],
    image: '/images/sustainotrio-cans.jpg',
    imageAlt: 'Sustainotrio 0% alcohol circular beverage aluminum can packaging concept',
    externalUrl: 'https://www.canva.com/design/DAGsqaO4AWM/a6xvCyxC6zhHmSdRJGaqSg/view?utm_content=DAGsqaO4AWM&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h6e0273b114',
    externalLabel: 'View Pitch Deck',
  },
  {
    id: 'acai-transportation',
    index: '03',
    title: 'Açaí — Domestic & International Freight Plan',
    shortTitle: 'Açaí Transportation Plan',
    category: 'logistics',
    categoryLabel: 'Supply Chain & Freight Logistics',
    metricBadge: 'Cold-Chain Network Plan',
    role: 'Freight & Network Rationalization Analyst',
    period: '2025 – 2026',
    summary:
      'Evaluated and engineered domestic and cross-border freight routing strategies to rationalize cold-chain organic açaí distribution.',
    highlights: [
      'Formulated integrated domestic and international freight plans supporting perishable superfruit SKUs.',
      'Applied structured multi-criteria assessment frameworks to compare modal splits and carrier options.',
      'Rationalized transit lanes, carton packaging formats, and hub handoffs to reduce landed logistics cost.',
    ],
    challenge:
      'Organic açaí juice and frozen sorbet lines require tight temperature discipline and cost-effective consolidation across long-haul international lanes.',
    approach:
      'Assessed cartonized juice vs. frozen sorbet tub handling constraints alongside carrier lead times, customs checkpoints, and network rationalization trade-offs.',
    impact:
      'Delivered an actionable freight governance blueprint optimizing corridor reliability and end-to-end supply chain efficiency.',
    tools: ['Freight Network Analysis', 'Cold-Chain Packaging', 'SAP C4C Concepts', 'Excel Cost Modeling'],
    image: '/images/acai-freight.jpg',
    imageAlt: 'Acai organic juice freight carton and Armazem Acai sorbet product packaging lineup',
    externalUrl: 'https://rmiteduau-my.sharepoint.com/:f:/g/personal/s3980826_rmit_edu_vn/IgDgDZtzg4vGTZVk05_FcdGxAQ-_Zz8ErW9Ggx7EHQqYrFI?e=xLfeFO',
    externalLabel: 'Open Freight Plan Files',
  },
  {
    id: 'gesture-browser-controller',
    index: '04',
    title: 'Real-Time Hand-Gesture Browser Controller',
    shortTitle: 'Gesture Browser Control',
    category: 'tech',
    categoryLabel: 'Computer Vision & Web Product',
    metricBadge: 'Real-Time Webcam Pipeline',
    role: 'Project Leader, Neo Culture Club',
    period: '07/2026 – 09/2026',
    summary:
      'Built and shipped an accessible hand-gesture recognition pipeline translating live webcam input into direct browser commands.',
    highlights: [
      'Designed gesture classification states calibrated for stable real-time recognition.',
      'Processed live webcam frames with low-overhead frame sampling directly in browser sessions.',
      'Executed mapped gestures cleanly as interactive browser control triggers.',
    ],
    challenge:
      'Touchless web navigation demands consistent gesture detection without specialized depth hardware or sluggish response lag.',
    approach:
      'Led a student project team from recognition logic through live webcam stream integration and browser event dispatch.',
    impact:
      'Delivered a working browser-native prototype expanding hands-free interaction workflows for student tech showcases.',
    tools: ['Computer Vision', 'Real-Time Video Stream', 'Browser APIs', 'Technical Project Leadership'],
    image: '/images/logistics-agv.jpg',
    imageAlt: 'Automated guided warehouse logistics robotics environment',
  },
];

export const EDUCATION: EducationMilestone[] = [
  {
    id: 'rmit-double-major',
    index: '01',
    period: '2026 – Present',
    institution: 'RMIT University Vietnam',
    location: 'Ho Chi Minh City',
    program: 'Double Major: Supply Chain Logistics & Global Business',
    detail:
      'Synthesizing operational network engineering with international market strategy and enterprise decision-making (2023 – 2027 Expected Graduation).',
  },
  {
    id: 'guelph-exchange',
    index: '02',
    period: '07/2025 – 12/2025',
    institution: 'University of Guelph',
    location: 'Ontario, Canada',
    program: 'Exchange Program in Mechanical Engineering',
    detail:
      'Completed hands-on mechanical design coursework, CAD fabrication, and collaborative robotics prototyping (TBWC).',
  },
  {
    id: 'rmit-australia',
    index: '03',
    period: '03/2025 – 06/2025',
    institution: 'RMIT University Australia',
    location: 'Melbourne, Australia',
    program: 'Supply Chain & Logistics Exchange',
    detail:
      'Expanded technical fluency across automated warehousing, global freight networks, and enterprise logistics systems.',
  },
  {
    id: 'rmit-global-business',
    index: '04',
    period: '2023 – 2024',
    institution: 'RMIT University Vietnam',
    location: 'Ho Chi Minh City',
    program: 'Bachelor of Business — Global Business Foundations',
    detail:
      'Built quantitative foundations in international commerce, stakeholder negotiation, and cross-cultural management.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'cad-design',
    index: '01',
    title: 'Software & CAD Design',
    summary:
      'Conceptualizing and modeling mechanical assemblies, layouts, and visual communication assets aligned with user-centric functionality.',
    tools: ['SolidWorks', 'AutoCAD', 'Canva', 'Prototype Construction'],
  },
  {
    id: 'data-analysis',
    index: '02',
    title: 'Data & Supply Analytics',
    summary:
      'Gathering, structuring, and analyzing operational and logistics datasets to uncover bottlenecks and support cost-rationalized decisions.',
    tools: ['Excel Modeling', 'Data Analysis', 'Freight Evaluation', 'Pricing Templates'],
  },
  {
    id: 'enterprise-systems',
    index: '03',
    title: 'Enterprise & Office Stack',
    summary:
      'Executing cloud-based CRM workflows, commercial quotation governance, and cross-functional documentation across enterprise tools.',
    tools: ['SAP C4C', 'Microsoft Office (M365)', 'Contract & Record Control', 'Quotation Tracking'],
  },
  {
    id: 'languages-soft',
    index: '04',
    title: 'Languages & Execution',
    summary:
      'Communicating clearly across multicultural engineering, competition, and administrative teams under tight timelines.',
    tools: ['Vietnamese (Native)', 'English (IELTS 6.5)', 'French (Beginner)', 'Stakeholder Alignment & Multi-tasking'],
  },
];

export const PRIZES: PrizeItem[] = [
  {
    id: 'datathon-2026',
    index: '01',
    year: '2026',
    title: 'Finalist — Smart Logistics Datathon',
    issuer: 'Logistics & Supply Chain Competition',
    context: 'Recognized for data-backed freight routing and operational optimization strategy.',
  },
  {
    id: 'accessibility-2026',
    index: '02',
    year: '2026',
    title: 'Finalist — Accessibility Design Competition',
    issuer: 'Inclusive Engineering Showcase',
    context: 'Awarded for the Teddy Bear Wheelchair (TBWC) launching mechanism and stigma-free industrial design.',
  },
  {
    id: 'konica-2026',
    index: '03',
    year: '2026',
    title: 'Professionalism Contributions',
    issuer: 'Konica Minolta Business Solutions Vietnam',
    context: 'Honored during Service Admin Internship for contract governance and quotation precision.',
  },
  {
    id: 'aciy-2025',
    index: '04',
    year: '2025',
    title: 'Top 19 — ASEAN-China-India Youth Leadership Summit',
    issuer: 'ACI Youth Leadership Summit',
    context: 'Recognized for the Sustainotrio 0% circular-economy beverage model crafted from upcycled food waste.',
  },
  {
    id: 'rmit-club-2024',
    index: '05',
    year: '2024',
    title: 'Outstanding Contributions to the RMIT Club Program',
    issuer: 'RMIT University Student Life',
    context: 'Recognized for growing student engagement, equipment provisioning, and inter-university partnerships.',
  },
];
