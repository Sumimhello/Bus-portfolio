import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, FileText, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  buildMailtoUrl,
  validateInquiryForm,
  type InquiryFormInput,
} from '../utils/portfolioLogic';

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
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-white/10 py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <div className="flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs font-medium tracking-wider text-[#5B79FF] uppercase">
                Contact
              </p>
              <h2
                id="contact-heading"
                className="mt-2 font-display text-4xl font-bold tracking-tight text-white uppercase sm:text-5xl"
              >
                Let&apos;s build something together.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#D8E0F8] sm:text-base">
                Open to Supply Chain &amp; Logistics, Product Operations, and cross-functional graduate roles or collaborative engineering initiatives.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2E52FF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E3AF0] whitespace-nowrap shrink-0"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Truc directly</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0B1026] px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-[#121A3A] whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-[#5B79FF]" aria-hidden="true" />
                      <span>Copied email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#AFC0FF]" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/12 bg-[#0B1026] p-4 sm:col-span-2">
                <p className="font-mono text-[11px] text-[#9AA4C4] uppercase">Primary Email</p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-1 block text-sm font-medium text-white hover:text-[#AFC0FF]"
                >
                  {PROFILE.email}
                </a>
              </div>

              <div className="rounded-xl border border-white/12 bg-[#0B1026] p-4">
                <p className="font-mono text-[11px] text-[#9AA4C4] uppercase">Phone</p>
                <a
                  href={`tel:${PROFILE.phoneRaw}`}
                  className="mt-1 block font-mono text-sm font-medium text-white tabular-nums hover:text-[#AFC0FF]"
                >
                  {PROFILE.phone}
                </a>
              </div>

              <div className="rounded-xl border border-white/12 bg-[#0B1026] p-4">
                <p className="font-mono text-[11px] text-[#9AA4C4] uppercase">LinkedIn</p>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#AFC0FF] hover:text-white whitespace-nowrap"
                >
                  <span>truc-nguyen-10a2962a5</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="rounded-xl border border-white/12 bg-[#0B1026] p-4 sm:col-span-2">
                <p className="font-mono text-[11px] text-[#9AA4C4] uppercase">Documents</p>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-sm font-medium">
                  <a
                    href={PROFILE.cvPdfPath}
                    download="Nguyen_Thi_Nha_Truc_CV.pdf"
                    className="inline-flex items-center gap-1 text-[#AFC0FF] hover:text-white"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download CV (PDF)</span>
                  </a>
                  <span className="text-white/25" aria-hidden="true">·</span>
                  <a
                    href={PROFILE.portfolioPdfPath}
                    download="Nguyen_Thi_Nha_Truc_Portfolio.pdf"
                    className="inline-flex items-center gap-1 text-[#AFC0FF] hover:text-white"
                  >
                    <span>Download Portfolio Presentation (PDF)</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/12 bg-[#0B1026] p-6 sm:p-8">
            {submittedPayload ? (
              <div className="flex h-full flex-col justify-between space-y-6" data-testid="inquiry-confirmation">
                <div>
                  <p className="font-mono text-xs font-semibold text-[#5B79FF] uppercase">
                    Inquiry Ready
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white uppercase">
                    Thank you, {submittedPayload.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#D8E0F8]">
                    Your inquiry about <span className="font-semibold text-white">{submittedPayload.topic}</span> has been validated and prepared. Click below to launch your default mail client with this pre-filled note, or edit your message.
                  </p>

                  <div className="mt-5 rounded-xl border border-white/10 bg-[#121A3A]/70 p-4 text-xs text-[#9AA4C4] space-y-1.5">
                    <p><strong className="text-white">To:</strong> {PROFILE.email}</p>
                    <p><strong className="text-white">Reply-To:</strong> {submittedPayload.email}</p>
                    <p className="pt-1 text-[#D8E0F8]">{submittedPayload.message}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoUrl(PROFILE.email, submittedPayload)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#2E52FF] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E3AF0]"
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
                    className="inline-flex items-center justify-center rounded-lg border border-white/15 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Send another note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-white uppercase">
                    Direct Message
                  </h3>
                  <p className="mt-1 text-xs text-[#9AA4C4]">
                    Prepare a structured note directly for {PROFILE.email}.
                  </p>
                </div>

                <div>
                  <label htmlFor="inquiry-name" className="block text-xs font-medium text-[#D8E0F8]">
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
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#070B1A] px-3.5 py-2.5 text-sm text-white placeholder:text-[#9AA4C4]/70 focus:border-[#5B79FF] focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1 text-xs text-[#FCA5A5]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="inquiry-email" className="block text-xs font-medium text-[#D8E0F8]">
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
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#070B1A] px-3.5 py-2.5 text-sm text-white placeholder:text-[#9AA4C4]/70 focus:border-[#5B79FF] focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs text-[#FCA5A5]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="inquiry-topic" className="block text-xs font-medium text-[#D8E0F8]">
                    Topic
                  </label>
                  <select
                    id="inquiry-topic"
                    name="topic"
                    value={formState.topic}
                    onChange={(e) => setFormState((prev) => ({ ...prev, topic: e.target.value }))}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#070B1A] px-3.5 py-2.5 text-sm text-white focus:border-[#5B79FF] focus:outline-none"
                  >
                    <option value="Supply Chain & Logistics Opportunity">Supply Chain &amp; Logistics Opportunity</option>
                    <option value="Product / Engineering Collaboration">Product / Engineering Collaboration</option>
                    <option value="Business & Operations Internship">Business &amp; Operations Internship</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="inquiry-message" className="block text-xs font-medium text-[#D8E0F8]">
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
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#070B1A] px-3.5 py-2.5 text-sm text-white placeholder:text-[#9AA4C4]/70 focus:border-[#5B79FF] focus:outline-none"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1 text-xs text-[#FCA5A5]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2E52FF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E3AF0]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Prepare Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
