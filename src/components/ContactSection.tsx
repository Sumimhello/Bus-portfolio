import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, FileText, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  buildMailtoUrl,
  validateInquiryForm,
  type InquiryFormInput,
} from '../utils/portfolioLogic';
import { ScrollReveal } from './ScrollReveal';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formState, setFormState] = useState<InquiryFormInput>({
    name: '',
    email: '',
    topic: 'Supply Chain & Logistics Opportunity',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormInput, string>>>({});
  const [submittedPayload, setSubmittedPayload] = useState<InquiryFormInput | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateInquiryForm(formState);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmittedPayload({ ...formState });
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-slate-200 bg-[#F4F7FC] py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <div className="flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase">
                Contact
              </p>
              <h2
                id="contact-heading"
                className="mt-2 font-display text-4xl font-bold tracking-tight text-[#0B1228] uppercase sm:text-5xl"
              >
                Let&apos;s build something together
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#334155] sm:text-base">
                Open to Supply Chain &amp; Logistics, Product Operations, and cross-functional graduate roles or collaborative engineering initiatives.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Truc directly</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-[#0B1228] shadow-sm transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                      <span>Copied email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:col-span-2">
                <p className="font-mono text-[11px] text-[#64748B] uppercase">Primary Email</p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-1 block text-sm font-medium text-[#0B1228] hover:text-[#1D4ED8]"
                >
                  {PROFILE.email}
                </a>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="font-mono text-[11px] text-[#64748B] uppercase">Phone</p>
                <a
                  href={`tel:${PROFILE.phoneRaw}`}
                  className="mt-1 block font-mono text-sm font-medium text-[#0B1228] tabular-nums hover:text-[#1D4ED8]"
                >
                  {PROFILE.phone}
                </a>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="font-mono text-[11px] text-[#64748B] uppercase">LinkedIn</p>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] hover:text-[#0B1228] whitespace-nowrap"
                >
                  <span>truc-nguyen-10a2962a5</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:col-span-2">
                <p className="font-mono text-[11px] text-[#64748B] uppercase">Documents</p>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-sm font-medium">
                  <a
                    href={PROFILE.cvPdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#1D4ED8] hover:text-[#0B1228]"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download CV (PDF)</span>
                  </a>
                  <span className="text-slate-300" aria-hidden="true">·</span>
                  <a
                    href={PROFILE.portfolioPdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#1D4ED8] hover:text-[#0B1228]"
                  >
                    <span>Download Portfolio Presentation (PDF)</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            {submittedPayload ? (
              <div className="flex h-full flex-col justify-between space-y-6" data-testid="inquiry-confirmation">
                <div>
                  <p className="font-mono text-xs font-semibold text-[#1D4ED8] uppercase">
                    Inquiry Ready
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#0B1228] uppercase">
                    Thank you, {submittedPayload.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                    Your inquiry about <span className="font-semibold text-[#0B1228]">{submittedPayload.topic}</span> has been validated and prepared. Click below to launch your default mail client with this pre-filled note, or edit your message.
                  </p>

                  <div className="mt-5 rounded-xl border border-slate-200 bg-[#F8FAFD] p-4 text-xs text-[#475569] space-y-1.5">
                    <p><strong className="text-[#0B1228]">To:</strong> {PROFILE.email}</p>
                    <p><strong className="text-[#0B1228]">Reply-To:</strong> {submittedPayload.email}</p>
                    <p className="pt-1 text-[#1E293B]">{submittedPayload.message}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoUrl(PROFILE.email, submittedPayload)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open in Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedPayload(null);
                      setFormState({
                        name: '',
                        email: '',
                        topic: 'Supply Chain & Logistics Opportunity',
                        message: '',
                      });
                    }}
                    className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0B1228] transition-colors hover:bg-slate-100"
                  >
                    Send another note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#0B1228] uppercase">
                    Direct Message
                  </h3>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Prepare a structured note directly for {PROFILE.email}.
                  </p>
                </div>

                <div>
                  <label htmlFor="inquiry-name" className="block text-xs font-medium text-[#1E293B]">
                    Your Name
                  </label>
                  <input
                    id="inquiry-name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. Minh Nguyen"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFD] px-3.5 py-2.5 text-sm text-[#0B1228] placeholder:text-[#64748B] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1 text-xs text-[#DC2626]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="inquiry-email" className="block text-xs font-medium text-[#1E293B]">
                    Email Address
                  </label>
                  <input
                    id="inquiry-email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFD] px-3.5 py-2.5 text-sm text-[#0B1228] placeholder:text-[#64748B] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs text-[#DC2626]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="inquiry-topic" className="block text-xs font-medium text-[#1E293B]">
                    Topic
                  </label>
                  <select
                    id="inquiry-topic"
                    name="topic"
                    value={formState.topic}
                    onChange={(e) => setFormState((prev) => ({ ...prev, topic: e.target.value }))}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFD] px-3.5 py-2.5 text-sm text-[#0B1228] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  >
                    <option value="Supply Chain & Logistics Opportunity">Supply Chain &amp; Logistics Opportunity</option>
                    <option value="Product / Engineering Collaboration">Product / Engineering Collaboration</option>
                    <option value="Business & Operations Internship">Business &amp; Operations Internship</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="inquiry-message" className="block text-xs font-medium text-[#1E293B]">
                    Message
                  </label>
                  <textarea
                    id="inquiry-message"
                    name="message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="Share context about the role, project, or timeline..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFD] px-3.5 py-2.5 text-sm text-[#0B1228] placeholder:text-[#64748B] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1 text-xs text-[#DC2626]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Prepare Inquiry</span>
                </button>
              </form>
            )}
          </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
