import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

export function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => {
    if (!privacyOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPrivacyOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [privacyOpen]);

  return (
    <footer className="bg-white border-t border-slate-200 py-10">
      <div className="max-w-[1120px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm">
        <div className="space-y-1">
          <p className="font-display text-lg font-medium text-[#0f3d73]">TechNiyukti</p>
          <p className="text-slate-600">We never charge candidates</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-slate-600">
          <button
            type="button"
            onClick={() => setPrivacyOpen(true)}
            className="hover:text-[#0f3d73] underline underline-offset-4 transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
          <span className="text-slate-500">© {new Date().getFullYear()} TechNiyukti</span>
        </div>
      </div>

      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 px-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPrivacyOpen(false);
          }}
        >
          <div className="w-full max-w-lg bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-lg space-y-4">
            <div className="flex items-start justify-between gap-4">
              <h2 id="privacy-title" className="font-display text-2xl font-medium text-slate-900">
                Privacy Policy
              </h2>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Close privacy policy"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-slate-600">
              <p>
                TechNiyukti does not store your form details in this website. Submitting the contact
                form prepares a message in WhatsApp so you choose what to send directly to us.
              </p>
              <p>
                Any details and resume you share via WhatsApp, phone, or email may be kept by
                TechNiyukti for up to 12 months for recruitment purposes and are never sold to third
                parties. Your profile will be shared with an employer only with your permission.
              </p>
              <p>
                We never charge candidates any fee at any stage of the recruitment process.
              </p>
              <p>
                To request deletion of correspondence or ask questions about your information, email{' '}
                <a
                  href="mailto:techniyukti.hr@gmail.com"
                  className="text-[#0f3d73] underline underline-offset-2"
                >
                  techniyukti.hr@gmail.com
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
