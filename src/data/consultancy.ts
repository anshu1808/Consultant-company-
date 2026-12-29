import { JobRole, PlacementProof, ProcessStep, ServiceItem } from '../types/consultancy';

export const MEDIA_ASSETS = {
  heroMeeting: {
    src: '/src/assets/images/hero_consultancy_meeting_1798539503783.jpg',
    alt: 'Consultancy partner interviewing a senior candidate across an oak table beside city windows',
  },
  executiveBoardroom: {
    src: '/src/assets/images/service_executive_search_1798539501999.jpg',
    alt: 'Minimalist executive boardroom with brushed oak table and frosted glass partitions',
  },
  consultantReview: {
    src: '/src/assets/images/process_consultant_review_1798539503080.jpg',
    alt: 'Recruitment consultant reviewing structured candidate dossiers beside a laptop',
  },
  placedTeam: {
    src: '/src/assets/images/placements_office_team_1798539502154.jpg',
    alt: 'Three placed professionals walking together through a sunlit glass office corridor',
  },
} as const;

export const KEY_METRICS = [
  {
    value: '14 Days',
    label: 'Median time to deliver a vetted candidate shortlist',
  },
  {
    value: '94%',
    label: 'Candidates still in role 12 months after placement',
  },
  {
    value: '310+',
    label: 'Permanent and executive hires completed since 2022',
  },
  {
    value: '42',
    label: 'Repeat client companies across technology and industry',
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Executive & Leadership Search',
    summary:
      'Confidential headhunting for VP, Director, and C-suite mandates where culture fit, commercial judgement, and verified track records matter more than inbound volume.',
    deliverables: [
      'Competitor talent mapping within 5 business days',
      'Structured competency & reference interviews',
      'Direct compensation benchmarking and offer mediation',
    ],
    turnaround: 'First shortlist in 12–16 business days',
    featuredImage: MEDIA_ASSETS.executiveBoardroom,
    span: 'wide',
  },
  {
    number: '02',
    title: 'Permanent Specialist Hiring',
    summary:
      'Contingent and retained placement for hard-to-fill engineering, finance, product, and operational roles across mid-market and high-growth companies.',
    deliverables: [
      'Role scorecards built with hiring managers',
      'Technical and domain pre-screening before handoff',
      '90-day replacement guarantee on every hire',
    ],
    turnaround: 'First shortlist in 7–10 business days',
    span: 'narrow',
  },
  {
    number: '03',
    title: 'Contract & Interim Staffing',
    summary:
      'Rapid deployment of vetted specialists for ERP rollouts, product launches, parental cover, and financial audits without long-term payroll drag.',
    deliverables: [
      'Pre-vetted contractor bench ready to start',
      'Compliance, background checks, and contract terms',
      'Monthly check-ins through project close',
    ],
    turnaround: 'Candidate introductions in 48–72 hours',
    span: 'narrow',
  },
  {
    number: '04',
    title: 'Embedded Hiring Retainers',
    summary:
      'When your company needs to hire a full squad or open a new office, a dedicated Kestrel consultant operates alongside your founders—handling sourcing, scheduling, and closing on a flat monthly fee.',
    deliverables: [
      'Dedicated senior recruiter embedded in your workflow',
      'Weekly pipeline reviews and market feedback reports',
      'Reduced placement fees compared with single-role search',
      'Employer brand positioning and candidate experience ownership',
    ],
    turnaround: 'Ideal for 5–25 hires per quarter',
    span: 'wide',
  },
];

export const OPEN_ROLES: JobRole[] = [
  {
    id: 'role-01',
    reference: 'KS-2408',
    title: 'Staff Backend Engineer',
    department: 'Engineering',
    clientSector: 'B2B Payments Infrastructure',
    location: 'London, UK',
    workMode: 'Hybrid',
    employmentType: 'Permanent',
    compensation: '£115,000 – £135,000 + Equity',
    experience: '7+ years',
    postedDate: 'Posted 2 days ago',
    summary:
      'Lead core settlement API architecture for a profitable Series B payments platform processing £1.8B annually across Europe. You will mentor a squad of six backend engineers and partner directly with the CTO.',
    responsibilities: [
      'Design idempotent ledger and reconciliation services in Go and PostgreSQL',
      'Set engineering standards for reliability, observability, and API versioning',
      'Partner with compliance and risk teams to ship real-time fraud rules safely',
      'Guide technical hiring loops and architectural design reviews',
    ],
    requirements: [
      'Production experience building high-throughput distributed services (Go, Rust, or Java)',
      'Strong command of relational database tuning and transactional integrity',
      'Track record owning systems from technical specification through multi-year operation',
      'Clear written communication for remote-friendly RFC and post-mortem culture',
    ],
  },
  {
    id: 'role-02',
    reference: 'KS-2411',
    title: 'Financial Controller',
    department: 'Finance',
    clientSector: 'Renewable Energy Developer',
    location: 'Bengaluru, India',
    workMode: 'Hybrid',
    employmentType: 'Permanent',
    compensation: '₹42L – ₹52L + Bonus',
    experience: '8–12 years',
    postedDate: 'Posted 4 days ago',
    summary:
      'Own statutory reporting, monthly close, and treasury controls for a rapidly scaling solar and storage portfolio with 14 project SPVs and institutional backing.',
    responsibilities: [
      'Shorten monthly close cycle from 14 days to 6 business days across entities',
      'Manage Big Four statutory audits, tax compliance, and lender reporting packs',
      'Supervise a 7-person accounting team and mentor senior managers',
      'Implement internal ERP controls across procurement and capex schedules',
    ],
    requirements: [
      'Qualified CA or CPA with post-qualification leadership experience',
      'Hands-on background in infrastructure, EPC, or multi-entity manufacturing finance',
      'Working proficiency with SAP S/4HANA or NetSuite ERP implementations',
      'Demonstrated ability to present board-ready variance commentary clearly',
    ],
  },
  {
    id: 'role-03',
    reference: 'KS-2414',
    title: 'Head of Supply Chain Operations',
    department: 'Operations',
    clientSector: 'Clinical Diagnostics Manufacturing',
    location: 'Manchester, UK',
    workMode: 'On-site',
    employmentType: 'Executive',
    compensation: '£98,000 – £118,000 + Car Allowance',
    experience: '10+ years',
    postedDate: 'Posted 5 days ago',
    summary:
      'Direct raw-material sourcing, supplier resilience, and cold-chain fulfillment for an ISO 13485 medical diagnostics manufacturer supplying hospitals across 18 countries.',
    responsibilities: [
      'Manage £34M annual procurement spend and negotiate dual-source supplier agreements',
      'Improve on-time in-full (OTIF) hospital delivery metrics above 98.5%',
      'Oversee warehouse operations, demand planning, and customs clearance teams',
      'Report quarterly working capital and inventory turn KPIs to the executive committee',
    ],
    requirements: [
      'Senior supply chain leadership in regulated life sciences, pharma, or precision manufacturing',
      'Deep familiarity with ISO 13485, GDP cold-chain standards, and lean inventory practices',
      'Evidence of renegotiating multi-year vendor contracts with measurable margin impact',
      'Calm operational judgement during supplier disruptions or peak demand cycles',
    ],
  },
  {
    id: 'role-04',
    reference: 'KS-2419',
    title: 'Enterprise Account Executive',
    department: 'Commercial',
    clientSector: 'Workforce Compliance Software',
    location: 'Remote (UK / Europe)',
    workMode: 'Remote',
    employmentType: 'Permanent',
    compensation: '£80,000 Base / £160,000 OTE',
    experience: '5+ years',
    postedDate: 'Posted 1 week ago',
    summary:
      'Close six-figure annual contracts with CHROs and General Counsel inside European mid-market enterprises (500–5,000 employees) replacing spreadsheet compliance tracking.',
    responsibilities: [
      'Manage full-cycle outbound and inbound enterprise deals averaging £75k–£180k ACV',
      'Collaborate with solutions architects to run tailored legal and security evaluations',
      'Maintain accurate quarterly forecasting and clean CRM hygiene',
      'Share frontline buyer objections with product marketing to refine positioning',
    ],
    requirements: [
      'Consistent quota attainment selling B2B SaaS to HR, Legal, or Finance executives',
      'Comfortable navigating multi-stakeholder procurement cycles lasting 3–6 months',
      'Self-directed remote work habits with sharp discovery and negotiation skills',
      'Fluent English; German or French proficiency is a strong advantage',
    ],
  },
  {
    id: 'role-05',
    reference: 'KS-2422',
    title: 'Interim ERP Program Manager',
    department: 'Operations',
    clientSector: 'Industrial Packaging Group',
    location: 'Pune, India',
    workMode: 'Hybrid',
    employmentType: 'Contract',
    compensation: '₹3.8L – ₹4.5L / Month (9-Month Contract)',
    experience: '10+ years',
    postedDate: 'Posted 1 week ago',
    summary:
      'Steer a multi-plant NetSuite rollout across three manufacturing facilities, coordinating external implementation partners, plant managers, and finance stakeholders.',
    responsibilities: [
      'Own cutover schedule, risk register, and weekly executive steering updates',
      'Coordinate data migration cleansing for BOMs, vendor masters, and open POs',
      'Lead user acceptance testing and hands-on floor training prior to go-live',
      'Hold systems integrator accountable to contracted sprint milestones',
    ],
    requirements: [
      'At least two completed full-cycle ERP migrations in discrete or process manufacturing',
      'PMP or PRINCE2 certification preferred with strong vendor governance background',
      'Available to begin within 14–21 days with willingness to travel between plants',
      'Direct communication style capable of aligning finance and shop-floor leads',
    ],
  },
  {
    id: 'role-06',
    reference: 'KS-2425',
    title: 'Senior Product Data Analyst',
    department: 'Engineering',
    clientSector: 'Digital Logistics Marketplace',
    location: 'Remote (Global, EMEA/IST Overlap)',
    workMode: 'Remote',
    employmentType: 'Permanent',
    compensation: '$78,000 – $96,000 USD',
    experience: '4–6 years',
    postedDate: 'Posted 1 week ago',
    summary:
      'Turn freight bidding and carrier retention telemetry into pricing experiments and product decisions for a cross-border logistics network connecting 4,000 shippers.',
    responsibilities: [
      'Build trusted dbt models and self-serve Looker dashboards for product squads',
      'Design and evaluate A/B pricing experiments across European road freight lanes',
      'Investigate marketplace liquidity bottlenecks and present clear recommendations',
      'Coach junior analysts on SQL performance and statistical rigor',
    ],
    requirements: [
      'Expert SQL and modern analytics engineering workflow (dbt, Snowflake or BigQuery)',
      'Practical experience with Python notebooks and causal experiment design',
      'Background working inside B2B marketplaces, fintech, or supply chain platforms',
      'Ability to translate complex trade-offs into crisp one-page executive memos',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Role Calibration',
    timeframe: 'Day 1–2',
    description:
      'We interview your hiring manager to define real 90-day outcomes, team dynamics, compensation bands, and non-negotiable skills—not a copy-pasted job spec.',
  },
  {
    number: '02',
    title: 'Direct Market Sourcing',
    timeframe: 'Day 3–8',
    description:
      'Rather than waiting on job-board applicants, our consultants proactively map and approach proven performers currently succeeding in adjacent businesses.',
  },
  {
    number: '03',
    title: 'Structured Vetting',
    timeframe: 'Day 9–14',
    description:
      'Every candidate undergoes a recorded competency screen, career verification, and compensation alignment check. You review 3–5 concise dossiers—never 40 unscreened CVs.',
  },
  {
    number: '04',
    title: 'Offer & Onboarding',
    timeframe: 'Close & 90 Days',
    description:
      'We manage interview pacing, back-channel references, counter-offer risks, and notice-period check-ins, backed by a straightforward 90-day replacement guarantee.',
  },
];

export const PLACEMENTS: PlacementProof[] = [
  {
    id: 'proof-01',
    roleFilled: 'VP of Engineering & 4 Staff Engineers',
    clientCompany: 'ClearLedger Systems',
    sector: 'B2B Fintech',
    timeToShortlist: '11 days to first shortlist',
    outcome: 'All 5 engineering leaders hired inside 9 weeks, cutting open-role backlog by 62% ahead of their Series B expansion.',
    quote:
      'Other agencies forwarded dozens of résumés that missed our architecture bar. Kestrel sent four engineers in week two—we made offers to three of them and every single hire is still leading a squad eighteen months later.',
    authorName: 'David Halstead',
    authorRole: 'Chief Technology Officer, ClearLedger Systems',
  },
  {
    id: 'proof-02',
    roleFilled: 'Group Financial Controller',
    clientCompany: 'Veridian Grid Power',
    sector: 'Renewable Infrastructure',
    timeToShortlist: '13 days to first shortlist',
    outcome: 'Replaced a departing controller without interrupting annual audit close, trimming monthly reporting from 15 days to 7.',
    quote:
      'What set Kestrel apart was their preparation before sending anyone. Each dossier explained exactly why the candidate matched our multi-entity structure and what their salary expectations were—no late surprises during negotiation.',
    authorName: 'Priya Nair',
    authorRole: 'Chief Financial Officer, Veridian Grid Power',
  },
  {
    id: 'proof-03',
    roleFilled: 'Head of Commercial Partnerships',
    clientCompany: 'Northport Logistics',
    sector: 'Freight Technology',
    timeToShortlist: '10 days to first shortlist',
    outcome: 'Placed executive lead who grew enterprise carrier contracts by £3.1M in annual recurring margin within her first two quarters.',
    quote:
      'We had tried filling this seat internally for four months with no luck. Kestrel mapped our top twelve competitors directly and delivered three genuinely strong finalists in under two weeks.',
    authorName: 'Hannah Gallagher',
    authorRole: 'Managing Director, Northport Logistics',
  },
];
