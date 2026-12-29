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
              Kestrel Search
            </a>
            <p className="text-sm text-slate-600 leading-relaxed max-w-[38ch]">
              Independent recruitment and executive search consultancy helping growing companies
              hire vetted permanent, contract, and leadership talent.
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
                <a href="#placements" className="hover:text-slate-900 transition-colors">
                  Placements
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
                  href="mailto:hello@kestrelsearch.co"
                  className="hover:text-slate-900 transition-colors"
                >
                  hello@kestrelsearch.co
                </a>
              </li>
              <li className="text-slate-500">London · Bengaluru · Remote Global</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Kestrel Search Ltd. All rights reserved.</p>
          <p>Confidential search · Equal opportunity recruitment partner</p>
        </div>
      </div>
    </footer>
  );
}
