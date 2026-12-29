import { FormEvent, useState } from 'react';
import { ExternalLink, Mail, Phone } from 'lucide-react';

export type InquiryRole = 'Employer' | 'Candidate';

interface ContactSectionProps {
  role: InquiryRole;
  onRoleChange: (role: InquiryRole) => void;
}

const WHATSAPP_NUMBER = '917488934842';
const PHONE_DISPLAY = '+91 74889 34842';
const EMAIL_ADDRESS = 'techniyukti.hr@gmail.com';

export function ContactSection({ role, onRoleChange }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [submittedRole, setSubmittedRole] = useState<InquiryRole | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, '');

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (!consent) {
      setError('Please confirm your consent before continuing.');
      return;
    }

    setError('');

    const lines = [
      `Hello TechNiyukti,`,
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      `I am: ${role}`,
      message.trim() ? `Message: ${message.trim()}` : '',
    ].filter(Boolean);

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    setWhatsappUrl(url);
    setSubmittedRole(role);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-[#f8fafc] border-t border-slate-200 scroll-mt-16">
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-slate-900">
                Contact
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600 max-w-[38ch]">
                Reach us directly or send a short note below to start the conversation on WhatsApp.
              </p>
            </div>

            <div className="space-y-5 pt-2">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#0f3d73] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">Phone / WhatsApp</p>
                  <a
                    href={`tel:+${WHATSAPP_NUMBER}`}
                    className="text-base font-medium text-slate-900 hover:text-[#0f3d73] transition-colors tabular-nums"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#0f3d73] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">Email</p>
                  <a
                    href={`mailto:${EMAIL_ADDRESS}`}
                    className="text-base font-medium text-slate-900 hover:text-[#0f3d73] transition-colors break-all"
                  >
                    {EMAIL_ADDRESS}
                  </a>
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-500 pt-4 border-t border-slate-200">
              Ramgarh Cantt, Jharkhand · Recruiting remotely across India
            </p>
          </div>

          {/* Single Short WhatsApp Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-[#0f3d73] min-h-[44px]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91"
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-[#0f3d73] min-h-[44px]"
                  />
                </div>
              </div>

              <fieldset>
                <legend className="block text-sm font-medium text-slate-800 mb-2">
                  I am an Employer / Candidate
                </legend>
                <div className="grid grid-cols-2 gap-3">
                  {(['Employer', 'Candidate'] as const).map((option) => {
                    const selected = role === option;
                    return (
                      <label
                        key={option}
                        className={`flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium border rounded-md transition-colors cursor-pointer min-h-[44px] ${
                          selected
                            ? 'bg-[#0f3d73] text-white border-[#0f3d73]'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-slate-500'
                        }`}
                      >
                        <input
                          type="radio"
                          name="inquiry-role"
                          value={option}
                          checked={selected}
                          onChange={() => {
                            onRoleChange(option);
                            setSubmittedRole(null);
                          }}
                          className="sr-only"
                        />
                        {option}
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-800 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    role === 'Employer'
                      ? 'Briefly share the role, skills, and hiring timeline.'
                      : 'Briefly share your role, key skills, and preferred location.'
                  }
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-[#0f3d73] resize-none"
                />
              </div>

              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0f3d73] focus:ring-[#0f3d73]"
                />
                <span className="text-xs leading-relaxed text-slate-600">
                  I agree that TechNiyukti may contact me and keep my details and resume for up to
                  12 months for recruitment. My profile will be shared with an employer only with my
                  permission.
                </span>
              </label>

              {error && (
                <p role="alert" className="text-sm text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#0f3d73] hover:bg-[#0a2d54] rounded-md transition-colors whitespace-nowrap min-h-[44px] cursor-pointer"
              >
                Continue to WhatsApp
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </button>

              {whatsappUrl && submittedRole && (
                <div className="mt-4 pt-4 border-t border-slate-200 space-y-2 text-sm">
                  <p className="font-medium text-slate-900">Press Send in WhatsApp</p>
                  {submittedRole === 'Candidate' && (
                    <p className="text-slate-600">Attach your resume in the chat</p>
                  )}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0f3d73] hover:text-[#0a2d54] underline underline-offset-4"
                  >
                    Open WhatsApp chat
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
