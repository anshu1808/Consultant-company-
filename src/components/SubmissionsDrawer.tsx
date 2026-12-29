import { useEffect, useState } from 'react';
import { Trash2, X } from 'lucide-react';
import { InquiryStatus, SavedSubmission } from '../types/consultancy';

interface SubmissionsDrawerProps {
  open: boolean;
  submissions: SavedSubmission[];
  onClose: () => void;
  onStatusChange: (id: string, status: InquiryStatus) => void;
  onDelete: (id: string) => void;
}

const STATUS_OPTIONS: InquiryStatus[] = ['New', 'In Review', 'Shortlisted', 'Closed'];

function formatDate(isoString: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

export function SubmissionsDrawer({
  open,
  submissions,
  onClose,
  onStatusChange,
  onDelete,
}: SubmissionsDrawerProps) {
  const [filter, setFilter] = useState<'all' | 'hiring_brief' | 'application'>('all');

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const filtered = submissions.filter((item) => (filter === 'all' ? true : item.kind === filter));

  const briefCount = submissions.filter((s) => s.kind === 'hiring_brief').length;
  const appCount = submissions.filter((s) => s.kind === 'application').length;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="submissions-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[640px] h-full bg-white border-l border-slate-200 flex flex-col shadow-xl">
        <div className="px-6 sm:px-8 py-5 border-b border-slate-200 flex items-start justify-between gap-4 shrink-0">
          <div>
            <h2
              id="submissions-drawer-title"
              className="font-display text-xl sm:text-2xl font-medium text-slate-900"
            >
              Saved Inquiries & Applications
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Stored locally in this browser for reviewing submitted briefs and candidate profiles.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved inquiries"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 sm:px-8 py-3 border-b border-slate-200 bg-[#fafbfc] flex items-center justify-between gap-4 shrink-0 overflow-x-auto">
          <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-md">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All ({submissions.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('hiring_brief')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'hiring_brief'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Hiring Briefs ({briefCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter('application')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'application'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Applications ({appCount})
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6">
          {filtered.length === 0 ? (
            <div className="py-16 text-center space-y-2">
              <p className="text-base font-medium text-slate-900">No entries saved yet</p>
              <p className="text-sm text-slate-500 max-w-[38ch] mx-auto leading-relaxed">
                Submit a candidate application from Open Roles or send an employer hiring brief to
                see it logged here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-200">
              {filtered.map((item) => (
                <article key={item.id} className="py-5 first:pt-0 last:pb-0 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs text-slate-500 flex items-center gap-2 font-mono tabular-nums">
                      <span>{item.referenceId}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-sans">
                        {item.kind === 'hiring_brief' ? 'Employer Brief' : 'Candidate Profile'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-sans">{formatDate(item.submittedAt)}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        aria-label={`Update status for ${item.referenceId}`}
                        value={item.status}
                        onChange={(e) => onStatusChange(item.id, e.target.value as InquiryStatus)}
                        className="px-2.5 py-1 text-xs font-medium text-slate-800 bg-slate-50 border border-slate-300 rounded-md focus:border-[#0f4c81]"
                      >
                        {STATUS_OPTIONS.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => onDelete(item.id)}
                        aria-label={`Remove ${item.referenceId}`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {item.kind === 'hiring_brief' ? (
                    <div className="space-y-1.5">
                      <h3 className="text-base font-semibold text-slate-900">
                        {item.roleTitle}{' '}
                        <span className="font-normal text-slate-500">— {item.companyName}</span>
                      </h3>
                      <p className="text-xs text-slate-600">
                        {item.department} · {item.workMode} · {item.headcount} · Target:{' '}
                        {item.timeline} · Budget: {item.budgetRange || 'Not specified'}
                      </p>
                      <p className="text-xs text-slate-500">
                        Contact: {item.contactName} ({item.email}
                        {item.phone ? `, ${item.phone}` : ''})
                      </p>
                      {item.briefDetails && (
                        <p className="text-sm text-slate-600 leading-relaxed pt-1">
                          {item.briefDetails}
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <h3 className="text-base font-semibold text-slate-900">
                        {item.fullName}{' '}
                        <span className="font-normal text-slate-500">for {item.roleTitle}</span>
                      </h3>
                      <p className="text-xs text-slate-600">
                        {item.location} · {item.experienceYears} experience
                        {item.resumeFileName ? ` · CV: ${item.resumeFileName}` : ''}
                      </p>
                      <p className="text-xs text-slate-500">
                        {item.email}
                        {item.phone ? ` · ${item.phone}` : ''}
                        {item.portfolioUrl ? ` · ${item.portfolioUrl}` : ''}
                      </p>
                      {item.note && (
                        <p className="text-sm text-slate-600 leading-relaxed pt-1">{item.note}</p>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
