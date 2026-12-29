import { FormEvent, useState } from 'react';
import { CheckCircle2, Paperclip } from 'lucide-react';
import {
  CandidateApplication,
  Department,
  HiringBrief,
  SavedSubmission,
  WorkMode,
} from '../types/consultancy';
import {
  generateReferenceId,
  isValidEmail,
  isValidOptionalUrl,
  isValidPhone,
} from '../utils/storage';
import { CONTACT_INFO } from '../data/consultancy';

interface ContactSectionProps {
  mode: 'employer' | 'candidate';
  onModeChange: (mode: 'employer' | 'candidate') => void;
  savedCount: number;
  onSaveSubmission: (submission: SavedSubmission) => void;
  onOpenSavedDrawer: () => void;
}

interface EmployerForm {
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

interface CandidateForm {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  targetRole: string;
  experienceYears: string;
  portfolioUrl: string;
  resumeFileName: string;
  note: string;
}

const INITIAL_EMPLOYER: EmployerForm = {
  contactName: '',
  companyName: '',
  email: '',
  phone: '',
  roleTitle: '',
  department: 'Software',
  headcount: '1 hire',
  workMode: 'Hybrid',
  timeline: 'Within 4 weeks',
  budgetRange: '',
  briefDetails: '',
};

const INITIAL_CANDIDATE: CandidateForm = {
  fullName: '',
  email: '',
  phone: '',
  location: '',
  targetRole: '',
  experienceYears: '5–8 years',
  portfolioUrl: '',
  resumeFileName: '',
  note: '',
};

export function ContactSection({
  mode,
  onModeChange,
  savedCount,
  onSaveSubmission,
  onOpenSavedDrawer,
}: ContactSectionProps) {
  const [employer, setEmployer] = useState<EmployerForm>(INITIAL_EMPLOYER);
  const [candidate, setCandidate] = useState<CandidateForm>(INITIAL_CANDIDATE);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    heading: string;
    message: string;
  } | null>(null);

  const switchMode = (nextMode: 'employer' | 'candidate') => {
    onModeChange(nextMode);
    setErrors({});
    setConfirmation(null);
  };

  const handleEmployerSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!employer.contactName.trim()) nextErrors.contactName = 'Enter your name.';
    if (!employer.companyName.trim()) nextErrors.companyName = 'Enter your company name.';
    if (!isValidEmail(employer.email)) nextErrors.email = 'Enter a valid work email address.';
    if (!isValidPhone(employer.phone)) nextErrors.phone = 'Enter a valid phone number.';
    if (!employer.roleTitle.trim()) nextErrors.roleTitle = 'Specify the role you are hiring for.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const referenceId = generateReferenceId('BRF');
    const submission: HiringBrief = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      kind: 'hiring_brief',
      referenceId,
      submittedAt: new Date().toISOString(),
      status: 'New',
      contactName: employer.contactName.trim(),
      companyName: employer.companyName.trim(),
      email: employer.email.trim(),
      phone: employer.phone.trim(),
      roleTitle: employer.roleTitle.trim(),
      department: employer.department,
      headcount: employer.headcount,
      workMode: employer.workMode,
      timeline: employer.timeline,
      budgetRange: employer.budgetRange.trim(),
      briefDetails: employer.briefDetails.trim(),
    };

    onSaveSubmission(submission);
    setEmployer(INITIAL_EMPLOYER);
    setConfirmation({
      referenceId,
      heading: 'Hiring brief received',
      message: `Thank you, ${submission.contactName}. Your search brief for ${submission.roleTitle} at ${submission.companyName} is saved locally and ready for consultant review.`,
    });
  };

  const handleCandidateSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!candidate.fullName.trim()) nextErrors.fullName = 'Enter your full name.';
    if (!isValidEmail(candidate.email)) nextErrors.email = 'Enter a valid email address.';
    if (!isValidPhone(candidate.phone)) nextErrors.phone = 'Enter a valid phone number.';
    if (!candidate.location.trim()) nextErrors.location = 'Enter your current location.';
    if (!candidate.targetRole.trim()) nextErrors.targetRole = 'Enter your target role or specialty.';
    if (!isValidOptionalUrl(candidate.portfolioUrl)) {
      nextErrors.portfolioUrl = 'Enter a valid LinkedIn or portfolio link.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const referenceId = generateReferenceId('APP');
    const submission: CandidateApplication = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      kind: 'application',
      referenceId,
      submittedAt: new Date().toISOString(),
      status: 'New',
      roleTitle: `${candidate.targetRole.trim()} (General Talent Network)`,
      fullName: candidate.fullName.trim(),
      email: candidate.email.trim(),
      phone: candidate.phone.trim(),
      location: candidate.location.trim(),
      experienceYears: candidate.experienceYears,
      portfolioUrl: candidate.portfolioUrl.trim(),
      resumeFileName: candidate.resumeFileName,
      note: candidate.note.trim(),
    };

    onSaveSubmission(submission);
    setCandidate(INITIAL_CANDIDATE);
    setConfirmation({
      referenceId,
      heading: 'Candidate profile saved',
      message: `Thank you, ${submission.fullName}. We have logged your profile for upcoming ${candidate.targetRole.trim()} mandates and saved it in this browser session.`,
    });
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-[#f1f4f7] border-t border-slate-200 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left editorial guidance */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-medium text-slate-600">Direct Inquiry</p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 leading-[1.15]">
                Start a hiring brief or join our candidate network
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600 max-w-[44ch]">
                Whether you are an employer filling a critical seat or a specialist considering your
                next move, share a few concrete details. Our consultants respond within one business
                day.
              </p>
            </div>

            <div className="pt-6 border-t border-slate-300/80 space-y-5 text-sm">
              <div>
                <p className="text-slate-500">Email</p>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="font-medium text-slate-900 hover:text-[#0f4c81] transition-colors mt-0.5 inline-block"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
              <div>
                <p className="text-slate-500">Phone & WhatsApp</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-0.5">
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="font-medium text-slate-900 hover:text-[#0f4c81] transition-colors tabular-nums"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                  <a
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#0f4c81] hover:text-[#0b3a63] underline underline-offset-4 transition-colors"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
              <div>
                <p className="text-slate-500">Base & Hiring Coverage</p>
                <p className="font-medium text-slate-900 mt-0.5">
                  {CONTACT_INFO.location}
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  {CONTACT_INFO.coverage}
                </p>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={onOpenSavedDrawer}
                className="text-sm font-medium text-[#0f4c81] hover:text-[#0b3a63] underline underline-offset-4 transition-colors cursor-pointer"
              >
                View saved inquiries ({savedCount})
              </button>
            </div>
          </div>

          {/* Right validated form panel */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div
                role="tablist"
                aria-label="Inquiry type"
                className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-md"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'employer'}
                  onClick={() => switchMode('employer')}
                  className={`px-4 py-2 text-sm font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    mode === 'employer'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Hire Candidates
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'candidate'}
                  onClick={() => switchMode('candidate')}
                  className={`px-4 py-2 text-sm font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    mode === 'candidate'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Submit Your Profile
                </button>
              </div>
            </div>

            {confirmation ? (
              <div className="py-10 space-y-4">
                <CheckCircle2 className="w-9 h-9 text-[#0f4c81]" aria-hidden="true" />
                <div className="space-y-1.5">
                  <p className="text-xs font-mono text-slate-500 tabular-nums">
                    Reference: {confirmation.referenceId}
                  </p>
                  <h3 className="font-display text-2xl font-medium text-slate-900">
                    {confirmation.heading}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-slate-600 max-w-[48ch]">
                    {confirmation.message}
                  </p>
                </div>
                <div className="pt-3 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onOpenSavedDrawer}
                    className="px-4 py-2.5 text-sm font-medium text-white bg-[#0f4c81] hover:bg-[#0b3a63] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Open Saved Inquiries
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 border border-slate-300 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : mode === 'employer' ? (
              <form onSubmit={handleEmployerSubmit} noValidate className="pt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="emp-name" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Your name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="emp-name"
                      type="text"
                      value={employer.contactName}
                      onChange={(e) => setEmployer({ ...employer, contactName: e.target.value })}
                      placeholder="Rohan Kulkarni"
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-md ${
                        errors.contactName
                          ? 'border-red-500'
                          : 'border-slate-300 focus:border-[#0f4c81]'
                      }`}
                    />
                    {errors.contactName && (
                      <p className="mt-1 text-xs text-red-600">{errors.contactName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="emp-company" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Company name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="emp-company"
                      type="text"
                      value={employer.companyName}
                      onChange={(e) => setEmployer({ ...employer, companyName: e.target.value })}
                      placeholder="Northbridge Systems"
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-md ${
                        errors.companyName
                          ? 'border-red-500'
                          : 'border-slate-300 focus:border-[#0f4c81]'
                      }`}
                    />
                    {errors.companyName && (
                      <p className="mt-1 text-xs text-red-600">{errors.companyName}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="emp-email" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Work email <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="emp-email"
                      type="email"
                      value={employer.email}
                      onChange={(e) => setEmployer({ ...employer, email: e.target.value })}
                      placeholder="rohan@northbridge.co"
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-md ${
                        errors.email ? 'border-red-500' : 'border-slate-300 focus:border-[#0f4c81]'
                      }`}
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="emp-phone" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Phone number
                    </label>
                    <input
                      id="emp-phone"
                      type="tel"
                      value={employer.phone}
                      onChange={(e) => setEmployer({ ...employer, phone: e.target.value })}
                      placeholder="+91 98200 12345"
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-md ${
                        errors.phone ? 'border-red-500' : 'border-slate-300 focus:border-[#0f4c81]'
                      }`}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="emp-role" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Role(s) to hire <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="emp-role"
                      type="text"
                      value={employer.roleTitle}
                      onChange={(e) => setEmployer({ ...employer, roleTitle: e.target.value })}
                      placeholder="Senior Backend Engineer"
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-md ${
                        errors.roleTitle
                          ? 'border-red-500'
                          : 'border-slate-300 focus:border-[#0f4c81]'
                      }`}
                    />
                    {errors.roleTitle && (
                      <p className="mt-1 text-xs text-red-600">{errors.roleTitle}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="emp-dept" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Department
                    </label>
                    <select
                      id="emp-dept"
                      value={employer.department}
                      onChange={(e) =>
                        setEmployer({ ...employer, department: e.target.value as Department })
                      }
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-[#0f4c81]"
                    >
                      <option value="Software">Software</option>
                      <option value="Data & AI">Data & AI</option>
                      <option value="Cloud & DevOps">Cloud & DevOps</option>
                      <option value="QA & Product">QA & Product</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="emp-headcount" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Number of hires
                    </label>
                    <select
                      id="emp-headcount"
                      value={employer.headcount}
                      onChange={(e) => setEmployer({ ...employer, headcount: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-[#0f4c81]"
                    >
                      <option value="1 hire">1 hire</option>
                      <option value="2–4 hires">2–4 hires</option>
                      <option value="5–10 hires">5–10 hires</option>
                      <option value="10+ hires">10+ hires</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="emp-mode" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Work mode
                    </label>
                    <select
                      id="emp-mode"
                      value={employer.workMode}
                      onChange={(e) =>
                        setEmployer({ ...employer, workMode: e.target.value as WorkMode })
                      }
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-[#0f4c81]"
                    >
                      <option value="Hybrid">Hybrid</option>
                      <option value="Remote">Remote</option>
                      <option value="On-site">On-site</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="emp-timeline" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Target start
                    </label>
                    <select
                      id="emp-timeline"
                      value={employer.timeline}
                      onChange={(e) => setEmployer({ ...employer, timeline: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-[#0f4c81]"
                    >
                      <option value="Immediate">Immediate</option>
                      <option value="Within 4 weeks">Within 4 weeks</option>
                      <option value="This quarter">This quarter</option>
                      <option value="Planning ahead">Planning ahead</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="emp-budget" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Compensation band (optional)
                  </label>
                  <input
                    id="emp-budget"
                    type="text"
                    value={employer.budgetRange}
                    onChange={(e) => setEmployer({ ...employer, budgetRange: e.target.value })}
                    placeholder="e.g. ₹14L – ₹22L PA or ₹24L – ₹36L PA"
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-[#0f4c81]"
                  />
                </div>

                <div>
                  <label htmlFor="emp-brief" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Key priorities and must-have experience
                  </label>
                  <textarea
                    id="emp-brief"
                    rows={3}
                    value={employer.briefDetails}
                    onChange={(e) => setEmployer({ ...employer, briefDetails: e.target.value })}
                    placeholder="Share team context, location requirements, or critical skills needed in the first 90 days."
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-[#0f4c81] resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    No fee until we agree a mandate and place your candidate.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-sm font-medium text-white bg-[#0f4c81] hover:bg-[#0b3a63] rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
                  >
                    Send Hiring Brief
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleCandidateSubmit} noValidate className="pt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cand-name" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Full name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="cand-name"
                      type="text"
                      value={candidate.fullName}
                      onChange={(e) => setCandidate({ ...candidate, fullName: e.target.value })}
                      placeholder="Claire Bennett"
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-md ${
                        errors.fullName
                          ? 'border-red-500'
                          : 'border-slate-300 focus:border-[#0f4c81]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="cand-email" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Email address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="cand-email"
                      type="email"
                      value={candidate.email}
                      onChange={(e) => setCandidate({ ...candidate, email: e.target.value })}
                      placeholder="claire@example.com"
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-md ${
                        errors.email ? 'border-red-500' : 'border-slate-300 focus:border-[#0f4c81]'
                      }`}
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cand-phone" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Phone number
                    </label>
                    <input
                      id="cand-phone"
                      type="tel"
                      value={candidate.phone}
                      onChange={(e) => setCandidate({ ...candidate, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-md ${
                        errors.phone ? 'border-red-500' : 'border-slate-300 focus:border-[#0f4c81]'
                      }`}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="cand-location" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Current location <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="cand-location"
                      type="text"
                      value={candidate.location}
                      onChange={(e) => setCandidate({ ...candidate, location: e.target.value })}
                      placeholder="Bengaluru, Karnataka"
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-md ${
                        errors.location
                          ? 'border-red-500'
                          : 'border-slate-300 focus:border-[#0f4c81]'
                      }`}
                    />
                    {errors.location && (
                      <p className="mt-1 text-xs text-red-600">{errors.location}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cand-role" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Target role or specialty <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="cand-role"
                      type="text"
                      value={candidate.targetRole}
                      onChange={(e) => setCandidate({ ...candidate, targetRole: e.target.value })}
                      placeholder="Finance Manager"
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-md ${
                        errors.targetRole
                          ? 'border-red-500'
                          : 'border-slate-300 focus:border-[#0f4c81]'
                      }`}
                    />
                    {errors.targetRole && (
                      <p className="mt-1 text-xs text-red-600">{errors.targetRole}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="cand-exp" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Experience level
                    </label>
                    <select
                      id="cand-exp"
                      value={candidate.experienceYears}
                      onChange={(e) =>
                        setCandidate({ ...candidate, experienceYears: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-[#0f4c81]"
                    >
                      <option value="2–4 years">2–4 years</option>
                      <option value="5–8 years">5–8 years</option>
                      <option value="8–12 years">8–12 years</option>
                      <option value="12+ years">12+ years</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cand-url" className="block text-sm font-medium text-slate-800 mb-1.5">
                      LinkedIn or portfolio URL
                    </label>
                    <input
                      id="cand-url"
                      type="url"
                      value={candidate.portfolioUrl}
                      onChange={(e) =>
                        setCandidate({ ...candidate, portfolioUrl: e.target.value })
                      }
                      placeholder="linkedin.com/in/yourprofile"
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-md ${
                        errors.portfolioUrl
                          ? 'border-red-500'
                          : 'border-slate-300 focus:border-[#0f4c81]'
                      }`}
                    />
                    {errors.portfolioUrl && (
                      <p className="mt-1 text-xs text-red-600">{errors.portfolioUrl}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="cand-resume" className="block text-sm font-medium text-slate-800 mb-1.5">
                      CV / Résumé file
                    </label>
                    <label
                      htmlFor="cand-resume"
                      className="flex items-center justify-between gap-2 w-full px-3.5 py-2.5 text-sm border border-dashed border-slate-300 rounded-md bg-slate-50/70 hover:bg-slate-100/70 cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2 text-slate-700 truncate">
                        <Paperclip className="w-4 h-4 text-slate-500 shrink-0" />
                        <span className="truncate">
                          {candidate.resumeFileName || 'Select PDF / DOC'}
                        </span>
                      </span>
                      <input
                        id="cand-resume"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          setCandidate({ ...candidate, resumeFileName: file ? file.name : '' });
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label htmlFor="cand-note" className="block text-sm font-medium text-slate-800 mb-1.5">
                    What are you looking for next?
                  </label>
                  <textarea
                    id="cand-note"
                    rows={3}
                    value={candidate.note}
                    onChange={(e) => setCandidate({ ...candidate, note: e.target.value })}
                    placeholder="Preferred industry, salary expectations, or availability."
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-[#0f4c81] resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    Your details are never shared without your permission.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-sm font-medium text-white bg-[#0f4c81] hover:bg-[#0b3a63] rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
                  >
                    Submit Profile
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
