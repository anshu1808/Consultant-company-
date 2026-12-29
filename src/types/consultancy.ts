export type Department = 'Engineering' | 'Finance' | 'Operations' | 'Commercial';

export type WorkMode = 'Hybrid' | 'Remote' | 'On-site';

export type EmploymentType = 'Permanent' | 'Contract' | 'Executive';

export type InquiryStatus = 'New' | 'In Review' | 'Shortlisted' | 'Closed';

export interface JobRole {
  id: string;
  reference: string;
  title: string;
  department: Department;
  clientSector: string;
  location: string;
  workMode: WorkMode;
  employmentType: EmploymentType;
  compensation: string;
  experience: string;
  postedDate: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  turnaround: string;
  featuredImage?: {
    src: string;
    alt: string;
  };
  span: 'wide' | 'narrow';
}

export interface ProcessStep {
  number: string;
  title: string;
  timeframe: string;
  description: string;
}

export interface PlacementProof {
  id: string;
  roleFilled: string;
  clientCompany: string;
  sector: string;
  timeToShortlist: string;
  outcome: string;
  quote: string;
  authorName: string;
  authorRole: string;
}

export interface CandidateApplication {
  id: string;
  kind: 'application';
  referenceId: string;
  submittedAt: string;
  status: InquiryStatus;
  roleId?: string;
  roleTitle: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  experienceYears: string;
  portfolioUrl: string;
  resumeFileName: string;
  note: string;
}

export interface HiringBrief {
  id: string;
  kind: 'hiring_brief';
  referenceId: string;
  submittedAt: string;
  status: InquiryStatus;
  contactName: string;
  companyName: string;
  email: string;
  phone: string;
  roleTitle: string;
  department: Department;
  headcount: string;
  workMode: WorkMode;
  timeline: string;
  budgetRange: string;
  briefDetails: string;
}

export type SavedSubmission = CandidateApplication | HiringBrief;
