import { FormEvent, useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Paperclip, X } from 'lucide-react';
import { CandidateApplication, JobRole } from '../types/consultancy';
import {
  generateReferenceId,
  isValidEmail,
  isValidOptionalUrl,
  isValidPhone,
} from '../utils/storage';

interface RoleDetailDrawerProps {
  role: JobRole | null;
  onClose: () => void;
  onApplicationSaved: (application: CandidateApplication) => void;
  onViewSaved: () => void;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  experienceYears: string;
  portfolioUrl: string;
  resumeFileName: string;
  note: string;
}

const EMPTY_FORM: FormState = {
  fullName: '',
  email: '',
  phone: '',
  location: '',
  experienceYears: '5–8 years',
  portfolioUrl: '',
  resumeFileName: '',
  note: '',
};

export function RoleDetailDrawer({
  role,
  onClose,
  onApplicationSaved,
  onViewSaved,
}: RoleDetailDrawerProps) {
  const [step, setStep] = useState<'details' | 'apply' | 'submitted'>('details');
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState('');

  useEffect(() => {
    if (role) {
      setStep('details');
      setForm(EMPTY_FORM);
      setErrors({});
      setSubmittedRef('');
    }
  }, [role]);

  useEffect(() => {
    if (!role) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [role, onClose]);

  if (!role) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!isValidEmail(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!isValidPhone(form.phone)) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.location.trim()) {
      nextErrors.location = 'Please share your current city or country.';
    }
    if (!isValidOptionalUrl(form.portfolioUrl)) {
      nextErrors.portfolioUrl = 'Please enter a valid LinkedIn or portfolio link.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const referenceId = generateReferenceId('APP');
    const application: CandidateApplication = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      kind: 'application',
      referenceId,
      submittedAt: new Date().toISOString(),
      status: 'New',
      roleId: role.id,
      roleTitle: `${role.title} (${role.reference})`,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      location: form.location.trim(),
      experienceYears: form.experienceYears,
      portfolioUrl: form.portfolioUrl.trim(),
      resumeFileName: form.resumeFileName,
      note: form.note.trim(),
    };

    onApplicationSaved(application);
    setSubmittedRef(referenceId);
    setStep('submitted');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="role-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[600px] h-full bg-white border-l border-slate-200 flex flex-col shadow-xl">
        {/* Drawer header */}
        <div className="px-6 sm:px-8 py-5 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <p className="text-xs text-slate-500 font-mono tabular-nums truncate">
              {role.reference} · {role.department} · {role.employmentType}
            </p>
            <h2
              id="role-drawer-title"
              className="font-display text-xl sm:text-2xl font-medium text-slate-900 mt-1 truncate"
            >
              {role.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close role panel"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6">
          {step === 'details' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 pb-6 border-b border-slate-200">
                <div>
                  <p className="text-xs text-slate-500">Client sector</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">{role.clientSector}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Compensation</p>
                  <p className="text-sm font-medium text-slate-900 mt-1 tabular-nums">
                    {role.compensation}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Location & arrangement</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">
                    {role.location} · {role.workMode}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Experience guideline</p>
                  <p className="text-sm font-medium text-slate-900 mt-1 tabular-nums">
                    {role.experience}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900">Mandate overview</h3>
                <p className="text-[15px] leading-relaxed text-slate-600 mt-2">{role.summary}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900">Key responsibilities</h3>
                <ul className="mt-3 space-y-2.5">
                  {role.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="text-[15px] leading-relaxed text-slate-600 flex items-start gap-3"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900">What the client seeks</h3>
                <ul className="mt-3 space-y-2.5">
                  {role.requirements.map((item) => (
                    <li
                      key={item}
                      className="text-[15px] leading-relaxed text-slate-600 flex items-start gap-3"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-200 text-xs text-slate-500 leading-relaxed">
                All candidate introductions are strictly confidential. TechNiyukti never forwards
                your profile to a client company without your explicit approval after our screening
                call.
              </div>
            </div>
          )}

          {step === 'apply' && (
            <form id="role-application-form" onSubmit={handleSubmit} noValidate className="space-y-5">
              <button
                type="button"
                onClick={() => setStep('details')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to role brief
              </button>

              <p className="text-sm text-slate-600">
                Submit your details for <strong className="text-slate-900">{role.title}</strong>. A
                consultant will review your profile within two business days.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="app-name" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Full name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="app-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Ananya Sharma"
                    className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-md transition-colors ${
                      errors.fullName ? 'border-red-500' : 'border-slate-300 focus:border-[#0f4c81]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="app-email" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Email address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="app-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="ananya@example.com"
                    className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-md transition-colors ${
                      errors.email ? 'border-red-500' : 'border-slate-300 focus:border-[#0f4c81]'
                    }`}
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="app-phone" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Phone number
                  </label>
                  <input
                    id="app-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-md transition-colors ${
                      errors.phone ? 'border-red-500' : 'border-slate-300 focus:border-[#0f4c81]'
                    }`}
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="app-location" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Current location <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="app-location"
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="Bengaluru, Karnataka"
                    className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-md transition-colors ${
                      errors.location ? 'border-red-500' : 'border-slate-300 focus:border-[#0f4c81]'
                    }`}
                  />
                  {errors.location && (
                    <p className="mt-1 text-xs text-red-600">{errors.location}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="app-exp" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Relevant experience
                  </label>
                  <select
                    id="app-exp"
                    value={form.experienceYears}
                    onChange={(e) => setForm({ ...form, experienceYears: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-[#0f4c81]"
                  >
                    <option value="2–4 years">2–4 years</option>
                    <option value="5–8 years">5–8 years</option>
                    <option value="8–12 years">8–12 years</option>
                    <option value="12+ years">12+ years</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="app-url" className="block text-sm font-medium text-slate-800 mb-1.5">
                    LinkedIn or portfolio URL
                  </label>
                  <input
                    id="app-url"
                    type="url"
                    value={form.portfolioUrl}
                    onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
                    placeholder="linkedin.com/in/yourprofile"
                    className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-md transition-colors ${
                      errors.portfolioUrl
                        ? 'border-red-500'
                        : 'border-slate-300 focus:border-[#0f4c81]'
                    }`}
                  />
                  {errors.portfolioUrl && (
                    <p className="mt-1 text-xs text-red-600">{errors.portfolioUrl}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="app-resume" className="block text-sm font-medium text-slate-800 mb-1.5">
                  Attach CV / Résumé (optional reference)
                </label>
                <label
                  htmlFor="app-resume"
                  className="flex items-center justify-between gap-3 w-full px-3.5 py-3 text-sm border border-dashed border-slate-300 rounded-md bg-slate-50/60 hover:bg-slate-100/70 transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 text-slate-700 truncate">
                    <Paperclip className="w-4 h-4 text-slate-500 shrink-0" />
                    <span className="truncate">
                      {form.resumeFileName || 'Choose PDF, DOC, or DOCX file'}
                    </span>
                  </span>
                  <span className="text-xs font-medium text-[#0f4c81] whitespace-nowrap shrink-0">
                    {form.resumeFileName ? 'Replace' : 'Browse'}
                  </span>
                  <input
                    id="app-resume"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      setForm({ ...form, resumeFileName: file ? file.name : '' });
                    }}
                  />
                </label>
                <p className="mt-1 text-xs text-slate-500">
                  The filename is recorded with your local application preview.
                </p>
              </div>

              <div>
                <label htmlFor="app-note" className="block text-sm font-medium text-slate-800 mb-1.5">
                  Short note to the consultant
                </label>
                <textarea
                  id="app-note"
                  rows={4}
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder="Share relevant achievements, notice period, or preferred compensation band."
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-[#0f4c81] resize-none"
                />
              </div>
            </form>
          )}

          {step === 'submitted' && (
            <div className="py-10 space-y-5">
              <CheckCircle2 className="w-10 h-10 text-[#0f4c81]" aria-hidden="true" />
              <div className="space-y-2">
                <p className="text-xs font-mono text-slate-500 tabular-nums">
                  Reference: {submittedRef}
                </p>
                <h3 className="font-display text-2xl font-medium text-slate-900">
                  Application recorded
                </h3>
                <p className="text-[15px] leading-relaxed text-slate-600 max-w-[46ch]">
                  Thank you, {form.fullName.trim()}. Your profile for{' '}
                  <span className="font-medium text-slate-900">{role.title}</span> has been saved
                  locally in your browser session so you can review or manage submitted entries
                  anytime.
                </p>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onViewSaved();
                  }}
                  className="px-4 py-2.5 text-sm font-medium text-white bg-[#0f4c81] hover:bg-[#0b3a63] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Saved Inquiries
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 border border-slate-300 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Back to Open Roles
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sticky drawer footer */}
        {step !== 'submitted' && (
          <div className="px-6 sm:px-8 py-4 border-t border-slate-200 bg-[#fafbfc] flex items-center justify-between gap-4 shrink-0">
            <span className="text-xs text-slate-500 hidden sm:inline">{role.postedDate}</span>
            <div className="flex items-center gap-3 ml-auto">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Cancel
              </button>
              {step === 'details' ? (
                <button
                  type="button"
                  onClick={() => setStep('apply')}
                  className="px-5 py-2.5 text-sm font-medium text-white bg-[#0f4c81] hover:bg-[#0b3a63] rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
                >
                  Apply for Role
                </button>
              ) : (
                <button
                  type="submit"
                  form="role-application-form"
                  className="px-5 py-2.5 text-sm font-medium text-white bg-[#0f4c81] hover:bg-[#0b3a63] rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
                >
                  Submit Application
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
