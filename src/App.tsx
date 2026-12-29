import { useState } from 'react';
import { ContactSection, InquiryRole } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';

const SERVICES = [
  {
    title: 'Permanent IT Hiring',
    description:
      'Sourcing and screening experienced software, cloud, data, and QA professionals for full-time roles across India.',
  },
  {
    title: 'Fresher Hiring',
    description:
      'Helping growing companies identify motivated graduates and early-career engineers ready to learn and contribute.',
  },
] as const;

const STEPS = [
  {
    number: '01',
    title: 'Requirement',
    description: 'Share the role, core skills, experience range, and location preferences.',
  },
  {
    number: '02',
    title: 'Search',
    description: 'We reach out remotely to relevant IT candidates across India.',
  },
  {
    number: '03',
    title: 'Shortlist',
    description: 'Receive screened profiles matched closely to your brief.',
  },
  {
    number: '04',
    title: 'Joining',
    description: 'We coordinate interviews and follow through until joining day.',
  },
] as const;

export default function App() {
  const [contactRole, setContactRole] = useState<InquiryRole>('Employer');

  const scrollToContact = (role: InquiryRole) => {
    setContactRole(role);
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* 1. Menu */}
      <Navbar onHireClick={() => scrollToContact('Employer')} />

      <main>
        {/* 2. Hero */}
        <section id="home" className="py-24 sm:py-32 lg:py-36 bg-white scroll-mt-16">
          <div className="max-w-[1120px] mx-auto px-6">
            <div className="max-w-2xl space-y-6">
              <h1
                className="font-display font-medium tracking-tight text-slate-900 leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)' }}
              >
                IT Recruitment for Growing Companies
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed max-w-[48ch]">
                Based in Ramgarh Cantt, Jharkhand, recruiting IT talent remotely across India.
              </p>

              <div className="pt-2 space-y-3">
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToContact('Employer')}
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#0f3d73] hover:bg-[#0a2d54] rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
                  >
                    Hire Talent
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToContact('Candidate')}
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#0f3d73] bg-white border border-[#0f3d73] hover:bg-[#f8fafc] rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
                  >
                    Send Resume
                  </button>
                </div>

                <p className="text-sm text-slate-600">We never charge candidates.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. About (3 sentences) */}
        <section id="about" className="py-20 sm:py-24 bg-[#f8fafc] border-t border-slate-200 scroll-mt-16">
          <div className="max-w-[1120px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <h2 className="lg:col-span-4 font-display text-3xl sm:text-4xl font-medium tracking-tight text-slate-900">
                About
              </h2>
              <p className="lg:col-span-8 text-lg leading-relaxed text-slate-700 max-w-[60ch]">
                TechNiyukti is a new IT recruitment consultancy based in Ramgarh Cantt, Jharkhand.
                We work remotely with companies across India to source, screen, and connect
                suitable software and technology talent. Our focus is straightforward communication,
                careful shortlisting, and a transparent process for both employers and candidates.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Services */}
        <section id="services" className="py-20 sm:py-24 bg-white border-t border-slate-200 scroll-mt-16">
          <div className="max-w-[1120px] mx-auto px-6">
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 mb-12">
              Services
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {SERVICES.map((service) => (
                <article
                  key={service.title}
                  className="p-8 border border-slate-200 rounded-lg bg-white space-y-3"
                >
                  <h3 className="font-display text-2xl font-medium text-slate-900">
                    {service.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. How it works */}
        <section className="py-20 sm:py-24 bg-white border-t border-slate-200">
          <div className="max-w-[1120px] mx-auto px-6">
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 mb-12">
              How it works
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {STEPS.map((step) => (
                <div key={step.number} className="pt-6 border-t border-slate-200 space-y-2.5">
                  <p className="text-sm font-semibold text-[#0f3d73] tabular-nums">{step.number}</p>
                  <h3 className="font-display text-xl font-medium text-slate-900">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Contact */}
        <ContactSection role={contactRole} onRoleChange={setContactRole} />
      </main>

      {/* 7. Footer */}
      <Footer />
    </div>
  );
}
