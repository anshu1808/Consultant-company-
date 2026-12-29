import { CONTACT_INFO } from '../data/consultancy';

interface FooterProps {
  onOpenCandidateForm: () => void;
  onOpenEmployerForm: () => void;
}

export function Footer({ onOpenCandidateForm, onOpenEmployerForm }: FooterProps) {
  return (
    <footer className="bg-white border-t border-slate-200 py-14">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
          <div className="md:col-span-5 space-y-3">
            <a href="#top" className="font-display text-xl font-medium text-slate-900 inline-block">
              {CONTACT_INFO.brandName}
            </a>
            <p className="text-sm text-slate-600 leading-relaxed max-w-[40ch]">
              IT recruitment consultancy based in {CONTACT_INFO.location}, recruiting remotely for
              technology companies in Bengaluru and across India.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-slate-900">Explore</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <a href="#services" className="hover:text-slate-900 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#roles" className="hover:text-slate-900 transition-colors">
                  Open Roles
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-slate-900 transition-colors">
                  Process
                </a>
              </li>
              <li>
                <a href="#specialties" className="hover:text-slate-900 transition-colors">
                  Specialties
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold text-slate-900">Get in touch</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={onOpenEmployerForm}
                  className="hover:text-slate-900 transition-colors cursor-pointer"
                >
                  Submit a hiring brief
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCandidateForm}
                  className="hover:text-slate-900 transition-colors cursor-pointer"
                >
                  Register as a candidate
                </button>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="hover:text-slate-900 transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="hover:text-slate-900 transition-colors tabular-nums"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>{' '}
                ·{' '}
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0f4c81] transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li className="text-slate-500">{CONTACT_INFO.location}</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {CONTACT_INFO.brandName}. All rights reserved.</p>
          <p>Remote IT Recruitment · Bengaluru & Pan-India</p>
        </div>
      </div>
    </footer>
  );
}
