import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy } from 'lucide-react';
import { UI_COPY } from '../data/portfolioData';
import { validateContactForm, type ContactFormInput, type Language } from '../utils/furqanSearch';

interface ContactSectionProps {
  lang: Language;
}

interface StoredInquiry extends ContactFormInput {
  id: string;
  createdAt: string;
}

const STORAGE_KEY = 'yusif_portfolio_inquiries_v1';
const DIRECT_EMAIL = 'yusifvugh@gmail.com';

export function ContactSection({ lang }: ContactSectionProps) {
  const [form, setForm] = useState<ContactFormInput>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [inquiries, setInquiries] = useState<StoredInquiry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as StoredInquiry[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(inquiries));
    } catch {
      // Ignore storage quota errors
    }
  }, [inquiries]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DIRECT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateContactForm(form, lang);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitted(false);
      return;
    }

    const nextInquiry: StoredInquiry = {
      id: String(Date.now()),
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setInquiries((prev) => [nextInquiry, ...prev]);
    setErrors({});
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-[1320px] px-6 lg:px-10 py-20 sm:py-24 border-t border-white/[0.08]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          <div>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-white">
              {UI_COPY.contact.heading[lang]}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">
              {UI_COPY.contact.subheading[lang]}
            </p>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <div className="text-xs text-zinc-400">{UI_COPY.contact.emailLabel[lang]}</div>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${DIRECT_EMAIL}`}
                  dir="ltr"
                  className="font-mono-tabular text-sm font-medium text-white hover:text-[#D4A853] transition-colors"
                >
                  {DIRECT_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#111114] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-white/25 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#D4A853]" aria-hidden="true" />
                      <span>{UI_COPY.contact.copiedEmail[lang]}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{UI_COPY.contact.copyEmail[lang]}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {inquiries.length > 0 && (
            <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-5">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>{UI_COPY.contact.form.recentNotes[lang]}</span>
                <span className="font-mono-tabular text-white">{inquiries.length}</span>
              </div>
              <ul className="mt-3 space-y-2.5">
                {inquiries.slice(0, 3).map((item) => (
                  <li
                    key={item.id}
                    className="border-t border-white/[0.06] pt-2.5 text-xs text-zinc-300"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-white">{item.name}</span>
                      <span className="font-mono-tabular text-zinc-500">
                        {item.createdAt}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-zinc-400">{item.message}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8 space-y-5"
          >
            {submitted && (
              <div
                role="status"
                className="rounded-xl border border-[#D4A853]/35 bg-[#D4A853]/10 p-4 text-sm"
              >
                <div className="font-semibold text-[#F3D892]">
                  {UI_COPY.contact.form.successTitle[lang]}
                </div>
                <p className="mt-1 text-xs text-zinc-300">
                  {UI_COPY.contact.form.successBody[lang]}
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-zinc-300"
                >
                  {UI_COPY.contact.form.nameLabel[lang]}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder={UI_COPY.contact.form.namePlaceholder[lang]}
                  aria-invalid={Boolean(errors.name)}
                  className="mt-2 w-full rounded-xl border border-white/[0.1] bg-[#070709] px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#D4A853] focus:outline-none"
                />
                {errors.name && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-zinc-300"
                >
                  {UI_COPY.contact.form.emailLabel[lang]}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  dir="ltr"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder={UI_COPY.contact.form.emailPlaceholder[lang]}
                  aria-invalid={Boolean(errors.email)}
                  className="mt-2 w-full rounded-xl border border-white/[0.1] bg-[#070709] px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#D4A853] focus:outline-none"
                />
                {errors.email && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-zinc-300"
              >
                {UI_COPY.contact.form.messageLabel[lang]}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder={UI_COPY.contact.form.messagePlaceholder[lang]}
                aria-invalid={Boolean(errors.message)}
                className="mt-2 w-full rounded-xl border border-white/[0.1] bg-[#070709] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#D4A853] focus:outline-none resize-y"
              />
              {errors.message && (
                <p role="alert" className="mt-1.5 text-xs text-rose-400">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="pt-1 flex justify-end">
              <button
                type="submit"
                className="rounded-xl bg-[#F4F4F5] px-6 py-3 text-xs font-semibold text-[#070709] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#D4A853] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
              >
                {UI_COPY.contact.form.submit[lang]}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
