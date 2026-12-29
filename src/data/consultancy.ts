import { JobRole, ProcessStep, ServiceItem, SpecialtyArea } from '../types/consultancy';

export const CONTACT_INFO = {
  brandName: 'TechNiyukti',
  location: 'Ramgarh Cantt, Jharkhand',
  coverage: 'Recruiting remotely for Bengaluru & across India',
  phoneDisplay: '+91 74889 34842',
  phoneHref: 'tel:+917488934842',
  whatsappHref: 'https://wa.me/917488934842',
  email: 'techniyukti.hr@gmail.com',
  emailHref: 'mailto:techniyukti.hr@gmail.com',
} as const;

export const MEDIA_ASSETS = {
  heroMeeting: {
    src: '/src/assets/images/hero_consultancy_meeting_1798539503783.jpg',
    alt: 'IT recruitment consultant discussing role requirements with a hiring lead across an oak table',
  },
  executiveBoardroom: {
    src: '/src/assets/images/service_executive_search_1798539501999.jpg',
    alt: 'Minimalist conference room with brushed oak table and glass partitions',
  },
  consultantReview: {
    src: '/src/assets/images/process_consultant_review_1798539503080.jpg',
    alt: 'Recruitment consultant reviewing structured IT candidate profiles beside a laptop',
  },
  placedTeam: {
    src: '/src/assets/images/placements_office_team_1798539502154.jpg',
    alt: 'Technology professionals walking together through a sunlit glass office corridor',
  },
} as const;

export const KEY_METRICS = [
  {
    value: 'IT Focus',
    label: 'Dedicated exclusively to software, cloud, data, and QA hiring',
  },
  {
    value: 'Pan-India',
    label: 'Remote sourcing for teams in Bengaluru, Hyderabad, Pune & NCR',
  },
  {
    value: 'Vetted',
    label: 'Structured screening before any profile reaches your inbox',
  },
  {
    value: 'Direct',
    label: 'Single consultant point of contact over phone, WhatsApp, or email',
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Senior & Tech Leadership Hiring',
    summary:
      'Focused headhunting for Engineering Managers, Tech Leads, and Principal Architects where system ownership, code quality, and team communication matter more than résumé count.',
    deliverables: [
      'Direct outreach to experienced builders across India',
      'Screening for architecture depth, ownership, and notice period',
      'Salary expectation alignment before scheduling client rounds',
    ],
    turnaround: 'Tailored shortlist aligned to your role brief',
    featuredImage: MEDIA_ASSETS.executiveBoardroom,
    span: 'wide',
  },
  {
    number: '02',
    title: 'Permanent IT Staffing',
    summary:
      'End-to-end recruitment for software engineers, QA specialists, data analysts, and DevOps professionals joining product companies and IT service teams.',
    deliverables: [
      'Skill-matched profiles against your exact tech stack',
      'Notice-period verification and relocation readiness check',
      'Coordination from first interview through offer acceptance',
    ],
    turnaround: 'Remote coordination across Indian tech hubs',
    span: 'narrow',
  },
  {
    number: '03',
    title: 'Contract & Project Hiring',
    summary:
      'Quick candidate sourcing for urgent release deadlines, cloud migrations, ERP upgrades, and short-term engineering projects.',
    deliverables: [
      'Shortlist of immediate and early-joiner IT professionals',
      'Rate and availability confirmation up front',
      'Ongoing follow-up through onboarding',
    ],
    turnaround: 'Built for time-sensitive project staffing',
    span: 'narrow',
  },
  {
    number: '04',
    title: 'Dedicated Remote Hiring Support',
    summary:
      'Operating remotely from Ramgarh Cantt, Jharkhand, TechNiyukti partners directly with founders, HR teams, and engineering managers in Bengaluru and across India—handling sourcing, screening, and interview follow-ups.',
    deliverables: [
      'Dedicated recruiter reachable on phone and WhatsApp',
      'Weekly progress summaries and candidate market feedback',
      'Flexible terms structured for startups and growing SMEs',
      'Respectful, transparent candidate communication at every step',
    ],
    turnaround: 'Suited for single roles or growing squads',
    span: 'wide',
  },
];

export const OPEN_ROLES: JobRole[] = [
  {
    id: 'role-01',
    reference: 'TN-101',
    title: 'Senior Backend Engineer (Java / Spring Boot)',
    department: 'Software',
    clientSector: 'B2B Payments & Fintech',
    location: 'Bengaluru, Karnataka',
    workMode: 'Hybrid',
    employmentType: 'Permanent',
    compensation: '₹24L – ₹36L PA',
    experience: '5–8 years',
    postedDate: 'Open Mandate',
    summary:
      'Build and scale high-reliability transaction APIs and settlement microservices for a growing payments engineering team in Bengaluru.',
    responsibilities: [
      'Design and maintain RESTful microservices using Java 17 and Spring Boot',
      'Optimize PostgreSQL queries, indexing, and transactional consistency',
      'Collaborate with product, QA, and DevOps engineers on safe releases',
      'Participate in code reviews and mentor junior backend developers',
    ],
    requirements: [
      'Strong hands-on experience with Java, Spring Boot, and REST APIs',
      'Working knowledge of PostgreSQL/MySQL, Redis, and Kafka',
      'Comfort writing unit and integration tests with clean CI/CD habits',
      'Available to work hybrid in Bengaluru or relocate with clear notice period',
    ],
  },
  {
    id: 'role-02',
    reference: 'TN-102',
    title: 'Full-Stack Developer (React & Node.js)',
    department: 'Software',
    clientSector: 'SaaS Product Company',
    location: 'Remote (India)',
    workMode: 'Remote',
    employmentType: 'Permanent',
    compensation: '₹14L – ₹22L PA',
    experience: '3–6 years',
    postedDate: 'Open Mandate',
    summary:
      'Own customer-facing web workflows and backend API integrations for a distributed Indian SaaS engineering team.',
    responsibilities: [
      'Develop responsive React and TypeScript interfaces from product designs',
      'Build Node.js APIs and integrate third-party webhooks securely',
      'Troubleshoot performance bottlenecks across browser and database layers',
      'Ship incremental improvements in two-week agile sprints',
    ],
    requirements: [
      'Solid proficiency in React, TypeScript, Node.js, and modern CSS',
      'Experience working with MongoDB or PostgreSQL databases',
      'Clear written communication suited for remote collaboration',
      'Practical Git workflow and code review discipline',
    ],
  },
  {
    id: 'role-03',
    reference: 'TN-103',
    title: 'Cloud & DevOps Engineer (AWS / Kubernetes)',
    department: 'Cloud & DevOps',
    clientSector: 'Enterprise Cloud Platform',
    location: 'Pune, Maharashtra',
    workMode: 'Hybrid',
    employmentType: 'Permanent',
    compensation: '₹18L – ₹28L PA',
    experience: '4–7 years',
    postedDate: 'Open Mandate',
    summary:
      'Automate infrastructure provisioning, container orchestration, and CI/CD pipelines across staging and production AWS environments.',
    responsibilities: [
      'Manage AWS workloads (EKS, RDS, IAM, VPC) via Terraform',
      'Maintain GitHub Actions / Jenkins pipelines for zero-downtime deployments',
      'Improve logging, monitoring, and alerting using Prometheus and Grafana',
      'Support cost optimization and security hardening reviews',
    ],
    requirements: [
      'Hands-on production experience with AWS, Docker, Kubernetes, and Terraform',
      'Strong Linux fundamentals and scripting skills (Bash or Python)',
      'Experience troubleshooting networking, DNS, and SSL issues',
      'Familiarity with cloud security and backup best practices',
    ],
  },
  {
    id: 'role-04',
    reference: 'TN-104',
    title: 'Data Engineer (Python / SQL / Spark)',
    department: 'Data & AI',
    clientSector: 'Logistics & Supply Chain Tech',
    location: 'Hyderabad, Telangana',
    workMode: 'Hybrid',
    employmentType: 'Permanent',
    compensation: '₹16L – ₹26L PA',
    experience: '3–6 years',
    postedDate: 'Open Mandate',
    summary:
      'Design reliable ETL pipelines and analytics datasets powering shipment tracking, demand reporting, and operations dashboards.',
    responsibilities: [
      'Build batch and streaming data pipelines using Python, SQL, and PySpark',
      'Model clean warehouse tables in Snowflake or BigQuery',
      'Monitor pipeline freshness and resolve data quality incidents promptly',
      'Partner with analysts and business teams to define KPI definitions',
    ],
    requirements: [
      'Strong SQL and Python programming fundamentals',
      'Hands-on exposure to Spark, Airflow, and cloud data warehouses',
      'Ability to validate pipeline accuracy before publishing reports',
      'Clear documentation habits for schemas and data dictionaries',
    ],
  },
  {
    id: 'role-05',
    reference: 'TN-105',
    title: 'QA Automation Engineer (Playwright / Selenium)',
    department: 'QA & Product',
    clientSector: 'Digital Healthcare Platform',
    location: 'Bengaluru, Karnataka',
    workMode: 'Hybrid',
    employmentType: 'Permanent',
    compensation: '₹10L – ₹16L PA',
    experience: '3–5 years',
    postedDate: 'Open Mandate',
    summary:
      'Expand automated UI and API regression coverage to keep weekly web and mobile platform releases dependable.',
    responsibilities: [
      'Build maintainable automated test suites using Playwright or Selenium',
      'Validate REST APIs using Postman, REST Assured, or automated scripts',
      'Log clear, reproducible defects and partner closely with developers',
      'Integrate smoke and regression tests into CI build pipelines',
    ],
    requirements: [
      'Proven experience automating web applications in JavaScript/TypeScript or Java',
      'Strong grounding in manual exploratory testing and edge-case thinking',
      'Working knowledge of API testing, SQL validation, and Git',
      'Attention to detail across browsers and mobile viewports',
    ],
  },
  {
    id: 'role-06',
    reference: 'TN-106',
    title: 'Technical Product Manager',
    department: 'QA & Product',
    clientSector: 'B2B Analytics Software',
    location: 'Gurugram / Remote (India)',
    workMode: 'Remote',
    employmentType: 'Leadership',
    compensation: '₹26L – ₹38L PA',
    experience: '6–9 years',
    postedDate: 'Open Mandate',
    summary:
      'Translate enterprise customer workflows into prioritized roadmaps, sharp specifications, and measurable product releases alongside engineering.',
    responsibilities: [
      'Gather requirements from enterprise customers, sales, and support teams',
      'Write clear PRDs and partner daily with engineering and design leads',
      'Track feature adoption, retention metrics, and release feedback',
      'Align quarterly roadmap priorities with leadership goals',
    ],
    requirements: [
      'Experience managing B2B SaaS or developer-facing software products',
      'Strong technical literacy to discuss APIs, data models, and trade-offs',
      'Structured communication and stakeholder management skills',
      'Bias for shipping practical outcomes over heavy documentation',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Requirement Understanding',
    timeframe: 'Day 1',
    description:
      'We connect over a quick call or WhatsApp briefing to understand the exact tech stack, experience range, budget band, work location, and notice-period preference.',
  },
  {
    number: '02',
    title: 'Targeted IT Sourcing',
    timeframe: 'Day 2–5',
    description:
      'We proactively reach out to relevant IT professionals in Bengaluru and across India rather than simply forwarding every inbound application.',
  },
  {
    number: '03',
    title: 'Screening & Alignment',
    timeframe: 'Day 6–10',
    description:
      'Before sharing profiles, we check project relevance, communication clarity, CTC expectations, current location, relocation openness, and notice period.',
  },
  {
    number: '04',
    title: 'Interview & Joining Support',
    timeframe: 'Through Joining',
    description:
      'We coordinate interview slots, keep candidates engaged through feedback rounds, and stay in touch during the notice period until onboarding day.',
  },
];

export const SPECIALTY_AREAS: SpecialtyArea[] = [
  {
    id: 'spec-01',
    category: 'Application Development',
    title: 'Software & Full-Stack Engineering',
    description:
      'Core product and platform developers who build dependable web, mobile, and backend services across startups and enterprise IT teams.',
    roles: [
      'Java, Spring Boot & Microservices',
      'React, Next.js, Angular & Node.js',
      'Python, Django, Go & .NET Core',
      'Android, iOS & Flutter Developers',
    ],
    hubs: 'Bengaluru · Hyderabad · Pune · Remote',
  },
  {
    id: 'spec-02',
    category: 'Infrastructure & Reliability',
    title: 'Cloud, DevOps & Data Engineering',
    description:
      'Specialists responsible for uptime, automated deployments, cloud cost hygiene, analytics pipelines, and production data systems.',
    roles: [
      'AWS, Azure & GCP Cloud Engineers',
      'Kubernetes, Docker & Terraform DevOps',
      'Data Engineers (SQL, Python, Spark)',
      'BI Analysts & ML/AI Engineers',
    ],
    hubs: 'Bengaluru · NCR · Chennai · Remote',
  },
  {
    id: 'spec-03',
    category: 'Delivery & Quality',
    title: 'QA, Product & IT Leadership',
    description:
      'Experienced quality, delivery, and technical management talent who keep software releases predictable and teams aligned.',
    roles: [
      'QA Automation & Manual Test Engineers',
      'Technical Product & Project Managers',
      'Scrum Masters & Business Analysts',
      'Tech Leads & Engineering Managers',
    ],
    hubs: 'Bengaluru · Mumbai · Pan-India',
  },
];
