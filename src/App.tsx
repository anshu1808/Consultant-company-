import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ResilientImage } from './components/ResilientImage';
import { RoleDetailDrawer } from './components/RoleDetailDrawer';
import { SubmissionsDrawer } from './components/SubmissionsDrawer';
import {
  KEY_METRICS,
  MEDIA_ASSETS,
  OPEN_ROLES,
  PROCESS_STEPS,
  SERVICES,
  SPECIALTY_AREAS,
} from './data/consultancy';
import {
  Department,
  InquiryStatus,
  JobRole,
  SavedSubmission,
  WorkMode,
} from './types/consultancy';
import {
  addSubmission,
  deleteSubmission,
  loadSubmissions,
  updateSubmissionStatus,
} from './utils/storage';

const DEPARTMENTS: Array<'All' | Department> = [
  'All',
  'Software',
  'Data & AI',
  'Cloud & DevOps',
  'QA & Product',
];

const WORK_MODES: Array<'All Modes' | WorkMode> = ['All Modes', 'Hybrid', 'Remote', 'On-site'];

export default function App() {
  const [selectedDepartment, setSelectedDepartment] = useState<'All' | Department>('All');
  const [selectedWorkMode, setSelectedWorkMode] = useState<'All Modes' | WorkMode>('All Modes');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRole, setActiveRole] = useState<JobRole | null>(null);
  const [contactMode, setContactMode] = useState<'employer' | 'candidate'>('employer');
  const [submissions, setSubmissions] = useState<SavedSubmission[]>(() => loadSubmissions());
  const [submissionsDrawerOpen, setSubmissionsDrawerOpen] = useState(false);

  const filteredRoles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return OPEN_ROLES.filter((role) => {
      const matchesDept = selectedDepartment === 'All' || role.department === selectedDepartment;
      const matchesMode =
        selectedWorkMode === 'All Modes' || role.workMode === selectedWorkMode;
      const matchesQuery =
        !query ||
        role.title.toLowerCase().includes(query) ||
        role.clientSector.toLowerCase().includes(query) ||
        role.location.toLowerCase().includes(query) ||
        role.reference.toLowerCase().includes(query) ||
        role.department.toLowerCase().includes(query);
      return matchesDept && matchesMode && matchesQuery;
    });
  }, [searchQuery, selectedDepartment, selectedWorkMode]);

  const jumpToContact = (mode: 'employer' | 'candidate') => {
    setContactMode(mode);
    const section = document.getElementById('contact');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSaveSubmission = (submission: SavedSubmission) => {
    const next = addSubmission(submission);
    setSubmissions(next);
  };

  const handleStatusChange = (id: string, status: InquiryStatus) => {
    const next = updateSubmissionStatus(id, status);
    setSubmissions(next);
  };

  const handleDeleteSubmission = (id: string) => {
    const next = deleteSubmission(id);
    setSubmissions(next);
  };

  const clearRoleFilters = () => {
    setSelectedDepartment('All');
    setSelectedWorkMode('All Modes');
    setSearchQuery('');
  };

  return (
    <div id="top" className="min-h-screen bg-[#fafbfc] text-slate-900">
      <Navbar onHireTalentClick={() => jumpToContact('employer')} />

      <main>
        {/* 1. Hero Section — balanced 2-column split + full-width 4-column proof strip */}
        <section className="pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 bg-white border-b border-slate-200">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-sm font-medium text-slate-600 mb-4">
                  IT Recruitment Consultancy · Ramgarh Cantt, Jharkhand
                </p>

                <h1
                  className="font-display font-medium tracking-tight text-slate-900 leading-[1.08]"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)' }}
                >
                  We recruit IT talent for growing teams across India
                </h1>

                <p className="mt-6 text-base sm:text-[17px] leading-relaxed text-slate-600 max-w-[50ch]">
                  TechNiyukti is an independent IT recruitment consultancy based in Ramgarh Cantt,
                  Jharkhand, recruiting remotely for technology companies in Bengaluru and across
                  India across software, cloud, data, and product engineering.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={() => jumpToContact('employer')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#0f4c81] hover:bg-[#0b3a63] rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
                  >
                    Start a Hiring Brief
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href="#roles"
                    className="text-sm font-medium text-slate-800 hover:text-[#0f4c81] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
                  >
                    Browse Open Roles ({OPEN_ROLES.length})
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100 aspect-[16/10] lg:aspect-auto lg:min-h-[420px]">
                  <ResilientImage
                    src={MEDIA_ASSETS.heroMeeting.src}
                    alt={MEDIA_ASSETS.heroMeeting.alt}
                    fallbackTitle="IT recruitment consultation at TechNiyukti"
                    priority
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>

            {/* Full-width 4-column quantitative proof strip below the split */}
            <div className="mt-14 pt-10 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
              {KEY_METRICS.map((metric) => (
                <div key={metric.value} className="space-y-1.5">
                  <p className="font-display text-3xl sm:text-[34px] font-medium text-slate-900 tracking-tight tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-sm text-slate-600 leading-snug max-w-[24ch]">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Core Services — asymmetric editorial Bento layout */}
        <section id="services" className="py-20 sm:py-24 bg-[#fafbfc] scroll-mt-16">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="max-w-2xl mb-12 space-y-3">
              <p className="text-xs font-medium text-slate-600">Capabilities</p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 leading-[1.15]">
                Hiring models built for accuracy, not résumé volume
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600">
                Choose the search structure that matches your hiring urgency, role seniority, and
                internal capacity.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {SERVICES.map((service) => {
                const isWide = service.span === 'wide';
                return (
                  <article
                    key={service.number}
                    className={`bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col justify-between ${
                      isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                    }`}
                  >
                    {service.featuredImage && (
                      <div className="aspect-[21/9] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                        <ResilientImage
                          src={service.featuredImage.src}
                          alt={service.featuredImage.alt}
                          fallbackTitle={service.title}
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                    )}

                    <div className="p-6 sm:p-8 flex-1 flex flex-col">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-xl sm:text-2xl font-medium text-slate-900">
                          {service.number}. {service.title}
                        </h3>
                      </div>

                      <p className="mt-3 text-[15px] leading-relaxed text-slate-600 max-w-[62ch]">
                        {service.summary}
                      </p>

                      <ul
                        className={`mt-6 pt-5 border-t border-slate-100 gap-x-8 gap-y-2.5 text-sm text-slate-700 ${
                          isWide && !service.featuredImage
                            ? 'grid grid-cols-1 sm:grid-cols-2'
                            : 'space-y-2.5'
                        }`}
                      >
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0f4c81] shrink-0"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4 text-xs text-slate-500">
                        <span>{service.turnaround}</span>
                        <button
                          type="button"
                          onClick={() => jumpToContact('employer')}
                          className="font-medium text-[#0f4c81] hover:text-[#0b3a63] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Discuss mandate
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Interactive Open Roles Board */}
        <section id="roles" className="py-20 sm:py-24 bg-white border-y border-slate-200 scroll-mt-16">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="space-y-3 max-w-2xl">
                <p className="text-xs font-medium text-slate-600">Active Mandates</p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 leading-[1.15]">
                  Current open roles with our client companies
                </h2>
                <p className="text-[15px] leading-relaxed text-slate-600">
                  Select any role to inspect full requirements and submit a confidential
                  application directly to the lead consultant.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSubmissionsDrawerOpen(true)}
                className="text-sm font-medium text-slate-700 hover:text-[#0f4c81] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
              >
                Saved Applications & Briefs ({submissions.length})
              </button>
            </div>

            {/* Interactive filter toolbar */}
            <div className="pb-6 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md overflow-x-auto max-w-full">
                {DEPARTMENTS.map((dept) => {
                  const active = selectedDepartment === dept;
                  return (
                    <button
                      key={dept}
                      type="button"
                      onClick={() => setSelectedDepartment(dept)}
                      className={`px-3.5 py-2 text-sm font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {dept}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search title, city, or ID"
                    aria-label="Search open roles"
                    className="w-full sm:w-64 pl-9 pr-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-[#0f4c81] min-h-[40px]"
                  />
                </div>

                <select
                  aria-label="Filter by work arrangement"
                  value={selectedWorkMode}
                  onChange={(e) => setSelectedWorkMode(e.target.value as 'All Modes' | WorkMode)}
                  className="px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-[#0f4c81] min-h-[40px]"
                >
                  {WORK_MODES.map((mode) => (
                    <option key={mode} value={mode}>
                      {mode}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Clean hairline row list — zero pill badges */}
            {filteredRoles.length === 0 ? (
              <div className="py-16 text-center space-y-3 border-b border-slate-200">
                <p className="text-base font-medium text-slate-900">No roles match those filters</p>
                <p className="text-sm text-slate-600">
                  Adjust your search criteria or submit a general profile for upcoming mandates.
                </p>
                <div className="pt-2 flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={clearRoleFilters}
                    className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Clear Filters
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpToContact('candidate')}
                    className="px-4 py-2 text-sm font-medium text-white bg-[#0f4c81] hover:bg-[#0b3a63] rounded-md transition-colors cursor-pointer"
                  >
                    Register Profile
                  </button>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-slate-200 border-b border-slate-200">
                {filteredRoles.map((role) => (
                  <div
                    key={role.id}
                    className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#fafbfc] transition-colors -mx-3 px-3 rounded-md"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                        <span className="font-mono tabular-nums">{role.reference}</span>
                        <span aria-hidden="true">·</span>
                        <span>{role.department}</span>
                        <span aria-hidden="true">·</span>
                        <span>{role.employmentType}</span>
                        <span aria-hidden="true">·</span>
                        <span>{role.postedDate}</span>
                      </div>

                      <h3 className="text-lg font-semibold text-slate-900">
                        <button
                          type="button"
                          onClick={() => setActiveRole(role)}
                          className="text-left hover:text-[#0f4c81] transition-colors cursor-pointer"
                        >
                          {role.title}
                        </button>
                      </h3>

                      <p className="text-sm text-slate-600">
                        {role.clientSector} · {role.location} ({role.workMode}) ·{' '}
                        <span className="tabular-nums font-medium text-slate-800">
                          {role.compensation}
                        </span>
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => setActiveRole(role)}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-900 bg-white border border-slate-300 hover:border-slate-900 rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
                      >
                        View Brief
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-slate-600">
              <p>
                Showing <span className="tabular-nums font-medium text-slate-900">{filteredRoles.length}</span>{' '}
                of <span className="tabular-nums">{OPEN_ROLES.length}</span> published mandates.
                Several executive searches remain confidential.
              </p>
              <button
                type="button"
                onClick={() => jumpToContact('candidate')}
                className="font-medium text-[#0f4c81] hover:text-[#0b3a63] whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
              >
                Send your CV proactively
              </button>
            </div>
          </div>
        </section>

        {/* 4. Hiring Process — editorial split */}
        <section id="process" className="py-20 sm:py-24 bg-[#fafbfc] scroll-mt-16">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-slate-600">How We Work</p>
                  <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 leading-[1.15]">
                    A calm, disciplined search from brief to signed offer
                  </h2>
                  <p className="text-[15px] leading-relaxed text-slate-600">
                    Every mandate follows a documented four-stage process so hiring managers spend
                    their hours meeting finalists rather than screening mismatched applicants.
                  </p>
                </div>

                <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100 aspect-[4/3]">
                  <ResilientImage
                    src={MEDIA_ASSETS.consultantReview.src}
                    alt={MEDIA_ASSETS.consultantReview.alt}
                    fallbackTitle="Candidate dossier review"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200">
                {PROCESS_STEPS.map((step) => (
                  <div key={step.number} className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-4">
                    <div className="sm:col-span-3 space-y-1">
                      <p className="font-mono text-sm font-medium text-[#0f4c81] tabular-nums">
                        Stage {step.number}
                      </p>
                      <p className="text-xs text-slate-500 tabular-nums">{step.timeframe}</p>
                    </div>
                    <div className="sm:col-span-9 space-y-2">
                      <h3 className="font-display text-xl font-medium text-slate-900">
                        {step.title}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-slate-600 max-w-[56ch]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. IT Hiring Specialties */}
        <section id="specialties" className="py-20 sm:py-24 bg-white border-t border-slate-200 scroll-mt-16">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-medium text-slate-600">Technology Focus</p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 leading-[1.15]">
                  Core IT roles we recruit for startups and technology teams
                </h2>
                <p className="text-[15px] leading-relaxed text-slate-600 max-w-[56ch]">
                  From our base in Ramgarh Cantt, Jharkhand, TechNiyukti sources and screens
                  candidates remotely for engineering teams in Bengaluru and major tech hubs across
                  India.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100 aspect-[16/10]">
                  <ResilientImage
                    src={MEDIA_ASSETS.placedTeam.src}
                    alt={MEDIA_ASSETS.placedTeam.alt}
                    fallbackTitle="Technology team collaborating in office corridor"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {SPECIALTY_AREAS.map((area) => (
                <article
                  key={area.id}
                  className="bg-[#fafbfc] border border-slate-200 rounded-lg p-6 sm:p-7 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <p className="text-xs text-slate-500">{area.category}</p>
                    <h3 className="font-display text-xl font-medium text-slate-900 leading-snug">
                      {area.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {area.description}
                    </p>
                    <ul className="pt-2 space-y-2 text-sm text-slate-700">
                      {area.roles.map((roleName) => (
                        <li key={roleName} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0f4c81] shrink-0"
                          />
                          <span>{roleName}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-200">
                    <p className="text-xs text-slate-500">{area.hubs}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Dual-Mode Contact & Lead Capture */}
        <ContactSection
          mode={contactMode}
          onModeChange={setContactMode}
          savedCount={submissions.length}
          onSaveSubmission={handleSaveSubmission}
          onOpenSavedDrawer={() => setSubmissionsDrawerOpen(true)}
        />
      </main>

      <Footer
        onOpenEmployerForm={() => jumpToContact('employer')}
        onOpenCandidateForm={() => jumpToContact('candidate')}
      />

      {/* Interactive Drawers */}
      <RoleDetailDrawer
        role={activeRole}
        onClose={() => setActiveRole(null)}
        onApplicationSaved={handleSaveSubmission}
        onViewSaved={() => setSubmissionsDrawerOpen(true)}
      />

      <SubmissionsDrawer
        open={submissionsDrawerOpen}
        submissions={submissions}
        onClose={() => setSubmissionsDrawerOpen(false)}
        onStatusChange={handleStatusChange}
        onDelete={handleDeleteSubmission}
      />
    </div>
  );
}
